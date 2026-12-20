// Stop hook：Claude 想收工時先跑驗收測試，沒過就擋下（exit 2），把失敗訊息交給 Claude 去修。
// 只在雲端工作階段（CLAUDE_CODE_REMOTE=true）生效；本機一律放行，不打擾平常工作。
// 為了避免無限循環，連續擋 MAX_BLOCKS 次後放行，並要求 Claude 在回報中寫明測試沒過。
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BLOCKS = 3;
const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const COUNTER = path.join(ROOT, '.claude', 'stop-hook-retries.txt'); // 已列在 .gitignore

if (process.env.CLAUDE_CODE_REMOTE !== 'true') process.exit(0);

const run = spawnSync(process.execPath, ['--test', path.join('_tests', 'site.test.mjs')], {
  cwd: ROOT,
  encoding: 'utf8',
});

if (run.status === 0) {
  rmSync(COUNTER, { force: true });
  process.exit(0);
}

const blocks = (existsSync(COUNTER) ? Number(readFileSync(COUNTER, 'utf8')) || 0 : 0) + 1;

if (blocks > MAX_BLOCKS) {
  rmSync(COUNTER, { force: true });
  process.exit(0); // 已給過最後通知，放行
}

writeFileSync(COUNTER, String(blocks));
const tail = `${run.stdout}\n${run.stderr}`.trim().split('\n').slice(-60).join('\n');
const last =
  blocks === MAX_BLOCKS
    ? '\n這是最後一次提醒：如果還是修不好，請停止修改，在最後回報中逐條寫出哪些測試沒過、可能原因，然後結束。不要刪除或放寬測試。'
    : '';
process.stderr.write(
  `驗收測試沒過（第 ${blocks}/${MAX_BLOCKS} 次攔下），請先修好再收工。不要刪除或放寬測試來讓它通過。\n` +
    `測試指令：node --test _tests/site.test.mjs\n\n${tail}${last}\n`,
);
process.exit(2);
