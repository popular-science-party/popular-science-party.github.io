/* 長期飼養的存檔（瀏覽器、Node 共用）
 *
 * pack／unpack：只存接著玩需要的資料，太舊的紀錄整理成重點，養再久也不會越存越大。
 * makeCloud：假的雲端，放在這台裝置的瀏覽器裡。規格照 Code.gs 的 op:'save'／op:'load'（電磁加速器、玩具修復師在用的那套），
 *   回傳兩個時間：at（上次存檔）、now（雲端現在的時間）。離線的單一檔案用這個。
 * makeRemote：真的雲端（網站版用），連到 ../config.js 的 uploadUrl，也就是 Code.gs。
 */
(function (root) {
  'use strict';
  const B = typeof module !== 'undefined' && module.exports ? require('./breeds.js') : root.BREEDS, N = typeof module !== 'undefined' && module.exports ? require('./names.js') : root.NAMES;
  const KEEP = 30, LIMIT = 45000, DAY = 864e5, CHARS = '23456789ABCDEFGHJKMNPQRSTUVWXYZ', CODE = /^[2-9A-HJKMNP-Z]{6}$/;
  const round = (k, v) => typeof v === 'number' && !Number.isInteger(v) ? Math.round(v * 1000) / 1000 : v;
  // 曲線：最近 60 天每天一個點，更早的每 20 天一個點
  function thin(curve, day) {
    const out = []; let key = null;
    for (const c of curve) { const k = c.day > day - 60 ? 'd' + Math.floor(c.day) : 't' + Math.floor(c.day / 20); if (k === key) out[out.length - 1] = c; else out.push(c); key = k; }
    return curve.length && out[0] !== curve[0] ? [curve[0], ...out] : out;
  }
  // 欄位多、又有很多筆的資料，存成一排：照 ROW 的順序放，不重複寫欄位的名字。有別的欄位就照原樣存
  const ROW = { curve: ['day', 'n'], broods: ['id', 'day', 'mom', 'momId', 'momLook', 'dad', 'dadId', 'dadLook', 'temp', 'n', 'see', 'near', 'gen', 'same', 'run', 'named'], ped: ['g', 'n', 'd', 'm', 'gen', 'near', 'run', 'b'], fam: ['g', 'n', 'd', 'm'] };
  const line = (k, o) => Object.keys(o).every(x => ROW[k].includes(x)) ? ROW[k].map(x => o[x] === undefined ? null : o[x]) : o, unline = (k, a) => Array.isArray(a) ? Object.fromEntries(ROW[k].map((x, i) => [x, a[i]]).filter(x => x[1] !== null && x[1] !== undefined)) : a;
  // 母魚的爸爸、配對、上一次的爸爸常常是同一隻，一樣的就只寫 1
  const same = (a, b) => a && b && a.id === b.id && a.name === b.name && a.look === b.look, mum = f => f.dad ? { ...f, mate: same(f.mate, f.dad) ? 1 : f.mate, last: same(f.last, f.dad) ? 1 : f.last } : f;
  const map = (o, fn) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, fn(v, k)]));
  const trim = s => { const o = { ...s, curve: thin(s.curve, s.day), broods: s.broods.filter((b, i, l) => i >= l.length - 12 || s.fry.some(f => f.b === b.id)), marks: s.marks.slice(-30) }; if (!(s.ver > 7)) return o;
    return { ...o, curve: o.curve.map(c => line('curve', c)), broods: o.broods.map(b => line('broods', b)), fry: s.fry.map(slim), adults: map(s.adults, mum), ped: map(s.ped, (p, k) => line('ped', s.adults[k] && s.adults[k].g === p.g ? { ...p, g: undefined } : p)), mine: s.mine.map(x => ({ ...x, fam: x.fam.map(f => line('fam', f)) })) }; };
  // 小魚最多，所以存成一排數字，不重複寫欄位的名字。家譜裡還在的大魚，基因不存兩次
  const COLS = ['id', 'len', 'mom', 'born', 'g', 'b', 'up'], slim = f => { const more = Object.keys(f).filter(k => !COLS.includes(k) && f[k] !== undefined), a = COLS.map(k => f[k] === undefined ? null : f[k]); if (more.length) a.push(Object.fromEntries(more.map(k => [k, f[k]]))); return a; }, full = a => { if (!Array.isArray(a)) return a; const f = {}; COLS.forEach((k, i) => { if (a[i] !== null && a[i] !== undefined) f[k] = a[i]; }); const m = a[COLS.length]; if (m && typeof m === 'object') for (const k of ['name', 'bio', 'ill']) if (k in m) f[k] = m[k]; return f; };
  // t：存檔的時間；seen：發現卡上的文字（照片太大，只留在原本的裝置）
  const pack = (s, seen, t) => JSON.stringify({ v: 1, t, seen, s: trim(s) }, round);
  function unpack(text) {
    // 續玩碼可以讀到別人的存檔，所以文字裡有網頁標籤的符號就不讀。基因本來就會有這些符號，另外照格式檢查
    const tag = /[<>"&]/, safe = (k, v) => { if (tag.test(k) || typeof v === 'string' && tag.test(v) && !B.OK.test(v)) throw new Error('tag'); return v; };
    let d; try { d = JSON.parse(text, safe); } catch (e) { return null; }
    const s = d && d.v === 1 && d.s, num = Number.isFinite;
    if (!s || !num(d.t) || ![s.day, s.temp, s.amm, s.waste, s.frySat, s.uid, s.born, s.given].every(num) || !s.long) return null;
    for (const k of ['curve', 'broods']) if (Array.isArray(s[k])) s[k] = s[k].map(x => unline(k, x)); if (s.ped && typeof s.ped === 'object') s.ped = map(s.ped, x => unline('ped', x)); if (Array.isArray(s.mine)) for (const x of s.mine) if (x && Array.isArray(x.fam)) x.fam = x.fam.map(f => unline('fam', f));
    for (const f of Object.values(s.adults || {})) if (f && f.dad) for (const k of ['mate', 'last']) if (f[k] === 1) f[k] = { ...f.dad };
    if (Array.isArray(s.fry)) s.fry = s.fry.map(full); if (s.ped && s.adults) for (const k in s.ped) if (s.ped[k] && !s.ped[k].g && s.adults[k]) s.ped[k].g = s.adults[k].g;
    if (!Array.isArray(s.fry) || s.fry.length > 96 || !s.fry.every(f => num(f.id) && num(f.len)) ) return null;
    // 大魚：沒有商店以前的存檔固定三隻，還沒有基因；有商店以後公魚、母魚至少各一隻
    const big = Object.values(s.adults || {}), id = /^[a-z][a-z0-9]*$/; if (!(s.ver > 8) && (!big.some(f => f.male) || !big.some(f => !f.male)) || !Object.entries(s.adults).every(([k, f]) => id.test(k) && f.id === k && num(f.sat) && num(f.cm) && B.NAME.test(f.name))) return null;
    if (!s.ver) { if (!['ju', 'hua', 'lan'].every(k => s.adults[k])) return null; } else if (![...big, ...s.fry].every(f => B.OK.test(f.g)) || !big.every(f => B.OF[f.look]) || ![s.cash, s.feedN, s.testN, s.bact].every(num) || !s.dex || !Array.isArray(s.news)) return null;
    const nums = o => o && Object.values(o).every(num); if (s.ver > 1 && !([s.set, s.hp, s.sprout, s.own].every(nums) && [s.nut, s.algae, s.snail, s.gas, s.shrimp, s.rich, s.soilAge, s.autoAt].every(num) && Object.values(s.set).every(v => Number.isInteger(v) && v >= 0 && v <= 3))) return null;
    if (s.ver > 3 && !(num(s.level) && s.level > .5 && s.level <= 1 && num(s.hard) && num(s.season))) return null;
    const w = s.wx, list = (a, k) => Array.isArray(a) && a.length === k && a.every(num); if (s.ver > 4 && !(w && [w.seed, w.at, w.left, w.base, w.aim, w.said].every(num) && w.seed > 0 && Math.abs(w.at - Math.floor(s.day)) <= 1 && list(w.t, w.t && w.t.length) && w.t.length > 1 && w.t.length < 20 && w.t.every(t => t > 5 && t < 45) && list(w.e, w.t.length) && Array.isArray(w.bag) && w.bag.every(k => ['mild', 'hot', 'cold'].includes(k)))) return null;
    if (s.ver > 5 && !(Array.isArray(s.past) && s.past.length > 0 && s.past.length < 7 && [...s.past, s.pastAt, s.ich, s.lost && s.lost.ill].every(num) && [...big, ...s.fry].every(f => f.ill === undefined || num(f.ill)))) return null;
    // 成長紀錄和擺件
    const who = o => o === undefined || o && B.NAME.test(o.name) && !!B.OF[o.look], bio = o => o && /^(start|buy|born|old)$/.test(o.how) && num(o.day) && Array.isArray(o.pts) && o.pts.length < 30 && o.pts.every(p => list(p, 2)) && Array.isArray(o.ev) && o.ev.length < 20 && o.ev.every(e => Array.isArray(e) && num(e[0]) && typeof e[1] === 'string' && e[1].length < 40) && who(o.dad) && who(o.mom);
    if (s.ver > 6 && !(big.every(f => bio(f.bio)) && s.fry.every(f => f.name === undefined || B.NAME.test(f.name) && bio(f.bio)) && Array.isArray(s.gone) && s.gone.length < 12 && s.gone.every(f => B.NAME.test(f.name) && num(f.day) && num(f.cm) && (f.look ? !!B.OF[f.look] : /^(grey|gold|albino)$/.test(f.young)) && /^[a-z]+$/.test(f.why) && bio(f.bio)) && s.room && Object.entries(s.room).every(([k, v]) => id.test(k) && v === 1))) return null;
    // 家譜和自己的品種
    if (s.ver > 7) {
      const fa = (o, ref) => o && B.OK.test(o.g) && o.g.includes(';') && (o.n === '' || B.NAME.test(o.n)) && ref(o.d) && ref(o.m), pid = v => v === '' || id.test(v);
      if (!s.ped || !Object.entries(s.ped).every(([k, o]) => id.test(k) && fa(o, pid) && [o.gen, o.near, o.run, o.b].every(num)) || ![...big, ...s.fry].every(f => f.g.includes(';')) || !big.every(f => s.ped[f.id] && ['dad', 'mate', 'last'].every(k => !f[k] || s.ped[f[k].id]))) return null;
      if (!Array.isArray(s.mine) || s.mine.length > 3 || !s.mine.every(x => x && /^[\u4e00-\u9fff]{4}$/.test(x.n) && N.LINE[x.line] && [x.day, x.gen, x.same, x.near].every(num) && Array.isArray(x.fam) && x.fam.length > 1 && x.fam.length < 15 && x.fam.every(o => fa(o, i => Number.isInteger(i) && i < x.fam.length)))) return null;
      if (!Array.isArray(s.broods) || !s.broods.every(b => [b.id, b.same, b.run, b.near, b.gen].every(num) && (b.named === undefined || /^[\u4e00-\u9fff]{4}$/.test(b.named)))) return null;
    }
    if (s.akey !== undefined && !/^[a-z0-9]{12}$/.test(s.akey)) return null;      // 線上圖譜自己那一格的暗號
    if (s.ver > 8 && !(big.every(f => num(f.age) && f.age >= 0) && num(s.lost.old))) return null;
    if (![s.curve, s.broods, s.marks].every(Array.isArray) || !s.cards || !s.own || !s.lost) return null;
    return { t: d.t, seen: d.seen || {}, s };
  }
  const clean = v => String(v || '').toUpperCase().replace(/[^0-9A-Z]/g, ''), show = c => c ? c.slice(0, 3) + '-' + c.slice(3) : '';
  const until = t => { const d = new Date(t + KEEP * DAY); return `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日`; };

  function makeCloud(store, opt = {}) {
    const KEY = 'guppy-fakecloud', time = opt.now || Date.now, wait = opt.wait === undefined ? 900 : opt.wait;
    const all = () => { try { return JSON.parse(store.getItem(KEY)) || {}; } catch (e) { return {}; } };
    const me = async p => {
      let r = null;
      if (!me.fail) {
        const db = all(), now = time(); for (const k in db) if (now - db[k].at > KEEP * DAY) delete db[k];     // 太久沒更新的存檔會清掉
        if (p.op === 'save') {
          let code = clean(p.code);
          if (!p.data || p.data.length > LIMIT) r = { ok: false, error: '存檔太大或是空的。' };
          else if (code && !CODE.test(code)) r = { ok: false, error: '續玩碼格式不正確。' };
          else { if (!code) do code = Array.from({ length: 6 }, () => CHARS[Math.floor(Math.random() * CHARS.length)]).join(''); while (db[code]); db[code] = { at: now, data: p.data }; store.setItem(KEY, JSON.stringify(db)); r = { ok: true, code, at: now, now }; }
        } else { const code = clean(p.code), x = db[code]; r = x ? { ok: true, code, data: x.data, at: x.at, now } : { ok: false, field: 'nocode', now, error: '找不到這個續玩碼，請再看一次有沒有打錯。太久沒玩的存檔會被清除。' }; }
      }
      if (wait) await new Promise(f => setTimeout(f, wait));
      if (!r) throw new Error('offline'); return r;
    };
    me.fail = false; return me;
  }
  /* 真的雲端。p 是 { op:'save'｜'load'｜'atlas', … }；連不上、太久沒回應、回應看不懂都會丟出錯誤，由畫面說「網路好像不通」。
     存檔加 keepalive，關掉網頁時也送得完；瀏覽器規定這種的不能超過 64 KB，超過就照一般的送 */
  function makeRemote(url, opt = {}) {
    const go = opt.fetch || ((u, o) => fetch(u, o)), wait = opt.wait || 45000;
    return async p => {
      if (!url) throw new Error('offline');
      const body = JSON.stringify({ tool: 'guppy', ...p }), stop = new AbortController(), timer = setTimeout(() => stop.abort(), wait);
      try {
        const r = await go(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body, signal: stop.signal, keepalive: (p.op === 'save' || p.op === 'up') && new TextEncoder().encode(body).length < 60000 }), j = await r.json();
        if (!j || typeof j.ok !== 'boolean' || j.ok && (p.op === 'save' || p.op === 'load') && !Number.isFinite(j.now)) throw new Error('bad reply'); return j;
      } finally { clearTimeout(timer); }
    };
  }
  const api = { KEEP, LIMIT, DAY, CODE, thin, trim, pack, unpack, clean, show, until, makeCloud, makeRemote };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SAVE = api;
})(typeof window !== 'undefined' ? window : globalThis);
