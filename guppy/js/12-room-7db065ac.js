/* 房間的擺件（商店「擺件」買的東西）：只是好看，不影響魚。全部程式繪製，單位是公分。
   由 tank.js 呼叫；sync(狀態) 擺出來或收起來，frame() 每一格動一下。桌面在 y -.5，後面的牆在 z -40.5 */
function makeRoom({ T, scene, mesh, std: raw, tex, rnd, W, D, H }) {
  const std = o => { const m = raw(o); if (!o.map) m.color.convertSRGBToLinear(); return m; };      // 色碼照螢幕上看到的顏色寫
  const X = W / 2, UP = H - 20, DESK = -.47, WALL = -39.4, root = new T.Group(), have = {}; scene.add(root); let sky = null;
  const V2 = (x, y) => new T.Vector2(x, y), lathe = (pts, n = 40) => new T.LatheGeometry(pts.map(p => V2(...p)), n), cyl = (a, b, h, n = 20) => new T.CylinderGeometry(a, b, h, n), ball = (r, a = 28, b = 20) => new T.SphereGeometry(r, a, b);
  const brass = () => std({ color: 0xd9982f, roughness: .32, metalness: .35 }), copper = () => std({ color: 0xb96a35, roughness: .36, metalness: .35 }), timber = (c = 0x7a4a24) => std({ color: c, roughness: .6 });
  // 兩點之間的細棍子
  function rod(a, b, r, mat, g, sh = true) { const p = new T.Vector3(...a), q = new T.Vector3(...b), m = mesh(cyl(r, r, p.distanceTo(q), 8), mat, 0, 0, 0, g, sh); m.position.copy(p).add(q).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), q.sub(p).normalize()); return m; }

  /* ---------- 牆 ---------- */
  const PAPER = {
    warm: [[256, 256, g => { g.fillStyle = '#d8bd88'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#d2b57d' : '#dcc491'; g.fillRect(i * 32, 0, 32, 256); } for (let i = 0; i < 1400; i++) { g.fillStyle = Math.random() < .5 ? 'rgba(255,255,255,.07)' : 'rgba(120,90,40,.05)'; g.fillRect(rnd(0, 256), rnd(0, 256), 2, 2); } }], 42, '#cdb27c', '#b2975f'],
    cabin: [[512, 512, g => {
      for (let i = 0; i < 4; i++) {
        const y = i * 128, v = [0, 9, -7, 4][i]; g.fillStyle = `rgb(${138 + v},${88 + v},${50 + v})`; g.fillRect(0, y, 512, 128);
        for (let j = 0; j < 46; j++) { const q = y + rnd(4, 122); g.strokeStyle = Math.random() < .6 ? `rgba(70,38,14,${rnd(.05, .2)})` : `rgba(230,180,120,${rnd(.04, .13)})`; g.lineWidth = rnd(.6, 2.4); g.beginPath(); g.moveTo(0, q); g.bezierCurveTo(170, q + rnd(-5, 5), 340, q + rnd(-5, 5), 512, q); g.stroke(); }
        g.fillStyle = 'rgba(28,13,4,.8)'; g.fillRect(0, y, 512, 4); g.fillStyle = 'rgba(255,220,160,.16)'; g.fillRect(0, y + 4, 512, 2); const x = i % 2 ? 150 : 400; g.fillStyle = 'rgba(28,13,4,.7)'; g.fillRect(x, y, 3, 128); g.fillStyle = '#4a3520'; for (const a of [-12, 14]) for (const b of [26, 102]) { g.beginPath(); g.arc(x + a, y + b, 3, 0, 7); g.fill(); }
      }
    }], 30, '#7d4f2c', '#5d3a1f']
  };
  const wall = k => (w = 640, h = 220) => { const [t, size] = PAPER[k], g = new T.Group(); mesh(new T.PlaneGeometry(w, h), std({ map: tex(...t, [w / size, h / size]), roughness: .9 }), 0, 0, 0, g, false); return { g }; };
  const shade = k => { const [, , a, b] = PAPER[k]; return tex(16, 256, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, a); q.addColorStop(1, b); g.fillStyle = q; g.fillRect(0, 0, w, h); }); };

  /* ---------- 地球儀：大陸是簡化的形狀，[經度, 緯度] ---------- */
  const LAND = [
    [[-168, 66], [-156, 71], [-128, 70], [-95, 72], [-82, 68], [-94, 60], [-82, 52], [-78, 60], [-64, 59], [-56, 52], [-66, 45], [-76, 36], [-81, 26], [-90, 30], [-97, 26], [-96, 18], [-88, 21], [-83, 10], [-78, 8], [-92, 14], [-106, 21], [-117, 33], [-124, 42], [-130, 54], [-150, 60], [-165, 55]],
    [[-78, 8], [-62, 10], [-50, 1], [-35, -6], [-39, -17], [-48, -27], [-58, -37], [-66, -46], [-69, -54], [-75, -48], [-71, -30], [-71, -18], [-81, -5]],
    [[-17, 15], [-16, 24], [-6, 35], [10, 37], [20, 31], [33, 31], [43, 12], [51, 11], [40, -4], [40, -16], [33, -27], [20, -35], [12, -17], [9, 3], [-8, 5]],
    [[-9, 37], [-9, 43], [-1, 46], [-4, 48], [4, 52], [9, 57], [18, 55], [28, 60], [22, 65], [14, 57], [5, 60], [14, 68], [28, 71], [60, 69], [75, 73], [105, 78], [140, 73], [180, 69], [163, 60], [156, 52], [155, 60], [136, 54], [141, 47], [129, 42], [126, 34], [121, 39], [122, 31], [117, 23], [107, 20], [109, 12], [104, 2], [99, 9], [94, 17], [88, 22], [80, 14], [77, 8], [72, 21], [61, 25], [56, 26], [59, 22], [45, 13], [36, 28], [35, 36], [27, 37], [23, 37], [14, 45], [18, 40], [12, 38], [8, 44], [0, 39]],
    [[114, -22], [122, -17], [131, -11], [137, -15], [142, -11], [146, -19], [153, -27], [149, -38], [139, -36], [131, -32], [116, -35]],
    [[-45, 60], [-20, 70], [-18, 80], [-45, 83], [-68, 78], [-54, 70]], [[-5, 50], [1, 52], [-3, 58], [-6, 56]], [[131, 31], [136, 34], [141, 36], [142, 43], [138, 37], [131, 34]], [[96, 5], [105, -5], [115, -8], [105, -7]], [[109, 1], [117, 7], [118, 1], [114, -4]], [[131, -1], [141, -3], [150, -10], [138, -8]], [[120, 18], [126, 7], [122, 12]], [[44, -25], [49, -14], [47, -25]], [[173, -35], [178, -38], [168, -46]], [[120.2, 23], [121.6, 25.2], [121, 22]]
  ];
  const globeT = () => tex(1024, 512, (g, w, h) => {
    const x = a => (a + 180) / 360 * w, y = b => (90 - b) / 180 * h; g.fillStyle = '#2f7d98'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 1.5; for (let a = -180; a < 180; a += 30) { g.beginPath(); g.moveTo(x(a), 0); g.lineTo(x(a), h); g.stroke(); } for (let b = -60; b <= 60; b += 30) { g.beginPath(); g.moveTo(0, y(b)); g.lineTo(w, y(b)); g.stroke(); }
    g.lineJoin = 'round'; for (const l of LAND) { g.beginPath(); l.forEach(([a, b], i) => i ? g.lineTo(x(a), y(b)) : g.moveTo(x(a), y(b))); g.closePath(); g.fillStyle = '#d9bd74'; g.strokeStyle = '#d9bd74'; g.lineWidth = 5; g.fill(); g.stroke(); } g.fillStyle = '#f2f4ef'; g.fillRect(0, y(-72), w, h); g.fillRect(0, 0, w, y(83));
  });

  /* ---------- 做一樣東西：回傳 { g, tick }，原點是底部（掛著的是中間） ---------- */
  const MAKE = {
    warm: wall('warm'), cabin: wall('cabin'),
    flags(n = 13, span = 68, sag = 5) {
      const g = new T.Group(), C = [0xe8503a, 0xffd23e, 0x58b9dc, 0xf6ecd2, 0x4fae5b], at = t => [(t - .5) * span, -sag * (1 - (2 * t - 1) ** 2), 0], L = []; for (let i = 0; i < 20; i++) rod(at(i / 20), at((i + 1) / 20), .12, std({ color: 0xf3e6c4 }), g, false);
      const s = new T.Shape(); s.moveTo(-1.9, 0); s.lineTo(1.9, 0); s.lineTo(0, -4.8); const geo = new T.ShapeGeometry(s); for (let i = 0; i < n; i++) { const t = (i + .5) / n, p = at(t), m = mesh(geo, std({ color: C[i % 5], side: T.DoubleSide, roughness: .85 }), ...p, g, false); m.rotation.z = Math.atan(8 * sag * (t - .5) / span); L.push(m); }
      return { g, tick: t => L.forEach((m, i) => { m.rotation.x = .1 + Math.sin(t * 1.1 + i * .8) * .07; }) };
    },
    chart() {
      const g = new T.Group(), wood = timber(0x5f3719), map = tex(1024, 704, (c, w, h) => {
        const k = c.createRadialGradient(w / 2, h / 2, 80, w / 2, h / 2, 640); k.addColorStop(0, '#f4e5bd'); k.addColorStop(1, '#d6b878'); c.fillStyle = k; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(95,62,24,.24)'; c.lineWidth = 2; for (let i = 1; i < 8; i++) { c.beginPath(); c.moveTo(i * 128, 0); c.lineTo(i * 128, h); c.stroke(); } for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(0, i * 117); c.lineTo(w, i * 117); c.stroke(); }
        const isle = (x, y, r, sx = 1) => { const q = []; for (let i = 0; i < 22; i++) { const a = i / 22 * 6.283, d = r * (1 + .24 * Math.sin(a * 3 + x) + .13 * Math.sin(a * 7 + y)); q.push([x + Math.cos(a) * d * sx, y + Math.sin(a) * d]); } c.beginPath(); q.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.lineJoin = 'round'; c.strokeStyle = 'rgba(56,118,128,.3)'; c.lineWidth = 32; c.stroke(); c.fillStyle = '#c29554'; c.fill(); c.strokeStyle = '#6b4318'; c.lineWidth = 5; c.stroke(); };
        isle(150, 150, 120, 1.3); isle(860, 560, 130, 1.25); isle(520, 300, 46); isle(360, 560, 62, 1.5); isle(800, 150, 50, 1.3); c.setLineDash([20, 15]); c.strokeStyle = '#b3301a'; c.lineWidth = 8; c.beginPath(); c.moveTo(290, 250); c.bezierCurveTo(430, 470, 560, 430, 600, 380); c.bezierCurveTo(660, 290, 720, 470, 745, 500); c.stroke(); c.setLineDash([]); c.lineWidth = 11; c.beginPath(); c.moveTo(728, 482); c.lineTo(762, 518); c.moveTo(762, 482); c.lineTo(728, 518); c.stroke();
        c.save(); c.translate(610, 130); for (let i = 0; i < 8; i++) { c.rotate(Math.PI / 4); const r = i % 2 ? 82 : 46; c.fillStyle = '#6b4318'; c.beginPath(); c.moveTo(0, -r); c.lineTo(13, -12); c.lineTo(0, 0); c.fill(); c.fillStyle = '#eed9a5'; c.beginPath(); c.moveTo(0, -r); c.lineTo(-13, -12); c.lineTo(0, 0); c.fill(); } c.strokeStyle = '#6b4318'; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, 58, 0, 7); c.stroke(); c.restore();
      });
      mesh(new T.PlaneGeometry(16, 11), std({ map, roughness: .9 }), 0, 0, .1, g, false); for (const s of [-1, 1]) { mesh(new T.BoxGeometry(17.6, .9, .8), wood, 0, s * 5.85, .2, g, false); mesh(new T.BoxGeometry(.9, 12.6, .8), wood, s * 8.35, 0, .2, g, false); } return { g };
    },
    clock() {
      const g = new T.Group(), ink = std({ color: 0x1b2b33 }), b = brass(), face = mesh(cyl(3.7, 3.7, .5, 48), std({ color: 0xf8efd6, roughness: .8 }), 0, 0, .3, g, false); face.rotation.x = Math.PI / 2; mesh(new T.TorusGeometry(3.9, .55, 14, 56), b, 0, 0, .45, g, false);
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, q = i % 3 === 0, m = mesh(new T.BoxGeometry(q ? .34 : .17, q ? .85 : .5, .08), ink, Math.sin(a) * 3, Math.cos(a) * 3, .6, g, false); m.rotation.z = -a; }
      const hand = (l, w, z, mat) => { const h = new T.Group(); h.position.z = z; g.add(h); mesh(new T.BoxGeometry(w, l, .09), mat, 0, l / 2 - .3, 0, h, false); return h; }, hr = hand(2.1, .38, .68, ink), mi = hand(3, .25, .8, ink), se = hand(3.1, .1, .9, std({ color: 0xc93a1a })), hub = mesh(cyl(.3, .3, .5, 18), b, 0, 0, .85, g, false); hub.rotation.x = Math.PI / 2;
      return { g, tick() { const d = new Date(), s = d.getSeconds(), m = d.getMinutes() + s / 60, h = d.getHours() % 12 + m / 60; se.rotation.z = -s * Math.PI / 30; mi.rotation.z = -m * Math.PI / 30; hr.rotation.z = -h * Math.PI / 6; } };
    },
    ship() {
      const g = new T.Group(), dark = timber(0x6a3b1b), pale = timber(0xa9713c), sailM = std({ color: 0xf6ecd2, side: T.DoubleSide, roughness: .9 });
      // 船身：方塊往船頭收窄、往船底收窄，兩頭翹起來
      const hull = new T.BoxGeometry(11, 2.6, 3, 28, 6, 6), p = hull.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / 5.5, y = (p.getY(i) + 1.3) / 2.6, w = (x > 0 ? 1 - .94 * x ** 2.6 : 1 - .3 * x * x) * (.35 + .65 * Math.sqrt(y)); p.setZ(i, p.getZ(i) * w); p.setY(i, p.getY(i) + y * (x > 0 ? 1.1 : 1.5) * x * x + (1 - y) * .5 * x * x); p.setX(i, p.getX(i) + y * x * .7); } hull.computeVertexNormals(); mesh(hull, dark, 0, 2.5, 0, g);
      mesh(new T.BoxGeometry(6.6, .14, 1.9), pale, -.2, 3.85, 0, g); mesh(new T.BoxGeometry(2.3, 1.1, 1.5), pale, -4.5, 4.9, 0, g); rod([5, 4.9, 0], [8.4, 6.6, 0], .13, pale, g);
      for (const [x, h] of [[3, 9], [-.2, 10.6], [-3.5, 8]]) {
        rod([x, 3.5, 0], [x, 3.5 + h, 0], .15, pale, g); const n = h > 8.5 ? 3 : 2; for (let i = 0; i < n; i++) { const sh = (h - 1.7) / n, w = 4.6 - i * .95, y = 4.8 + i * sh + sh / 2, s = new T.PlaneGeometry(w, sh * .86, 8, 6), q = s.attributes.position; for (let j = 0; j < q.count; j++) { const u = q.getX(j) / w * 2, v = q.getY(j) / sh * 2; q.setZ(j, .85 * (1 - u * u) * (1 - v * v * .6)); } s.computeVertexNormals(); const m = mesh(s, sailM, x + .15, y, 0, g); m.rotation.y = Math.PI / 2 - .5; const c = Math.cos(.5), k = Math.sin(.5); rod([x - w / 2 * k, y + sh * .43, -w / 2 * c], [x + w / 2 * k, y + sh * .43, w / 2 * c], .09, pale, g); }
        const f = mesh(new T.PlaneGeometry(1.5, .8), std({ color: 0xd8401f, side: T.DoubleSide }), x - .75, 3.9 + h, 0, g); f.rotation.y = .2;
      }
      const line = std({ color: 0x3d2a18 }); rod([8.4, 6.6, 0], [3, 12.3, 0], .04, line, g, false); rod([3, 12.3, 0], [-.2, 14, 0], .04, line, g, false); rod([-.2, 14, 0], [-3.5, 11.4, 0], .04, line, g, false); rod([-3.5, 11.4, 0], [-5.9, 5.5, 0], .04, line, g, false);
      mesh(new T.BoxGeometry(8, .5, 3), timber(0x4a2a12), 0, .25, 0, g); for (const x of [-2.5, 2.5]) mesh(new T.BoxGeometry(.5, 1.5, 1.6), timber(0x4a2a12), x, 1, 0, g); return { g };
    },
    globe() {
      const g = new T.Group(), b = brass(), tilt = new T.Group(); tilt.position.y = 6.4; tilt.rotation.z = -.41; g.add(tilt); const s = mesh(ball(3.3, 40, 28), std({ map: globeT(), roughness: .45 }), 0, 0, 0, tilt); s.rotation.y = 2.6;
      const arc = mesh(new T.TorusGeometry(3.85, .17, 10, 44, Math.PI), b, 0, 0, 0, tilt); arc.rotation.z = Math.PI / 2; rod([0, 3.2, 0], [0, 4, 0], .14, b, tilt); rod([0, -4, 0], [0, -3.2, 0], .14, b, tilt); rod([-1.4, .7, 0], [-1.5, 2.9, 0], .3, b, g); mesh(lathe([[0, 0], [2.7, 0], [2.7, .35], [2, .7], [.6, .95], [0, 1]]), timber(0x5f3719), 0, 0, 0, g); rod([-1.5, .6, 0], [0, .7, 0], .25, b, g);
      return { g, tick: t => { s.rotation.y = 2.6 + t * .12; } };
    },
    desk() {
      const g = new T.Group(), b = brass(), green = std({ color: 0x1f6b55, roughness: .35, side: T.DoubleSide }), bulb = new T.MeshBasicMaterial({ color: 0xffe2a0 }), head = new T.Group(); mesh(lathe([[0, 0], [3, 0], [3, .5], [2.3, .95], [.5, 1.2], [0, 1.2]]), b, 0, 0, 0, g); rod([0, 1, 0], [1.6, 9, 0], .24, b, g); mesh(ball(.48, 16, 12), b, 1.6, 9, 0, g); rod([1.6, 9, 0], [-3.1, 13.6, 0], .2, b, g); head.position.set(-3.4, 13.4, 0); head.rotation.z = -.36; g.add(head);
      mesh(lathe([[.45, 1], [.8, .9], [1.7, -.2], [2.9, -2.1], [3, -2.2]]), green, 0, 0, 0, head); mesh(new T.TorusGeometry(2.95, .1, 8, 40), b, 0, -2.15, 0, head).rotation.x = Math.PI / 2; mesh(ball(.95, 18, 14), bulb, 0, -1, 0, head, false); mesh(cyl(.4, .5, .9, 14), b, 0, 1.3, 0, head);
      const pool = new T.MeshBasicMaterial({ map: tex(128, 128, (c, w) => { const q = c.createRadialGradient(64, 64, 4, 64, 64, 64); q.addColorStop(0, 'rgba(255,205,110,1)'); q.addColorStop(.5, 'rgba(255,180,80,.38)'); q.addColorStop(1, 'rgba(255,170,60,0)'); c.fillStyle = q; c.fillRect(0, 0, w, w); }), transparent: true, opacity: .3, blending: T.AdditiveBlending, depthWrite: false }), disc = mesh(new T.PlaneGeometry(20, 20), pool, -4.4, .06, 0, g, false); disc.rotation.x = -Math.PI / 2;
      return { g, tick(t, dark) { pool.opacity = .28 + dark * .6; bulb.color.setRGB(1, .84 + dark * .08, .56 + dark * .16); } };
    },
    pot() {
      const g = new T.Group(); mesh(lathe([[0, 0], [1.75, 0], [2.35, 3], [2.7, 3], [2.75, 3.8], [2.35, 3.8], [2.3, 3.3], [0, 3.3]]), std({ color: 0xbf6238, roughness: .85 }), 0, 0, 0, g); mesh(cyl(2.3, 2.3, .2, 24), std({ color: 0x3b2a1c, roughness: 1 }), 0, 3.35, 0, g);
      const n = 46, geo = ball(1, 10, 8), im = new T.InstancedMesh(geo, std({ roughness: .5 }), n), o = new T.Object3D(), c = new T.Color(); o.rotation.order = 'YXZ'; for (let i = 0; i < n; i++) { const k = i / (n - 1), a = i * 2.39996, r = .25 + 1.9 * Math.sqrt(k), l = .55 + k * .85; o.position.set(Math.sin(a) * r, 4.9 - k * .95, Math.cos(a) * r); o.rotation.set(.25 + k * 1, a, 0); o.scale.set(.42 + k * .2, l, .24 + k * .05); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, c.setHSL(.37 - k * .03, .34, .47 - k * .12).convertSRGBToLinear()); } im.castShadow = im.receiveShadow = true; g.add(im); return { g };
    },
    cat() {
      const g = new T.Group(), w = std({ color: 0xf7f2e6, roughness: .22 }), o = std({ color: 0xd98238, roughness: .25 }), k = std({ color: 0x1b2024, roughness: .2 }), pink = std({ color: 0xd98a86 }); mesh(lathe([[0, 0], [2.3, 0], [2.75, .8], [2.6, 2.6], [1.9, 4.6], [1.35, 5.8], [0, 6.2]]), w, 0, 0, 0, g);
      const back = mesh(ball(1.9), o, .55, 3.2, -1.05, g); back.scale.set(.95, 1.25, .75); const h = new T.Group(); h.position.set(0, 7, .35); g.add(h); mesh(ball(1.95), w, 0, 0, 0, h).scale.set(1.08, .92, .96); const pt = mesh(ball(1.2), o, .85, .8, -.35, h); pt.scale.set(.95, .9, 1.1);
      for (const s of [-1, 1]) { const e = mesh(new T.ConeGeometry(.78, 1.5, 4), s > 0 ? o : w, s * 1.12, 1.75, -.05, h); e.rotation.set(0, Math.PI / 4, 0); e.rotation.z = -s * .24; mesh(ball(.27, 14, 10), k, s * .72, .12, 1.72, h).scale.z = .5; mesh(ball(.07, 8, 6), std({ color: 0xffffff, emissive: 0x888888 }), s * .72 + .08, .22, 1.87, h); mesh(ball(.62), w, s * .75, .35, 2.75, g).scale.set(.95, .6, 1.3); mesh(cyl(.42, .6, 3.2, 16), w, s * .75, 2, 2.3, g).rotation.x = -.16; for (const y of [-.28, -.5]) rod([s * .8, y, 1.62], [s * 2.3, y - .05 + (y > -.4 ? .3 : -.1), 1.3], .025, k, h, false); }
      mesh(ball(.45, 14, 10), w, 0, -.45, 1.62, h).scale.set(1.5, .8, .8); mesh(ball(.17, 10, 8), pink, 0, -.2, 1.95, h).scale.set(1.3, .8, .7); const col = mesh(new T.TorusGeometry(1.4, .2, 10, 36), std({ color: 0xc93a1a, roughness: .5 }), 0, 5.55, .1, g); col.rotation.x = Math.PI / 2 + .1; mesh(ball(.36, 14, 10), brass(), 0, 5.2, 1.6, g);
      const tail = new T.CatmullRomCurve3([[-1.6, .5, -1.9], [-3.2, .45, -.8], [-3.3, .5, 1.1], [-2, .6, 2.5]].map(p => new T.Vector3(...p))); mesh(new T.TubeGeometry(tail, 24, .48, 12), w, 0, 0, 0, g); mesh(ball(.49, 14, 10), o, -2, .6, 2.5, g); return { g };
    },
    helmet() {
      const g = new T.Group(), c = copper(), b = brass(), glass = std({ color: 0x1d4a58, roughness: .12 }); mesh(lathe([[0, 0], [4.9, 0], [5.1, .5], [4.8, 1.3], [3.7, 2.4], [3.3, 3], [3.3, 3.5], [0, 3.5]]), c, 0, 0, 0, g); mesh(ball(3.85, 40, 28), c, 0, 6.3, 0, g); mesh(new T.TorusGeometry(3.35, .32, 12, 48), b, 0, 3.3, 0, g).rotation.x = Math.PI / 2; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; mesh(ball(.27, 10, 8), b, Math.sin(a) * 4.35, 1.95, Math.cos(a) * 4.35, g); }
      const port = (ry, r, y = 6.4) => { const p = new T.Group(); p.position.y = y; p.rotation.y = ry; g.add(p); const t = mesh(cyl(r + .35, r + .5, 1, 36), b, 0, 0, 3.55, p); t.rotation.x = Math.PI / 2; const f = mesh(cyl(r, r, .1, 36), glass, 0, 0, 4.07, p, false); f.rotation.x = Math.PI / 2; mesh(new T.TorusGeometry(r + .12, .24, 10, 40), b, 0, 0, 4.08, p); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + .39; mesh(ball(.13, 8, 6), c, Math.sin(a) * (r + .14), Math.cos(a) * (r + .14), 4.3, p, false); } return p; };
      port(0, 1.75); for (const s of [-1, 1]) { const p = port(s * 1.45, 1.15); for (const a of [-.5, 0, .5]) { rod([a, -1.05, 4.2], [a, 1.05, 4.2], .08, b, p, false); } } const top = port(0, .95); top.rotation.x = -1.02; top.position.set(0, 6.3, 0); const pipe = new T.CatmullRomCurve3([[2, 8.9, -2], [3.2, 10, -2.9], [4.7, 9, -3.1], [5.2, 6.2, -2.9]].map(p => new T.Vector3(...p))); mesh(new T.TubeGeometry(pipe, 24, .42, 12), std({ color: 0x35302a, roughness: .7 }), 0, 0, 0, g); return { g };
    },
    cloth(w = 62, d = 40) {
      const g = new T.Group(), m = mesh(new T.PlaneGeometry(w, d), std({ roughness: .95, map: tex(1024, 660, (c, a, b) => { c.fillStyle = '#f4f0e4'; c.fillRect(0, 0, a, b); c.fillStyle = '#4b88ab'; for (let x = 60; x < a - 40; x += 72) c.fillRect(x, 0, 36, b); c.fillStyle = '#f4f0e4'; c.fillRect(0, 0, a, 40); c.fillRect(0, b - 40, a, 40); c.fillStyle = '#2f6787'; for (const y of [30, b - 38]) c.fillRect(0, y, a, 8); c.globalAlpha = .07; c.strokeStyle = '#123'; for (let i = 0; i < a; i += 4) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, b); c.stroke(); } for (let i = 0; i < b; i += 4) { c.beginPath(); c.moveTo(0, i); c.lineTo(a, i); c.stroke(); } }) }), 0, 0, 0, g); m.rotation.x = -Math.PI / 2; m.castShadow = false; return { g };
    }
  };
  const shelfY = 25 + UP * 1.3;      // 牆上的層板：放帆船和地球儀
  const PLACE = { warm: [0, 46, -40.5], cabin: [0, 46, -40.5], flags: [0, 49.5 + UP * 1.6, WALL + .5], chart: [-26, 31 + UP * 1.3, WALL], clock: [0, 33 + UP * 1.5, WALL], ship: [21.5, shelfY, WALL + 3.4, -.3], globe: [33, shelfY, WALL + 3.4], desk: [X + 16, DESK, -9], pot: [-X - 11, DESK, 1], cat: [-X - 5.5, DESK, 7, .95], helmet: [X + 7.6, DESK, 7.5, -.5], cloth: [0, DESK, 1] };
  const SHOT = { warm: [[0, 0, 14], [0, 0, 0], 60], cabin: [[0, 0, 26], [0, 0, 0], 60], flags: [[0, -3.6, 21], [0, -3.6, 0], 42], chart: [[0, 0, 24], [0, 0, 0], 44], clock: [[0, 0, 15], [0, 0, 0], 40], ship: [[3, 9, 27], [.9, 7.3, 0], 38], globe: [[0, 7, 20], [-.1, 5.4, 0], 36], desk: [[3, 9, 31], [-.9, 7.2, 0], 36], pot: [[0, 9, 13], [0, 3.1, 0], 36], cat: [[6.5, 8, 17], [-.3, 4.6, 0], 36], helmet: [[6, 8, 21], [.3, 5, 0], 36], cloth: [[0, 11, 15], [0, 0, 0], 40] };
  let shelf = null; const board = () => { const g = new T.Group(), m = timber(0x6f4220); mesh(new T.BoxGeometry(27, .9, 7.5), m, 27, shelfY - .45, WALL + 3.4, g, false); for (const x of [18, 36]) { mesh(new T.BoxGeometry(.8, 3.6, .8), m, x, shelfY - 2.6, WALL + .3, g, false); rod([x, shelfY - 4, WALL + .4], [x, shelfY - .9, WALL + 5], .3, m, g, false); } return g; };
  return {
    root, get sky() { return sky; },
    sync(st) {
      for (const k in MAKE) { const on = !!st.room[k]; if (on && !have[k]) { const o = have[k] = MAKE[k](), [x, y, z, r = 0] = PLACE[k]; o.g.position.set(x, y, z); o.g.rotation.y = r; root.add(o.g); } if (have[k]) have[k].g.visible = on; }
      const on = !!(st.room.ship || st.room.globe); if (on && !shelf) root.add(shelf = board()); if (shelf) shelf.visible = on; const w = st.room.warm ? 'warm' : st.room.cabin ? 'cabin' : ''; sky = w ? have[w].sky = have[w].sky || shade(w) : null;
    },
    frame(t, dark) { for (const k in have) if (have[k].tick && have[k].g.visible) have[k].tick(t, dark); },
    // 商店用的照片：放在魚缸上面很高的地方拍，不會拍到魚缸
    model(k) { const o = k === 'flags' ? MAKE.flags(4, 17, 2) : k === 'cloth' ? MAKE.cloth(17, 11) : PAPER[k] ? MAKE[k](90, 90) : MAKE[k](), [p, at, fov] = SHOT[k], y = 300; o.g.position.y = y; if (o.tick) o.tick(0, 0); return [o.g, [p[0], p[1] + y, p[2]], [at[0], at[1] + y, at[2]], fov]; }
  };
}
