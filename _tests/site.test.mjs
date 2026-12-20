// 網站驗收測試：只用 node 內建功能，不需要安裝任何套件。
// 執行：node --test _tests/site.test.mjs
// 底線開頭的資料夾不會被 GitHub Pages（Jekyll）發佈。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync, existsSync, openSync, readSync, closeSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

// 走訪網站檔案，略過點開頭（.git、.claude、.github）與底線開頭的資料夾
function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name.startsWith('.') || name.startsWith('_') || name === 'node_modules') continue;
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const files = walk(ROOT);
const rel = (f) => path.relative(ROOT, f).split(path.sep).join('/');
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const jsFiles = files.filter((f) => f.endsWith('.js'));
const textFiles = [...htmlFiles, ...jsFiles];

// 取出 HTML 裡的內嵌 <script>（沒有 src 的那種），附上起始行號
function inlineScripts(html) {
  const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  const list = [];
  let m;
  while ((m = re.exec(html))) {
    const attrs = m[1];
    if (/\bsrc\s*=/.test(attrs)) continue;
    const type = (attrs.match(/\btype\s*=\s*["']?([^"'\s>]+)/i) || [])[1] || '';
    const line = html.slice(0, m.index).split('\n').length;
    list.push({ type: type.toLowerCase(), code: m[2], line });
  }
  return list;
}

test('網站至少有一個 HTML 頁面', () => {
  assert.ok(htmlFiles.length > 0, '找不到任何 .html');
});

test('所有 .js 檔語法正確', () => {
  for (const f of jsFiles) {
    assert.doesNotThrow(() => new vm.Script(readFileSync(f, 'utf8'), { filename: rel(f) }), `${rel(f)} 有語法錯誤`);
  }
});

test('所有 HTML 內嵌 <script> 語法正確', () => {
  for (const f of htmlFiles) {
    for (const s of inlineScripts(readFileSync(f, 'utf8'))) {
      if (s.type === 'module') continue; // 目前沒有 module；若之後新增，需另外檢查
      if (s.type && !/javascript|ecmascript/.test(s.type)) continue; // importmap、json、模板等
      try {
        new vm.Script(s.code, { filename: `${rel(f)}:${s.line}` });
      } catch (e) {
        assert.fail(`${rel(f)} 第 ${s.line} 行的 <script> 語法錯誤：${e.message}`);
      }
    }
  }
});

test('HTML 裡的本地 src／href 都指到存在的檔案', () => {
  const missing = [];
  for (const f of htmlFiles) {
    const html = readFileSync(f, 'utf8');
    for (const m of html.matchAll(/\b(?:src|href)\s*=\s*"([^"]*)"/gi)) {
      let ref = m[1].trim();
      if (!ref || ref.includes('${') || /^(?:[a-z]+:|\/\/|#)/i.test(ref)) continue; // 外部網址、data:、mailto:、模板、錨點
      ref = decodeURI(ref.split(/[?#]/)[0]);
      let target = ref.startsWith('/') ? path.join(ROOT, ref) : path.resolve(path.dirname(f), ref);
      if (existsSync(target) && statSync(target).isDirectory()) target = path.join(target, 'index.html');
      if (!existsSync(target)) missing.push(`${rel(f)} → ${m[1]}`);
    }
  }
  assert.deepEqual(missing, [], `找不到這些檔案：\n${missing.join('\n')}`);
});

test('所有 .glb 模型都是有效的 glTF 二進位檔', () => {
  for (const f of files.filter((x) => x.endsWith('.glb'))) {
    const buf = Buffer.alloc(4);
    const fd = openSync(f, 'r');
    readSync(fd, buf, 0, 4, 0);
    closeSync(fd);
    assert.equal(buf.toString('latin1'), 'glTF', `${rel(f)} 不是有效的 .glb（可能損壞或是 LFS 指標檔）`);
  }
});

test('每個 HTML 頁面都有 <title>', () => {
  for (const f of htmlFiles) {
    assert.match(readFileSync(f, 'utf8'), /<title>[^<]+<\/title>/i, `${rel(f)} 沒有 <title>`);
  }
});

test('沒有寫死本機路徑', () => {
  const bad = /(?:\b[A-Z]:\\(?:Users|AI)|file:\/\/\/|\/home\/[a-z]+\/)/;
  for (const f of textFiles) {
    readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
      assert.ok(!bad.test(line), `${rel(f)} 第 ${i + 1} 行寫死了本機路徑`);
    });
  }
});

test('沒有疑似金鑰或密碼', () => {
  const patterns = [
    /sk-(?:ant-)?[A-Za-z0-9_-]{20,}/, // Anthropic / OpenAI
    /gh[pousr]_[A-Za-z0-9]{30,}/, // GitHub token
    /AKIA[0-9A-Z]{16}/, // AWS
    /AIza[0-9A-Za-z_-]{35}/, // Google API key
    /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  ];
  for (const f of textFiles) {
    const text = readFileSync(f, 'utf8');
    for (const p of patterns) assert.ok(!p.test(text), `${rel(f)} 疑似含有金鑰（符合 ${p}）`);
  }
});
