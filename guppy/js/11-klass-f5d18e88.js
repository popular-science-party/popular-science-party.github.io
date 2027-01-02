/* 課堂：用老師的 6 位數課堂碼加入，填班級、小組、座號（不收姓名），把「課堂 60 天」最高的一次成績送給老師
 * 只有網站版用得到。邏輯和畫面分開，Node 也能測：node test/check-score.js
 * 送出的時機：養的時候最多大約每分鐘一次，養完一輪馬上送，離開網頁前再送一次；沒送成功會自動再試 */
(function (root) {
  'use strict';
  const C = typeof module !== 'undefined' && module.exports ? require('./score.js') : root.SCORE;
  const KEY = 'guppy-class', GAP = 6e4, AGAIN = 3e4, PIN = /^\d{6}$/, CLS = /^[0-9A-Za-z一-鿿-]{1,12}$/;
  const GONE = /^(ended|pin|tool)$/;                                 // 課堂結束、沒有這堂課、不是這個教具的課堂
  const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), x => (x % 36).toString(36)).join('');
  const blank = pin => ({ pin, cls: '', grp: 0, seat: 0, id: newId(), best: null, runs: 0, sent: '' });
  // 哪一格沒填好，回傳那一格和說明
  function wrong(v) {
    const g = Number(v.grp), n = Number(v.seat), c = String(v.cls || '').trim();
    if (!CLS.test(c)) return ['cls', c ? '班級只能用數字、英文或中文。' : '還沒填班級。'];
    if (!Number.isInteger(g) || g < 1 || g > 20) return ['grp', '小組要填 1～20。'];
    if (!Number.isInteger(n) || n < 1 || n > 60) return ['seat', '座號要填 1～60。'];
    return null;
  }
  // remote：連到 Code.gs；get、put：存在這台裝置；changed：狀態變了，重畫畫面
  function make({ remote, get, put, changed = () => {}, now = Date.now, later = setTimeout }) {
    let k = get(KEY), info = null, last = -1e9, busy = false, err = '', said = '', timer = 0;
    if (!k || !PIN.test(k.pin) || !/^[a-z0-9]{8,32}$/.test(k.id)) k = null;
    const keep = () => put(KEY, k), ready = () => !!k && !wrong(k), body = () => ({ ...k.best, runs: k.runs, cls: k.cls, grp: k.grp, seat: k.seat }), key = () => JSON.stringify(body());
    const drop = why => { k = info = null; said = why || ''; err = ''; clearTimeout(timer); timer = 0; put(KEY, null); changed(); };
    const wait = ms => { clearTimeout(timer); timer = later(() => { timer = 0; flush(); }, ms); };
    async function flush() {
      if (busy || !ready() || !k.best || k.sent === key()) return; const me = k, sent = key(); busy = true; last = now(); changed();
      try {
        const r = await remote({ op: 'up', pin: k.pin, items: [{ op: 'set', id: k.id, ...body() }] });
        if (me === k) { if (r.ok && r.added + r.updated > 0) { k.sent = sent; err = ''; keep(); } else if (GONE.test(r.code)) { busy = false; return drop(r.error); } else { err = r.error || '成績送不出去，請告訴老師。'; if (!r.ok) wait(AGAIN); } }
      } catch (e) { if (me === k) { err = '網路好像不通，等一下會自動再送。'; wait(AGAIN); } }
      busy = false; if (me !== k || !err && ready() && k.best && k.sent !== key() && !timer) wait(me !== k ? 0 : GAP); changed();
    }
    return {
      get on() { return !!k; }, get ready() { return ready(); }, get me() { return k; }, get info() { return info; }, get said() { return said; },
      get state() { return !ready() || !k.best ? '' : busy ? 'busy' : err ? 'err' : k.sent === key() ? 'ok' : 'wait'; }, get err() { return err; }, wrong,
      // 加入課堂。回傳 { ok } 或 { ok:false, error, code }；沒有網路會丟出錯誤
      async join(pin) { const r = await remote({ op: 'join', pin }); if (r.ok) { if (!k || k.pin !== pin) { flush(); k = blank(pin); } info = { label: r.label || '', teacher: r.teacher || '', pass: r.pass }; said = ''; keep(); changed(); } return r; },
      // 打開網頁時，確認上次的課堂還在不在。沒有網路就先留著
      async check() { if (!k) return; const pin = k.pin; try { const r = await this.join(pin); if (!r.ok && GONE.test(r.code)) drop(r.error); else flush(); } catch (e) { /* 沒有網路 */ } },
      who(v) { const w = wrong(v); if (w) return w; Object.assign(k, { cls: String(v.cls).trim(), grp: Number(v.grp), seat: Number(v.seat) }); keep(); changed(); flush(); return null; },
      swap() { flush(); const p = k.pin; k = blank(p); err = ''; clearTimeout(timer); timer = 0; keep(); changed(); },      // 換人玩：新的編號，不會蓋掉上一位
      leave() { flush(); drop(); },
      // 遊戲進行中一直呼叫；done：養完一輪。回傳這一輪有沒有比以前高
      touch(run, done) { if (!k) return false; const was = k.best; k.best = C.better(run, was); if (done) k.runs++; const up = k.best !== was; if (up || done) keep(); if (done) wait(Math.random() * 2000); else if (up && ready() && !timer && !busy) wait(Math.max(0, last + GAP * (.8 + Math.random() * .4) - now())); return up; },
      flush
    };
  }
  const api = { make, wrong, PIN, KEY };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.KLASS = api;
})(typeof window !== 'undefined' ? window : globalThis);
