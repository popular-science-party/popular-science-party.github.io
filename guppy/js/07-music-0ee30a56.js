/* 背景音樂：7 首輕音樂，4 首本來就有，3 首要在商店買（sell）。曲子是請 Gemini 做的，提示詞和原檔在 ../配樂。
 *   MUSIC.SONGS 代號 → { n 曲名, does 是什麼樣的曲子, price 價錢（沒有＝免費）}；瀏覽器、Node 共用
 *   MUSIC.player({ snd, files, own, saved, save }) → { start, stop, pick, vol, … }。files：代號 → base64 或網址
 * 一首放完會安靜一下再放下一首，不會從頭響到尾。整首解開後大約 30 MB，所以一次只留一首在記憶體裡 */
(root => {
  const SONGS = {
    dawn: { n: '晨光水草', tag: '清新的早上', does: '吉他和木琴，像早上的光照進魚缸。' }, sway: { n: '搖啊搖的尾巴', tag: '慢慢搖', does: '三拍子的豎琴和單簧管，慢慢搖。' },
    log: { n: '潛水艇日誌', tag: '輕鬆爵士', does: '鐵琴和低音提琴，輕鬆的爵士。' }, lamp: { n: '夜裡的小燈', tag: '安靜的晚上', does: '鋼琴和鋼片琴，安靜的晚上。' },
    brass: { n: '黃銅音樂盒', tag: '叮叮咚咚', does: '轉緊發條，叮叮咚咚的音樂盒。', price: 30 }, steel: { n: '千里達午後', tag: '熱帶鋼鼓', does: '鋼鼓。孔雀魚和鋼鼓的老家，都有千里達這座島。', price: 45 },
    pixel: { n: '像素小魚缸', tag: '老遊戲機', does: '像以前的遊戲機，輕快又可愛。', price: 60 }
  };
  const FREE = Object.keys(SONGS).filter(k => !SONGS[k].price), SHOP = Object.keys(SONGS).filter(k => SONGS[k].price), ALL = Object.keys(SONGS), VOL = { off: 0, low: .24, mid: .48 }, REST = 14, TRY = 15;      // REST：兩首中間安靜幾秒；TRY：試聽幾秒

  function player({ snd, files = {}, own = () => false, saved = () => null, save = () => {} }) {
    const old = (() => { try { return JSON.parse(saved()) || {}; } catch (e) { return {}; } })(), mine = k => !!SONGS[k] && (!SONGS[k].price || !!own(k));
    let vol = old.vol in VOL ? old.vol : 'low', want = SONGS[old.pick] ? old.pick : 'all', on = false, src = null, gain = null, now = '', trying = false, job = 0, timer = 0, left = [], have = ['', null], told = () => {};
    const keep = () => save(JSON.stringify({ vol, pick: want })), tell = () => told();
    async function bytes(k) { const f = files[k]; if (!f) throw new Error('沒有這首'); if (/\.m4a$/.test(f)) { const r = await fetch(f); if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); } const t = atob(f), b = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) b[i] = t.charCodeAt(i); return b.buffer; }
    async function clip(k) { if (have[0] !== k) { const b = await bytes(k), a = await new Promise((y, n) => { const p = snd.ctx.decodeAudioData(b, y, n); if (p && p.catch) p.catch(n); }); have = [k, a]; } return have[1]; }
    function hush(t = .6) { clearTimeout(timer); timer = 0; job++; if (src) { const s = src, g = gain, c = snd.ctx; src = gain = null; s.onended = null; g.gain.cancelScheduledValues(0); g.gain.setTargetAtTime(0, c.currentTime, t / 4); setTimeout(() => { try { s.stop(); } catch (e) { /* 已經停了 */ } g.disconnect(); }, t * 1000 + 100); } now = ''; trying = false; }
    const next = () => { if (want !== 'all' && mine(want)) return want; left = left.filter(mine); if (!left.length) { left = ALL.filter(k => mine(k) && files[k]); for (let i = left.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [left[i], left[j]] = [left[j], left[i]]; } if (left.length > 1 && left[0] === next.last) left.push(left.shift()); } return left.shift(); };
    const ready = () => on && !snd.off && snd.ctx && VOL[vol] > 0;
    async function play(k, secs) {
      hush(.4); const me = job; now = k; trying = !!secs; tell(); let b = null; try { b = await clip(k); } catch (e) { if (me === job) { now = ''; trying = false; tell(); if (!secs) timer = setTimeout(go, 20000); } return false; }      // 讀不到就過一會兒換下一首，遊戲照常
      if (me !== job) return false; const c = snd.ctx, t = c.currentTime; src = c.createBufferSource(); gain = c.createGain(); src.buffer = b; const v = VOL[vol] || VOL.low; gain.gain.setValueAtTime(0, t); gain.gain.linearRampToValueAtTime(v, t + .8); src.connect(gain).connect(snd.out); next.last = k;
      src.onended = () => { if (me !== job) return; src = gain = null; now = ''; trying = false; tell(); timer = setTimeout(go, secs ? 1500 : REST * 1000); };
      if (secs) { gain.gain.setValueAtTime(v, t + secs - 1.2); gain.gain.linearRampToValueAtTime(0, t + secs); src.start(t, 0); src.stop(t + secs); } else src.start(t); return true;
    }
    function go() { clearTimeout(timer); timer = 0; if (ready() && !src && !now) play(next()); }
    return {
      SONGS, mine, get now() { return now; }, get trying() { return trying; }, get vol() { return vol; }, get want() { return mine(want) ? want : 'all'; }, get on() { return on; }, get src() { return src; }, get gain() { return gain; },
      onchange(f) { told = f; }, poke() { if (!timer && !now) go(); },                        // 第一次按畫面、瀏覽器准出聲以後叫
      get files() { return files; },
      start() { on = true; go(); }, stop() { on = false; hush(1); tell(); },                       // 進魚缸開始放，離開就停
      sync() { if (!ready()) { if (now && !trying || snd.off) hush(.3); } else go(); tell(); },      // 靜音、打開聲音之後叫一次
      pick(k) { if (k !== 'all' && !mine(k)) return false; want = k; left = []; if (vol === 'off') vol = 'low'; keep(); if (k !== 'all' && now === k && !trying) { tell(); return true; } hush(.4); go(); tell(); return true; },
      setVol(v) { if (!(v in VOL)) return; vol = v; keep(); if (v === 'off') hush(.4); else if (gain) { const g = gain.gain; g.cancelScheduledValues(0); g.setTargetAtTime(VOL[v], snd.ctx.currentTime, .1); } else go(); tell(); },
      listen(k) { if (!SONGS[k] || snd.off || !snd.ctx) return false; if (now === k && trying) { hush(.3); timer = setTimeout(go, 1500); tell(); return false; } play(k, TRY); return true; }
    };
  }
  const api = { SONGS, FREE, SHOP, VOL, REST, TRY, player };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.MUSIC = api;
})(typeof window !== 'undefined' ? window : globalThis);
