/* 課堂 60 天的評分（瀏覽器、Node 共用）。後台 Code.gs 的 cleanGuppy_() 用一樣的算法重算，改一邊要改另一邊
 * 觀察發現 60 分：10 種發現卡裡任意 6 種就滿分，一種 10 分。有 4 種是壞狀況，所以不要求全部
 * 照顧環境 40 分：60 天裡，環境合適的天數比例。一天裡有超過一半的時間水太髒、魚很餓或太擠，那天就不算（見 rules.js 的 tally）
 * 錢、賣魚、活了幾隻、配種都不算分 */
(function (root) {
  'use strict';
  const GOAL = 6, DAYS = 60, MAX = [60, 40];
  const calc = r => { const a = Math.min(GOAL, r.cards.length) * 10, b = Math.round(r.good / DAYS * MAX[1]); return { a, b, total: a + b }; };
  // 從魚缸的狀態取出要評分的資料。只有課堂 60 天有 env
  const LOST = ['eaten', 'water', 'hungry', 'heat', 'crowd', 'ill', 'old'];
  function read(s) {
    const e = s.env, why = LOST.reduce((a, k) => (s.lost[k] || 0) > (s.lost[a] || 0) ? k : a, '');
    return { cards: Object.keys(s.cards), days: e.days, good: e.good, bad: [e.dirty, e.hungry, e.crowd], born: s.born, why };
  }
  const better = (a, b) => !b || calc(a).total > calc(b).total || calc(a).total === calc(b).total && a.days > b.days ? a : b;
  const api = { GOAL, DAYS, MAX, calc, read, better };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SCORE = api;
})(typeof window !== 'undefined' ? window : globalThis);
