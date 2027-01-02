/* 全站共用：教具清單＋呼叫收資料程式。首頁、老師專區都會載入（要放在 config.js 後面）。
 * 新增教具：在 TOOLS 加一筆。upload: true 代表這個教具可以開課收資料（Code.gs 的 TOOLS 也要有同一個 id）。 */
(function () {
  const PSP = window.PSP = window.PSP || {};
  PSP.TOOLS = [
    {
      id: 'sun-observer',
      href: 'sun-observer/',
      title: '太陽觀測模擬器',
      desc: '用竿子、細繩和指北針觀測太陽：轉動方位盤對準北方，判斷太陽方位，再用量角器量出高度角。時間跟著真實時鐘走，也可以自己調整。',
      level: '國小', topic: '天文', tags: ['3D 操作', '可開課收資料'],
      art: 'sun', upload: true
    },
    {
      id: 'mohs-hardness',
      href: 'mohs-hardness/',
      title: '摩氏硬度模擬器',
      desc: '拿起博物館掃描的真實礦物標本，用指甲、銅幣、鐵釘、玻璃片刮刮看，分辨刮痕和粉末，推測硬度並排出自己的硬度尺。分 3、6、9 顆三種模式。',
      level: '國中', topic: '地球科學', tags: ['3D 操作', '可開課收資料'],
      art: 'rock', upload: true
    },
    {
      id: 'em-accelerator',
      href: 'em-accelerator/',
      title: '電磁加速器',
      desc: '自己繞線圈、選電池，讓鋼珠沿著軌道加速去撞倒積木、飛越缺口、衝過迴圈。只改一樣東西做公平測試，收集發現卡，找出讓電磁鐵變強的方法；過關後還能在沙盒蓋自己的軌道。',
      level: '國小', topic: '電與磁', tags: ['3D 遊戲', '可開課收資料', '續玩碼'],
      art: 'coil', upload: true
    },
    {
      id: 'toy-repairer',
      href: 'toy-repairer/',
      title: '玩具修復師',
      desc: '接下爺爺的修復小店，用 20 天修好小鎮居民送來的手電筒、收音機、音樂盒和招牌燈。先問客人、判斷原因，再親手拆開來修，學會通路、短路、串聯、並聯、保險絲和分壓。',
      level: '國小', topic: '電與磁', tags: ['故事遊戲', '可開課收資料', '續玩碼'],
      art: 'lamp', upload: true
    },
    {
      id: 'guppy',
      href: 'guppy/',
      title: '孔雀魚育種師',
      desc: '挑魚配種，養出自己的品種。先照顧好一缸孔雀魚：餵魚、換水、種水草，用相機發現牠們求偶、生小魚、躲進水草；再一代一代挑選、取名，放上線上圖譜給大家看。',
      level: '國小', topic: '生物', tags: ['3D 遊戲', '可開課收資料', '續玩碼'],
      art: 'fish', upload: true
    }
  ];
  PSP.tool = id => PSP.TOOLS.find(t => t.id === id) || null;
  PSP.ready = () => typeof PSP.uploadUrl === 'string' && /^(https:\/\/script\.google\.com\/|http:\/\/localhost[:/])/.test(PSP.uploadUrl);
  PSP.api = async body => {
    if (!PSP.ready()) throw Object.assign(new Error('網站還沒設定收資料程式。'), { server: true });
    let r;
    try {
      r = await fetch(PSP.uploadUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) });
    } catch (e) { throw new Error('網路好像不通，請稍後再試。'); }
    let j;
    try { j = await r.json(); } catch (e) { throw new Error('收資料程式沒有正確回應，請稍後再試。'); }
    if (!j.ok) throw Object.assign(new Error(j.error || '發生錯誤'), { server: true, code: j.code });
    return j;
  };
  // 網站根目錄（首頁在 /，老師專區在 /teacher/）
  PSP.root = new URL('.', document.currentScript ? document.currentScript.src : location.href).href;
  PSP.joinUrl = (toolId, pin) => { const t = PSP.tool(toolId); return new URL((t ? t.href : '') + '?pin=' + pin, PSP.root).href; };
})();
