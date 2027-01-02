/* 12 種孔雀魚：文字、價錢、遺傳（瀏覽器、Node 共用）。來源和可信度寫在 ../../品系資料.md
 *
 * 一隻魚的基因寫成一小段字，例如 'm110000,,snake'：
 *   第 1 個字：m 公、f 母。接著 6 個數字（0、1、2＝帶有幾份）：金 藍 白子 緞帶 燕尾甲 燕尾乙。
 *   逗號後面是兩條性染色體上的花紋：公魚是「媽媽給的 X, 爸爸給的 Y」，母魚是兩條 X。
 * 後面可以再接分號和「自己的樣子」（genes.js），這份檔案不管那一段。
 * 簡化：一條性染色體只放一種花紋；同時有兩種特徵時，只畫最明顯的一種。
 */
(function (root) {
  'use strict';
  // fam：爸爸、媽媽、兩種小魚。pay：賣一隻的價錢（自己設計的，不是市價）；buy：買什麼、幾元
  const LIST = [
    { k: 'wild', n: '原色', pay: 3, look: ['身體灰綠色', '公魚有橘色、黑色的斑點'], mom: '灰灰的，沒有斑點', get: '一開始就有', care: '身體強壯，適合第一次養', fam: [['wild-m', '原色'], ['wild-f', '原色'], ['wild-m', '兒子有斑點'], ['wild-f', '女兒灰灰的']], say: '兒子長大後長出斑點，女兒像媽媽。' },
    { k: 'gold', n: '金色', pay: 8, look: ['全身金黃色', '黑色很少'], mom: '也是金黃色', get: '配種發現', care: '和原色一樣照顧', fam: [['wild-m', '原色，藏著金色'], ['wild-f', '原色，藏著金色'], ['wild-m', '大約 3 隻原色'], ['gold-m', '大約 1 隻金色']], say: '爸媽都藏著金色，每 4 隻大約有 1 隻是金色。' },
    { k: 'blue', n: '藍色', pay: 6, look: ['身上沒有橘色', '斑點是藍色和黑色'], mom: '比原色母魚偏藍灰', get: '阿藍就是藍色', care: '和原色一樣照顧', fam: [['wild-m', '原色，藏著藍色'], ['wild-f', '原色，藏著藍色'], ['wild-m', '大約 3 隻原色'], ['blue-m', '大約 1 隻藍色']], say: '爸媽都藏著藍色，每 4 隻大約有 1 隻是藍色。' },
    { k: 'tux', n: '禮服', pay: 8, look: ['後半身深藍黑色', '尾巴一整片顏色'], mom: '後半身也比較黑', get: '水族店，40 元', care: '身體強壯，容易照顧', fam: [['tux-m', '禮服'], ['wild-f', '原色'], ['tux-m', '兒子是禮服'], ['tux-f', '女兒也是禮服']], say: '爸媽只要有一方是禮服，兒子和女兒都可能是。' },
    { k: 'snake', n: '蛇王', pay: 8, look: ['身上有網狀花紋', '尾巴也有黑色網紋'], mom: '身上沒有蛇紋，尾巴可以有花紋', get: '水族店，公魚 40 元', care: '照顧方式和原色差不多', fam: [['snake-m', '蛇王'], ['wild-f', '原色'], ['snake-m', '兒子都有蛇紋'], ['wild-f', '女兒看不出來']], say: '蛇紋由爸爸傳給兒子。' },
    { k: 'grass', n: '草尾', pay: 12, sp: 1, look: ['尾巴布滿細小黑點', '像撒了草的種子'], mom: '尾巴也有點點，比較淡', get: '特殊種魚，公魚 80 元', buy: ['公魚', 80], care: '尾巴大，水流不要太強', fam: [['grass-m', '草尾'], ['wild-f', '原色'], ['grass-m', '兒子有點點'], ['grass-f', '女兒點點較淡']], say: '爸媽有一方是草尾，小魚的尾巴就可能有點點。' },
    { k: 'mosaic', n: '馬賽克', pay: 12, sp: 1, look: ['尾巴是一塊一塊的大花紋', '尾巴根部深藍色'], mom: '尾巴有淡淡的花紋', get: '特殊種魚，公魚 80 元', buy: ['公魚', 80], care: '尾巴大，水流不要太強', fam: [['mosaic-m', '馬賽克'], ['wild-f', '原色'], ['mosaic-m', '兒子花紋明顯'], ['mosaic-f', '女兒花紋較淡']], say: '爸媽有一方是馬賽克，小魚的尾巴就可能有花紋。' },
    { k: 'moscow', n: '莫斯科', pay: 16, sp: 1, look: ['從頭到尾深藍色', '像金屬一樣會反光'], mom: '背和尾巴深灰色，肚子較淡', get: '特殊種魚，公魚 120 元', buy: ['公魚', 120], care: '光線不同，顏色看起來也不同', fam: [['moscow-m', '莫斯科'], ['wild-f', '原色'], ['moscow-m', '兒子是深藍色'], ['wild-f', '女兒看不出來']], say: '深藍色由爸爸傳給兒子，所以要買公魚。' },
    { k: 'red', n: '全紅', pay: 14, sp: 1, look: ['頭、身體、尾巴都是紅色'], mom: '魚鰭偏紅，身體是灰褐色', get: '特殊種魚，母魚 100 元', buy: ['母魚', 100], care: '比較難養，水要乾淨', fam: [['wild-m', '原色'], ['red-f', '全紅'], ['red-m', '兒子紅色明顯'], ['red-f', '女兒紅色較淡']], say: '媽媽會把紅色傳給兒子，也會傳給女兒。' },
    { k: 'albino', n: '白子', pay: 16, sp: 1, look: ['眼睛是紅色', '身體很淡，沒有黑色'], mom: '眼睛也是紅色', get: '特殊種魚，一對 160 元', buy: ['一對', 160], care: '怕強光，水質要穩定', fam: [['albino-m', '白子'], ['albino-f', '白子'], ['albino-m', '兒子是白子'], ['albino-f', '女兒是白子']], say: '爸媽都是白子，小魚才會全部是白子。' },
    { k: 'ribbon', n: '緞帶', pay: 18, sp: 1, look: ['背鰭、腹鰭、臀鰭特別長', '像飄動的緞帶'], mom: '鰭也很長，看得出來', get: '特殊種魚，母魚 150 元', buy: ['母魚', 150], care: '鰭很長，水流要弱', fam: [['wild-m', '短鰭公魚'], ['ribbon-f', '緞帶'], ['wild-m', '大約一半短鰭'], ['ribbon-f', '大約一半緞帶']], say: '長鰭公魚很難當爸爸，所以要買緞帶母魚。' },
    { k: 'swallow', n: '燕尾', pay: 20, sp: 1, look: ['尾巴分成好幾條', '其他鰭也比較長'], mom: '尾巴也分成好幾條', get: '特殊種魚，母魚 180 元', buy: ['母魚', 180], care: '鰭很長，水流要弱', fam: [['wild-m', '同家族短鰭公魚'], ['swallow-f', '燕尾'], ['wild-m', '有些是短鰭'], ['swallow-f', '有些是燕尾']], say: '第一胎看不到燕尾。用她的兒子當爸爸，再生一胎，才可能出現。' }
  ];
  const OF = Object.fromEntries(LIST.map(b => [b.k, b])), OK = /^[mf][0-2]{6},[a-z]*,[a-z]*(;[#-\[\]-~]{91})?$/;
  const memo = new Map();
  const read = g => { const i = g.indexOf(';'); if (i > 0) g = g.slice(0, i); let r = memo.get(g); if (!r) { const p = g.split(','); r = { male: g[0] === 'm', n: [...p[0].slice(1)].map(Number), c: [p[1], p[2]] }; if (memo.size > 400) memo.clear(); memo.set(g, r); } return r; };
  const long = r => r.n[3] >= 1 ? 'ribbon' : '', fork = r => r.n[4] >= 1 && r.n[5] === 2 ? 'swallow' : '';
  // 長大後看起來是哪一種；剛出生只分得出金色、白子，其他都是灰色（grey）
  function look(g) { const r = read(g); return r.n[2] === 2 ? 'albino' : fork(r) || long(r) || (r.n[0] === 2 ? 'gold' : r.n[1] === 2 ? 'blue' : (r.male ? r.c[1] || r.c[0] : r.c[0] || r.c[1]) || 'wild'); }
  const young = g => { const r = read(g); return r.n[2] === 2 ? 'albino' : r.n[0] === 2 ? 'gold' : 'grey'; };
  const fertile = g => { const r = read(g); return !r.male || !(fork(r) || long(r)); };            // 長鰭公魚很難當爸爸
  function cross(dad, mom, rnd) {
    const d = read(dad), m = read(mom), half = k => rnd() < k / 2 ? 1 : 0, boy = rnd() < .5;
    return (boy ? 'm' : 'f') + d.n.map((k, i) => half(k) + half(m.n[i])).join('') + ',' + m.c[rnd() < .5 ? 0 : 1] + ',' + d.c[boy ? 1 : 0];
  }
  // 水族店賣的魚。原色的有時候藏著金色或藍色，看不出來
  function stock(k, sex, rnd) {
    const m = sex === 'm';
    if (k === 'wild') return sex + (rnd() < .35 ? 1 : 0) + (rnd() < .25 ? 1 : 0) + '0000,,';
    if (k === 'snake' || k === 'moscow') return 'm000000,,' + k;
    if (k === 'albino') return sex + '002000,,'; if (k === 'ribbon') return 'f000100,,'; if (k === 'swallow') return 'f000012,,';
    return (m ? 'm' : 'f') + '000000,' + k + ',' + k;
  }
  const NAME = /^[\u3105-\u3129\u4e00-\u9fffA-Za-z0-9]{1,6}$/;      // 魚的名字：1～6 個字，中文、注音、英文或數字
  const api = { read, NAME, LIST, OF, OK, look, young, fertile, cross, stock, male: g => g[0] === 'm' };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.BREEDS = api;
})(typeof window !== 'undefined' ? window : globalThis);
