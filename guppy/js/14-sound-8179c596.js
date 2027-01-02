/* 聲音：全部用程式算出來，沒有音檔，所以離線也能播、沒有授權問題。
 * 風格：潛水艇和黃銅。敲金屬、敲玻璃、船鐘、氣泡。瀏覽器、Node 共用（Node 用來輸出檢查）。
 *   SOUND.make(名字, 第幾個版本) → 波形；SOUND.LIST 名字 → {db 音量, n 版本數, gap 幾秒內不重複, why 為什麼要有這個聲音}
 *   SOUND.player({ off }) → { play, air, mute, off, log }；瀏覽器規定要先按過畫面才能出聲，所以第一次按的時候才打開 */
(root => {
  const SR = 32000, TAU = Math.PI * 2;
  let seed = 1; const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }, rr = (a, b) => a + rnd() * (b - a);
  const buf = d => new Float32Array(Math.round(d * SR)), add = (o, x, at = 0, v = 1, wrap) => { const i0 = Math.round(at * SR); for (let i = 0; i < x.length; i++) { let j = i0 + i; if (j >= o.length) { if (!wrap) break; j %= o.length; } o[j] += x[i] * v; } return o; };
  const norm = (x, p = .9) => { let m = 1e-9; for (const v of x) m = Math.max(m, Math.abs(v)); return x.map(v => v * p / m); };
  const fade = (x, a = .001, r = .02) => { const A = Math.max(1, a * SR), Z = Math.max(1, r * SR), n = x.length; for (let i = 0; i < n; i++) x[i] *= Math.min(1, i / A, (n - 1 - i) / Z); return x; };
  // 濾波器；freq 可以是會變的函式
  const filt = (x, type, freq, q = .7) => { const o = new Float32Array(x.length); let x1 = 0, x2 = 0, y1 = 0, y2 = 0, b0, b1, b2, a1, a2; for (let i = 0; i < x.length; i++) { if (i % 64 === 0) { const w = TAU * Math.min(SR * .45, typeof freq === 'function' ? freq(i / SR) : freq) / SR, c = Math.cos(w), al = Math.sin(w) / (2 * q), a0 = 1 + al; if (type === 'lp') { b1 = (1 - c) / a0; b0 = b2 = b1 / 2; } else if (type === 'hp') { b1 = -(1 + c) / a0; b0 = b2 = -b1 / 2; } else { b0 = al / a0; b1 = 0; b2 = -b0; } a1 = -2 * c / a0; a2 = (1 - al) / a0; } const y = b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x[i]; y2 = y1; y1 = y; o[i] = y; } return o; };
  const noise = d => buf(d).map(() => rnd() * 2 - 1);
  const room = (x, v = .2) => { const o = buf(x.length / SR + .22); add(o, x); for (const [t, g] of [[.023, .5], [.041, .42], [.067, .32], [.103, .22], [.149, .13]]) add(o, filt(x, 'lp', 3500), t, v * g); return o; };

  // 敲硬的東西：幾個會慢慢消失的音。[各音的比例, 1000 Hz 的餘音秒數, 高音消失得多快, 各音的音量]
  const STUFF = { metal: [[1, 1.52, 2.27, 2.76, 3.42, 4.31, 5.4], 1.1, .7], glass: [[1, 2.32, 4.25, 6.63], .5, .6], wood: [[1, 2.777, 7.378], .05, .8], bar: [[1, 2.01, 3.9], 1.3, .8, [1, .22, .1]], bell: [[.5, 1, 1.183, 1.506, 2, 2.514, 3.011, 4.166], 3.2, .55, [.25, .5, .4, .3, 1, .6, .7, .4]] };
  function strike(kind, f, { vel = .8, ring = 1, d } = {}) {
    const [ratio, base, damp, amp] = STUFF[kind], ts = ratio.map(k => ring * base * (1000 / (f * k)) ** damp), o = buf(d || Math.min(2.6, Math.max(...ts) * 1.05)), cut = 900 * 2 ** (4 * (.5 + .5 * vel));
    ratio.forEach((k, i) => { const fr = f * k * (amp ? 1 : 1 + rr(-.004, .004)); if (fr > SR * .45) return; const a = (amp ? amp[i] : (i + 1) ** -.6) / Math.sqrt(1 + (fr / cut) ** 4), p = rr(0, .6), dec = -6.9 / (ts[i] * SR), w = TAU * fr / SR; for (let n = 0; n < o.length; n++) o[n] += a * Math.sin(w * n + p) * Math.exp(dec * n); });
    const tap = filt(noise(.012), 'lp', cut); for (let n = 0; n < tap.length; n++) tap[n] *= Math.exp(-n / SR * 500); add(o, norm(tap, .22)); return fade(norm(o, .9 * (.4 + .6 * vel)), .0008, .03);
  }
  // 一顆氣泡：越小越高（頻率＝3 ÷ 半徑），快到水面時音會往上翹
  function bubble(r, rise = .1) { const f = 3 / r, dec = Math.PI * f * (Math.sqrt(2.25e-7 * f) + .0139), o = buf(Math.min(.35, 6 / dec)); for (let n = 0; n < o.length; n++) { const t = n / SR; o[n] = Math.sin(TAU * f * (t + rise * dec * t * t / 2)) * Math.exp(-dec * t); } return fade(o, .0004, .002); }
  // 一群氣泡。size：這一刻的 [最小, 最大] 半徑；level：這一刻多大聲。wrap：接成一圈，聽不出接縫
  function bubbles(d, rate, size, level = () => 1, wrap) { const o = buf(d), n = Math.round(rate * d); for (let i = 0; i < n; i++) { const at = rnd() * d, [a, b] = size(at / d), e = -1, r = (a ** e + rnd() * (b ** e - a ** e)) ** (1 / e); add(o, bubble(r), at, (r / b) ** .8 * rr(.3, 1) * level(at), wrap); } return o; }
  const pop = (f, up = 14, k = 38, d = .1) => { const o = buf(d); let p = 0; for (let n = 0; n < o.length; n++) { const t = n / SR; p += TAU * f * 2 ** (t * up) / SR; o[n] = Math.sin(p) * Math.exp(-k * t); } return fade(norm(o), .002, .012); };
  const drip = (f, v = 1) => { const o = buf(.3), t1 = filt(noise(.012), 'hp', 2500); for (let n = 0; n < t1.length; n++) t1[n] *= Math.exp(-n / SR * 500); add(o, norm(t1), 0, .1); const b = buf(.2); let p = 0; for (let n = 0; n < b.length; n++) { const t = n / SR; p += TAU * f * (1 + .9 * (1 - Math.exp(-t * 28))) / SR; b[n] = Math.sin(p) * Math.exp(-t * 30) * Math.min(1, t * 400); } add(o, b, .02); return norm(room(o, .25), .9 * v); };
  const ping = (f, d = .9) => { const o = buf(d); for (let n = 0; n < o.length; n++) { const t = n / SR; o[n] = (Math.sin(TAU * f * t) + .16 * Math.sin(TAU * f * 2 * t) * Math.exp(-t * 8)) * Math.min(1, t / .012) * Math.exp(-t * 6.5); } const e = buf(d + .5); add(e, o); add(e, filt(o, 'lp', f * 1.1), .26, .24); return fade(norm(e), .001, .08); };
  const wobble = (d, per) => { const n = Math.ceil(d * per), k = Array.from({ length: n }, () => .35 + rnd() * rnd() * 1.6); return at => { const x = at / d * n, i = Math.floor(x), f = x - i; return k[i % n] * (1 - f) + k[(i + 1) % n] * f; }; };      // 忽大忽小，頭尾接得起來
  const row = (d, ...l) => { const o = buf(d); for (const [t, x, v] of l) add(o, x, t, v); return fade(norm(o), .0008, .06); };

  const LIST = {
    tick: { db: -38, n: 3, gap: .15, why: '按鈕有反應：一顆很小的氣泡，幾乎只是碰到水', f: i => fade(norm(bubble(.0025 + i * .0002)), .004, .012) },
    hatch: { db: -31, n: 2, gap: .4, why: '拿相機靠近魚缸：咕嘟一下，像潛進水裡', f: i => row(.5, [0, bubble(.0042 - i * .0003), .7], [.09, bubble(.0056)], [.18, bubble(.0038), .45]) },
    coin: { db: -30, n: 2, gap: .2, why: '花錢：一枚硬幣，輕輕放下', f: i => row(.45, [0, strike('metal', 988 - i * 40, { vel: .3, ring: .25 })]) },
    cash: { db: -29, n: 3, gap: .2, why: '收錢：三枚硬幣，音往上', f: () => row(.7, ...[0, 1, 2].map(k => [k * .1 + rr(0, .015), strike('metal', [988, 1175, 1480][k] * rr(.99, 1.01), { ring: k > 1 ? .35 : .2, vel: .3 + k * .05 }), .6 + k * .2])) },
    feed: { db: -28, n: 4, gap: .3, why: '飼料一顆一顆掉在水面', f: () => { const o = buf(1.1), n = 22; for (let k = 0; k < n; k++) add(o, rnd() < .5 ? bubble(rr(.0009, .0022)) : drip(rr(900, 1700), .5), rnd() ** 1.5 * .8, rr(.3, 1)); return fade(norm(o), .001, .05); } },
    pour: { db: -25, n: 2, gap: .5, why: '加水：越滿，水聲越高', f: () => { const d = 1.9, b = norm(bubbles(d, 190, k => [.0022 - k * .001, .009 - k * .0045], wobble(d, 7))), w = filt(filt(noise(d), 'bp', t => 420 + 620 * t / d, .8), 'lp', 2600), v = wobble(d, 9); for (let n = 0; n < w.length; n++) w[n] *= .5 + .5 * v(n / SR); return fade(norm(add(b, norm(w), 0, .3)), .12, .35); } },
    siphon: { db: -25, n: 2, gap: .5, why: '虹吸管咕嚕咕嚕', f: () => { const d = 1.5, g = t => Math.max(0, Math.sin(TAU * (5 * t + 1.6 * t * t))) ** 2; return fade(norm(add(norm(bubbles(d, 110, k => [.0035 - k * .0012, .0105 - k * .004], t => .15 + g(t))), norm(filt(noise(d), 'bp', t => 500 + 500 * t, 1.2)).map((v, n) => v * g(n / SR)), 0, .18)), .05, .2); } },
    glass: { db: -31, n: 2, gap: .3, why: '拿起試管', f: i => row(.35, [0, strike('glass', 1750 + i * 100, { vel: .3, ring: 1.2 })]) },
    drip: { db: -26, n: 3, gap: .15, why: '一滴水：做完測水、放好小東西', f: i => drip([620, 720, 540][i]) },
    place: { db: -25, n: 2, gap: .2, why: '東西放進魚缸', f: i => row(.5, [0, drip(430 + i * 50)], [.09, strike('wood', 520, { ring: 1.6 }), .5]) },
    pop: { db: -26, n: 6, gap: .05, why: '母魚每生出一隻小魚就「啵」一聲，可以用耳朵數', f: i => pop([520, 590, 470, 660, 550, 620][i]) },
    gulp: { db: -25, n: 2, gap: .2, why: '小魚被吞下去，提醒學生看魚缸', f: i => row(.4, [0, pop(900 + i * 50, -6, 20, .16)], [.13, pop(560, -3, 20, .16), .8], [.24, bubble(.003), .4]) },
    ping: { db: -32, n: 1, gap: 4, why: '聲納「叮」：有新消息', f: () => ping(988, .7) },
    warn: { db: -27, n: 1, gap: 3, why: '聲納往下兩聲：魚缸有狀況', f: () => row(1.7, [0, ping(880, .5)], [.24, ping(659, .9)]) },
    card: { db: -25, n: 1, gap: .5, why: '發現卡：三聲往上的銅鐘', f: () => row(1.7, [0, strike('bar', 784, { vel: .5, ring: .8 }), .7], [.13, strike('bar', 1047, { vel: .5, ring: .8 }), .8], [.26, strike('bar', 1319, { vel: .6, ring: .8 })], [.26, strike('bar', 659, { vel: .5, ring: .8 }), .4]) },
    soft: { db: -28, n: 1, gap: .5, why: '不順利的發現卡：兩聲往下的低音，不慶祝', f: () => row(1.6, [0, strike('bar', 659, { vel: .3, ring: .8 }), .8], [.28, strike('bar', 523, { vel: .3, ring: .8 })]) },
    name: { db: -25, n: 1, gap: .3, why: '取好名字', f: () => row(1.2, [0, strike('bar', 1047, { vel: .6, ring: .7 }), .8], [.12, strike('bar', 1568, { vel: .6, ring: .8 })]) },
    bell: { db: -29, n: 1, gap: .5, why: '船鐘：開始養、存好了', f: () => strike('bell', 523, { vel: .35, ring: .6, d: 1.6 }) },
    tock: { db: -41, n: 2, gap: .5, why: '看房間的時候，牆上的掛鐘會走', f: i => strike('wood', i ? 1150 : 1300, { vel: .3, ring: 1.5, d: .09 }) },
    // 魚缸的背景聲：水妖精一直冒泡。8 秒一圈
    air: { db: -38, n: 1, gap: 0, loop: true, why: '水妖精在打氣；暫停就停，拿相機靠近就變清楚', f: () => { const d = 8; return norm(bubbles(d, 75, () => [.0016, .0062], wobble(d, 5), true)); } },
  };
  // 音量：看最大聲的那 0.05 秒，調到表上寫的 db
  const level = (x, db) => { const h = Math.round(.05 * SR); let m = 1e-9; for (let i = 0; i < x.length; i += h >> 1) { let e = 0; const z = Math.min(x.length, i + h); for (let j = i; j < z; j++) e += x[j] * x[j]; m = Math.max(m, e / h); } return x.map(v => v * 10 ** (db / 20) / Math.sqrt(m)); };
  const make = (k, i = 0) => { seed = [...k].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7) + i * 977; return level(LIST[k].f(i), LIST[k].db); };

  const LOUD = 1.7;                                                // 整個遊戲的音量。老師說：不要太吵
  function player({ off = false } = {}) {
    const AC = root.AudioContext || root.webkitAudioContext, made = {}, at = {}, last = {}, log = []; let count = 0, ctx = null, out = null, air = null, want = [0, 0, 0], live = 0;
    const wave = (k, i) => made[k + i] || (made[k + i] = make(k, i)), clip = (k, i) => { const w = wave(k, i); if (!(w instanceof Float32Array)) return w; const b = ctx.createBuffer(1, w.length, SR); b.copyToChannel(w, 0); return made[k + i] = b; };
    function wake() {                                              // 在「按下去」的那一刻呼叫，瀏覽器才准出聲
      if (off || !AC) return; if (!ctx) { try { ctx = new AC(); } catch (e) { return; } out = ctx.createGain(); out.gain.value = LOUD; const c = ctx.createDynamicsCompressor(); c.threshold.value = -12; c.ratio.value = 6; c.attack.value = .003; c.release.value = .2; out.connect(c).connect(ctx.destination); }
      if (ctx.state !== 'running') ctx.resume().catch(() => {}); hum();
    }
    function play(k, { vol = 1, x = 0 } = {}) {                    // x：左右，-1～1
      const c = LIST[k], now = performance.now() / 1000; if (!c || now - (at[k] ?? -9) < c.gap) return false; at[k] = now; count++; log.push(k); if (log.length > 60) log.shift(); if (off || !ctx || root.document.hidden || live > 7) return false;
      let i = Math.floor(Math.random() * c.n); if (c.n > 1 && i === last[k]) i = (i + 1) % c.n; last[k] = i; const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = clip(k, i); if (c.n > 1) s.playbackRate.value = 1 + (Math.random() - .5) * .05; g.gain.value = vol; let e = s.connect(g); if (x && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = Math.max(-.7, Math.min(.7, x)); e = e.connect(p); } e.connect(out); live++; s.onended = () => { live--; g.disconnect(); }; s.start(); return true;
    }
    function hum() {
      if (!ctx || off) return; const [n, near] = want, t = ctx.currentTime;
      if (!air) { if (!n) return; const f = ctx.createBiquadFilter(), g = ctx.createGain(), two = ctx.createGain(); f.type = 'lowpass'; f.frequency.value = 1500; g.gain.value = 0; two.gain.value = 0; for (const [o, start, rate] of [[f, 0, 1], [two, 3.7, 1.13]]) { const s = ctx.createBufferSource(); s.buffer = clip('air', 0); s.loop = true; s.playbackRate.value = rate; s.connect(o); s.start(0, start); } two.connect(f); f.connect(g).connect(out); air = { f, g, two }; }
      air.g.gain.setTargetAtTime(n ? near ? 2.2 : 1 : 0, t, n ? .3 : .12); air.f.frequency.setTargetAtTime(near ? 5200 : 1500, t, .25); air.two.gain.setTargetAtTime(n > 1 ? .9 : 0, t, .3);
    }
    root.document?.addEventListener('visibilitychange', () => { if (!ctx) return; if (root.document.hidden) ctx.suspend(); else if (!off) ctx.resume().catch(() => {}); });
    return {
      wake, play, log, get off() { return off; }, get count() { return count; }, get state() { return ctx ? ctx.state : 'none'; }, get ctx() { return ctx; }, get out() { return out; }, get want() { return want; },
      air(n, near) { if (want[0] === n && want[1] === near) return; want = [n, near]; hum(); },                      // n：幾個水妖精在打氣（0＝停），near：拿相機靠近
      mute(v) { off = v; if (v) { if (ctx) { out.gain.setTargetAtTime(0, ctx.currentTime, .02); setTimeout(() => { if (off) ctx.suspend(); }, 150); } } else { wake(); if (ctx) { out.gain.cancelScheduledValues(0); out.gain.setTargetAtTime(LOUD, ctx.currentTime, .03); } } },
      warm() { const l = Object.keys(LIST).flatMap(k => Array.from({ length: LIST[k].n }, (_, i) => [k, i])); const go = () => { const j = l.shift(); if (!j) return; wave(...j); setTimeout(go, 60); }; setTimeout(go, 800); }      // 有空的時候先算好，第一次播才不會卡
    };
  }
  const api = { SR, LIST, make, player };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SOUND = api;
})(typeof window !== 'undefined' ? window : globalThis);
