/* 小樣的飼養規則（瀏覽器、Node 共用；只計算，不畫圖）
 *
 * 每次往前算一小段時間：step(幾天) 回傳這段時間發生的事，由畫面演出來。
 * 「吃小魚」由這裡決定什麼時候追、追不追得到；真的少一隻，要等畫面演完再呼叫 eaten()。
 *
 * 有資料的：懷孕平均 28 天（25～35 天）、食物多後代較多、躲藏處會改變小魚能不能逃掉、
 *           32 °C 幼魚存活較低、水暖長得快、氨有毒、越擠則繁殖投入少、小魚長得慢、死得多。出處見 ../題材與資料.md 和 ../小樣/說明.md。
 * 水草和造景：魚的廢物 → 氨 →（細菌）→ 養分 → 水草。誰影響誰有資料（見 說明.md「水草和造景」），快慢和多少都是假設值。
 * 天氣、光和硬度：室溫每次玩都不一樣，可以先看預報；風扇靠蒸發降溫；珊瑚砂讓水變硬；燈照太久長藻。出處見 說明.md「風扇、珊瑚砂、定時燈」。
 * 生病：水溫一天變太多，魚會長白點（參考白點病），會傳給別的魚；水溫穩定、水乾淨就會慢慢好。出處見 說明.md「水溫突然變，魚會生病」。
 * 假設值：每天追幾次、追到的機率、氨增加和減少的速度、水溫讓懷孕變快多少、飽足下降的速度。
 */
(function (root) {
  'use strict';
  const B = typeof module !== 'undefined' && module.exports ? require('./breeds.js') : root.BREEDS, H = typeof module !== 'undefined' && module.exports ? require('./genes.js') : root.GENES, M = typeof module !== 'undefined' && module.exports ? require('./music.js') : root.MUSIC;
  // 選育：SAME 小魚要多像（%）；RUNS 連續幾胎；MINE 可以留幾個自己的品種；FAR 家譜往上留幾代。用 test/check-breed.js 試算過
  const SAME = 60, RUNS = 2, MINE = 3, FAR = 5, FARMAX = 30;
  const DAYS = 60, LITRE = 7.9, ROOM = 22, FANCOOL = 3, TAP = 6, LOW = .8, MAXFRY = [30, 44], BIGGER = 2, MAXBIG2 = 12;      // BIGGER：大魚缸的水是原本的幾倍（40×22 公分、水深 18 公分）；MAXBIG2：大魚缸最多幾隻大魚；FANCOOL：風扇讓水比室溫低幾度；TAP：自來水的硬度（度，dH）；LOW：水最少剩幾成
  // 擁擠：每公升超過 from 隻開始有影響，到 full 隻時影響最大（程度 1，最多算到 1.4）。倍數都是假設值，用 test/check-rules.js 調過
  // 超過 tight 就是太擠。crush 從 press 隻開始算，每多 1 隻加 1，最多 1.5：小魚、大魚每天死掉的機率（kill、big）、長白點的機率（spot）、老得多快（old）都會增加。魚越多死得越快，所以不會養到上限
  const CROWD = { from: 2.2, full: 4, preg: .8, brood: .5, grow: .5, dirty: 1.2, die: .02, tight: 3, press: 2.4, kill: .09, big: .025, spot: .03, old: .6 };
  // 老死：days 平均活幾天；每條魚不同，抵抗力好的活得久，近親的活得短。late：活到幾成開始算老，母魚不再生小魚（研究裡母魚最後平均有 14% 的時間不生）。start、shop：一開始的魚、店裡買的魚已經活了幾成
  const LIFE = { days: 540, late: .87, start: .3, shop: .2 };
  // 長期飼養：線上 daySec 秒＝1 天；離開 hours 小時＝1 天，最多算 max 天。act：追和躲出現得比較頻繁，追到的機率同時除以它，所以每天少掉的小魚差不多
  const LONG = { daySec: 60, hours: 2, max: 7, act: 3, court: 4 }, GIVE = 10;   // GIVE：小魚長到幾 mm 才能送養
  // 商店：GROWN 長到幾 mm 算長大（看得出品系、可以賣、可以當爸媽）；BONUS 第一次發現的獎勵；價錢都是自己設計的，用 test/check-shop.js 試算過
  const GROWN = 13, BONUS = 50, START = 60, MAXBIG = 8, PAIRDAYS = 2, BIGPAY = 2, WANT = 2.5;
  const GOODS = {
    feed: { n: '飼料', price: 15, unit: '罐', add: 20, does: '一罐可以餵 20 次。', mind: '倒太多會沉到砂子上，水會變髒。' },
    test: { n: '測水劑', price: 30, unit: '瓶', add: 10, does: '一瓶可以測 10 次氨。', mind: '只看得到現在的水，過幾天要再測。' },
    plant: { n: '金魚藻', price: 20, unit: '叢', max: 3, does: '漂在水面，會吸走氨和養分，小魚可以躲進去。', mind: '葉子爛掉，水會變髒。' },
    sponge: { n: '水妖精', price: 60, unit: '組', max: 2, does: '海綿裡的細菌會把氨變少。', mind: '剛裝好時細菌還很少，要等幾天。' },
    heat: { n: '加熱器', price: 150, unit: '支', max: 1, does: '讓水溫比室溫高，可以自己設定。', mind: '水太熱，小魚比較容易死。一次調太高，水溫會突然變。' },
    box: { n: '隔離盒', price: 50, unit: '個', max: 1, does: '把小魚和大魚分開，也可以讓爸爸媽媽單獨住。', mind: '盒子很小，小魚長得比較慢。' },
    m: { n: '公魚', price: 40, unit: '隻', kinds: ['wild', 'tux', 'snake'], does: '可以當爸爸。', mind: '魚越多，魚缸越擠。' },
    f: { n: '母魚', price: 40, unit: '隻', kinds: ['wild', 'tux'], does: '可以當媽媽，大約一個月生一次。', mind: '魚越多，魚缸越擠。' }
  };
  // 水草和造景。cat：商店的哪一個分頁（use 用品、deco 造景）；add：一次買幾份；max：最多幾個
  Object.assign(GOODS, {
    shrimp: { n: '豐年蝦', price: 30, unit: '包', add: 10, does: '小魚很愛吃，長得比較快。', mind: '倒太多一樣會剩，水會變髒。' },
    big: { n: '大魚缸', price: 200, unit: '個', max: 1, does: '模擬約 16 公升的水，原本的魚缸約 8 公升。同樣多的魚比較不擠，水也髒得比較慢。', mind: '水多，加熱比較慢，二氧化碳用得比較快，一組水妖精也比較不夠用。' },
    auto: { n: '自動餵食器', price: 90, unit: '台', max: 1, does: '每 3 天倒一次飼料，你離開時也會倒。', mind: '魚不餓它也倒，吃剩的會弄髒水。飼料要自己補。' },
    co2: { n: '二氧化碳瓶', price: 70, unit: '瓶', add: 30, does: '水草用二氧化碳和光長大。一瓶大約 30 天。', mind: '開太大，魚會喘不過氣。' },
    elodea: { n: '水蘊草', price: 20, unit: '叢', max: 3, does: '長得快，會吸走很多氨和養分，小魚也能躲。', mind: '養分不夠會發黃，水太熱也長不好。' },
    fern: { n: '鐵皇冠', price: 35, unit: '株', max: 3, does: '長得慢，要的養分很少，不容易死。', mind: '要綁在石頭或沉木上，埋進砂子會爛掉。' },
    carpet: { n: '矮珍珠', price: 45, unit: '片', max: 2, does: '貼著底長，像一片草地。', mind: '要黑土，也要二氧化碳，不然會爛掉。' },
    stone: { n: '造景石', price: 30, unit: '組', max: 2, does: '小魚可以躲在縫裡，鐵皇冠可以長在上面。', mind: '會占掉水的空間，魚缸變擠。' },
    wood: { n: '沉木', price: 40, unit: '根', max: 2, does: '小魚可以躲，鐵皇冠可以長在上面。', mind: '會占掉一點空間，水會有一點黃。' },
    soil: { n: '黑土', price: 60, unit: '袋', max: 1, does: '會慢慢放出養分，有根的水草長得好。', mind: '剛放的前兩週會放出氨，要多換水。' },
    snail: { n: '底螺', price: 15, unit: '份', add: 3, does: '一份 3 隻。吃砂子上剩下的飼料和一點藻。', mind: '剩的飼料越多，牠們生得越多。' }
  });
  // 天氣：一段一段隨機接起來。像抽籤袋，冷、熱、溫和、溫和四張抽完才重來，所以 60 天裡一定有冷也有熱，順序和長短每次不同。[最低, 最高室溫, 最短, 最長幾天]
  const SKY = { mild: [22, 26, 4, 7], hot: [30, 32.5, 6, 10], cold: [17, 19, 6, 10] }, BAG = ['mild', 'hot', 'mild', 'cold'], SHIFT = 6, HOT = 28.5, COLD = 19.5;      // SHIFT：一天最多變幾度
  // 預報：越遠越不準。第 n 天後的範圍是中心 ± (.5 + .4 × (n − 1)) 度；OFF 大於 1，所以偶爾會超出範圍
  const AHEAD = 7, OFF = 1.6, blur = n => .5 + .4 * (n - 1);
  const HOURS = [0, 6, 10, 14];      // HOURS：定時燈一天亮幾小時，0 是沒有用
  Object.assign(GOODS, {
    fan: { n: '風扇', price: 80, unit: '台', max: 1, does: '對著水面吹，水蒸發時會帶走熱。水溫大約比室溫低 @ °C。', mind: '水會越來越少，要記得加水。天氣冷還開著，水會太涼。' },
    timer: { n: '定時燈', price: 60, unit: '個', max: 1, does: '每天固定時間開燈和關燈，可以選 6、10 或 14 小時。', mind: '照太久，玻璃會長藻。照太短，水草和小魚都長得慢。' },
    coral: { n: '珊瑚砂', price: 30, unit: '袋', max: 2, does: '慢慢溶進水裡，讓水變硬。孔雀魚在硬一點的水裡長得比較好。', mind: '水越硬，一樣多的氨會越毒，要更常換水。' }
  });
  GOODS.fan.does = GOODS.fan.does.replace('@', FANCOOL);
  // 房間的擺件：只是好看，不影響魚。at：放在哪裡；同一組 only 只能擺一樣
  const ROOMS = {
    flags: ['三角旗', 20, '串', '一串彩色小旗子，掛在牆上。'], chart: ['航海圖', 30, '張', '一張畫著航線的舊海圖，掛在牆上。'], clock: ['黃銅掛鐘', 50, '個', '會走的鐘，顯示現在真正的時間。'], ship: ['帆船模型', 80, '艘', '三根桅杆的木頭帆船，放在牆上的層板。'],
    globe: ['地球儀', 45, '個', '會慢慢轉的地球儀，放在牆上的層板。大陸的形狀是簡化的。'], desk: ['檯燈', 50, '盞', '放在魚缸旁邊，會發出暖暖的黃光。'], pot: ['多肉盆栽', 25, '盆', '胖胖的多肉植物，放在魚缸旁邊。'], cat: ['陶瓷貓', 40, '隻', '坐在魚缸旁邊，一直看著魚。'],
    helmet: ['黃銅潛水帽', 120, '頂', '以前的潛水員戴的帽子，放在魚缸旁邊。'], cloth: ['藍白桌布', 30, '條', '鋪在桌上，換個樣子。'], warm: ['奶油色牆', 50, '面', '把牆壁漆成溫暖的顏色。', 'wall'], cabin: ['船艙木牆', 80, '面', '把牆壁換成船艙的木板。', 'wall']
  };
  for (const k in ROOMS) { const [n, price, unit, does, only] = ROOMS[k]; GOODS[k] = { n, price, unit, max: 1, does, mind: '只是好看，不會影響魚。', room: 1, only }; }
  // 音樂：買了就一直有，不影響魚。曲子在 music.js
  for (const k of M.SHOP) GOODS[k] = { n: M.SONGS[k].n, price: M.SONGS[k].price, unit: '首', max: 1, does: M.SONGS[k].does, mind: '只是好聽，不會影響魚。', tune: 1 };
  for (const k in GOODS) GOODS[k].cat = GOODS[k].tune ? 'tune' : GOODS[k].room ? 'room' : GOODS[k].kinds ? 'fish' : /^(plant|elodea|fern|carpet|stone|wood|soil|snail)$/.test(k) ? 'deco' : 'use';
  // 水草。eat：吸走氨和養分的能力；need：養分要多少才夠；hide：一叢讓小魚好不好躲；co2：沒有加二氧化碳時長得多好；grow：每天長多少（1＝多一叢）
  const VEG = {
    plant: { eat: 1, need: .22, hide: 1, co2: .9, grow: .03 },
    elodea: { eat: 1.4, need: .32, hide: .6, co2: .88, grow: .04 },
    fern: { eat: .3, need: .1, hide: .25, co2: .95, grow: .012 },
    carpet: { eat: .6, need: .5, hide: .12, co2: .3, grow: .018 }
  };
  const SPACE = { stone: .6, wood: .4 }, HIDE = { stone: .3, wood: .35 }, CO2 = [4, 16, 36], GASDAYS = [0, 1, 2], NUT = [.3, 1.5], OLDSOIL = 120, SNAILS = 60;      // SPACE：占掉幾公升；CO2：關、一點、很多時大約幾 mg/L；NUT：養分少、剛好、多的分界
  const NAMES = { m: ['阿斑', '小星', '阿海', '豆豆', '小風', '阿力', '小宇', '阿光'], f: ['小雪', '米米', '阿月', '小雨', '花花', '小夏', '糖糖', '阿雲'], gm: ['小金'], gf: ['金妹'] };
  const IDEAS = ['泡泡', '小金', '布丁', '奶茶', '閃閃', '跳跳', '芝麻', '湯圓', '小浪', '貝貝', '阿波', '咚咚', '餅乾', '小雲', '芒果', '可可', '圓圓', '小雷', '栗子', '麻糬', '阿飛', '豆花', '小月', '米漿'];
  const CHIPS = [0, .25, .5, 1, 2];
  // 發現卡。bad：不順利的事，也算發現。獎勵只有第一次給
  const CARDS = {
    court: { title: '公魚求偶', hint: '看看公魚在母魚面前做什麼', prize: 'heat' },
    birth: { title: '母魚生小魚', hint: '母魚肚子很大時，跟著牠看', prize: 'shrimp' },
    shrimp: { title: '搶豐年蝦', hint: '倒豐年蝦的時候，跟著魚看', prize: 'stone' },
    eat: { title: '母魚吃掉小魚', hint: '小魚出生後，跟著母魚看', prize: 'plant' },
    hide: { title: '小魚躲進水草', hint: '放了水草以後，跟著小魚看', prize: 'box' },
    color: { title: '小公魚長出顏色', hint: '小魚快長大時，看看牠們的身體', prize: 'wood' },
    spot: { title: '魚長了白點', hint: '天氣突然變冷或變熱後，看看魚', prize: 'test', bad: 1 },
    gasp: { title: '魚到水面張嘴', hint: '水變髒的時候，看看魚在哪裡', prize: 'sponge', bad: 1 },
    leaf: { title: '水草爛葉子', hint: '看看水草的葉子有沒有變', prize: 'elodea', bad: 1 },
    lost: { title: '小魚死掉了', hint: '小魚變少時，看看砂子上', prize: 'feed', bad: 1 }
  };
  // 生病：水溫一天變超過 SAFE 度才會。get：每天得病的機率；pass：水裡的寄生蟲讓別的魚得病；heal：每天好多少（1 是剛生病）；die：小魚每天死掉的機率
  const SAFE = 3, ILL = { get: .4, pass: .1, shed: .3, fade: .2, heal: .2, die: .05 };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const line = (tab, x) => { for (let i = 1; i < tab.length; i++) if (x <= tab[i][0]) { const a = tab[i - 1], b = tab[i]; return a[1] + (b[1] - a[1]) * clamp((x - a[0]) / (b[0] - a[0]), 0, 1); } return tab[tab.length - 1][1]; };
  const growAt = t => line([[14, .3], [18, .5], [22, .78], [26, 1], [32, 1.15]], t);
  const toxAt = t => line([[18, .55], [22, .75], [26, 1], [32, 1.5]], t);
  const hotBrood = t => line([[29, 1], [32, .5], [34, .25]], t);                                                        // 太熱，生得少
  const hardGrow = h => line([[3, .92], [6, 1], [12, 1.08], [18, 1.14]], h), hardTox = h => line([[3, .85], [6, 1], [12, 1.25], [18, 1.5]], h);      // 硬水：長得好、生得多，但氨比較毒
  const dayGrow = h => line([[6, .85], [10, .97], [12, 1], [24, 1.03]], h), leafLight = h => line([[6, .72], [10, 1]], h), algaeLight = h => line([[6, .25], [10, .6], [13, 1], [16, 1.5]], h), algaeLong = h => line([[12, 0], [14, 1], [16, 1.6]], h);
  const baseOf = cm => Math.max(8, Math.round(cm * 3.1));         // 一胎大約幾隻：母魚越大越多。剛長大的至少 8，才湊得到公的和母的
  const pregDays = t => line([[14, 52], [18, 38], [26, 28], [32, 22]], t);

  // 名字和成長紀錄：PETS 最多幫幾隻小魚取名字；bio.pts 是 [第幾天, 幾公分]，bio.ev 是 [第幾天, 發生什麼事]
  const PETS = 6, GONE = 6, PTS = 16, EVS = 10;
  function jot(f, day, cm) { const p = f.bio.pts, v = [Math.round(day * 10) / 10, Math.round(cm * 100) / 100]; if (p.length && v[0] - p[p.length - 1][0] < .05) p[p.length - 1] = v; else p.push(v); if (p.length > PTS) f.bio.pts = p.filter((_, i) => i % 2 === 0 || i === p.length - 1); }
  // 這條魚能活幾天：從牠的基因算出來，所以不用另外存
  const lifeOf = (g, near = 0) => { const o = H.fish(g); return LIFE.days * (.67 + .3 * o.body.guard + .3 * o.seed / 8281) * (1 - .3 * Math.min(1, near || 0)); };
  const snap = f => ({ id: f.id, name: f.name, look: f.look }), plain = f => !f.up ? 1 : f.up === 'wild' ? 1 : 0;
  function create(opt = {}) {
    const rnd = opt.random || Math.random;
    const s = opt.state || {
      long: !!opt.long, uid: 0, born: 0, given: 0,
      day: 0, temp: ROOM, heater: 0, amm: .12, waste: .2, frySat: .8,
      plants: 0, box: false, own: { plant: 1, heat: 0, box: 0 }, ver: 0,
      adults: {
        ju: { id: 'ju', name: '小橘', male: true, cm: 3.0, sat: .42, eats: .6 },
        hua: { id: 'hua', name: '大花', cm: 4.5, sat: .38, eats: 1, preg: opt.long ? .92 : .82, base: 14, food: .7, urge: 0 },
        lan: { id: 'lan', name: '阿藍', cm: 4.3, sat: .28, eats: 1, preg: .45, base: 12, food: .6, urge: 0 }
      },
      fry: [], broods: [], curve: [{ day: 0, n: 0 }], marks: [], cards: {}, test: null, lost: { eaten: 0, water: 0, hungry: 0, heat: 0, crowd: 0, old: 0 }
    };
    // 沒有商店以前的存檔，也從這裡補上新的資料
    if (!s.ver) {
      const G = { ju: 'm110000,,', hua: 'f100000,,', lan: 'f020000,,' };
      for (const k in G) Object.assign(s.adults[k], { g: G[k], look: B.look(G[k]) });
      const dad = snap(s.adults.ju); for (const k of ['hua', 'lan']) Object.assign(s.adults[k], { dad, mate: null, last: dad });
      for (const f of s.fry) f.g = B.cross(G.ju, G[f.mom] || G.hua, rnd);
      Object.assign(s, { ver: 1, cash: START, feedN: 20, testN: 10, bact: 1, dex: { wild: { day: 1, bred: 1 }, blue: { day: 1 } }, news: [], order: { k: 'gold', n: 2, pay: 20, day: s.day }, orderAt: 0, pair: null, sold: 0, kept: 0, earned: 0 }); s.own.sponge = 1;
    }
    // 沒有水草和造景以前的存檔，從這裡補上
    if (s.ver < 2) Object.assign(s, { ver: 2, set: { elodea: 0, fern: 0, carpet: 0, stone: 0, wood: 0, soil: 0, co2: 0, auto: 0 }, hp: { plant: 1, elodea: 1, fern: 1, carpet: 1 }, sprout: { plant: 0, elodea: 0, fern: 0, carpet: 0 }, nut: .5, algae: 0, snail: 0, gas: 0, shrimp: 0, rich: 0, soilAge: 0, autoAt: 0, snailAt: 0 });
    if (s.ver < 3) { s.ver = 3; s.set.big = 0; }                // 沒有大魚缸以前的存檔
    if (s.ver < 4) { Object.assign(s, { ver: 4, level: 1, hard: TAP, season: 0 }); Object.assign(s.set, { fan: 0, timer: 0, coral: 0 }); }      // 沒有天氣、水位、硬度以前的存檔
    // wx：天氣。at 是第幾天，t 是那天起每天的室溫，e 是預報會差多少；seed 讓同一個存檔重開後天氣不變。用自己的亂數，不影響別的機率
    if (s.ver < 5) { s.ver = 5; delete s.year0; s.wx = { seed: opt.room ? 1 : 1 + Math.floor(rnd() * 2147483645), at: Math.floor(s.day), t: [], e: [], bag: [], left: 0, base: ROOM, aim: ROOM, said: 0 }; }
    // past：每四分之一天記一次水溫，第一個大約是一天前；ich：水和砂子裡的寄生蟲
    if (s.ver < 6) { s.ver = 6; s.past = [s.temp]; s.pastAt = s.day; s.ich = 0; s.lost.ill = s.lost.ill || 0; }
    // 沒有成長紀錄和擺件以前的存檔：從現在開始記
    if (s.ver < 7) { const old = s.day > .5; Object.assign(s, { ver: 7, room: {}, gone: [] }); for (const f of Object.values(s.adults)) { f.bio = { how: old ? 'old' : 'start', day: Math.floor(s.day) + 1, pts: [], ev: [] }; jot(f, s.day, f.cm); } }
    // ped：家譜，當過大魚的每一隻都記著。d、m 爸媽；gen 第幾代；near 近親程度；run 連續幾胎夠像；b 哪一胎。mine：自己養出的品種
    if (s.ver < 8) {
      const ped = s.ped = {}, put = (o, d, m) => { if (o && o.id && !ped[o.id]) ped[o.id] = { g: H.fill(o.g || 'm000000,,', rnd), n: o.name, d: d || '', m: m || '', gen: 1, near: 0, run: 0, b: 0 }; };
      for (const f of Object.values(s.adults)) { f.g = H.fill(f.g, rnd); put(f); } for (const f of Object.values(s.adults)) for (const k of ['dad', 'mate', 'last']) if (f[k]) { put(f[k]); delete f[k].g; }
      for (const f of s.fry) { const b = s.broods.find(x => x.id === f.b), d = b && ped[b.dadId], m = ped[f.mom]; if (!H.split(f.g)[1]) f.g = d && m ? f.g + ';' + H.cross(d.g, m.g, rnd) : H.fill(f.g, rnd); }
      for (const b of s.broods) Object.assign(b, { same: 0, run: 0, near: 0, gen: 2 }); Object.assign(s, { ver: 8, mine: [], coined: 0 });
    }
    // age：大魚活了幾天。沒有老死以前的存檔，用成長紀錄推算；太老的先留 40 天，讓玩家準備
    if (s.ver < 9) { s.ver = 9; s.lost.old = s.lost.old || 0; for (const f of Object.values(s.adults)) { const L = lifeOf(f.g, (s.ped[f.id] || {}).near), b = f.bio; f.age = Math.min(L * LIFE.late - 40, Math.max(0, s.day - (b.how === 'start' ? 0 : b.day - 1)) + (b.how === 'born' ? 0 : L * (b.how === 'buy' ? LIFE.shop : LIFE.start))); }
      for (const f of [...Object.values(s.adults), ...s.fry]) if (f.bio) { const b = f.bio, n = Math.ceil(b.pts.length / PTS); b.pts = b.pts.filter((_, i, l) => i % n === 0 || i === l.length - 1).slice(-PTS); b.ev = b.ev.length > EVS ? [b.ev[0], ...b.ev.slice(1 - EVS)] : b.ev; } s.gone = s.gone.slice(-GONE).map(x => ({ ...x, bio: brief(x.bio) })); }
    for (const k in GOODS) if (GOODS[k].max && !s.own[k]) s.own[k] = 0;
    const act = s.long ? LONG.act : 1, over = () => !s.long && s.day >= DAYS;
    let courtIn = s.long ? .2 : .5, half = 0;
    const all = () => Object.values(s.adults), moms = () => all().filter(f => !f.male), boxed = id => !!s.pair && (s.pair.dad === id || s.pair.mom === id);
    const placed = k => k === 'plant' ? s.plants : s.set[k], vol = () => s.set.big ? BIGGER : 1, maxFry = () => MAXFRY[s.set.big ? 1 : 0], maxBig = () => s.set.big ? MAXBIG2 : MAXBIG, litres = () => LITRE * vol() * s.level - SPACE.stone * s.set.stone - SPACE.wood * s.set.wood;
    // 室溫：opt.room 是檢查用的固定室溫。燈：沒有定時燈時由人開關，每天亮 10～16 小時不一定
    const wx = s.wx, dice = () => (wx.seed = wx.seed * 16807 % 2147483647) / 2147483647, among = (a, b) => a + (b - a) * dice();
    function spell() {
      let k = 'mild'; if (wx.t.length || wx.aim !== ROOM) { if (!wx.bag.length) { wx.bag = [...BAG]; for (let i = 3; i > 0; i--) { const j = Math.floor(dice() * (i + 1)); [wx.bag[i], wx.bag[j]] = [wx.bag[j], wx.bag[i]]; } } k = wx.bag.pop(); }        // 第一段一定是溫和的，讓學生先熟悉
      const [lo, hi, a, b] = SKY[k]; wx.aim = among(lo, hi); wx.left = Math.round(among(a, b));
    }
    function sky() {
      const d = Math.floor(s.day); while (wx.at < d && wx.t.length) { wx.at++; wx.t.shift(); wx.e.shift(); } if (!wx.t.length) wx.at = d;
      while (wx.t.length < AHEAD + 2) { if (wx.left <= 0) spell(); wx.left--; wx.base += clamp(wx.aim - wx.base, -SHIFT, SHIFT); wx.t.push(Math.round((wx.base + among(-.6, .6)) * 10) / 10); wx.e.push(Math.round(among(-OFF, OFF) * 100) / 100); }
    }
    sky();
    // 一天裡大部分時間是同一個溫度，最後三成的時間慢慢變成明天的溫度
    const room = () => { if (opt.room) return opt.room; const k = clamp((s.day - wx.at - .7) / .3, 0, 1); return wx.t[0] + (wx.t[1] - wx.t[0]) * k * k * (3 - 2 * k); };
    const feel = t => t >= HOT ? 1 : t <= COLD ? -1 : 0;
    // n 天後的預報；back：改看「n 天前怎麼預報今天」
    const guess = (n, back) => { const i = back ? 0 : n, t = opt.room || wx.t[i] + wx.e[i] * blur(n); return { day: wx.at + i, n, lo: Math.round(t - blur(n)), hi: Math.round(t + blur(n)), mid: t, to: feel(t) }; };
    const forecast = () => Array.from({ length: AHEAD }, (_, i) => guess(i + 1)).filter(f => s.long || f.day < DAYS);
    const hours = () => HOURS[s.set.timer] || 13 + 3 * Math.sin(Math.floor(s.day) * 2.4), lit = () => s.day % 1 < hours() / 24, air = () => room() - FANCOOL * s.set.fan;
    // 水變多或變少：水裡的東西不會跟著蒸發，所以會變濃；加自來水會變淡
    function level(to) { const k = s.level / to; s.amm = clamp(s.amm * k, 0, 4); s.nut = clamp(s.nut * k, 0, 5); s.hard = s.hard * k + (to > s.level ? TAP * (1 - k) : 0); s.level = to; }
    const hardState = () => s.hard < 8 ? 0 : s.hard <= 12 ? 1 : 2;       // 0 軟、1 中等、2 硬
    const density = () => (all().length + s.fry.length) / litres();
    const crowd = () => clamp((density() - CROWD.from) / (CROWD.full - CROWD.from), 0, 1.4);
    const jammed = () => density() >= CROWD.tight ? 2 : density() > CROWD.from ? 1 : 0;   // 0 剛好、1 有點擠、2 太擠了
    const crush = () => clamp(density() - CROWD.press, 0, 1.5), life = f => lifeOf(f.g, (s.ped[f.id] || {}).near);
    const swing = () => s.temp - s.past[0], sick = () => all().filter(f => f.ill).length + s.fry.filter(f => f.ill).length;       // swing：和一天前比，水溫變了幾度
    const poison = () => s.amm * toxAt(s.temp) * hardTox(s.hard);
    const co2 = () => CO2[s.set.co2], gasp = () => s.set.co2 === 2 || (s.set.co2 === 1 && crowd() > .9);       // 二氧化碳太多，或魚很多又加二氧化碳：魚會喘
    const vegState = k => s.hp[k] >= .7 ? 0 : s.hp[k] >= .4 ? 1 : 2, nutState = () => s.nut < NUT[0] ? 0 : s.nut <= NUT[1] ? 1 : 2;       // 水草：0 健康、1 發黃、2 爛葉；養分：0 少、1 剛好、2 多
    const cover = () => Object.keys(VEG).reduce((a, k) => a + placed(k) * VEG[k].hide * clamp(s.hp[k] / .7, .3, 1), 0) + s.set.stone * HIDE.stone + s.set.wood * HIDE.wood;
    const note = text => { const d = Math.floor(s.day), m = s.marks[s.marks.length - 1]; if (m && m.text === text && d - m.day < 1) return; s.marks.push({ day: s.day, text }); };
    const pets = () => s.fry.filter(f => f.name), today = () => Math.floor(s.day) + 1;
    const tell = (f, text) => { if (!f || !f.bio) return; const e = f.bio.ev, l = e[e.length - 1]; if (l && l[1] === text && today() - l[0] < 2) return; e.push([today(), text]); if (e.length > EVS) e.splice(1, 1); };
    // 有名字的魚離開了：紀錄留下來
    function brief(b) { return { ...b, pts: b.pts.filter((_, i, l) => l.length < 11 || i % 2 === 0 || i === l.length - 1), ev: b.ev.length > 7 ? [b.ev[0], ...b.ev.slice(-6)] : b.ev }; }      // 離開的魚：曲線的點減半，大事留第一件和最後 6 件
    const leave = (f, why) => { if (!f.name) return; s.gone.push({ name: f.name, look: f.look || f.up || '', young: f.up || f.look ? '' : B.young(f.g), male: f.look ? !!f.male : B.male(f.g), cm: Math.round(f.cm ? f.cm * 10 : f.len) / 10, why, day: today(), bio: brief(f.bio) }); if (s.gone.length > GONE) s.gone.shift(); };
    const born = (f, b) => ({ how: 'born', day: Math.floor(f.born || 0) + 1, pts: [[Math.round((f.born || 0) * 10) / 10, .8]], ev: [], ...(b ? { dad: { id: b.dadId, name: b.dad, look: b.dadLook }, mom: { id: b.momId, name: b.mom, look: b.momLook } } : {}) });
    const bioOf = f => { const b = born(f, s.broods.find(x => x.id === f.b)), q = { bio: b }; jot(q, Math.max(s.day, b.pts[0][0] + .1), f.len / 10); return q.bio; };
    const lose = (id, why) => { const i = s.fry.findIndex(f => f.id === id); if (i < 0) return false; leave(s.fry[i], why); s.fry.splice(i, 1); s.lost[why]++; s.curve.push({ day: s.day, n: s.fry.length }); return true; };

    // 大魚死掉：老了（old），或太擠（crowd）
    function pass(f, why, ev) { const age = Math.round(f.age); if (boxed(f.id)) s.pair = null; tell(f, why === 'old' ? `活了 ${age} 天` : '魚缸太擠，沒有活下來'); leave(f, why); delete s.adults[f.id]; note(`${f.name}${why === 'old' ? '老死' : '死掉'}`); ev.push({ type: 'pass', id: f.id, name: f.name, why, age }); }

    /* ---------- 家譜 ---------- */
    const num = id => id[0] === 'k' ? +id.slice(1) : 0, litter = f => s.broods.find(x => x.id === f.b) || null;
    // 兩隻大魚的血緣：0＝沒關係，親兄妹＝.25。小魚的近親程度就是爸媽的血緣
    function kin(a, b, seen = new Map()) { if (!s.ped[a] || !s.ped[b]) return 0; if (num(a) < num(b)) [a, b] = [b, a]; const p = s.ped[a]; if (a === b) return .5 * (1 + p.near); const k = a + b; if (seen.has(k)) return seen.get(k); const v = p.d ? .5 * (kin(p.d, b, seen) + kin(p.m, b, seen)) : 0; seen.set(k, v); return v; }
    // 一隻魚在家譜上的資料。id 是大魚的 id（離開了也查得到），或小魚的 'f12'
    function node(id) { const f = id && s.fry.find(x => 'f' + x.id === id); if (f) { const b = litter(f); return { id, g: f.g, n: f.name || '', d: b ? b.dadId : '', m: f.mom, gen: b ? b.gen : 1, near: b ? b.near : 0, run: b ? b.run : 0, b: f.b || 0, here: 1 }; } const a = s.adults[id], p = s.ped[id] || a && { g: a.g, n: a.name, d: '', m: '', gen: 1, near: 0, run: 0, b: 0 }; return p ? { id, ...p, here: a ? 1 : 0 } : null; }
    const nearOf = (a, b) => { const top = x => s.ped[x] ? [x] : null, A = top(a), C = top(b); if (A && C) return kin(a, b); const p = node(a), q = node(b); if (!p || !q) return 0; if (!A && !C) return .25 * ((p.d && q.d ? kin(p.d, q.d) + kin(p.d, q.m) + kin(p.m, q.d) + kin(p.m, q.m) : 0)); return A ? .5 * (kin(a, q.d) + kin(a, q.m)) : .5 * (kin(b, p.d) + kin(b, p.m)); };
    // 家譜只留用得到的：還在的大魚、小魚的爸媽、母魚肚子裡小魚的爸爸，再往上幾代
    function tidy() {
      const roots = new Set(Object.keys(s.adults)); for (const f of s.fry) { roots.add(f.mom); const b = litter(f); if (b) roots.add(b.dadId); } for (const m of all()) for (const k of ['dad', 'mate', 'last']) if (m[k]) roots.add(m[k].id);
      for (let far = FAR; far >= 0; far--) { const keep = new Set(roots); let r = [...roots]; for (let i = 0; i < far; i++) { r = r.flatMap(x => s.ped[x] ? [s.ped[x].d, s.ped[x].m] : []).filter(x => x && !keep.has(x)); r.forEach(x => keep.add(x)); } if (keep.size <= FARMAX || !far) { for (const k in s.ped) if (!keep.has(k)) delete s.ped[k]; return; } }
    }

    /* ---------- 自己養出的品種 ---------- */
    const brood = bid => s.broods.find(x => x.id === bid), sibs = bid => [...s.fry.filter(f => f.b === bid && f.up && !f.ill).map(f => ({ id: 'f' + f.id, g: f.g, cm: f.len / 10 })), ...all().filter(f => !f.ill && s.ped[f.id] && s.ped[f.id].b === bid).map(f => ({ id: f.id, g: f.g, cm: f.cm }))].sort((a, b) => b.cm - a.cm);
    // 這一胎可不可以取名。why：few 小魚太少看不出來、shop 爸媽有水族店的魚、vary 不夠像、once 還差一胎、small 還沒長大、like 和已有的一樣、named 取過了、空的＝可以
    function coinWhy(bid) {
      const b = brood(bid); if (!b || b.n < 4) return { why: 'few' }; if (b.named) return { why: 'named' }; if (b.same < SAME) return { why: 'vary' }; if (!b.run) return { why: 'shop' }; if (b.run < RUNS) return { why: 'once' };
      const l = sibs(bid), him = l.find(x => B.male(x.g)), her = l.find(x => !B.male(x.g)); if (!him || !her) return { why: 'small' };
      const like = s.mine.find(x => H.breedOf(l.map(y => H.fish(y.g)), x.fam.slice(0, 2).map(y => H.fish(y.g)))); return like ? { why: 'like', like } : { why: '', him, her };
    }
    // 取名：slot 是名額滿了要換掉第幾個。fam 是簡化的族譜：牠們、爸媽、祖父母
    function coin(bid, n, slot) {
      const c = coinWhy(bid); if (c.why || !/^[\u4e00-\u9fff]{4}$/.test(n) || s.mine.some((x, i) => x.n === n && i !== slot) || (s.mine.length >= MINE && !s.mine[slot])) return null;
      const b = brood(bid), fam = [], at = {}, add = (id, up) => { const p = node(id); if (!p) return -1; if (id in at) return at[id]; const i = at[id] = fam.length, o = { g: p.g, n: p.n, d: -1, m: -1 }; fam.push(o); return i; }, q = [c.him.id, c.her.id]; q.forEach(x => add(x));
      let row = q; for (let i = 0; i < 2; i++) { const next = []; for (const id of row) { const p = node(id); if (!p || !p.d) continue; const o = fam[at[id]]; o.d = add(p.d); o.m = add(p.m); for (const x of [p.d, p.m]) if (x in at && !next.includes(x)) next.push(x); } row = next; }
      const r = { n, line: H.fish(c.her.g).line, day: today(), gen: b.gen, same: b.same, near: b.near, fam }; if (s.mine.length < MINE) s.mine.push(r); else s.mine[slot] = r; b.named = n; note('取名' + n); r.first = !s.coined; if (r.first) { s.coined = 1; s.cash += BONUS; s.earned += BONUS; } const first = r.first; delete r.first; return { ...r, first };
    }

    // 受精：剛在隔離盒配過的那隻優先，不然就是缸裡隨便一隻公魚；沒有公魚時，用母魚身體裡存著的精子
    function conceive(m) {
      const l = all().filter(f => f.male && B.fertile(f.g) && !boxed(f.id)), d = m.mate || (l.length ? snap(l[Math.floor(rnd() * l.length)]) : m.last);
      m.mate = null; m.preg = 0; m.dad = d || null; if (d) m.last = d;
    }
    function found(k, bid) { if (k === 'grey' || (s.dex[k] && s.dex[k].bred)) return; s.dex[k] = { day: Math.floor(s.day) + 1, bred: 1 }; s.news.push({ k, b: bid }); }
    function newOrder() {
      const l = B.LIST.filter(b => b.k !== 'wild' && (b.k === 'gold' || s.dex[b.k])), b = l[Math.floor(rnd() * l.length)];
      s.order = { k: b.k, n: 1 + Math.floor(rnd() * 3), pay: Math.round(b.pay * WANT), day: s.day };
    }
    // 這一胎有多像；爸媽都是自己養大的才算連續
    const like = (l, P, M) => { const same = H.alike(l.map(f => H.fish(f.g))); return { same, run: P.d && M.d && same >= SAME && l.length > 3 ? 1 + Math.max(P.run, M.run) : 0 }; };
    // asleep：玩家不在。大魚還是會變老，但不會死，等玩家回來
    function step(dd, asleep) {
      const ev = []; if (over()) return ev;
      const d0 = s.day; s.day = s.long ? s.day + dd : Math.min(DAYS, s.day + dd); dd = s.day - d0; sky();
      // 每天早上看後天的預報，要變熱或變冷就先說一聲
      if (Math.floor(s.day) > Math.floor(d0) && !opt.room) { const f = guess(2); if (!f.to) wx.said = 0; else if (f.to !== wx.said && f.to !== s.season && (s.long || f.day < DAYS)) { wx.said = f.to; ev.push({ type: 'fore', ...f }); } }
      s.temp += (Math.max(air(), s.heater) - s.temp) * (1 - Math.exp(-dd * 1.6 / vol()));
      if (s.day - s.pastAt >= .25) { s.pastAt = s.day; s.past.push(Math.round(s.temp * 100) / 100); if (s.past.length > 5) s.past.shift(); }
      const r = room(), sea = r >= HOT ? 1 : r <= COLD ? -1 : r > 21 && r < 27 ? 0 : s.season; if (sea !== s.season) { s.season = sea; ev.push({ type: 'season', to: sea, room: Math.round(r) }); }
      // 水會蒸發，風扇吹著更快；硬度：珊瑚砂慢慢溶化，細菌處理氨和黑土會讓水變軟
      const lv = Math.max(LOW, s.level - dd * (.002 + .018 * s.set.fan)); if (lv < .9 && s.level >= .9) ev.push({ type: 'low' }); level(lv);
      s.hard += dd * (.02 * s.set.coral / vol() * (24 - s.hard) - (.012 + (s.set.soil && s.soilAge < OLDSOIL ? .03 : 0) / vol()) * (s.hard - 3));

      // 水：吃剩的和便便慢慢變成氨；水妖精海綿裡的細菌會把氨變少
      const v = vol(), jam = crowd(), load = (.012 * all().length + .00022 * s.fry.reduce((a, f) => a + f.len, 0)) * (1 + CROWD.dirty * jam);   // 太擠時細菌處理不完
      s.bact += (s.own.sponge - s.bact) * (1 - Math.exp(-dd / 10));       // 新海綿的細菌要幾天才會變多
      green(dd, ev); const rot = s.waste * (1 - Math.exp(-dd * .12)); s.waste -= rot;
      const eaten = s.amm * (1 - Math.exp(-dd * .24 * (.4 + .6 * s.bact / v))); s.nut = clamp(s.nut + eaten * .9, 0, 5);       // 細菌把氨變成養分
      s.amm = clamp(s.amm + (load * dd + rot * .62) / v - eaten, 0, 4);
      const bad = poison(); illness(dd, bad, ev);

      // 大魚：會餓；母魚的肚子一天天變大，時間到就生
      for (const f of all()) { f.sat = Math.max(0, f.sat - .15 * dd); const top = f.male ? 3 : 4.5; if (f.cm < top) { f.cm = Math.min(top, f.cm + .016 * growAt(s.temp) * clamp(.25 + f.sat * 1.1, 0, 1) * dd); if (!f.male) f.base = baseOf(f.cm); } }
      if (s.pair && s.day >= s.pair.until) { const m = s.adults[s.pair.mom], d = s.adults[s.pair.dad]; s.pair = null; if (m && d) { m.mate = snap(d); if (!m.dad) conceive(m); ev.push({ type: 'paired', dad: d.id, mom: m.id, now: m.dad.id === d.id }); } }
      for (const m of moms()) {
        if (m.old && m.preg < .3) { m.preg = 0; continue; }        // 老了，不再懷孕；肚子已經大了的，生完這一胎
        if (!m.dad && !boxed(m.id)) conceive(m);
        if (!m.dad) continue;
        m.food += (m.sat - m.food) * (1 - Math.exp(-dd / 8));
        m.preg += dd / pregDays(s.temp) * (bad > 1.6 ? .5 : 1) * (m.ill ? .5 : 1) * Math.max(0, 1 - CROWD.preg * jam);   // 很擠時幾乎不生
        if (m.preg >= 1) {
          const dad = m.dad, P = s.ped[dad.id], M = s.ped[m.id], near = Math.round(kin(dad.id, m.id) * 1000) / 1000; conceive(m);
          const n = Math.min(maxFry() - s.fry.length, Math.max(1, Math.round(m.base * (.45 + .7 * m.food) * (.88 + .24 * rnd()) * (1 - CROWD.brood * Math.min(1, jam)) * (1 - .5 * near) * hotBrood(s.temp) * hardGrow(s.hard))));
          if (n > 0) {
            const ids = [], see = {}, b = ++s.uid; for (let i = 0; i < n; i++) { const f = { id: ++s.uid, len: 7.4 + rnd() * .9, mom: m.id, born: s.day, g: B.cross(P.g, m.g, rnd) + ';' + H.cross(P.g, m.g, rnd), b }; s.fry.push(f); ids.push(f.id); const y = B.young(f.g); see[y] = (see[y] || 0) + 1; }
            for (const y in see) found(y, b);
            s.born += n; s.broods.push({ id: b, day: Math.floor(s.day) + 1, mom: m.name, momId: m.id, momLook: m.look, dad: dad.name, dadId: dad.id, dadLook: dad.look, temp: Math.round(s.temp), n, see, near, gen: Math.max(P.gen, M.gen) + 1, ...like(s.fry.slice(-n), P, M) }); tidy(); s.curve.push({ day: s.day, n: s.fry.length });
            tell(m, `生了 ${n} 隻小魚，爸爸是${dad.name}`); tell(s.adults[dad.id], `和${m.name}有了 ${n} 隻小魚`);
            m.urge = -.9;                                     // 剛生完先不追，讓學生看得到小魚
            ev.push({ type: 'birth', mom: m.id, ids, n });
          }
        }
      }

      // 大魚變老：水熱、太擠老得快。活到最後一段會變慢、母魚不再生；時間到了，平均兩天內離開。太擠時大魚也會死，但不會死到只剩公的或母的
      const cr = crush(), pace = line([[20, .85], [25, 1], [30, 1.3], [33, 1.6]], s.temp) * (1 + CROWD.old * cr);
      for (const f of all()) {
        const L = life(f); f.age += dd * pace; if (!f.old && f.age >= L * LIFE.late) { f.old = 1; tell(f, '老了，游得比較慢'); ev.push({ type: 'old', id: f.id, name: f.name, male: !!f.male }); } if (asleep) continue;
        if (f.age >= L) { if (rnd() < dd * .5) pass(f, 'old', ev); } else if (cr && density() > CROWD.tight && rnd() < dd * CROWD.big * cr && all().filter(x => !!x.male === !!f.male).length > 1) pass(f, 'crowd', ev);
      }

      // 小魚：長大；餓、水髒、太熱會少掉
      if (s.fry.length) {
        s.frySat = Math.max(0, s.frySat - .2 * dd);
        const g = .21 * growAt(s.temp) * clamp(.25 + s.frySat * 1.1, 0, 1) * (1 - .5 * clamp(bad - .6, 0, 1)) * (s.box ? .85 : 1) * (s.day < s.rich ? 1.3 : 1) * (gasp() ? .7 : 1) * hardGrow(s.hard) * dayGrow(hours()) * (1 - CROWD.grow * Math.min(1, jam));
        const risk = { water: clamp((bad - .9) * .06, 0, .3) + (gasp() ? .008 : 0), hungry: s.frySat < .05 ? .07 : 0, heat: 0, crowd: CROWD.die * jam + CROWD.kill * cr, old: 0 };
        for (const f of s.fry.slice()) { f.len += g * (f.ill ? .5 : 1) * dd * clamp((34 - f.len) / 10, 0, 1); if (!f.up && f.len >= GROWN) { f.up = B.look(f.g); grow(f); tell(f, `長大了，是${B.OF[f.up].n}${B.male(f.g) ? '公魚' : '母魚'}`); ev.push({ type: 'grown', id: f.id, name: f.name }); } if (f.ill && rnd() < ILL.die * dd) { lose(f.id, 'ill'); ev.push({ type: 'gone', id: f.id, why: 'ill', name: f.name }); continue; } risk.heat = clamp((s.temp - H.range(H.fish(f.g))[1] + .6) / 3, 0, 1) * .0085; risk.old = !asleep && s.day - f.born > LIFE.days * .6 && s.day - f.born > lifeOf(f.g, (litter(f) || {}).near) ? .5 : 0; for (const k in risk) if (rnd() < risk[k] * dd) { if (lose(f.id, k)) ev.push({ type: 'gone', id: f.id, why: k, name: f.name }); break; } }
      } else s.frySat = .8;

      // 母魚追小魚：小魚越小越容易被盯上；母魚越餓、缸子越擠，追得越多
      if (s.fry.length && !s.box) {
        const small = s.fry.reduce((a, f) => a + (f.up ? 0 : clamp((16 - f.len) / 8, 0, 1)), 0) / s.fry.length;
        for (const m of moms()) {
          if (boxed(m.id)) continue;
          m.urge += dd * act * .42 * small * clamp(s.fry.length / 4, .4, 1) * (1 + .8 * (1 - m.sat)) * (1 + .12 * Math.max(0, density() - 2)) * (bad > 1.6 ? .4 : 1) * (.5 + rnd());
          if (m.urge >= 1) { m.urge = 0; ev.push({ type: 'chase', mom: m.id, result: chase() }); }
        }
      }
      // 求偶：水太髒或公魚太餓就不求偶
      courtIn -= dd;
      if (courtIn <= 0) { courtIn = (1.3 + rnd() * 1.2) / (s.long ? LONG.court : 1); const p = l => l[Math.floor(rnd() * l.length)], d = p(all().filter(f => f.male && !f.ill && f.sat > .15 && !boxed(f.id))), m = p(moms().filter(f => !boxed(f.id))); if (bad < 1.6 && d && m) ev.push({ type: 'court', dad: d.id, mom: m.id }); }
      if (!s.order ? s.day >= s.orderAt : s.day - s.order.day > 30) newOrder();                 // 客人的訂單：做完隔 3 天換新的，一個月沒賣也換掉

      if (Math.floor(s.day) > Math.floor(d0)) { for (const f of all()) jot(f, s.day, f.cm); for (const f of pets()) jot(f, s.day, f.len / 10); }
      half += dd; if (half > .5) { half = 0; s.curve.push({ day: s.day, n: s.fry.length }); }
      if (!s.long) tally(dd, Math.floor(d0), bad);
      if (over()) ev.push({ type: 'end' });
      return ev;
    }
    // 課堂 60 天的評分用：一天結束時，看這天有沒有超過一半的時間水太髒、有魚很餓（畫面上寫「很餓」）、太擠
    function tally(dd, day, bad) {
      const e = s.env || (s.env = { days: 0, good: 0, dirty: 0, hungry: 0, crowd: 0, now: [0, 0, 0, 0, 0] }), n = e.now;
      const v = [bad > .9, all().some(f => f.sat < .3) || s.fry.length > 0 && s.frySat < .3, jammed() === 2];
      n[0] += dd; if (v.some(Boolean)) n[4] += dd; v.forEach((x, i) => { if (x) n[i + 1] += dd; });
      if (Math.floor(s.day) <= day && !over()) return;
      const half = n[0] / 2, K = ['dirty', 'hungry', 'crowd'], t = n.slice(1, 4); e.days++;
      if (n[4] <= half) e.good++; else { const top = Math.max(...t); K.forEach((k, i) => { if (t[i] > half || t[i] === top) e[k]++; }); }
      e.now = [0, 0, 0, 0, 0];
    }
    const frail = f => H.frail(H.fish(f.g), (f.id in s.adults ? s.ped[f.id] : litter(f) || {}).near || 0);
    // 生病：體質弱、近親的魚比較容易得病。水溫變太快時抵抗力變差；生病的魚把寄生蟲散到水裡，再傳給別的魚。沒有變太快、水裡也沒有寄生蟲時，不會用到亂數
    function illness(dd, bad, ev) {
      const fish = all().concat(s.fry), d = Math.abs(swing()), weak = clamp((d - SAFE) / 3, 0, 1.5), was = fish.filter(f => f.ill).length, cr = density() > CROWD.tight ? crush() : 0, p = ILL.get * weak + ILL.pass * s.ich * (1 + cr) + CROWD.spot * cr;      // 太擠：容易長白點，也傳得快
      if (p > 1e-4) for (const f of fish) if (!f.ill && rnd() < p * dd * frail(f)) { f.ill = 1; tell(f, '身上長了白點'); }
      const heal = ILL.heal * line([[16, .5], [20, .7], [25, 1]], s.temp) * (weak ? 0 : 1) * (bad > .9 ? .5 : 1) * (1 - .4 * Math.min(1, cr)); let now = 0; for (const f of fish) if (f.ill) { f.ill -= heal * dd; if (f.ill <= 0) { delete f.ill; tell(f, '白點不見了'); } else now++; }
      s.ich = clamp(s.ich + (ILL.shed * now / Math.max(1, fish.length) - ILL.fade * s.ich) * dd, 0, 2); if (s.ich < .004 && !now) s.ich = 0;
      if (now && !was) ev.push({ type: 'ill', n: now }); if (was && !now) ev.push({ type: 'well' });
    }
    // 能躲的地方越多，越不容易追到。有金魚藻或水蘊草時，沒追到就是小魚躲進水草；不然只是游開
    function chase() { const hit = line([[0, .85], [1, .4], [2, .15], [3, .1], [6, .05]], cover()) / act; return rnd() < hit ? 'eat' : s.plants || s.set.elodea ? 'hide' : 'away'; }

    /* ---------- 水草、藻、底螺、黑土、二氧化碳 ---------- */
    function green(dd, ev) {
      const S = s.set, vo = vol(), hot = poison(); if (S.soil) { const a = s.soilAge; s.soilAge += dd; s.amm = clamp(s.amm + .25 * Math.exp(-a / 7) * dd / vo, 0, 4); s.nut += .05 * Math.exp(-a / 80) * dd / vo; }      // 黑土：剛放時放出氨，之後慢慢放出養分
      if (S.co2) { s.gas -= GASDAYS[S.co2] * vo * dd; if (s.gas <= 0) { s.gas = 0; S.co2 = 0; note('二氧化碳用完'); ev.push({ type: 'nogas' }); } }
      if (S.auto && s.day >= s.autoAt) { s.autoAt = s.day + 3; if (s.feedN) { const r = feed(); ev.push({ type: 'auto', left: r.left, last: !s.feedN }); } }
      let U = 0; const H = hours(), light = (1 - .5 * s.algae) * leafLight(H), fresh = S.soil && s.soilAge < OLDSOIL;
      for (const k in VEG) {
        const n = placed(k), v = VEG[k]; if (!n) continue; const was = vegState(k), rooted = k === 'elodea' || k === 'carpet', food = clamp((s.nut + (rooted && fresh ? .4 : 0)) / v.need, 0, 1);
        let to = food * light * (S.co2 ? 1 : v.co2) * (1 - .3 * clamp(hot - 1.2, 0, 1)); if (k === 'elodea') to *= line([[28, 1], [32, .5]], s.temp); if (k === 'fern' && !S.stone && !S.wood) to *= .15; if (k === 'carpet' && !fresh) to *= .45;
        s.hp[k] += (to - s.hp[k]) * (1 - Math.exp(-dd * (to < s.hp[k] ? .12 : .09))); const hp = s.hp[k]; U += n * v.eat * hp;
        s.waste += n * dd * (.003 + .05 * clamp(.5 - hp, 0, .5)); if (vegState(k) > was) ev.push({ type: 'pale', k, state: vegState(k) });                 // 葉子爛掉會弄髒水
        if (hp < .2) { if (k === 'plant') s.plants--; else S[k]--; s.own[k]--; s.waste += .4; s.hp[k] = .35; note(GOODS[k].n + '爛掉'); ev.push({ type: 'rot', k }); continue; }
        if (hp > .7 && s.own[k] < GOODS[k].max && (s.sprout[k] += dd * v.grow * hp * food * H / 13 * (S.co2 ? 1.8 : 1)) >= 1) { s.sprout[k] = 0; s.own[k]++; ev.push({ type: 'sprout', k }); }       // 長多了，可以再分出一叢
      }
      U /= vo; s.amm -= s.amm * (1 - Math.exp(-dd * .05 * U)); s.nut -= s.nut * (1 - Math.exp(-dd * (.02 + .09 * U * s.nut / (s.nut + .4))));
      s.algae = clamp(s.algae + dd * ((.05 * clamp((s.nut - NUT[1]) / 1.2, 0, 1) * algaeLight(H) + .005 * algaeLong(H) * clamp(s.nut / .4, 0, 1)) * (1 - s.algae) - s.algae * (.05 * clamp((1.3 - s.nut) / 1.3, 0, 1) + .002 * s.snail)), 0, 1);       // 養分太多或燈照太久就長藻，藻會擋光
      if (s.snail) {
        const ate = s.waste * (1 - Math.exp(-dd * .02 * s.snail)); s.waste -= ate; s.amm = clamp(s.amm + (ate * .2 + .0009 * s.snail * dd) / vo, 0, 4);
        s.snail += s.snail * (.085 * clamp(s.waste / .7, 0, 1) - .012) * (1 - s.snail / SNAILS / vo) * dd; if (s.snail < .6) s.snail = 0; if (s.snail > 24 && s.day > s.snailAt) { s.snailAt = s.day + 20; ev.push({ type: 'snails' }); }
      }
    }
    // 放幾個到魚缸裡。水草新放的比較健康，和原本的平均
    function place(k, n) {
      const now = placed(k); n = clamp(n, 0, k === 'co2' ? (s.gas > 0 ? 2 : 0) : k === 'timer' ? (s.own.timer ? 3 : 0) : s.own[k] || 0); if (n === now) return;
      if (k === 'big') { if (n) { s.amm /= BIGGER; s.nut /= BIGGER; s.temp += (room() - s.temp) * (1 - 1 / BIGGER); s.hard += (TAP - s.hard) * (1 - 1 / BIGGER); s.level = 1; } s.set.big = n; note(n ? '換大魚缸' : '換回小魚缸'); return; }       // 原本的水一起搬過去，不夠的加乾淨的水
      if (VEG[k] && n > now) s.hp[k] = (s.hp[k] * now + .9 * (n - now)) / n; if (k === 'plant') s.plants = n; else s.set[k] = n; if (k === 'auto' && n) s.autoAt = s.day + .3;
      const g = GOODS[k]; note(k === 'timer' ? (n ? `燈 ${HOURS[n]} 小時` : '不用定時燈') : k === 'fan' ? (n ? '開風扇' : '關風扇') : k === 'co2' ? (n ? `二氧化碳${n > 1 ? '開大' : '開小'}` : '關二氧化碳') : n ? (g.max > 1 ? `${g.n} ${n} ${g.unit}` : '放' + g.n) : '拿掉' + g.n);
    }

    /* ---------- 長大、買賣、配種 ---------- */
    function grow(f) { const b = s.broods.find(x => x.id === f.b); if (b) { const y = B.young(f.g), k = f.up + (B.male(f.g) ? '-m' : '-f'); if (b.see[y]) b.see[y]--; b.see[k] = (b.see[k] || 0) + 1; } if (f.b) found(f.up, f.b); }
    // 長大的小魚，同一種放一起；賣的時候先賣大的
    function groups(bid) { const o = {}; for (const f of s.fry) if (f.up && !f.ill && !f.name && (!bid || f.b === bid)) { const k = f.up + (B.male(f.g) ? '-m' : '-f'); (o[k] = o[k] || { key: k, look: f.up, male: B.male(f.g), ids: [], thin: s.frySat < .3, price: price(f.up, s.frySat < .3) }).ids.push(f.id); } const len = id => s.fry.find(f => f.id === id).len; return Object.values(o).sort((a, b) => B.LIST.findIndex(x => x.k === a.look) - B.LIST.findIndex(x => x.k === b.look) || b.male - a.male).map(x => { x.ids.sort((a, b) => len(b) - len(a)); return x; }); }
    const price = (k, thin, big) => Math.max(1, Math.floor((B.OF[k].pay + (big ? BIGPAY : 0)) * (thin ? .5 : 1)));
    // pick：{ 'gold-m': 2, hua: 1 }，要賣哪些；回傳明細。客人要的那種先照客人的價錢算
    function bill(pick, bid) {
      const g = groups(bid), lines = []; let left = s.order ? s.order.n : 0, total = 0, n = 0, hit = 0;
      for (const k in pick) { let c = pick[k]; if (!c) continue; const a = s.adults[k], x = a ? { look: a.look, price: price(a.look, a.sat < .3 || a.ill, 1), t: a.name } : g.find(y => y.key === k); if (!x) continue; if (!a) c = Math.min(c, x.ids.length);
        const t = x.t || B.OF[x.look].n + (x.male ? '公魚' : '母魚'), o = s.order && s.order.k === x.look && s.order.pay > x.price ? Math.min(c, left) : 0; left -= o; hit += o; n += c;
        if (o) { lines.push({ t: t + '，客人要的', n: o, sum: o * s.order.pay }); total += o * s.order.pay; } if (c - o) { lines.push({ t, n: c - o, sum: (c - o) * x.price }); total += (c - o) * x.price; } }
      return { lines, total, n, hit };
    }
    function stays(pick) { const l = all().filter(f => !pick[f.id]), keep = m => !all().some(f => !!f.male === m) || l.some(f => !!f.male === m); return keep(true) && keep(false); }       // 不能把最後一隻公魚或母魚賣掉
    function sell(pick, bid) {
      if (!stays(pick)) return null; const b = bill(pick, bid), g = groups(bid), out = new Set(); if (!b.n) return null;
      for (const k in pick) { if (!pick[k]) continue; if (s.adults[k]) { if (boxed(k)) s.pair = null; leave(s.adults[k], 'sold'); delete s.adults[k]; } else { const x = g.find(y => y.key === k); if (x) x.ids.slice(0, pick[k]).forEach(i => out.add(i)); } }
      s.fry = s.fry.filter(f => !out.has(f.id)); s.cash += b.total; s.earned += b.total; s.sold += out.size; if (out.size) { s.curve.push({ day: s.day, n: s.fry.length }); note(`賣掉 ${out.size} 隻`); }
      if (b.hit && (s.order.n -= b.hit) <= 0) { s.order = null; s.orderAt = s.day + 3; } return b;
    }
    function nameFor(g, lk) { const x = g[0], used = new Set([...all(), ...pets()].map(f => f.name)), l = [...(lk === 'gold' ? NAMES['g' + x] : []), ...NAMES[x]]; for (let i = 1; ; i++) for (const n of l) { const t = i > 1 ? n + i : n; if (!used.has(t)) return t; } }
    function addBig(g, cm, from) { const male = B.male(g), id = 'k' + ++s.uid, lk = B.look(g), f = s.adults[id] = { id, name: from && from.name || nameFor(g, lk), cm, bio: from ? from.bio || bioOf(from) : { how: 'buy', day: today(), pts: [], ev: [] }, sat: .6, eats: male ? .6 : 1, g, look: lk, age: 0 }; s.ped[id] = { g, n: f.name, d: '', m: '', gen: 1, near: 0, run: 0, b: 0 }; if (from) { const b = litter(from); if (b) Object.assign(s.ped[id], { d: s.ped[b.dadId] ? b.dadId : '', m: s.ped[b.dadId] ? from.mom : '', gen: b.gen, near: b.near, run: b.run, b: b.id }); } f.age = from ? Math.max(0, s.day - from.born) : life(f) * LIFE.shop; if (male) f.male = true; else Object.assign(f, { preg: 0, base: baseOf(cm), food: .6, urge: -.5, dad: null, mate: null, last: null }); jot(f, s.day, cm); if (from) tell(f, '變成大魚，可以當爸媽了'); return f; }
    // 買東西。kind：哪一種魚。回傳 null＝不能買
    const alone = id => (id === 'm' || id === 'f') && !all().some(f => !!f.male === (id === 'm')) && s.cash < GOODS[id].price;      // 公魚或母魚都沒有了，又沒錢買：店長送一隻
    const cost = id => id === 'feed' && !s.feedN && s.cash < GOODS.feed.price || alone(id) ? 0 : GOODS[id] ? GOODS[id].price : B.OF[id].buy[1];      // 飼料用完又沒錢時，店長送一罐
    function why(id) { const g = GOODS[id], fish = !g || g.kinds; if (g && g.max && s.own[id] >= g.max && !(id === 'soil' && s.soilAge > OLDSOIL)) return 'max'; if (id === 'snail' && s.snail > 20) return 'max'; if (fish && all().length + (id === 'albino' ? 2 : 1) > maxBig()) return 'full'; return s.cash < cost(id) ? 'cash' : ''; }
    function buy(id, kind) {
      if (why(id)) return null; s.cash -= cost(id);
      if (id === 'feed') s.feedN += GOODS.feed.add; else if (id === 'test') s.testN += GOODS.test.add; else if (id === 'shrimp') s.shrimp += GOODS.shrimp.add; else if (id === 'co2') s.gas += GOODS.co2.add; else if (id === 'snail') { s.snail += GOODS.snail.add; note('放底螺'); } else if (id === 'soil') { s.own.soil = 1; s.soilAge = 0; } else if (GOODS[id] && GOODS[id].room) { s.own[id] = 1; deck(id, 1); } else if (GOODS[id] && !GOODS[id].kinds) s.own[id]++;
      else { const k = GOODS[id] ? kind : id, sex = GOODS[id] ? [id] : { 公魚: ['m'], 母魚: ['f'], 一對: ['m', 'f'] }[B.OF[k].buy[0]]; if (!s.dex[k]) s.dex[k] = { day: Math.floor(s.day) + 1 }; note('買' + B.OF[k].n); return sex.map(x => addBig(H.fill(B.stock(k, x, rnd), rnd), x === 'm' ? 2.8 : 4)); }
      return true;
    }
    // 可以當爸媽的魚：大魚、認養的小魚，再加長大的小魚（一隻一隻列出來，新的一胎在前面）
    const parents = male => [...all().filter(f => !!f.male === male).map(f => ({ id: f.id, name: f.name, look: f.look, cm: f.cm, ok: B.fertile(f.g), big: f })), ...s.fry.filter(f => f.up && !f.ill && B.male(f.g) === male).sort((a, b) => !!b.name - !!a.name || b.b - a.b || b.len - a.len).map(f => ({ id: 'f' + f.id, name: f.name || '', look: f.up, cm: f.len / 10, ok: B.fertile(f.g), b: f.b }))];
    function promote(id) { if (s.adults[id]) return s.adults[id]; const i = s.fry.findIndex(f => 'f' + f.id === id); if (i < 0) return null; const f = s.fry[i]; s.fry.splice(i, 1); s.kept++; const a = addBig(f.g, f.len / 10, f); a.from = f.id; s.curve.push({ day: s.day, n: s.fry.length }); return a; }
    function pairWhy(d, m) { if (!s.own.box) return 'nobox'; if (s.box) return 'fry'; if (s.pair) return 'busy'; const l = [...parents(true), ...parents(false)], a = l.find(x => x.id === d), b = l.find(x => x.id === m); if (!a || !b) return 'none'; if (!a.ok) return 'fin'; if (b.big && b.big.old) return 'old'; return all().length + !a.big + !b.big > maxBig() ? 'full' : ''; }
    function pair(d, m) { if (pairWhy(d, m)) return null; const a = promote(d), b = promote(m); s.pair = { dad: a.id, mom: b.id, until: s.day + PAIRDAYS }; note(`${a.name}配${b.name}`); tell(a, `和${b.name}住進隔離盒`); tell(b, `和${a.name}住進隔離盒`); return [a, b]; }
    // 擺件：擺出來或收起來
    function deck(k, on) { const g = GOODS[k]; if (!g || !g.room || !s.own[k]) return; if (on && g.only) for (const q in s.room) if (GOODS[q].only === g.only) delete s.room[q]; if (on) s.room[k] = 1; else delete s.room[k]; }
    // 取名字。id：大魚的 id，或小魚的 'f12'；回傳空字串＝成功，不然是哪裡不行。小魚的名字給空的＝不認養了
    const fishOf = id => s.adults[id] || s.fry.find(f => 'f' + f.id === id);
    function nameWhy(id, t) { const f = fishOf(id); if (!f) return 'none'; if (!B.NAME.test(t)) return 'bad'; if ([...all(), ...pets()].some(x => x !== f && x.name === t)) return 'same'; return !f.name && pets().length >= PETS ? 'full' : ''; }
    function rename(id, t) {
      const f = fishOf(id); if (f && !t && !s.adults[id]) { delete f.name; delete f.bio; return ''; } const w = nameWhy(id, t); if (w) return w; if (!f.name) f.bio = bioOf(f); f.name = t; if (s.ped[id]) s.ped[id].n = t;
      if (s.adults[id]) { const fix = o => { if (o && o.id === id) o.name = t; }; for (const m of all()) { fix(m.dad); fix(m.mate); fix(m.last); } for (const x of [...all(), ...pets(), ...s.gone]) if (x.bio) { fix(x.bio.dad); fix(x.bio.mom); } for (const b of s.broods) { if (b.dadId === id) b.dad = t; if (b.momId === id) b.mom = t; } }
      return '';
    }
    // 建議的名字：沒有人用過的
    function idea(id) { const f = fishOf(id), used = new Set([...all(), ...pets()].map(x => x.name)), l = IDEAS.filter(n => !used.has(n)); return f && l.length ? l[Math.floor(Math.random() * l.length)] : ''; }

    function feed(live) {                                           // live：豐年蝦
      if (live ? !s.shrimp : !s.feedN) return null; if (live) { s.shrimp--; s.rich = s.day + 4; } else s.feedN--;
      let left = (live ? .6 : .885) * all().reduce((a, f) => a + f.eats, 0), ate = 0;          // 魚越多倒越多；不餓的時候倒了就會剩
      const kids = () => { const need = s.fry.reduce((a, f) => a + f.len * .0022, 0) * (1 - s.frySat), k = Math.min(left, need); if (need > 0) s.frySat += (1 - s.frySat) * k / need; left -= k; ate += k; };
      if (live) kids(); for (const f of all().sort((a, b) => a.sat - b.sat)) { const k = Math.min(left, (1 - f.sat) * f.eats); f.sat += k / f.eats; left -= k; ate += k; } if (!live) kids();
      s.waste += left * .8 + ate * .15; return { left };
    }

    return {
      s, step, feed, place, placed, room, forecast, guess, hours, lit, hardState, litres, vol, maxFry, maxBig, co2, gasp, vegState, nutState, cover, scoop() { const n = Math.round(s.snail); s.snail = Math.max(0, n > 4 ? Math.floor(n / 2) : 0); return n - s.snail; }, kin, near: nearOf, node, tidy, brood, sibs, coinWhy, coin, groups, bill, stays, sell, cost, why, buy, parents, pairWhy, pair, all, boxed, pets, deck, fishOf, nameWhy, rename, idea, bioOf,
      worth: id => price(s.adults[id].look, s.adults[id].sat < .3 || s.adults[id].ill, 1),                 // 一隻大魚賣多少
      small: () => s.fry.filter(f => !f.up),
      // 新體色的獎勵：畫面秀出來的時候才給錢
      claim() { const x = s.news.shift(); if (!x) return null; s.cash += BONUS; s.earned += BONUS; return { k: x.k, brood: s.broods.find(b => b.id === x.b) }; },
      density, crowd, crush, life, jammed, poison, swing, sick, chase,
      eaten: id => lose(id, 'eaten'),
      // 送養：先送原色的、再送大的；太小的不能送。回傳送出幾隻
      big: () => s.fry.filter(f => f.len >= GIVE && !f.ill && !f.name).length,
      give(n) { const l = s.fry.filter(f => f.len >= GIVE && !f.ill && !f.name).sort((a, b) => plain(b) - plain(a) || b.len - a.len).slice(0, Math.max(0, n)), ids = new Set(l.map(f => f.id)); if (!l.length) return 0; s.fry = s.fry.filter(f => !ids.has(f.id)); s.given += l.length; s.curve.push({ day: s.day, n: s.fry.length }); note(`送養 ${l.length} 隻`); return l.length; },
      // 離開之後：照同一套規則往前算，沒有畫面。回傳離開前後的差別，給變化報告用
      away(ms) {
        const raw = Math.max(0, ms || 0) / 36e5 / LONG.hours, days = s.long ? Math.min(LONG.max, raw) : 0, look = () => ({ day: s.day, n: s.fry.length, born: s.born, amm: s.amm, jam: jammed(), temp: s.temp, ill: sick(), room: room(), level: s.level, veg: Object.fromEntries(Object.keys(VEG).filter(placed).map(k => [k, vegState(k)])), snail: Math.round(s.snail), sat: Object.fromEntries(all().map(f => [f.id, f.sat])), old: all().filter(f => f.old).map(f => f.id), up: s.fry.filter(f => f.up).length, frySat: s.frySat });
        const from = look(), lost = { ...s.lost };
        for (let left = days; left > 1e-9;) { const d = Math.min(.02, left); left -= d; for (const e of step(d, true)) if (e.type === 'chase' && e.result === 'eat') { const v = s.fry.filter(f => !f.up && f.len < 16).sort((a, b) => a.len - b.len)[0]; if (v) lose(v.id, 'eaten'); } }
        return { days, capped: raw > LONG.max, from, to: look(), lost: Object.fromEntries(Object.keys(lost).map(k => [k, s.lost[k] - lost[k]])) };
      },
      siphon() { s.waste *= .12; s.amm *= .96; s.ich *= .4; },
      change() { const k = .75 * s.level; s.amm *= k; s.nut *= k; s.hard = s.hard * k + TAP * (1 - k); s.waste *= .92; s.ich *= .75; s.temp += (room() - s.temp) * (1 - k); s.level = 1; },        // 換掉四分之一，再加到滿
      topUp() { const k = s.level; s.temp += (room() - s.temp) * (1 - k); level(1); },
      heat(t) { if (!s.own.heat) return; s.heater = t; note(t ? `加熱 ${t} °C` : '關加熱器'); },
      plant: n => place('plant', n),
      setBox(on) { on = !!(on && s.own.box && !s.pair); if (on === s.box) return; s.box = on; note(on ? '用隔離盒' : '拿掉隔離盒'); },
      record(v) { s.testN = Math.max(0, s.testN - 1); s.test = { value: v, day: s.day }; },
      // 同一種行為只有第一次給卡和獎勵
      // full：道具已經有最多了，只給錢
      discover(k) {
        if (!CARDS[k] || s.cards[k]) return null; const p = CARDS[k].prize, g = GOODS[p], c = s.cards[k] = { day: Math.floor(s.day) + 1 }; s.cash += BONUS; s.earned += BONUS;
        if (p === 'feed') s.feedN += g.add; else if (p === 'test') s.testN += g.add; else if (p === 'shrimp') s.shrimp += g.add; else if (s.own[p] < g.max) s.own[p]++; else c.full = 1;
        return c;
      }
    };
  }
  const api = { SAME, RUNS, MINE, ROOMS, PETS, GONE, DAYS, LITRE, ROOM, MAXFRY, CROWD, LIFE, LONG, GIVE, CHIPS, CARDS, GOODS, GROWN, BONUS, START, MAXBIG, PAIRDAYS, VEG, NUT, OLDSOIL, TAP, HOURS, FANCOOL, AHEAD, SAFE, create, pregDays };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.RULES = api;
})(typeof window !== 'undefined' ? window : globalThis);
