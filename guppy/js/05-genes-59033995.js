/* 每條魚自己的樣子：大小、深淺、體質（瀏覽器、Node 共用）。規則和依據看 ../../選育規則.md
 *
 * 魚的基因是一段字：'品種的基因;自己的樣子'，前半段看 breeds.js。後半段每個字是一個數字：
 *   14 項特徵 × 3 組 × 2 份＝84 個字，再加體質 3 個字、尾巴斑點 1 個、媽媽那邊的品種 1 個（只由媽媽傳）、斑點位置 2 個。
 * 小魚每一組從爸爸、媽媽各拿一份，特徵＝6 份的平均。一直挑同一個方向，後代就會往那個方向走。
 * fish(基因) 會把兩半合在一起：例如莫斯科一定是深藍色，但每條的深淺不一樣。 */
(root => {
  'use strict';
  const B = typeof module !== 'undefined' && module.exports ? require('./breeds.js') : root.BREEDS;
  const Q = { len: '尾巴長短', wide: '尾巴張開', mid: '尾巴中間長短', cut: '尾巴裂開', dors: '背鰭大小', belly: '腹鰭大小', tY: '尾巴黃色', tR: '尾巴紅色', tB: '尾巴藍色', bR: '身體紅色', bB: '身體藍色', dark: '身體黑色', net: '身體網紋', pat: '花紋深淺' };
  const C = { gold: '金色', blue: '藍色', alb: '白子' }, COLOR = { wild: '灰綠', blue: '藍色', gold: '金色', silver: '銀白', alb: '白子', snow: '雪白' }, WEAK = { wild: 1, blue: 1.1, gold: 1.1, silver: 1.25, alb: 1.4, snow: 1.5 };
  const KEYS = Object.keys(Q), LOCI = 3, N = KEYS.length * LOCI * 2, MUT = .002, MOM = .7, NOISE = 1.05, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const rng = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }, bell = r => (r() + r() + r() + r() - 2) * 1.73;
  // 一個字代表 0～90：用看得到的符號，跳過引號和反斜線
  const CH = Array.from({ length: 92 }, (_, i) => String.fromCharCode(35 + i)).filter(c => c !== '\\').join(''), AT = Object.fromEntries([...CH].map((c, i) => [c, i])), LO = -.9, ST = 1 / 30;
  const put = v => CH[Math.round(clamp((v - LO) / ST, 0, 90))], get = c => LO + AT[c] * ST, BODY = { warm: [18, 32], span: [1.5, 7], guard: [0, 1] }, putB = (k, v) => CH[Math.round(clamp((v - BODY[k][0]) / (BODY[k][1] - BODY[k][0])) * 90)], getB = (k, c) => BODY[k][0] + AT[c] / 90 * (BODY[k][1] - BODY[k][0]);
  const TAILS = ['spots', 'none'], LINES = B.LIST.map(b => b.k), OK = new RegExp(`^[#-\\[\\]-~]{${N + 7}}$`);
  // 水族店每個品種平常的樣子；沒寫的用 ALL。body：適合的水溫、能忍受上下幾度、抵抗力
  const ALL = { len: .4, wide: .5, mid: .5, cut: .06, dors: .32, belly: .22, tY: .15, tR: .1, tB: .1, bR: .28, bB: .25, dark: .45, net: .6, pat: .6 };
  const KIND = {
    wild: { tY: .4, tR: .32, mid: .42, body: [25, 4.6, .7], d: 0 }, gold: { tY: .62, mid: .6, body: [25, 4.2, .6], d: 1 }, blue: { tB: .7, bB: .65, bR: .05, dors: .46, belly: .32, body: [24, 4.4, .6], d: 0 }, tux: { tR: .72, dark: .6, bR: .15, wide: .66, len: .46, body: [25, 4.5, .65], d: 1 },
    snake: { tY: .6, tR: .22, net: .8, len: .48, body: [25, 4.4, .6], d: 1 }, grass: { tB: .55, tY: .12, len: .5, wide: .6, body: [25, 4, .55], d: 1 }, mosaic: { tR: .62, tY: .25, len: .5, wide: .62, body: [25, 4, .55], d: 1 }, moscow: { tB: .8, bB: .85, dark: .85, bR: .02, len: .48, wide: .58, body: [24, 4, .55], d: 1 },
    red: { tR: .85, bR: .85, bB: .05, len: .44, body: [26, 3.4, .4], d: 1 }, albino: { tR: .4, tY: .3, bR: .4, body: [26, 3.2, .4], d: 1 }, ribbon: { dors: .8, belly: .8, tY: .4, tB: .2, body: [25, 3.8, .5], d: 1 }, swallow: { cut: .75, belly: .6, dors: .55, tY: .42, tR: .3, body: [25, 3.8, .5], d: 1 }
  };
  // 有這種品種基因時，樣子會被拉過去：[目標, 拉多少]
  const PULL = { moscow: { bB: [.9, .8], tB: [.85, .8], dark: [.95, .8], bR: [0, .9], tR: [0, .8], tY: [0, .8] }, red: { bR: [.92, .8], tR: [.9, .8], tY: [.1, .5], bB: [0, .8], tB: [0, .8] }, tux: { dark: [.72, .5] }, snake: { net: [.85, .6] }, grass: { pat: [.85, .6] }, mosaic: { pat: [.9, .6], wide: [.6, .3] }, ribbon: { dors: [.95, .75], belly: [1, .8] }, swallow: { cut: [.95, .8], belly: [.8, .6], dors: [.7, .5] } };
  const seedOf = r => CH[Math.floor(r() * 91)] + CH[Math.floor(r() * 91)];
  // 水族店的魚（或舊存檔的魚）：幫牠補上自己的樣子
  function fresh(k, r) {
    const p = KIND[k] || KIND.wild, sd = q => NOISE * (/bR|bB/.test(q) ? .2 : /tY|tR|tB|pat/.test(q) ? .14 : .32); let t = '';
    for (const q of KEYS) for (let i = 0; i < LOCI * 2; i++) t += put((p[q] ?? ALL[q]) + bell(r) * sd(q));
    return t + putB('warm', p.body[0] + bell(r) * .8) + putB('span', p.body[1] + bell(r) * .4) + putB('guard', p.body[2] + bell(r) * .08) + p.d + LINES.indexOf(k).toString(36) + seedOf(r);
  }
  const split = g => { const i = g.indexOf(';'); return i < 0 ? [g, ''] : [g.slice(0, i), g.slice(i + 1)]; };
  const fill = (g, r) => split(g)[1] ? g : g + ';' + fresh(B.look(g), r);
  function cross(dad, mom, r) {
    const d = split(dad)[1], m = split(mom)[1]; let t = ''; if (!d || !m) return '';
    for (let i = 0; i < N; i += 2) for (const p of [d, m]) { let c = p[i + (r() < .5 ? 0 : 1)]; if (r() < MUT) c = put(get(c) + bell(r) * 1.1); t += c; }
    const mix = (k, j, sd) => putB(k, getB(k, d[N + j]) * (1 - MOM) + getB(k, m[N + j]) * MOM + bell(r) * sd);
    return t + mix('warm', 0, .6) + mix('span', 1, .35) + mix('guard', 2, .08) + (r() < .5 ? d : m)[N + 3] + m[N + 4] + seedOf(r);
  }
  const memo = new Map();
  function fish(g) {
    let o = memo.get(g); if (o) return o; const [a, t] = split(g), r = B.read(a), v = {}, z = t || fresh(B.look(a), rng(7)), has = new Set(r.c.filter(Boolean)); if (r.n[3]) has.add('ribbon'); if (r.n[4] && r.n[5] === 2) has.add('swallow');
    KEYS.forEach((k, i) => { let s = 0; for (let j = 0; j < LOCI * 2; j++) s += get(z[i * LOCI * 2 + j]); v[k] = clamp(s / LOCI / 2); });
    for (const h of has) for (const k in PULL[h] || {}) { const [to, w] = PULL[h][k]; v[k] += (to - v[k]) * w; }
    const two = { gold: r.n[0], blue: r.n[1], alb: r.n[2], half: has.has('tux') || has.has('moscow') ? 1 : 0 }, snake = r.male && has.has('snake');
    o = { g, male: r.male, v, two, snake, tail: has.has('mosaic') ? 'mosaic' : snake ? 'lace' : has.has('grass') ? 'grass' : TAILS[+z[N + 3]] || 'none', body: { warm: getB('warm', z[N]), span: getB('span', z[N + 1]), guard: getB('guard', z[N + 2]) }, line: LINES[parseInt(z[N + 4], 36)] || 'wild', seed: AT[z[N + 5]] * 91 + AT[z[N + 6]] };
    if (memo.size > 500) memo.clear(); memo.set(g, o); return o;
  }
  const val = (o, k) => o.v[k], two = (o, k) => o.two[k], show = o => o.tail, score = (o, k) => 1 + Math.round(o.v[k] * 9), black = o => o.two.half > 0 && o.two.alb < 2;
  const look = o => o.two.alb === 2 ? o.two.blue === 2 ? 'snow' : 'alb' : o.two.gold === 2 ? o.two.blue === 2 ? 'silver' : 'gold' : o.two.blue === 2 ? 'blue' : 'wild';
  const coat = o => COLOR[look(o)] + (black(o) ? '半黑' : '') + (o.snake ? '蛇紋' : ''), hides = o => Object.keys(C).filter(k => o.two[k] === 1 || k === 'gold' && o.two.gold === 2 && o.two.alb === 2).map(k => C[k]);      // hides：看不出來、但會傳給小魚的顏色
  // 舒服的水溫（母魚多忍 0.5 度）；frail：比較容易生病的程度，1 是平常。near：近親程度
  const range = o => { const s = o.body.span + (o.male ? 0 : .5); return [o.body.warm - s, o.body.warm + s]; }, frail = (o, near = 0) => WEAK[look(o)] * (1.7 - 1.15 * o.body.guard) * (1 + 2 * near);
  // 一胎長得有多像，0～100。有些顏色只傳給兒子，所以公的和公的比、母的和母的比
  function alike(all) { const g = [true, false].map(m => all.filter(o => o.male === m)).filter(l => l.length > 1); return g.length ? Math.round(g.reduce((a, l) => a + alike1(l) * l.length, 0) / g.reduce((a, l) => a + l.length, 0)) : 0; }
  function alike1(l) {
    let s = 0; const seen = KEYS.filter(k => k !== 'dark' && k !== 'net'); for (const k of seen) { const v = l.map(o => o.v[k]), m = v.reduce((a, b) => a + b) / v.length; s += Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length); }
    const most = f => { const o = {}; for (const g of l) o[f(g)] = (o[f(g)] || 0) + 1; return Math.max(...Object.values(o)) / l.length; }, same = (most(o => look(o) + (o.two.half > 0)) + most(show)) / 2; return Math.round(100 * clamp(1 - s / seen.length / .12) * .7 + 30 * clamp((same - .4) / .6));
  }
  // 看起來是不是同一種；一群裡有三成以上這樣，就算同一個品種
  const twin = (a, b) => look(a) === look(b) && show(a) === show(b) && KEYS.reduce((s, k) => s + Math.abs(a.v[k] - b.v[k]), 0) / KEYS.length * 9 < .8, breedOf = (kids, [m, f]) => kids.filter(x => twin(x.male ? m : f, x)).length >= Math.max(1, kids.length * .3);
  const api = { Q, C, COLOR, WEAK, KEYS, OK, fresh, fill, cross, split, fish, val, two, show, score, black, look, coat, hides, range, frail, alike, twin, breedOf, rng, clamp };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.GENES = api;
})(typeof window !== 'undefined' ? window : globalThis);
