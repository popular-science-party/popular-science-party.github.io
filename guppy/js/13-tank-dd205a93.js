/* 小樣的 3D 魚缸：場景和設備取自第一版 ../src/scene.js，魚和行為是新的。單位是公分。
   makeTank(canvas, { onSeen, onEaten, onPick })；先 await load()，再 start(規則的狀態)，每一格呼叫 frame(秒)
   小魚缸和大魚缸是兩個 3D 場景（makeScene），共用畫面、魚的形狀和貼圖。狀態的 set.big 變了，gear() 或 start() 會自己換過去 */
function makeTank(canvas, hooks) {
  'use strict';
  const SIZE = [{ W: 30, D: 18, H: 20, WATER: 17 }, { W: 40, D: 22, H: 23.5, WATER: 20.4 }], both = [];
  const shared = { renderer: new THREE.WebGLRenderer({ canvas, antialias: true }), geoOf: {}, texOf: {}, imgOf: {}, faces: {}, pics: {}, view: { on: false, x: 0, y: 9, r: 300, cx: 0, cy: 0 }, orbit: { yaw: -.2, pitch: .11, dist: 1 }, box: { x: 0, y: 0, w: 0, h: 0, tight: false } };      // box：介面留給魚缸的空位
  const at = i => both[i] = both[i] || makeScene(canvas, hooks, shared, SIZE[i]), base = at(0); let cur = base, st = null; base.awake = true;
  function swap() { const t = at(st.set.big ? 1 : 0); if (t === cur) return false; cur.rest(); cur.awake = false; cur = t; cur.awake = true; return true; }
  const out = { view: shared.view, orbit: shared.orbit, box: shared.box, load: () => base.load(), portraits: () => base.portraits(), face: k => base.face(k), thumb: k => base.thumb(k),      // 照片一律在小魚缸拍
    start(s) { st = s; swap(); cur.start(s); }, gear() { if (swap()) cur.start(st); else cur.gear(); }, get adults() { return cur.adults; }, get fry() { return cur.fry; }, get sick() { return cur.sick; }, get info() { return cur.info; } };
  for (const k of ['frame', 'court', 'chase', 'birth', 'lost', 'pass', 'sync', 'project', 'kindOf', 'pan', 'feed', 'siphon', 'change', 'openCam', 'closeCam', 'centre', 'say', 'kid']) out[k] = (...a) => cur[k](...a);
  return out;
}
function makeScene(canvas, hooks, shared, size) {
  'use strict';
  const { W, D, H, WATER } = size, T = THREE, GRAVEL = 2.4, KX = W / 30, KZ = D / 18, UP = WATER - 17, X = W / 2, Z = D / 2;       // KX、KZ：比小魚缸寬幾倍、深幾倍；UP：水面高多少
  const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const renderer = shared.renderer;
  renderer.outputEncoding = T.sRGBEncoding;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = .92;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(36, 1, .1, 400);

  /* ---------- 貼圖 ---------- */
  function tex(w, h, draw, repeat) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8;
    if (repeat) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
    return t;
  }
  scene.background = tex(16, 512, (g, w, h) => {
    const k = g.createLinearGradient(0, 0, 0, h);
    k.addColorStop(0, '#0d2732'); k.addColorStop(.6, '#1d4a58'); k.addColorStop(1, '#3b6a70');
    g.fillStyle = k; g.fillRect(0, 0, w, h);
  });

  const room = scene.background, sea = new T.Color(0x3c8590);
  scene.fog = new T.Fog(0x3c8590, 1e5, 2e5);                 // 平常看不到；用相機觀察時拉近，變成在水裡看東西

  /* ---------- 燈光 ---------- */
  const hemi = new T.HemisphereLight(0xeaf6ff, 0x8a7a60, .62); scene.add(hemi);
  const sun = new T.DirectionalLight(0xfff6e6, 1.15);
  sun.position.set(-8, 44, 18); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
  Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 5, far: 90 });
  scene.add(sun);
  const fill = new T.DirectionalLight(0xcfe8ff, .45); fill.position.set(14, 12, 40); scene.add(fill);

  /* ---------- 桌子、魚缸 ---------- */
  const std = (o) => new T.MeshStandardMaterial(Object.assign({ roughness: .6 }, o));
  const mesh = (geo, mat, x = 0, y = 0, z = 0, parent = scene, shadow = true) => {
    const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = shadow; parent.add(m); return m;
  };
  const wood = tex(1024, 512, (g, w, h) => {
    g.fillStyle = '#a87443'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) {
      const y = Math.random() * h, a = rnd(.03, .13);
      g.strokeStyle = Math.random() < .6 ? `rgba(110,68,30,${a})` : `rgba(255,226,180,${a})`;
      g.lineWidth = rnd(.5, 2.6); g.beginPath(); g.moveTo(0, y);
      g.bezierCurveTo(w * .3, y + rnd(-9, 9), w * .7, y + rnd(-9, 9), w, y); g.stroke();
    }
  }, [2, 2]);
  mesh(new T.BoxGeometry(150, 3, 80), std({ map: wood, roughness: .55 }), 0, -2, 0).castShadow = false;
  const under = mesh(new T.BoxGeometry(149, 90, 78), std({ color: 0x2c1809, roughness: .8 }), 0, -48, 0, scene, false); under.visible = false;      // 桌子下面的櫃子，看整個房間的時候才看得到
  mesh(new T.BoxGeometry(W + 1.4, .5, D + 1.4), std({ color: 0x2a2e31 }), 0, -.25, 0);
  const deco = makeRoom({ T, scene, mesh, std, tex, rnd, W, D, H });

  const glass = new T.MeshStandardMaterial({ color: 0xbfe3e6, transparent: true, opacity: .1, roughness: .05, metalness: .1, depthWrite: false });
  const edge = new T.MeshStandardMaterial({ color: 0x9fd2d0, transparent: true, opacity: .55, roughness: .15, depthWrite: false });
  const g3 = .3;
  [[W, H, g3, 0, D / 2], [g3, H, D, -W / 2, 0], [g3, H, D, W / 2, 0]].forEach(([w, h, d, x, z]) => { const m = mesh(new T.BoxGeometry(w, h, d), glass, x, H / 2, z, scene, false); m.renderOrder = 8; });
  // 背面貼深色背板，小魚才看得清楚
  const back = tex(64, 512, (g, w, h) => {
    const k = g.createLinearGradient(0, 0, 0, h); k.addColorStop(0, '#2c6470'); k.addColorStop(.6, '#163b47'); k.addColorStop(1, '#0d242d');
    g.fillStyle = k; g.fillRect(0, 0, w, h);
  });
  mesh(new T.BoxGeometry(W + .3, H, .3), std({ map: back, roughness: .9 }), 0, H / 2, -D / 2 - .15);
  for (const x of [-1, 1]) for (const z of [-1, 1]) mesh(new T.BoxGeometry(.34, H, .34), edge, x * W / 2, H / 2, z * D / 2, scene, false).renderOrder = 9;
  for (const z of [-1, 1]) mesh(new T.BoxGeometry(W + .3, .34, .34), edge, 0, H, z * D / 2, scene, false).renderOrder = 9;
  for (const x of [-1, 1]) mesh(new T.BoxGeometry(.34, .34, D), edge, x * W / 2, H, 0, scene, false).renderOrder = 9;
  // 缸燈
  const lamp = new T.Group(); scene.add(lamp);
  mesh(new T.BoxGeometry(W * .72, .9, 4.4), std({ color: 0xf3f4f2, roughness: .35 }), 0, H + 4.2, -3, lamp);
  const tubeM = new T.MeshBasicMaterial({ color: 0xffffff }); mesh(new T.BoxGeometry(W * .68, .12, 3.6), tubeM, 0, H + 3.72, -3, lamp, false);
  for (const x of [-1, 1]) mesh(new T.CylinderGeometry(.18, .18, 4.4, 10), std({ color: 0x8b9296, metalness: .6 }), x * W * .33, H + 1.9, -D / 2 + .1, lamp);
  lamp.traverse(m => { m.castShadow = false; });          // 燈架的影子會落在背板上，很干擾

  // 底砂：一層底＋真的小石頭
  const sand = tex(512, 512, (g, w, h) => {
    g.fillStyle = '#6e6354'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 5200; i++) { const v = rnd(40, 140); g.fillStyle = `rgb(${v},${v * .9},${v * .76})`; g.beginPath(); g.ellipse(Math.random() * w, Math.random() * h, rnd(1.5, 4.5), rnd(1.5, 3.5), rnd(0, 3), 0, 7); g.fill(); }
  }, [2, 1.2]);
  const slab = mesh(new T.BoxGeometry(W - .4, GRAVEL, D - .4), std({ map: sand, roughness: 1 }), 0, GRAVEL / 2, 0); let pebbles;
  const M = new T.Object3D(), col = new T.Color();
  {
    const n = Math.round(1080 * KX * KZ + 420 * KX), im = new T.InstancedMesh(new T.DodecahedronGeometry(.28, 0), std({ roughness: .85 }), n);
    for (let i = 0; i < n; i++) {
      const front = i < 420 * KX;   // 前面那一排貼著玻璃，從側面看得到
      M.position.set(rnd(-W / 2 + .5, W / 2 - .5), front ? rnd(.2, GRAVEL + .1) : GRAVEL + rnd(-.1, .15), front ? D / 2 - .42 : rnd(-D / 2 + .5, D / 2 - .5));
      M.rotation.set(rnd(0, 6), rnd(0, 6), rnd(0, 6)); M.scale.set(rnd(.6, 1.5), rnd(.5, 1), rnd(.6, 1.4)); M.updateMatrix(); im.setMatrixAt(i, M.matrix);
      const v = Math.pow(rnd(.25, .66), 2); im.setColorAt(i, col.setRGB(v, v * .86, v * .68));
    }
    im.receiveShadow = true; scene.add(im); pebbles = im;
  }

  /* ---------- 水：水面、水色、光紋 ---------- */
  const haze = new T.MeshBasicMaterial({ color: 0x8fd0cf, transparent: true, opacity: .05, depthWrite: false });
  const hazeBox = mesh(new T.BoxGeometry(W - .4, WATER - GRAVEL, D - .5), haze, 0, (WATER + GRAVEL) / 2, 0, scene, false); hazeBox.renderOrder = 6;
  const surfGeo = new T.PlaneGeometry(W - .4, D - .4, 36, 22); surfGeo.rotateX(-Math.PI / 2);
  const surf = mesh(surfGeo, new T.MeshStandardMaterial({ color: 0xcdf3f2, transparent: true, opacity: .22, roughness: .08, metalness: .2, side: T.DoubleSide, depthWrite: false }), 0, WATER, 0, scene, false); surf.renderOrder = 7;
  const cau = tex(256, 256, (g, w) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, w, w); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 2.2;
    const n = 7, s = w / n, pt = []; for (let i = 0; i < n * n; i++) pt.push([rnd(-.33, .33), rnd(-.33, .33)]);
    const P = (i, j) => { const q = pt[((i + n) % n) * n + (j + n) % n]; return [(i + .5 + q[0]) * s, (j + .5 + q[1]) * s]; };
    for (let i = -1; i <= n; i++) for (let j = -1; j <= n; j++) for (const [a, b] of [[1, 0], [0, 1]]) {
      const p = P(i, j), q = P(i + a, j + b); g.beginPath(); g.moveTo(...p); g.quadraticCurveTo((p[0] + q[0]) / 2 + b * 7, (p[1] + q[1]) / 2 + a * 7, ...q); g.stroke();
    }
  }, [2, 1.3]);
  const cauMat = [0, 1].map(() => new T.MeshBasicMaterial({ map: cau.clone(), transparent: true, opacity: .16, blending: T.AdditiveBlending, depthWrite: false }));
  cauMat.forEach((m, i) => { m.map.needsUpdate = true; const p = mesh(new T.PlaneGeometry(W - .6, D - .6), m, 0, GRAVEL + .42 + i * .03, 0, scene, false); p.rotation.x = -Math.PI / 2; });

  // 關燈：只剩房間的光，暗一點、偏藍，還是看得到魚
  let dark = 0; const DAY = new T.Color(0xeaf6ff), NIGHT = new T.Color(0x9fc4ff);
  function shade(k) { hemi.intensity = .62 - .28 * k; hemi.color.copy(DAY).lerp(NIGHT, k); sun.intensity = 1.15 - .97 * k; fill.intensity = .45 - .1 * k; tubeM.color.setScalar(1 - .72 * k); for (const m of cauMat) m.opacity = .16 * (1 - k); }
  // 水位：top 是現在的水面高度，low 是少了幾公分
  let low = 0, top = WATER, floatAt = 0;
  function water(to, dt) { low += (to - low) * (1 - Math.exp(-dt * 2)); top = WATER - low; gear.plant.position.y = -low; if (Math.abs(low - floatAt) > .05) { floatAt = low; for (const c of clumps) if (c) for (const p of c.pts) { if (p.y0 === undefined) p.y0 = p.y; p.y = p.y0 - low; } } }

  const ball = new T.SphereGeometry(1, 16, 12);

  /* ---------- 設備 ---------- */
  const gear = { plant: new T.Group(), filter: new T.Group(), box: new T.Group() };
  Object.values(gear).forEach(x => scene.add(x));
  const horn = std({ roughness: .7, side: T.DoubleSide }); const clumps = [];                                                // 每叢水草：3D 物件，和小魚可以躲的位置
  function makeClump(x0, x1) {
    const g = new T.Group(), pts = [], line = [], stems = 11, per = 30, leaves = 9;
    const leaf = new T.ConeGeometry(.045, 1, 4); leaf.translate(0, .5, 0);
    const im = new T.InstancedMesh(leaf, horn, stems * per * leaves); let c = 0;
    const up = new T.Vector3(0, 1, 0), dir = new T.Vector3(), tan = new T.Vector3(), s1 = new T.Vector3(), s2 = new T.Vector3();
    for (let s = 0; s < stems; s++) {
      const x = rnd(x0, x1), z = rnd(-D / 2 + 3, D / 2 - 3), y = WATER - rnd(.3, 3.2);
      const cv = new T.CatmullRomCurve3([new T.Vector3(x, y, z), new T.Vector3(x + rnd(.8, 2), y - rnd(-.3, 1), z + rnd(-1.6, 1.6)), new T.Vector3(x + rnd(2, 4), y - rnd(.2, 2.4), z + rnd(-2, 2)), new T.Vector3(x + rnd(3, 5), Math.max(y - rnd(1, 5.5), 9.8 + UP), z + rnd(-2.4, 2.4))]
        .map(p => new T.Vector3(clamp(p.x, -W / 2 + 1, W / 2 - 1), Math.min(p.y, WATER - .25), clamp(p.z, -D / 2 + 1, D / 2 - 1.2))));
      mesh(new T.TubeGeometry(cv, 24, .09, 6), std({ color: 0x5b7a34 }), 0, 0, 0, g).receiveShadow = false;
      for (let i = 0; i <= 20; i++) line.push(cv.getPoint(i / 20));
      for (const t of [.3, .45, .6, .75, .9]) { const p = cv.getPoint(t); p.y -= .3; p.z += .5; pts.push(p); }
      for (let i = 0; i < per; i++) {
        const t = i / (per - 1), p = cv.getPoint(t); cv.getTangent(t, tan);
        s1.crossVectors(tan, Math.abs(tan.y) > .9 ? new T.Vector3(1, 0, 0) : up).normalize(); s2.crossVectors(tan, s1);
        for (let j = 0; j < leaves; j++) {
          const q = j / leaves * 6.283 + i * .7; dir.copy(s1).multiplyScalar(Math.cos(q)).addScaledVector(s2, Math.sin(q)).addScaledVector(tan, -.45).normalize();
          M.position.copy(p); M.quaternion.setFromUnitVectors(up, dir); const L = rnd(.75, 1.15) * (t < .1 ? .55 + t * 4 : 1); M.scale.set(1, L, 1); M.updateMatrix(); im.setMatrixAt(c, M.matrix);
          im.setColorAt(c++, col.setHSL(rnd(.24, .31), rnd(.45, .65), rnd(.24, .42)));
        }
      }
    }
    M.scale.set(1, 1, 1); M.rotation.set(0, 0, 0); im.castShadow = true; g.add(im); gear.plant.add(g);
    for (const p of pts) p.veil = line.filter(q => q.z > p.z && Math.abs(q.x - p.x) < 1.3 && Math.abs(q.y - p.y) < 1.1).length;   // 前面有幾段莖擋住
    return { g, pts };
  }
  const setPlants = n => { for (let i = 0; i < 3; i++) { if (i < n && !clumps[i]) floatAt = -1, clumps[i] = makeClump(...[[-13, -8], [-4.5, 1], [-9, -4.5]][i].map(v => v * KX)); if (clumps[i]) clumps[i].g.visible = i < n; } };
  function clear(g) { while (g.children.length) { const o = g.children.pop(); o.traverse(m => { if (m.geometry) m.geometry.dispose(); }); } }

  const black = std({ color: 0x24282b, roughness: .5 }), grey = std({ color: 0x3b4247, roughness: .35 });
  const clearPl = new T.MeshStandardMaterial({ color: 0xdff2f5, transparent: true, opacity: .17, roughness: .1, depthWrite: false });
  let bubbles = null;
  {
    const g = gear.filter;
    {                                                               // 水妖精：海綿＋上升管＋打氣
      const x = X - 5.5, z = -Z + 5.5, tall = WATER - GRAVEL - 7;
      const sp = tex(256, 256, (c, w, h) => { c.fillStyle = '#3a3f42'; c.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { const v = rnd(18, 92); c.fillStyle = `rgba(${v},${v + 3},${v + 5},.8)`; c.beginPath(); c.arc(rnd(0, w), rnd(0, h), rnd(1, 3.2), 0, 7); c.fill(); } }, [3, 1.5]);
      for (const s of [-1, 1]) {
        mesh(new T.CylinderGeometry(1.75, 1.75, 3.9, 28), std({ map: sp, bumpMap: sp, bumpScale: .1, roughness: 1 }), x + s * 2.1, GRAVEL + 2.9, z, g);
        for (let i = 0; i < 4; i++) mesh(new T.TorusGeometry(1.74, .09, 6, 28), black, x + s * 2.1, GRAVEL + 1.5 + i * .95, z, g).rotation.x = Math.PI / 2;
        mesh(new T.CylinderGeometry(.5, .5, .5, 14), black, x + s * 2.1, GRAVEL + 5, z, g);
      }
      mesh(new T.BoxGeometry(4.6, .5, .8), black, x, GRAVEL + 5.1, z, g); mesh(new T.CylinderGeometry(1, 1.3, .6, 20), black, x, GRAVEL + .5, z, g);
      mesh(new T.CylinderGeometry(.52, .52, tall, 16, 1, true), clearPl, x, GRAVEL + 5.2 + tall / 2, z, g, false).renderOrder = 5;
      mesh(new T.CylinderGeometry(.6, .6, .7, 16), black, x, GRAVEL + 5.5, z, g);
      const air = new T.CatmullRomCurve3([new T.Vector3(x + .5, GRAVEL + 5.6, z), new T.Vector3(x + 1.3, 12, z - 1), new T.Vector3(x + 1.6, H + .4, -D / 2 + .2), new T.Vector3(x + 2.4, H - 3, -D / 2 - 1.6)]);
      mesh(new T.TubeGeometry(air, 30, .13, 8), clearPl, 0, 0, 0, g, false).renderOrder = 5;
      const n = 46, im = new T.InstancedMesh(new T.SphereGeometry(.16, 8, 6), new T.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .6, roughness: .05, emissive: 0x9fd6e0, emissiveIntensity: .35, depthWrite: false }), n);
      bubbles = { im, x, z, sd: Array.from({ length: n }, () => [Math.random(), rnd(-1, 1), rnd(-1, 1), rnd(.5, 1.2)]) }; im.frustumCulled = false; im.renderOrder = 5; g.add(im);
    }
    const g2 = gear.filter2 = g.clone(); g2.position.set(-17 * KX, 0, -1.2); g2.visible = false; scene.add(g2); g2.traverse(o => { if (o.isInstancedMesh) o.instanceMatrix = bubbles.im.instanceMatrix; });      // 第二組水妖精，泡泡一起動
  }
  const decor = makeDecor({ T, scene, mesh, std, tex, rnd, clamp, W, D, H, WATER, GRAVEL, clearPl, black, stones: pebbles, slab });
  const BOX = { x: X - 7.4, y: WATER - 2.6, z: Z - 4.4, w: 8.4, h: 6, d: 6 };
  function buildBox(on) {
    clear(gear.box); if (!on) return; const g = gear.box, b = BOX, t = .16;
    for (const s of [-1, 1]) { mesh(new T.BoxGeometry(t, b.h, b.d), clearPl, b.x + s * b.w / 2, b.y, b.z, g, false); mesh(new T.BoxGeometry(b.w, b.h, t), clearPl, b.x, b.y, b.z + s * b.d / 2, g, false); }
    mesh(new T.BoxGeometry(b.w, t, b.d), clearPl, b.x, b.y - b.h / 2, b.z, g, false);
    const rim = std({ color: 0xffffff, roughness: .3 });
    for (const s of [-1, 1]) { mesh(new T.BoxGeometry(.4, .45, b.d + .4), rim, b.x + s * b.w / 2, b.y + b.h / 2, b.z, g); mesh(new T.BoxGeometry(b.w + .4, .45, .4), rim, b.x, b.y + b.h / 2, b.z + s * b.d / 2, g); mesh(new T.BoxGeometry(.9, .35, 3), rim, b.x + s * 3, H + .2, b.z + b.d / 2 + 1.2, g); mesh(new T.BoxGeometry(.9, H - b.y - b.h / 2 + .3, .3), rim, b.x + s * 3, (H + b.y + b.h / 2) / 2, b.z + b.d / 2 - .1, g); }
    g.traverse(m => { if (m.material === clearPl) m.renderOrder = 5; });
  }
  // 加熱器：玻璃管，加熱時裡面發紅光
  const heater = new T.Group(); heater.position.set(-X + 2.4, 8 + UP, -Z + 2); scene.add(heater); const glow = std({ color: 0x6b2a1c, emissive: 0xff2a08, emissiveIntensity: 0 });
  mesh(new T.CylinderGeometry(.34, .34, 6.5, 14), glow, 0, -.6, 0, heater, false); mesh(new T.CylinderGeometry(.62, .62, 9, 18), clearPl, 0, 0, 0, heater, false).renderOrder = 5; mesh(new T.CylinderGeometry(.7, .7, 1.4, 18), black, 0, 4.9, 0, heater); mesh(new T.CylinderGeometry(.12, .12, 9, 8), black, 0, 9.5, -.4, heater);
  // 溫度計
  const thermo = new T.Group(); thermo.position.set(W / 2 - 3, 8.6 + UP / 2, D / 2 - .5); scene.add(thermo);
  mesh(new T.BoxGeometry(1.1, 7.4, .12), std({ color: 0xfafaf7 }), 0, 0, 0, thermo, false);
  for (let i = 0; i <= 10; i++) mesh(new T.BoxGeometry(i % 5 ? .28 : .46, .05, .02), std({ color: 0x333333 }), -.28, -2.6 + i * .58, .08, thermo, false);
  const red = new T.MeshBasicMaterial({ color: 0xd0342c }), merc = mesh(new T.BoxGeometry(.2, 1, .06), red, .15, 0, .1, thermo, false);
  mesh(ball, red, .15, -3, .06, thermo, false).scale.set(.3, .3, .1);

  /* ---------- 飼料 ---------- */
  const FMAX = 140, foodMat = std({ roughness: .8 }), foodIm = new T.InstancedMesh(new T.SphereGeometry(1, 8, 6), foodMat, FMAX);
  foodIm.frustumCulled = false; scene.add(foodIm);
  const foods = Array.from({ length: FMAX }, () => ({ on: false, p: new T.Vector3(), v: 0, s: .1, age: 0, k: 0 }));
  for (let i = 0; i < FMAX; i++) foodIm.setColorAt(i, col.set(0xffffff));
  function feed(k) {
    let n = [10, 42, 34][k]; const cx = rnd(-1, 5), cz = rnd(0, 4);
    for (const f of foods) { if (!n) break; if (f.on) continue; n--; f.on = true; f.k = k; f.age = 0; f.p.set(cx + rnd(-3, 3), top - rnd(0, .5), cz + rnd(-2.4, 2.4)); f.v = rnd(1, 1.8) * [1.9, 1, .35][k]; f.s = [rnd(.17, .22), rnd(.035, .06), rnd(.045, .065)][k]; foodIm.setColorAt(foods.indexOf(f), col.set([0x9a5a2c, 0xd9a14e, 0xff8a3c][k])); }
    foodIm.instanceColor.needsUpdate = true;
  }

  /* ---------- 便便和飼料渣：越多代表越該吸 ---------- */
  const DMAX = 110, dirtIm = new T.InstancedMesh(new T.SphereGeometry(1, 6, 5), std({ roughness: 1 }), DMAX); dirtIm.frustumCulled = false; scene.add(dirtIm);
  const specks = Array.from({ length: DMAX }, (_, i) => { dirtIm.setColorAt(i, col.set(i % 3 ? 0x3d2c1a : 0x7a5a2c)); return [rnd(-W / 2 + 1, W / 2 - 1), rnd(-D / 2 + 1, D / 2 - .8), rnd(.1, .2), rnd(0, 3)]; });
  const tube = new T.Group(); scene.add(tube); tube.visible = false;
  mesh(new T.CylinderGeometry(.95, .95, 7, 20, 1, true), clearPl, 0, GRAVEL + 3.9, 0, tube, false).renderOrder = 5;
  mesh(new T.CylinderGeometry(.3, .3, 16, 12), std({ color: 0x3f9e6e, roughness: .4 }), 0, GRAVEL + 15.2, 0, tube, false);

  /* ---------- 魚：../草圖/簡化魚 的形狀和貼圖，擺尾用第一版的算法 ---------- */
  const { geoOf, texOf, imgOf } = shared, TINT = { 'gold-j': l => [l * 1.25 + 52, l * 1.02 + 26, l * .42], 'albino-j': l => [l * .7 + 88, l * .62 + 72, l * .56 + 62] };       // 金色、白子的小魚沒有自己的圖，用原色小魚調色
  const unpack = (s, A) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new A(u.buffer); };
  const part = d => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(unpack(d.p, Int16Array), 3, true)); g.setAttribute('normal', new T.BufferAttribute(unpack(d.n, Int8Array), 3, true)); g.setAttribute('uv', new T.BufferAttribute(unpack(d.u, Uint16Array), 2, true)); g.setIndex(new T.BufferAttribute(unpack(d.i, Uint16Array), 1)); return g; };
  const load = () => Promise.all(Object.keys(LOWFISH.fish).map(id => new Promise((ok, no) => {
    const im = new Image(); im.onerror = () => no(new Error('讀不到魚的貼圖 ' + id)); im.onload = () => { imgOf[id] = im; ok(); }; im.src = LOWFISH.fish[id].img;
  })));
  function skin(id) {                                               // 第一次用到才算；圖的上半是顏色、下半是透明度
      if (texOf[id]) return texOf[id]; const tint = TINT[id], im = imgOf[tint ? 'wild-j' : id];
      const w = im.width, h = im.height / 2, c = document.createElement('canvas'); c.width = w; c.height = h * 2; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
      const a = x.getImageData(0, 0, w, h).data, b = x.getImageData(0, h, w, h).data;
      for (let i = 0; i < a.length; i += 4) { const l = a[i] * .3 + a[i + 1] * .59 + a[i + 2] * .11, d = (l - 128) * .12; if (tint) { const q = l < 46 ? [l, l * .8, l * .7] : tint(l); for (let j = 0; j < 3; j++) a[i + j] = q[j]; } else for (let j = 0; j < 3; j++) a[i + j] = l + (a[i + j] - l) * 1.42 + d; a[i + 3] = b[i]; }
      const t = new T.DataTexture(new Uint8Array(a.buffer), w, h, T.RGBAFormat); t.encoding = T.sRGBEncoding; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return texOf[id] = t;
  }
  // g：這條魚自己的基因。先用品種的樣子，自己的樣子畫好了再換上去（draw.js）
  function makeFish(kind, size, own) {
    const n = LOWFISH.fish[TINT[kind] ? 'wild-j' : kind].geo, k = geoOf[n] = geoOf[n] || { body: part(LOWFISH.geo[n].body), fin: part(LOWFISH.geo[n].fin) }, map = skin(kind), g = new T.Group(), u = { t: { value: rnd(0, 9) }, a: { value: .05 }, i: { value: 0 }, k: { value: 30 }, p: { value: 0 }, j: { value: new T.Vector3(.95, .93, .85) } };        // i：白點多明顯；k：白點多密；p：顏色還沒長出來多少；j：小時候的顏色
    const mat = (K, o) => { const m = new K(Object.assign({ map, emissiveMap: map, emissive: 0xffffff, transparent: true, toneMapped: false }, o)); m.onBeforeCompile = s => { s.uniforms.uT = u.t; s.uniforms.uA = u.a; s.uniforms.uI = u.i; s.uniforms.uK = u.k; s.uniforms.uP = u.p; s.uniforms.uJ = u.j;
      s.fragmentShader = 'uniform float uI; uniform float uK; uniform float uP; uniform vec3 uJ;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
 if (uP > 0.) { float l = dot(diffuseColor.rgb, vec3(.3, .59, .11)), e = dot(totalEmissiveRadiance, vec3(.3, .59, .11)); diffuseColor.rgb = mix(diffuseColor.rgb, uJ * (l * .8 + .1), uP); totalEmissiveRadiance = mix(totalEmissiveRadiance, uJ * e, uP);${K === T.MeshLambertMaterial ? ' diffuseColor.a *= 1. - .6 * uP;' : ''} }
 if (uI > 0.) { vec2 q = vUv * vec2(uK, uK * .5), c = floor(q), h = fract(sin(vec2(dot(c, vec2(127.1, 311.7)), dot(c, vec2(269.5, 183.3)))) * 43758.5453); float w = step(.6, fract(h.x * 7.3 + h.y * 3.1)) * smoothstep(.24, .15, length(fract(q) - .25 - .5 * h)) * uI; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.), w); totalEmissiveRadiance = mix(totalEmissiveRadiance, vec3(.5), w); }`); s.vertexShader = 'uniform float uT; uniform float uA;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n float bk = smoothstep(.3, -.5, position.x); transformed.z += sin(position.x * 7. + uT) * uA * bk * bk;'); }; return m; };
    const body = new T.Mesh(k.body, mat(T.MeshPhongMaterial, { color: 0xa2b0ab, specular: 0x050708, shininess: 70, emissiveIntensity: .08, alphaTest: .5 })), fin = new T.Mesh(k.fin, mat(T.MeshLambertMaterial, { color: 0xa0a0a0, side: T.DoubleSide, depthWrite: false, emissiveIntensity: .3 }));
    body.castShadow = true; body.renderOrder = 2; fin.renderOrder = 3; g.add(body, fin); scene.add(g);
    const f = { kind, own, g, u, body, fin, pos: new T.Vector3(), vel: new T.Vector3(), to: new T.Vector3(), wait: 0, yaw: rnd(0, 6), pitch: 0, size, mode: 'roam', t: 0, fat: 1, spread: 1 }; if (own) f.undress = FISH.want(own, o => { body.geometry = o.body; fin.geometry = o.fin; for (const m of [body.material, fin.material]) m.map = m.emissiveMap = o.map; }); return f;
  }
  const A = new T.Vector3(), B = new T.Vector3(), C = new T.Vector3();
  const adults = {}, fry = new Map(), paired = f => !!st.pair && (st.pair.dad === f.id || st.pair.mom === f.id), sizeOf = d => d.cm * (d.male ? 1.17 : 1.11), boxOn = () => st.box || !!st.pair;
  let st = null, sick = false, foodOn = false;
  const nose = (f, out, k = .47) => out.set(Math.cos(f.yaw) * Math.cos(f.pitch), Math.sin(f.pitch), -Math.sin(f.yaw) * Math.cos(f.pitch)).multiplyScalar(f.size * k).add(f.pos);
  const turn = (f, yaw, dt, k = 6) => { let d = yaw - f.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); f.yaw += d * (1 - Math.exp(-dt * k)); };
  const inBox = (p, m = .5) => Math.abs(p.x - BOX.x) < BOX.w / 2 + m && p.y > BOX.y - BOX.h / 2 - m && Math.abs(p.z - BOX.z) < BOX.d / 2 + m;
  const leafy = () => clumps.slice(0, st.plants).flatMap(c => c.pts).concat(decor.leafy(st)), cover = () => leafy().concat(decor.nooks(st));       // leafy：水草裡；cover：再加上石頭和沉木旁邊
  function steer(f, goal, speed, dt, k = 3.2) { A.copy(goal).sub(f.pos); const d = A.length() || 1; A.multiplyScalar(speed * Math.min(1, d / 1.2) / d); f.vel.lerp(A, 1 - Math.exp(-dt * k)); return d; }
  function aim(f) {
    f.wait = rnd(1.6, 4.2);
    if (f.ill && !sick && !(st.box && !f.adult) && Math.random() < .55) { f.to.set(rnd(-X + 4, X - 4), GRAVEL + .4 + f.size * .16, rnd(-Z + 6, Z - 3)); return; }       // 生病的魚常到砂子旁邊磨身體
    if (f.adult) { if (sick) f.to.set(rnd(-X + 5, X - 5), top - .55, rnd(-Z + 6, Z - 3)); else f.to.set(rnd(-X + 4, X - 4), rnd(st.set.stone ? 5.6 : 4.4, (st.plants ? 9.2 : 13.5) + UP), rnd(-Z + 5.5, Z - 3)); if (boxOn()) for (let i = 0; i < 9 && inBox(f.to, 2.6); i++) f.to.y = rnd(4.4, 8 + UP); return; }
    if (st.box) { f.to.set(BOX.x + rnd(-1, 1) * (BOX.w / 2 - 1), BOX.y + rnd(-1, .7) * (BOX.h / 2 - 1), BOX.z + rnd(-1, 1) * (BOX.d / 2 - 1)); return; }
    const pts = cover();
    if (pts.length && f.shy < clamp(st.plants * .45 + (st.set.elodea + st.set.stone + st.set.wood) * .2 + .15, 0, .92)) f.to.copy(pts[Math.floor(rnd(0, pts.length))]);
    else f.to.set(rnd(-X + 3, X - 3), rnd(GRAVEL + 1.2, top - 1.2), rnd(-Z + 5, Z - 2));
  }
  function place(f, dt) {
    f.pos.addScaledVector(f.vel, dt); const m = f.size * .36 + .3;
    f.pos.x = clamp(f.pos.x, -W / 2 + m, W / 2 - m); f.pos.y = clamp(f.pos.y, GRAVEL + .4 + f.size * .14, top - .2 - f.size * .1); f.pos.z = clamp(f.pos.z, -D / 2 + m, D / 2 - m);
    const sp = f.vel.length();
    if (sp > .2 && !f.hold && !f.aim) { turn(f, Math.atan2(-f.vel.z, f.vel.x), dt); f.pitch += (clamp(Math.atan2(f.vel.y, Math.hypot(f.vel.x, f.vel.z)), -.6, .6) - f.pitch) * (1 - Math.exp(-dt * 5)); }
    if (!f.hold) { f.u.t.value += dt * (4.5 + sp * (f.adult ? 1.5 : 3)); f.u.a.value = .045 + Math.min(.075, sp * .012); }
    f.spread += ((f.hold ? 1.32 : f.ill ? .72 : 1) - f.spread) * (1 - Math.exp(-dt * 7)); f.fin.scale.set(1, f.spread, 1);
    f.u.i.value += ((f.ill ? 1 : 0) - f.u.i.value) * (1 - Math.exp(-dt * 2)); if (!f.ill && f.u.i.value < .02) f.u.i.value = 0; f.roll = f.ill && f.pos.y < GRAVEL + 1.2 + f.size * .2 ? Math.sin(f.u.t.value * .9) * .55 : 0;
    f.g.position.copy(f.pos); f.g.rotation.set(f.roll, f.yaw, f.pitch, 'YZX'); f.g.scale.set(f.size, f.size * f.fat, f.size * f.fat);
  }

  /* ---------- 觀察：行為從頭到尾大多在圓框裡，才算看到 ---------- */
  const { view, orbit, box } = shared, R = 6, PZ = 3, DIST = 13.5;       // 圓框看到半徑 6 公分
  let watch = [], known = new Set();
  const seeing = p => { C.copy(p).project(camera); const x = (C.x + 1) / 2 * canvas.clientWidth, y = (1 - C.y) / 2 * canvas.clientHeight; return C.z < 1 && Math.hypot(x - view.cx, y - view.cy) < view.r * .96; };
  const begin = (kind, who, info) => { const w = { kind, who, info, seen: 0, all: 0, photo: null }; watch.push(w); return w; };
  function look(dt) { for (const w of watch) { w.all += dt; if (view.on && w.who().every(seeing)) w.seen += dt; } }
  const shutter = (w, at) => { if (view.on && !known.has(w.kind) && w.who().every(seeing)) w.photo = closeup(at); };
  function finish(w) { watch = watch.filter(x => x !== w); if (view.on && w.photo && w.seen / w.all >= .6 && !known.has(w.kind)) { known.add(w.kind); hooks.onSeen(w.kind, w.photo, w.info); } }
  const drop = w => { watch = watch.filter(x => x !== w); };
  // 一種狀態持續看到一小段時間就算發現。照片拍離圓框中間最近的那一隻
  const SPY = {
    birth: () => Object.values(adults).filter(f => f.mode === 'birth' && f.out > 1).map(f => ({ p: f.pos, d: 7.5, i: { who: f.id, n: f.kids.length } })),
    shrimp: () => [...Object.values(adults), ...fry.values()].filter(f => f.live).map(f => ({ p: f.pos, d: f.adult ? 7.5 : 5, i: { who: f.adult ? f.id : 'fry' } })),
    color: () => [...fry.values()].filter(f => f.boy && /^(roam|hidden)$/.test(f.mode) && f.u.p.value > .08 && f.u.p.value < .72).map(f => ({ p: f.pos, d: 4.5, i: { who: 'fry' } })),
    spot: () => [...Object.values(adults), ...fry.values()].filter(f => f.ill && f.mode === 'roam' && f.u.i.value > .7).map(f => ({ p: f.pos, d: f.adult ? 6.5 : 4.5, i: { who: f.adult ? f.id : 'fry' } })),
    gasp: () => sick ? Object.values(adults).filter(f => f.mode === 'roam' && !paired(f) && f.pos.y > top - 1.8).map(f => ({ p: f.pos, d: 7.5, i: { who: f.id, gas: dirty <= 1.6 } })) : [],
    leaf: () => ['plant', 'elodea', 'fern', 'carpet'].flatMap(k => st.hp[k] >= .4 ? [] : (k === 'plant' ? clumps.slice(0, st.plants).map(c => part4(c.pts)) : k === 'elodea' ? decor.clumps(st).map(part4) : decor.spots(st, k)).filter(Boolean).map(p => ({ p, d: 9, i: { k } }))),
    lost: () => [...fry.values()].filter(f => f.mode === 'dead' && f.lean > 1.2 && Math.abs(f.vel.y) > 0 && f.pos.y < (st.box ? BOX.y : GRAVEL + 1.3)).map(f => ({ p: f.pos, d: 4.5, up: st.box ? .4 : 3, i: { who: 'fry', why: f.why } }))
  }, part4 = /* 看到四分之一以上的葉子就算 */ pts => { const l = pts.filter(seeing); return l.length >= Math.max(1, pts.length / 4) ? l[Math.floor(l.length / 2)] : null; }, LEAST = { shrimp: .5, lost: .7 }; let spied = {};
  const bare = o => o.i.k || leafy().filter(k => k.z > o.p.z + .3 && Math.hypot(k.x - o.p.x, k.y - o.p.y) < 1.1).length < 2;      // 前面被水草擋住就不算看到
  function spy(dt) {
    if (!view.on) { spied = {}; return; }
    for (const k in SPY) {
      if (known.has(k)) continue; const l = SPY[k]().filter(o => seeing(o.p) && bare(o)); if (!l.length) { spied[k] = 0; continue; }
      if ((spied[k] = (spied[k] || 0) + dt) < (LEAST[k] || 1.2)) continue;
      const far = o => Math.hypot(o.p.x - view.x, o.p.y - view.y) + (o.i.who === 'fry' ? 4 : 0), o = l.reduce((a, b) => far(b) < far(a) ? b : a); known.add(k); hooks.onSeen(k, closeup(o.p, o.d, o.up), o.i); return;
    }
  }

  /* ---------- 行為 ---------- */
  function court(dadId, momId) {
    const m = adults[dadId], p = adults[momId]; if (!m || !p || m.mode !== 'roam' || p.mode !== 'roam' || sick) return;
    Object.assign(m, { mode: 'court', stage: 0, t: 0, mate: p }); p.mode = 'watch'; p.by = m; p.t = 0; p.face = Math.cos(p.yaw) >= 0 ? .12 : Math.PI - .12;
    if (p.pos.x > X - 8) p.face = Math.PI - .12; if (p.pos.x < 8 - X) p.face = .12;
  }
  function courting(m, dt) {
    const p = m.mate, s = Math.cos(p.face) >= 0 ? 1 : -1; m.t += dt; nose(p, B, .5); B.x += s * (m.size * .5 + .25); B.z += .5; B.y += .1;
    if (m.stage === 0) { const d = steer(m, B, 7, dt, 4); if (d < .7 || m.t > 5) { m.stage = 1; m.t = 0; m.hold = true; m.w = begin('court', () => [m.pos, p.pos], { mom: p.id, dad: m.id }); } return; }
    steer(m, B, 3, dt, 5); turn(m, s > 0 ? Math.PI + .72 : -.72, dt, 9); m.pitch += (.12 - m.pitch) * (1 - Math.exp(-dt * 6));
    m.u.a.value += (.34 - m.u.a.value) * (1 - Math.exp(-dt * 6)); m.u.t.value = 2.2 + Math.sin(m.t * 42) * .22 + Math.sin(m.t * 3) * .25;     // 彎成 S 形，一直抖
    if (m.t > 1.7 && !m.w.photo) shutter(m.w, A.copy(m.pos).add(p.pos).multiplyScalar(.5).clone());
    if (m.t > 3.4) { finish(m.w); m.mode = p.mode = 'roam'; m.hold = false; aim(m); aim(p); }
  }
  function chase(momId, result) {
    const m = adults[momId]; if (!m || m.mode !== 'roam' || sick) return;
    const free = [...fry.values()].filter(f => f.mode === 'roam' && !f.up && f.size < 1.95); if (!free.length) return;
    const open = result === 'eat' && cover().length ? free.filter(f => !nearCover(f.pos)) : free, v = (open.length ? open : free).reduce((a, b) => b.pos.distanceTo(m.pos) < a.pos.distanceTo(m.pos) ? b : a);
    Object.assign(m, { mode: 'chase', t: 0, prey: v, result, w: null }); v.mode = 'prey'; v.t = 0; v.by = m; v.safe = null;
    if (result === 'hide') { v.safe = leafy().reduce((a, b) => b.veil * 4 + b.distanceTo(v.pos) < a.veil * 4 + a.distanceTo(v.pos) ? b : a).clone(); }
  }
  // 手邊的事先停下來
  function free(f) {
    if (f.mode === 'court' && f.mate && f.mate.mode === 'watch') f.mate.mode = 'roam'; if (f.mode === 'watch' && f.by && f.by.mode === 'court') { const m = f.by; if (m.w) drop(m.w); m.hold = false; calm(m); }
    if (f.mode === 'chase' && f.prey && /^(prey|bitten)$/.test(f.prey.mode)) f.prey.mode = 'roam'; if (f.w) drop(f.w); f.hold = false; calm(f);
  }
  // 母魚生小魚：小魚一隻一隻出來，先沉一下再游走
  function birth(id, ids) {
    sync(); const m = adults[id], l = ids.map(i => fry.get(i)).filter(Boolean); if (st.box || !m || paired(m) || !l.length) return;
    free(m); Object.assign(m, { mode: 'birth', aim: true, t: 0, out: 0, kids: l, gap: clamp(9 / l.length, .45, 1), face: Math.cos(m.yaw) >= 0 ? .2 : Math.PI - .2 }); m.to.set(clamp(m.pos.x, -X + 6, X - 6), clamp(m.pos.y, 6.5, 10), clamp(m.pos.z, 1, Z - 4));
    l.forEach(f => { f.mode = 'inside'; f.by = m; f.g.visible = false; });
  }
  const vent = (m, o) => { nose(m, o, -.1); o.y -= m.size * .13; return o; };
  function birthing(m, dt) {
    m.t += dt; steer(m, m.to, .9, dt, 3); turn(m, m.face, dt, 4); m.pitch += (.1 - m.pitch) * (1 - Math.exp(-dt * 3)); m.u.a.value = .05; m.u.t.value += dt * (m.t % m.gap < .2 ? 26 : 5);      // 每生一隻就抖一下
    while (m.out < m.kids.length && m.t > 1.2 + m.out * m.gap) { const f = m.kids[m.out++]; if (f.mode !== 'inside') continue; vent(m, f.pos); f.mode = 'born'; f.t = 0; if (hooks.onBorn) hooks.onBorn(f.pos); f.g.visible = true; f.yaw = m.yaw + rnd(-.5, .5); f.vel.set(rnd(-.8, .8), -1.6, rnd(-.3, .9)); }
    if (m.out >= m.kids.length && m.t > 2.4 + m.out * m.gap) calm(m);
  }
  // 小魚死掉：沉到砂子上，過一陣子才消失
  function lost(id, why) { const f = fry.get(id); if (!f || f.mode === 'dead' || f.mode === 'bitten') return sync(); f.g.visible = true; Object.assign(f, { mode: 'dead', t: 0, why, hold: true, live: false, lean: 0 }); sync(); }
  const nearCover = p => cover().some(q => q.distanceToSquared(p) < 2.2);
  function chasing(m, dt) {
    const v = m.prey; m.t += dt; if (!fry.has(v.id) || v.mode === 'dead' || v.mode === 'fade') { if (m.w) drop(m.w); return calm(m); }
    if (m.result === 'eat') {
      const d = nose(m, B).distanceTo(v.pos);
      if (v.mode === 'prey') {
        if (!m.w && d < 3.2) m.w = begin('eat', () => [nose(m, B), v.pos], { mom: m.id });
        C.copy(v.pos).sub(m.pos); m.aim = true; turn(m, Math.atan2(-C.z, C.x), dt, 7); m.pitch += (clamp(Math.atan2(C.y, Math.hypot(C.x, C.z)), -.6, .6) - m.pitch) * (1 - Math.exp(-dt * 6));
        nose(m, C).sub(m.pos); C.subVectors(v.pos, C); steer(m, C, 4 + m.t * 2.4, dt, 6);      // 身體停在「嘴巴剛好碰到小魚」的位置
        if (d < .55 || m.t > 7) { if (!m.w) m.w = begin('eat', () => [nose(m, B), v.pos], { mom: m.id }); v.mode = 'bitten'; v.t = 0; m.before = fry.size; }
      } else {                                                    // 咬住：小魚半截在嘴裡，再吞下去
        v.t += dt; m.vel.multiplyScalar(Math.exp(-dt * 5)); turn(m, Math.cos(m.yaw) >= 0 ? .2 : Math.PI - .2, dt, 9); m.pitch *= Math.exp(-dt * 5);   // 轉成側面，看得到嘴巴
        if (v.t > .42 && !m.w.photo) { hold(m, v); shutter(m.w, nose(m, C).clone()); }
        if (v.t > 1.05) { m.w.info.before = st.fry.length; m.w.info.after = st.fry.length - 1; remove(v.id); hooks.onEaten(v.id); const w = m.w; calm(m); finish(w); }
      }
    } else {
      const gone = v.mode !== 'prey', far = m.pos.distanceTo(v.pos);
      if (!m.w && m.result === 'hide') m.w = begin('hide', () => [v.pos], { mom: m.id });
      if (!gone && far > 3.4) steer(m, v.pos, 5.5, dt, 4); else m.vel.multiplyScalar(Math.exp(-dt * 3));
      if (gone) { m.rest = (m.rest || 0) + dt; if (m.rest > .7 && m.w && !m.w.photo) shutter(m.w, v.pos.clone()); if (m.rest > 1.6) { const w = m.w; calm(m); if (w) finish(w); } }
      if (m.t > 9) { v.mode = 'roam'; if (m.w) drop(m.w); calm(m); }
    }
  }
  const calm = m => { m.mode = 'roam'; m.aim = false; m.prey = null; m.rest = 0; m.w = null; aim(m); };
  function hold(m, v) { nose(m, v.pos, .5); v.yaw = m.yaw; v.pitch = .95; const k = clamp((v.t - .6) / .4, 0, 1); v.pos.x += Math.cos(.95) * Math.cos(m.yaw) * v.size * (.42 - k * .5); v.pos.z -= Math.cos(.95) * Math.sin(m.yaw) * v.size * (.42 - k * .5); v.pos.y += Math.sin(.95) * v.size * (.42 - k * .6); v.g.position.copy(v.pos); v.g.rotation.set(0, v.yaw, v.pitch, 'YZX'); v.g.scale.setScalar(v.size * (1 - k * .55)); }

  function moveAdult(f, dt) {
    const d = st.adults[f.id]; if (!d) return; f.size = sizeOf(d); f.ill = !!d.ill;
    if (paired(f)) {                                                // 爸爸媽媽住在隔離盒裡
      const s = f.male ? 1 : -1; if (f.mode !== 'roam') calm(f); f.wait -= dt; if (f.wait < 0) { f.wait = rnd(1, 2.6); f.to.set(BOX.x + rnd(-1, 1), BOX.y + s * rnd(.8, 1.5) - .6, BOX.z + s * rnd(.6, 1.4)); } steer(f, f.to, 1.4, dt); place(f, dt);
      const e = Math.max(.2, BOX.w / 2 - f.size * .48); f.pos.x = clamp(f.pos.x, BOX.x - e, BOX.x + e); f.pos.y = clamp(f.pos.y, BOX.y - BOX.h / 2 + 1, top - 1); f.pos.z = clamp(f.pos.z, BOX.z - 1.6, BOX.z + 1.6); if (Math.abs(Math.sin(f.yaw)) > .35) turn(f, Math.cos(f.yaw) >= 0 ? .1 : Math.PI - .1, dt, 9); f.g.position.copy(f.pos); return;
    }
    if (!f.male) { const k = clamp((d.preg - .35) / .65, 0, 1); f.fat += (1 + k * .2 - f.fat) * (1 - Math.exp(-dt * 2)); }
    f.live = false;
    if (f.mode === 'birth') birthing(f, dt);
    else if (f.mode === 'court') courting(f, dt);
    else if (f.mode === 'chase') chasing(f, dt);
    else if (f.mode === 'watch') { f.t += dt; f.vel.multiplyScalar(Math.exp(-dt * 3)); turn(f, f.face, dt, 4); f.pitch *= Math.exp(-dt * 4); if (f.t > 9) f.mode = 'roam'; }
    else {
      let q = null; if (foodOn && !sick && f.want > 0) { let bd = 30; nose(f, B); for (const x of foods) if (x.on && x.age > .3) { const e = x.p.distanceTo(B); if (e < bd) { bd = e; q = x; } } if (q && bd < .8) { q.on = false; f.want--; } }
      f.eating = !!q; f.live = !!q && q.k === 2 && q.p.distanceTo(f.pos) < 6;
      if (q) { C.copy(q.p).sub(nose(f, B, .3)).add(f.pos); steer(f, C, 6, dt, 5); }
      else { f.wait -= dt; if (f.wait < 0 || f.pos.distanceTo(f.to) < 1) aim(f); steer(f, f.to, sick ? 1.1 : (f.male ? 3.1 : 2.3) * (1 - .3 * (f.fat - 1) / .2) * (f.ill || d.old ? .6 : 1), dt, 2.4); if (sick && f.pos.y > top - 1.4) f.pitch += (.42 - f.pitch) * (1 - Math.exp(-dt * 6)); }
      if (boxOn() && inBox(f.pos, f.size * .3)) { f.pos.y = BOX.y - BOX.h / 2 - f.size * .3; f.to.y = 6; }
    }
    place(f, dt);
  }
  function moveFry(f, dt) {
    f.u.k.value = 16; f.size = .62 + f.len * .068;                                   // 比真的大一點，不然看不見剛出生的小魚
    f.u.p.value = f.boy && f.up ? .8 * clamp(1 - (f.len - RULES.GROWN) / 2.5, 0, 1) : 0; f.live = false;      // 小公魚剛長大時顏色還很淡，再長 2.5 mm 才完全長出來
    if (f.mode === 'bitten') return hold(f.by, f);
    if (f.mode === 'inside') { if (f.by && f.by.mode === 'birth' && adults[f.by.id] === f.by) { vent(f.by, f.pos); f.g.position.copy(f.pos); return; } f.mode = 'roam'; f.g.visible = true; aim(f); }
    if (f.mode === 'born') { f.t += dt; f.vel.multiplyScalar(Math.exp(-dt * 1.5)); place(f, dt); if (f.t < .55) f.g.rotation.z = -.9 + f.t * 1.6; else { f.mode = 'roam'; aim(f); f.vel.set(rnd(-3, 3), rnd(1, 3), rnd(-1, 2)); } return; }
    if (f.mode === 'dead') {
      f.t += dt; f.vel.set(0, -2.2, 0); place(f, dt); f.pos.y = Math.max(f.pos.y, st.box ? BOX.y - BOX.h / 2 + .5 : GRAVEL + 1); f.lean += (1.45 - f.lean) * (1 - Math.exp(-dt * 1.5)); f.u.a.value = 0; f.fin.scale.y = .75; f.u.p.value = Math.max(f.u.p.value, .35); f.g.position.copy(f.pos); f.g.rotation.set(f.lean, f.yaw, 0, 'YZX');
      if (f.t > 15) { f.mode = 'fade'; f.t = 0; } return;
    }
    if (f.mode === 'fade') { f.t += dt; f.vel.set(0, -1, 0); f.body.material.opacity = f.fin.material.opacity = clamp(1 - f.t, 0, 1); f.body.material.alphaTest = 0; place(f, dt); if (f.t > 1) remove(f.id); return; }
    if (f.mode === 'prey') {
      f.t += dt; const res = f.by.result;
      if (f.by.prey !== f) f.mode = 'roam';
      else if (res === 'eat') { A.copy(f.pos).sub(f.by.pos).setLength(3.4); A.y *= .5; B.copy(f.pos).add(A); B.x = clamp(B.x, -X + 4, X - 4); B.y = clamp(B.y, 4, (st.plants ? 9 : 13) + UP); B.z = clamp(B.z, 0, Z - 3); steer(f, B, 3, dt, 4); }
      else if (res === 'hide') { if (f.by.t < .7 && f.by.pos.distanceTo(f.pos) > 5) steer(f, f.to, 1, dt); else if (steer(f, f.safe, 8.5, dt, 7) < .55) { f.mode = 'hidden'; f.t = 0; } }
      else { A.copy(f.pos).sub(f.by.pos).setLength(6); B.copy(f.pos).add(A); steer(f, B, 9, dt, 6); if (f.t > 1.8) f.mode = 'roam'; }
      return place(f, dt);
    }
    if (f.mode === 'hidden') { f.t += dt; C.copy(f.safe); C.y += Math.sin(f.t * 2) * .12; steer(f, C, .6, dt); turn(f, Math.cos(f.yaw) >= 0 ? .25 : Math.PI - .25, dt, 5); f.pitch *= Math.exp(-dt * 4); if (f.t > 6) { f.mode = 'roam'; aim(f); } return place(f, dt); }
    f.wait -= dt; if (f.wait < 0 || f.pos.distanceTo(f.to) < .6) aim(f);
    let goal = f.to, sp = 1.5 + f.size * .5;
    if (foodOn && !st.box) { let bd = 5; for (const q of foods) if (q.on && q.age > .3) { const e = q.p.distanceTo(f.pos); if (e < bd) { bd = e; goal = q.p; sp = 3.4; f.live = q.k === 2; if (e < .5) q.on = false; } } }
    steer(f, goal, sp, dt);
    if (!st.box) for (const k in adults) { const q = adults[k]; if (paired(q)) continue; B.copy(f.pos).sub(q.pos); const e = B.length(); if (e < 3.2) f.vel.addScaledVector(B.normalize(), 14 * dt * (1 - e / 3.2)); }
    else if (f.sync) { f.pos.copy(f.to); f.sync = false; }
    place(f, dt);
    if (st.box) { f.pos.x = clamp(f.pos.x, BOX.x - BOX.w / 2 + .7, BOX.x + BOX.w / 2 - .7); f.pos.y = clamp(f.pos.y, BOX.y - BOX.h / 2 + .5, top - .4); f.pos.z = clamp(f.pos.z, BOX.z - BOX.d / 2 + .6, BOX.z + BOX.d / 2 - .6); f.g.position.copy(f.pos); }
  }
  const drown = f => { scene.remove(f.g); if (f.undress) f.undress(); f.body.material.dispose(); f.fin.material.dispose(); };
  function remove(id) { const f = fry.get(id); if (!f) return; drown(f); fry.delete(id); }
  const kindOf = d => `${d.look}-${d.male ? 'm' : 'f'}`, kidOf = d => d.up ? `${d.up}-${BREEDS.male(d.g) ? 'm' : 'f'}` : { grey: 'wild-j', gold: 'gold-j', albino: 'albino-j' }[BREEDS.young(d.g)];
  // 大魚死掉：慢慢沉到砂子上，過一陣子才消失
  const still = new Set();
  function pass(id) { const f = adults[id]; if (!f || still.has(f)) return sync(); f.g.visible = true; Object.assign(f, { mode: 'dead', t: 0, hold: true, lean: 0, ill: false }); still.add(f); sync(); }
  function sink(f, dt) { f.t += dt; f.vel.set(0, -1.6, 0); place(f, dt); f.pos.y = Math.max(f.pos.y, GRAVEL + .5 + f.size * .13); f.lean += (1.45 - f.lean) * (1 - Math.exp(-dt)); f.u.a.value = 0; f.fin.scale.y = .8; f.g.position.copy(f.pos); f.g.rotation.set(f.lean, f.yaw, 0, 'YZX'); if (f.t > 14) { f.body.material.opacity = f.fin.material.opacity = clamp(15.5 - f.t, 0, 1); f.body.material.alphaTest = 0; if (f.t > 15.5) { drown(f); still.delete(f); } } }
  // 大魚可以買、賣、從小魚留下來。有魚不見時，追逐和求偶都先停下來
  function syncBig() {
    let cut = false; for (const id in adults) if (!st.adults[id] || adults[id].kind !== kindOf(st.adults[id])) { if (!still.has(adults[id])) drown(adults[id]); delete adults[id]; cut = true; }
    if (cut) { watch = []; for (const k in adults) { const f = adults[k]; if (f.mode !== 'roam') { f.hold = false; calm(f); } f.mate = f.by = null; } for (const f of fry.values()) if (f.mode === 'prey' || f.mode === 'bitten') { f.mode = 'roam'; f.by = null; } }
    for (const id in st.adults) if (!adults[id]) { const d = st.adults[id], f = adults[id] = makeFish(kindOf(d), sizeOf(d), d.g), o = d.from && fry.get(d.from); Object.assign(f, { id, adult: true, male: !!d.male, rest: 0, prey: null, w: null, want: 0 }); aim(f); if (o) { f.pos.copy(o.pos); f.yaw = o.yaw; remove(d.from); } else f.pos.set(rnd(-6, 2), WATER - 1.5, rnd(1, 4)); }
  }
  function sync() {                                            // 規則裡有幾隻小魚，缸裡就有幾隻
    syncBig(); const ids = new Set(st.fry.map(f => f.id));
    for (const d of st.fry) { let f = fry.get(d.id); const kind = kidOf(d); if (f && f.kind !== kind && f.mode === 'roam') { const o = f; f = makeFish(kind, o.size, d.up && d.g); Object.assign(f, { id: o.id, shy: o.shy, yaw: o.yaw }); f.pos.copy(o.pos); f.vel.copy(o.vel); f.to.copy(o.to); drown(o); fry.set(d.id, f); } if (!f) { f = makeFish(kind, 1, d.up && d.g); f.id = d.id; f.shy = Math.random(); const m = adults[d.mom]; fry.set(d.id, f); aim(f); if (st.box || !m) f.pos.copy(f.to); else { nose(m, f.pos, -.15); f.pos.y -= .5; f.pos.x += rnd(-.8, .8); f.pos.z += rnd(-.6, .6); f.vel.set(rnd(-3, 3), rnd(-1, 3), rnd(-2, 2)); } } f.len = d.len; f.up = d.up; f.boy = BREEDS.male(d.g); f.u.j.value.set(...{ grey: [.95, .93, .85], gold: [1.3, 1.08, .6], albino: [1.25, 1.1, 1] }[BREEDS.young(d.g)]); }
    for (const [id, f] of fry) if (!ids.has(id) && !/^(fade|bitten|dead)$/.test(f.mode)) { f.mode = 'fade'; f.t = 0; f.g.visible = true; }
  }

  /* ---------- 鏡頭 ---------- */
  const ptr = new Map(), me = { awake: false, get sick() { return sick; }, get info() { return renderer.info.render; } }; let pinch = 0, moved = 0;
  const camPos = new T.Vector3(), camAt = new T.Vector3(0, 9.6, 0); let first = true;
  const pan = (dx, dy) => { const k = R / view.r; view.x = clamp(view.x - dx * k, -X + 3.5, X - 3.5); view.y = clamp(view.y + dy * k, 4.5, WATER - 2); };
  canvas.addEventListener('pointerdown', e => { if (!me.awake) return; canvas.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); pinch = 0; if (ptr.size === 1) moved = 0; });
  canvas.addEventListener('pointermove', e => {
    const p = ptr.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; ptr.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy);
    if (view.on) return pan(dx, dy);
    if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) orbit.dist = clamp(orbit.dist * pinch / d, .5, 1.3); pinch = d; return; }
    orbit.yaw = clamp(orbit.yaw - dx * .005, -.9, .9); orbit.pitch = clamp(orbit.pitch + dy * .004, -.03, .8);
  });
  canvas.addEventListener('pointerup', e => { ptr.delete(e.pointerId); pinch = 0; if (me.awake && !view.on && moved < 8) { let best = null, bd = 60; const r = canvas.getBoundingClientRect(); for (const k in adults) { const q = project(adults[k].pos), d = Math.hypot(q.x - e.clientX + r.left, q.y - e.clientY + r.top); if (d < bd) { bd = d; best = k; } } if (bd > 26) for (const f of fry.values()) { if (!f.g.visible || f.mode === 'dead' || f.mode === 'bitten') continue; const q = project(f.pos), d = Math.hypot(q.x - e.clientX + r.left, q.y - e.clientY + r.top); if (d < Math.min(bd, 34)) { bd = d; best = 'f' + f.id; } } if (best) hooks.onPick(best); } });
  canvas.addEventListener('pointercancel', e => { ptr.delete(e.pointerId); pinch = 0; });
  canvas.addEventListener('wheel', e => { e.preventDefault(); if (me.awake && !view.on) orbit.dist = clamp(orbit.dist * Math.exp(e.deltaY * .001), .5, 1.3); }, { passive: false });
  function project(p) { C.copy(p).project(camera); return { x: (C.x + 1) / 2 * canvas.clientWidth, y: (1 - C.y) / 2 * canvas.clientHeight }; }
  let sw = 0, sh = 0; const fit = { x: 0, y: 0, w: 1, h: 1 };
  function resize() { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h || (w === sw && h === sh)) return; sw = w; sh = h; first = true; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setSize(w, h, false); camera.aspect = w / h; }
  let aimed = 0;
  function aimCam(dt) {
    const w = canvas.clientWidth, h = canvas.clientHeight, t = performance.now(); dt = Math.max(dt, Math.min(.1, (t - aimed) / 1000)); aimed = t;      // 遊戲暫停時，鏡頭還是會動
    if (view.on) {
      camera.fov = 2 * Math.atan(R / DIST * (h / 2) / view.r) * 180 / Math.PI; camera.setViewOffset(w, h, w / 2 - view.cx, h / 2 - view.cy, w, h);
      camPos.set(view.x, view.y, PZ + DIST); camAt.set(view.x, view.y, PZ); first = true; scene.background = sea; scene.fog.near = 9; scene.fog.far = 46;
    } else {
      const k = first ? 1 : 1 - Math.exp(-dt * 7), to = box.w > 40 && box.h > 40 ? box : { x: 0, y: 0, w, h }; for (const i of ['x', 'y', 'w', 'h']) fit[i] += (to[i] - fit[i]) * k;
      const T = Math.tan(Math.PI / 10), asp = fit.w / fit.h; camera.fov = 2 * Math.atan(T * h / fit.h) * 180 / Math.PI;      // 空位的高度剛好看到 36 度
      under.visible = !!orbit.room; const wide = orbit.room ? Math.max(88, (X + 17) / T / asp) : 0;      // 牆上的東西都要看得到
      const need = wide || Math.max(H * (box.tight ? 1.16 : 1.3), W * 1.12 / asp) / 2 / T + D / 2, r = need * orbit.dist, cy = wide ? 18 : H * (box.tight && asp > 1 ? .5 : .55), cx = wide ? 2 : W * .01;
      C.set(cx, cy, 0); B.set(cx + Math.sin(orbit.yaw) * Math.cos(orbit.pitch) * r, cy + Math.sin(orbit.pitch) * r, Math.cos(orbit.yaw) * Math.cos(orbit.pitch) * r);
      first = false; camPos.lerp(B, k); camAt.lerp(C, k); scene.background = deco.sky || room; scene.fog.near = 1e5; scene.fog.far = 2e5;
      camera.setViewOffset(w, h, w / 2 - fit.x - fit.w / 2, h / 2 - fit.y - fit.h / 2, w, h);
    }
    camera.updateProjectionMatrix(); camera.position.copy(camPos); camera.lookAt(camAt); camera.updateMatrixWorld();
  }
  // 拍一張照片：o.p 鏡頭位置、o.at 看哪裡、o.fov 視角
  function snap(o, W2, H2) {
    resize(); const w = canvas.clientWidth, h = canvas.clientHeight; camera.clearViewOffset(); camera.fov = h > w ? 2 * Math.atan(Math.tan(o.fov * Math.PI / 360) * h / w) * 180 / Math.PI : o.fov; camera.updateProjectionMatrix();
    camera.position.set(...o.p); camera.lookAt(new T.Vector3(...o.at)); scene.background = o.bg || sea; scene.fog.near = o.bg ? 1e5 : 9; scene.fog.far = o.bg ? 2e5 : 46; const dv = deco.root.visible; deco.root.visible = false; renderer.render(scene, camera); deco.root.visible = dv;
    const c = document.createElement('canvas'), k = Math.min(canvas.width, canvas.height), q = k * H2 / W2; c.width = W2; c.height = H2; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(canvas, (canvas.width - k) / 2, (canvas.height - q) / 2, k, q, 0, 0, W2, H2); first = true; return c.toDataURL('image/jpeg', .9);
  }
  const closeup = (p, d = 9.5, up = .4) => snap({ p: [p.x, p.y + up, p.z + d], at: [p.x, p.y, p.z], fov: 50 }, 840, 525);
  // 狀態列的頭像：同一種魚只拍一次；自己的樣子畫好了，就拍自己的
  const faces = shared.faces;
  function face(kind, g) {
    const key = g && FISH.skins.has(g) ? g : kind; if (key !== kind) { const l = Object.keys(faces).filter(k => k.includes(';')); if (!faces[key] && l.length > 24) delete faces[l[0]]; } if (faces[key]) return faces[key]; const see = [...Object.values(adults), ...fry.values(), ...still].filter(f => f.g.visible); see.forEach(f => { f.g.visible = false; }); decor.root.visible = false; const f = makeFish(kind, 1, key !== kind && g), [, x] = kind.split('-'), wide = /ribbon|swallow/.test(kind) ? 6 : 0;
    const [y, yaw, size, p, at, fov] = x === 'j' ? [8, .3, 1.5, [0, 8, 6.2], [0, 8, 3], 34] : x === 'm' ? [5.6, 2.75, 3.5, [0, 5.7, 8.2], [0, 5.6, 3], 39 + wide] : [5.6, .35, 5, [.1, 5.6, 9.6], [.1, 5.5, 3], 42 + wide];
    f.g.position.set(0, y, 3); f.g.rotation.set(0, yaw, 0, 'YZX'); f.g.scale.setScalar(size); faces[key] = snap({ p, at, fov }, 200, 200); drown(f); see.forEach(q => { q.g.visible = true; }); decor.root.visible = true; return faces[key];
  }
  // 造景的照片，商店和造景畫面用。金魚藻直接拍缸裡那叢
  const pics = shared.pics;
  function thumb(k) {
    if (pics[k]) return pics[k]; if (RULES.ROOMS[k]) { const [g, p, at, fov] = deco.model(k); scene.add(g); shade(0); pics[k] = snap({ p, at, fov, bg: room }, 360, 360); scene.remove(g); g.traverse(m => { if (m.geometry) m.geometry.dispose(); if (m.material) { if (m.material.map) m.material.map.dispose(); m.material.dispose(); } }); shade(dark); return pics[k]; } const see = [...Object.values(adults), ...fry.values(), ...still].filter(f => f.g.visible), gs = [decor.root, gear.filter, gear.filter2, gear.box, gear.plant, heater, thermo], was = gs.map(g => g.visible); see.forEach(f => { f.g.visible = false; }); gs.forEach(g => { g.visible = false; });
    const dirt = [dirtIm, foodIm].map(o => { const v = o.visible; o.visible = false; return () => { o.visible = v; }; }), hz = haze.opacity, hc = horn.color.clone(), soil = !!st.set.soil, py = gear.plant.position.y; shade(0); gear.plant.position.y = 0; surf.position.y = WATER; hazeBox.scale.y = 1; hazeBox.position.y = (WATER + GRAVEL) / 2; haze.opacity = .05; horn.color.set(0xffffff); decor.soilLook(false); let g = null;
    if (k === 'plant') { gear.plant.visible = true; setPlants(1); pics[k] = snap({ p: [-7.6, 13.6, 13], at: [-7.6, 13.4, 0], fov: 38 }, 360, 360); setPlants(st.plants); } else { const [o, p, at, fov] = decor.model(k); g = o; scene.add(g); pics[k] = snap({ p, at, fov }, 360, 360); scene.remove(g); if (k !== 'snail') g.traverse(m => { if (m.geometry) m.geometry.dispose(); }); }
    shade(dark); gear.plant.position.y = py; decor.soilLook(soil); horn.color.copy(hc); haze.opacity = hz; dirt.forEach(f => f()); gs.forEach((x, i) => { x.visible = was[i]; }); see.forEach(f => { f.g.visible = true; }); return pics[k];
  }
  function portraits() {                                            // 開場和圖鑑的大圖、商店魚圖的水景
    const all = Object.values(adults), out = {}; const put = (f, x, y, z, yaw, size) => { f.g.visible = true; f.g.position.set(x, y, z); f.g.rotation.set(0, yaw, 0, 'YZX'); f.g.scale.setScalar(size); };
    const hide = () => all.forEach(f => { f.g.visible = false; }); hide(); setPlants(2); out.sea = snap({ p: [-2.15, 8.6, 11], at: [-2.15, 8.6, 3], fov: 34 }, 640, 400); setPlants(st.plants);
    put(adults.hua, -2.3, 8.6, 2.5, .1, 5); put(adults.ju, 2.6, 7.3, 4, Math.PI + .5, 3.5); out.hero = snap({ p: [0, 7.9, 15], at: [0, 7.9, 3], fov: 44 }, 960, 480); put(adults.hua, -1.5, 9.7, 2.5, .2, 5); put(adults.ju, 1.5, 6.6, 4, Math.PI + .45, 3.9); out.port = snap({ p: [0, 8.2, 15], at: [0, 8.2, 3], fov: 46 }, 760, 760); all.forEach(f => { f.g.visible = true; }); return out;
  }

  /* ---------- 每一格 ---------- */
  let time = 0, clean = 0, refill = 0, dirty = 0;
  function frame(dt, skip) {                                       // skip：快轉時中間的格子只算不畫
    resize(); time += dt; const A1 = st.amm; dirty += (A1 - dirty) * (1 - Math.exp(-dt * 1.2)); sick = dirty > 1.6 || !!(hooks.gasp && hooks.gasp());
    const q = clamp((dirty - .15) / 2.2, 0, 1); haze.opacity = .05 + q * .42; const tea = st.set.wood * .5; haze.opacity += tea * .05; haze.color.setRGB(.56 - q * .1 + tea * .12, .82 - q * .34 - tea * .12, .81 - q * .59 - tea * .3); decor.tint(horn, st.hp.plant); water((1 - st.level) * (WATER - GRAVEL), dt); decor.frame(st, time, dt, top);
    { const to = hooks.night && hooks.night() ? 1 : 0; if (Math.abs(to - dark) > .002) { dark += (to - dark) * (1 - Math.exp(-dt * 1.6)); shade(dark); } }
    foodOn = foods.some(f => f.on);
    for (const k in adults) moveAdult(adults[k], dt); for (const f of still) sink(f, dt);
    for (const f of [...fry.values()]) { const d = st.fry.find(x => x.id === f.id); if (d) { f.len = d.len; f.ill = !!d.ill; } moveFry(f, dt); }
    foods.forEach((f, i) => { if (f.on) { f.age += dt; f.p.y = Math.max(GRAVEL + .35, f.p.y - f.v * dt); if (f.age > 9) f.on = false; } M.position.copy(f.p); M.rotation.set(0, 0, 0); M.scale.setScalar(f.on ? f.s : 0); M.updateMatrix(); foodIm.setMatrixAt(i, M.matrix); }); foodIm.instanceMatrix.needsUpdate = true;
    // 吸便便：管子由左往右，經過的地方就變乾淨
    let edge = -99; if (clean > 0) { clean = Math.max(0, clean - dt / 2.6); edge = -W / 2 + (1 - clean) * W; tube.visible = clean > 0; tube.position.set(clamp(edge, -X + 1.5, X - 1.5), Math.sin(time * 9) * .15, 1 + Math.sin(time * 3) * 4); }
    const show = clean > 0 ? DMAX * clean0 : DMAX * clamp(st.waste / 2.6, 0, 1); specks.forEach((s, i) => { const on = i < show && s[0] > edge; M.position.set(s[0], GRAVEL + .36, s[1]); M.rotation.set(0, s[3], 0); M.scale.set(on ? s[2] * 1.8 : 0, on ? s[2] * .7 : 0, on ? s[2] : 0); M.updateMatrix(); dirtIm.setMatrixAt(i, M.matrix); }); dirtIm.instanceMatrix.needsUpdate = true;
    // 換水：水面先下降，再回來
    refill = Math.max(0, refill - dt / 3); const dip = low + Math.sin(Math.min(1, refill) * Math.PI) * 2.2; surf.position.y = WATER - dip; hazeBox.scale.y = 1 - dip / (WATER - GRAVEL); hazeBox.position.y = GRAVEL + (WATER - GRAVEL - dip) / 2;
    if (bubbles) { bubbles.sd.forEach((s, i) => { const t = (s[0] + time * .3 * s[3]) % 1, y = GRAVEL + 5.8 + t * (top - GRAVEL - 5.9), o = clamp((y - top + 2) * .7, 0, 1); M.position.set(bubbles.x + s[1] * (.28 + o) + Math.sin(time * 5 + i) * .08, y, bubbles.z + s[2] * (.28 + o)); M.scale.setScalar(.6 + s[3] * .6); M.updateMatrix(); bubbles.im.setMatrixAt(i, M.matrix); }); bubbles.im.instanceMatrix.needsUpdate = true; }
    M.rotation.set(0, 0, 0); M.scale.set(1, 1, 1);
    const sp = surfGeo.attributes.position, wv = st.set.fan ? .06 : .02; for (let i = 0; i < sp.count; i++) sp.setY(i, Math.sin(sp.getX(i) * .9 + time * 2.1) * wv + Math.cos(sp.getZ(i) * 1.1 + time * 1.6) * wv); sp.needsUpdate = true;
    cauMat[0].map.offset.set(time * .02, time * .013); cauMat[1].map.offset.set(-time * .016, time * .019);
    gear.plant.rotation.z = Math.sin(time * .7) * .006; gear.plant.position.x = Math.sin(time * .5) * .12;
    const h = (st.temp - 10) / 30 * 5.8 + .4; merc.scale.y = h; merc.position.y = -3 + h / 2;
    glow.emissiveIntensity = st.heater && st.temp < st.heater - .15 ? .75 : st.heater ? .2 : 0;
    deco.root.visible = !view.on; deco.frame(time, dark); spy(dt); aimCam(dt); look(dt); if (!skip) renderer.render(scene, camera);
  }
  let clean0 = 0;
  const SAY = {
    birth: f => f.out ? `正在生小魚，已經生了 ${f.out} 隻。` : '停著不太動，身體在抖。',
    court: f => f.stage ? `張開鰭，彎著身體，在${name(f.mate)}面前抖個不停。` : `游向${name(f.mate)}。`,
    watch: f => `看著前面的${name(f.by)}。`,
    chase: f => f.prey && f.prey.mode === 'bitten' ? '嘴巴咬住一隻小魚。' : f.prey && f.prey.mode === 'hidden' ? '停在水草外面。' : '盯著一隻小魚，快速游過去。'
  }, name = f => f && st.adults[f.id] ? st.adults[f.id].name : '另一隻魚';
  return Object.assign(me, {
    load, thumb, frame, court, chase, birth, lost, pass, sync, project, portraits, face, kindOf, pan, adults, fry,
    rest() { still.forEach(drown); still.clear(); for (const id of [...fry.keys()]) remove(id); watch = []; ptr.clear(); },                 // 換到另一個魚缸時，這邊的小魚收掉
    start(state) { st = state; water((1 - st.level) * (WATER - GRAVEL), 99); dark = hooks.night && hooks.night() ? 1 : 0; shade(dark); still.forEach(drown); still.clear(); for (const f of fry.values()) f.mode = 'roam'; syncBig();
      for (const id of [...fry.keys()]) remove(id); watch = []; known = new Set(Object.keys(st.cards)); dirty = st.amm; foods.forEach(f => { f.on = false; }); this.gear();
      for (const k in adults) { const f = adults[k]; Object.assign(f, { mode: 'roam', hold: false, aim: false, rest: 0, fat: 1, prey: null, w: null, want: 0 }); aim(f); f.pos.copy(f.to); aim(f); }
      sync(); for (const f of fry.values()) { aim(f); f.pos.copy(f.to); f.vel.set(0, 0, 0); aim(f); } },                                   // 讀存檔：小魚散在缸裡
    gear() { setPlants(st.plants); decor.sync(st); deco.sync(st); buildBox(boxOn()); gear.filter2.visible = st.own.sponge > 1; heater.visible = !!st.own.heat && st.heater > 0; for (const f of fry.values()) { if (f.mode === 'hidden') f.mode = 'roam'; if (f.mode === 'roam') { f.sync = true; aim(f); } } },
    feed(live) { for (const k in adults) adults[k].want = Math.round(2 + (1 - st.adults[k].sat) * 9); feed(live ? 2 : 1); },
    siphon(w) { clean = 1; clean0 = clamp(w / 2.6, 0, 1); }, change() { refill = 1; },
    openCam(r) { Object.assign(view, r, { on: true }); },
    closeCam() { view.on = false; },
    kid: id => fry.get(+String(id).slice(1)),
    centre(id) { const f = /^f\d/.test(id) ? this.kid(id) : id === 'fry' ? [...fry.values()].sort((a, b) => b.pos.z - a.pos.z)[0] : adults[id]; if (f) { view.x = clamp(f.pos.x, -X + 3.5, X - 3.5); view.y = clamp(f.pos.y, 4.5, WATER - 2); } },
    say(id) {
      if (id === 'fry') { const l = [...fry.values()]; if (l.some(f => f.mode === 'dead')) return '有一隻沉在砂子上，不動了。'; const ill = st.fry.filter(f => f.ill).length; if (ill) return ill === st.fry.length ? '身上都有小白點。' : `${ill} 隻身上有小白點。`; return st.box ? '待在隔離盒裡。' : l.some(f => f.mode === 'hidden') ? '一隻小魚鑽進水草裡。' : l.some(f => f.mode === 'prey') ? '一隻小魚快速游開。' : l.some(f => f.live) ? '追著豐年蝦跑。' : l.some(f => f.u.p.value > .08) ? '有小公魚開始長出顏色。' : leafy().length ? '有些在水草裡。' : '在魚缸裡到處游。'; }
      if (/^f\d/.test(id)) { const f = this.kid(id), d = st.fry.find(x => 'f' + x.id === id); if (!f || !d) return ''; return f.mode === 'hidden' ? '躲在水草裡。' : f.mode === 'prey' ? '快速游開。' : d.ill ? '身上有小白點。' : f.live ? '追著豐年蝦跑。' : st.box ? '待在隔離盒裡。' : f.u.p.value > .08 && f.u.p.value < .95 && d.up && BREEDS.male(d.g) ? '身體開始長出顏色。' : d.len < 10 ? '才剛出生不久，到處游。' : '在魚缸裡慢慢游。'; }
      const f = adults[id], d = st.adults[id]; if (!f || !d) return ''; if (d.ill && f.mode === 'roam') return '身上有小白點，' + (paired(f) ? '住在隔離盒裡。' : f.roll ? '在砂子上磨身體。' : '夾著鰭，游得慢。'); if (paired(f)) return `和${name({ id: f.male ? st.pair.mom : st.pair.dad })}住在隔離盒裡。`; if (SAY[f.mode]) return SAY[f.mode](f); if (sick) return f.pos.y > top - 2 ? '停在水面，嘴巴一開一合。' : '慢慢往水面游。'; if (f.eating) return f.live ? '張開嘴巴，追著豐年蝦跑。' : '張開嘴巴，搶著吃飼料。';
      if (d.preg > .96) return '肚子非常大，快要生了。';
      if (d.preg > .9) return '肚子又大又圓，游得慢。'; if (d.sat < .3) return '到處找東西吃。'; if (d.old) return '老了，游得很慢。'; if (d.preg > .7) return '肚子變大，游得慢。'; return f.pos.y < 6 ? '在砂子附近慢慢游。' : '在魚缸裡慢慢游。';
    },
  });
}
