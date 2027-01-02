/* 線上圖譜（瀏覽器、Node 共用）：大家都看得到的品種，每人只有一格。
 *
 * 規則：圖譜只放品種資料，不放任何和玩家有關的字。
 *   entry(x)：從「我的品種」挑出可以公開的欄位。魚的小名、第幾天取名都不會放進去，不能把 s.mine 整筆送出去。
 *   check(e)：收到別人的品種時再檢查一次。名字一定要是詞庫裡的詞，多出來的欄位一律丟掉。
 * makeAtlas：假的線上圖譜，放在這台裝置的瀏覽器裡。
 *   op:'list' 回傳 { list 別人的, mine 自己的 }；op:'put' 放上去，原本有放就換掉。
 *   key 是這個魚缸的暗號（存在 s.akey），只用來找自己那一格，不會傳給別人。離線的單一檔案用這個。
 * 網站版連到 Code.gs 的 op:'atlas'，那裡有一份和 check() 相同的檢查，改一邊要改另一邊（test/check-cloud.js 會比對）。
 */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports, B = node ? require('./breeds.js') : root.BREEDS, N = node ? require('./names.js') : root.NAMES;
  const KEY = /^[a-z0-9]{12}$/, first = {}, last = {};
  for (const [key, [hue, ...w]] of Object.entries(N.COLOR)) { w.forEach((t, i) => { first[t] = { key, why: `${N.SEASON[i]}天的${hue}色` }; }); for (const [t, all, where, why] of N.PLACE[key]) first[t] = { key, why: `${all}，在${where}。${why}` }; }
  for (const [why, ...w] of Object.values({ ...N.SHAPE, ...N.MARK })) for (const t of w) last[t] = { why };
  // 名字拆成兩個詞：a 顏色、b 樣子、key 哪一種顏色。不是詞庫裡的詞就是 null
  const read = n => { const a = String(n).slice(0, 2), b = String(n).slice(2); return Object.hasOwn(first, a) && Object.hasOwn(last, b) ? { a, b, key: first[a].key, whyA: first[a].why, whyB: last[b].why } : null; };
  /* 公開的資料：n 名字、line 母系、gen 第幾代、near 近親、g 公魚和母魚。
     sib 1：公魚和母魚同一對爸媽，up 是 [爸爸, 媽媽, 爺爺, 奶奶, 外公, 外婆]；sib 0：up 是 [公魚的爸爸、媽媽, 母魚的爸爸、媽媽]。沒有紀錄的是空字串 */
  function entry(x) {
    const F = x.fam, [h, m] = F, two = o => o ? [F[o.d], F[o.m]] : [undefined, undefined], sib = h.d >= 0 && h.m >= 0 && h.d === m.d && h.m === m.m, p = two(h);
    return { n: x.n, line: x.line, gen: x.gen, near: Math.round(x.near * 1000) / 1000, g: [h.g, m.g], sib: +sib, up: (sib ? [...p, ...two(p[0]), ...two(p[1])] : [...p, ...two(m)]).map(o => o ? o.g : '') };
  }
  const gene = (g, male) => typeof g === 'string' && g.length < 160 && B.OK.test(g) && g.includes(';') && B.male(g) === male;
  function check(e) {
    if (!e || !read(e.n) || !Object.hasOwn(N.LINE, e.line) || !Number.isInteger(e.gen) || e.gen < 1 || e.gen > 999 || !(e.near >= 0 && e.near <= 1) || !Array.isArray(e.g) || e.g.length !== 2 || !gene(e.g[0], true) || !gene(e.g[1], false)) return null;
    const sib = e.sib === 1 ? 1 : 0; if (!Array.isArray(e.up) || e.up.length !== (sib ? 6 : 4) || !e.up.every((g, i) => g === '' || gene(g, i % 2 === 0))) return null;
    return { n: e.n, line: e.line, gen: e.gen, near: e.near, g: [...e.g], sib, up: [...e.up], no: Number.isInteger(e.no) && e.no > 1 && e.no < 1000 ? e.no : 1 };
  }
  // 有人用過一樣的名字，就在後面加「其二」「其三」
  const D = '零一二三四五六七八九', han = n => n < 10 ? D[n] : n < 20 ? '十' + (n % 10 ? D[n % 10] : '') : n < 100 ? D[Math.floor(n / 10)] + '十' + (n % 10 ? D[n % 10] : '') : String(n), nth = e => e.no > 1 ? '其' + han(e.no) : '';
  const newKey = () => { const C = 'abcdefghijklmnopqrstuvwxyz0123456789', r = root.crypto && root.crypto.getRandomValues ? [...root.crypto.getRandomValues(new Uint32Array(12))] : Array.from({ length: 12 }, () => Math.floor(Math.random() * 2 ** 32)); return r.map(v => C[v % 36]).join(''); };

  function makeAtlas(store, opt = {}) {
    const AT = 'guppy-fakeatlas', demo = opt.demo || (() => []); let base = null, mem = {};
    const all = () => { try { mem = JSON.parse(store.getItem(AT)) || {}; } catch (e) { /* 不能存檔的瀏覽器，只記到關掉網頁 */ } return mem; }, keep = db => { mem = db; try { store.setItem(AT, JSON.stringify(db)); } catch (e) { /* 同上 */ } };
    const me = async p => {
      if (me.wait) await new Promise(f => setTimeout(f, me.wait)); if (me.fail) throw new Error('offline');
      if (!base) base = demo().map(check).filter(Boolean);
      const db = all(), key = KEY.test(p.key || '') ? p.key : '', others = () => [...Object.keys(db).filter(k => k !== key).map(k => check(db[k])).filter(Boolean).reverse(), ...(me.empty ? [] : base)];
      if (p.op === 'put') { const e = check(p.e); if (!e || !key) return { ok: false, error: '這個品種放不上去。' }; const used = new Set(others().filter(x => x.n === e.n).map(x => x.no)); e.no = 1; while (used.has(e.no)) e.no++; db[key] = e; keep(db); return { ok: true, mine: check(e) }; }
      return { ok: true, list: others(), mine: key && Object.hasOwn(db, key) ? check(db[key]) : null };
    };
    me.fail = me.empty = false; me.wait = opt.wait === undefined ? 500 : opt.wait; return me;      // 檢查用：fail 連不上、empty 沒有範例
  }
  const api = { KEY, read, entry, check, nth, newKey, makeAtlas };
  if (node) module.exports = api; else root.ATLAS = api;
})(typeof window !== 'undefined' ? window : globalThis);
