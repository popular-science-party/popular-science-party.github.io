/* 造景的 3D：水蘊草、鐵皇冠、矮珍珠、石頭、沉木、黑土、底螺、二氧化碳瓶、自動餵食器、藻。全部程式繪製。
   由 tank.js 呼叫；sync(狀態) 放東西，frame() 每一格動一下。魚平常在 z -3.5～6 游，高的東西放後面，矮的放前面 */
function makeDecor({ T, scene, mesh, std, tex, rnd, clamp, W, D, H, WATER, GRAVEL, clearPl, black, stones, slab }) {
  const KX = W / 30, KZ = D / 18, TALL = (WATER - GRAVEL) / 14.6, back = z => z < -5 ? -D / 2 + 9 + z : z * KZ;      // 以小魚缸的位置為準，大魚缸照比例放開
  const M = new T.Object3D(), col = new T.Color(), root = new T.Group(), V = (x, y, z) => new T.Vector3(x, y, z); scene.add(root);
  const mats = {}, leafMat = k => mats[k] = mats[k] || std({ roughness: .55, side: T.DoubleSide });
  // 葉子的顏色：健康是原色，缺養分變黃，快爛掉變褐
  const A = new T.Color(1, 1, 1), Y = new T.Color(6.2, 2.5, .45), R = new T.Color(2.6, .62, .25);
  function tint(m, hp) { if (hp >= .7) m.color.copy(A); else if (hp >= .4) m.color.copy(A).lerp(Y, clamp((.72 - hp) / .22, 0, 1)); else m.color.copy(Y).lerp(R, clamp((.42 - hp) / .2, 0, 1)); }
  // 一片葉子：長 1、往外彎
  function blade(w, bend, seg = 6, tip = 1.4) {
    const g = new T.PlaneGeometry(1, 1, 2, seg), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const t = p.getY(i) + .5, x = p.getX(i), f = Math.pow(Math.sin(Math.PI * clamp(t * .93 + .05, 0, 1)), 1 / tip); p.setXYZ(i, x * w * f, t * (1 - bend * bend * t * .35), bend * t * t + Math.abs(x) * w * .5); } g.computeVertexNormals(); return g;
  }
  const put = (im, i, pos, rx, ry, rz, sx, sy = sx, sz = sx) => { M.position.copy(pos); M.rotation.set(rx, ry, rz, 'YXZ'); M.scale.set(sx, sy, sz); M.updateMatrix(); im.setMatrixAt(i, M.matrix); };
  const inst = (geo, mat, n, g) => { const im = new T.InstancedMesh(geo, mat, n); im.castShadow = im.receiveShadow = true; g.add(im); return im; };

  function elodea(x, z, stems = 8) {                                 // 水蘊草：從底下長上來，一圈一圈的葉子
    const g = new T.Group(), per = 26, ring = 5, im = inst(blade(.24, .42, 4), leafMat('elodea'), stems * per * ring, g), stalk = mats.stalk = mats.stalk || std({ color: 0x5f8f3c, roughness: .6 }), pts = [], up = V(0, 1, 0), tan = V(), q = new T.Quaternion(), e = new T.Quaternion(), ax = V(), line = []; let c = 0;
    for (let s = 0; s < stems; s++) {
      const a = s / stems * 6.28, x0 = x + Math.cos(a) * rnd(.5, 1.7), z0 = z + Math.sin(a) * rnd(.4, 1.1), h = rnd(6.5, 11.5) * TALL, cv = new T.CatmullRomCurve3([V(x0, GRAVEL - .2, z0), V(x0 + rnd(-.5, .5), GRAVEL + h * .5, z0 + rnd(-.3, .5)), V(x0 + rnd(-1.4, 1.4), GRAVEL + h, z0 + rnd(-.4, 1.2))]);
      mesh(new T.TubeGeometry(cv, 14, .07, 5), stalk, 0, 0, 0, g).receiveShadow = false;
      for (let i = 0; i <= 12; i++) line.push(cv.getPoint(i / 12)); for (const t of [.45, .65, .85]) { const p = cv.getPoint(t); p.z += .7; pts.push(p); }
      for (let i = 0; i < per; i++) { const t = .08 + .92 * i / (per - 1), p = cv.getPoint(t); cv.getTangent(t, tan); q.setFromUnitVectors(up, tan); for (let j = 0; j < ring; j++) { const b = j / ring * 6.283 + i * .63; e.setFromAxisAngle(up, b); M.position.copy(p); M.quaternion.copy(q).multiply(e).multiply(new T.Quaternion().setFromAxisAngle(ax.set(1, 0, 0), t > .94 ? .35 : .95)); const L = rnd(.72, .95) * (t > .9 ? .7 : 1); M.scale.set(1, L, L); M.updateMatrix(); im.setMatrixAt(c, M.matrix); im.setColorAt(c++, col.setHSL(rnd(.27, .31), rnd(.55, .7), rnd(.07, .13) + t * .05)); } }
    }
    for (const p of pts) p.veil = line.filter(k => k.z > p.z && Math.abs(k.x - p.x) < 1.3 && Math.abs(k.y - p.y) < 1.1).length; return { g, pts };
  }
  const rag = tex(64, 256, (g, w, h) => { g.fillStyle = '#4d8038'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2d5420'; g.lineWidth = 5; g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.stroke(); g.lineWidth = 1.6; for (let y = -20; y < h; y += 15) { g.beginPath(); g.moveTo(w / 2, y + 16); g.lineTo(0, y); g.moveTo(w / 2, y + 16); g.lineTo(w, y); g.stroke(); } });
  function fern(p) {                                                // 鐵皇冠：寬葉子從一條橫的莖長出來
    const g = new T.Group(), n = 15; mats.fern = mats.fern || std({ roughness: .5, side: T.DoubleSide, map: rag }); const im = inst(blade(.19, .5, 10, 1.1), mats.fern, n, g), q = V();
    const rz = mesh(new T.CylinderGeometry(.16, .13, 2.2, 7), std({ color: 0x4d4a26 }), p.x, p.y, p.z, g); rz.rotation.z = Math.PI / 2 + .15;
    for (let i = 0; i < n; i++) { q.set(p.x + rnd(-1, 1), p.y + .05, p.z + rnd(-.15, .15)); const L = rnd(2.4, 4.6); put(im, i, q, rnd(.1, .6), i / n * 6.283 + rnd(-.3, .3), rnd(-.15, .15), L, L, L); im.setColorAt(i, col.setHSL(.29, .3, rnd(.55, .85))); } return { g };
  }
  function carpet(x0, x1) {                                         // 矮珍珠：貼著底的小圓葉
    const g = new T.Group(), n = Math.round(950 * (x1 - x0) / 7.5), im = inst(new T.CircleGeometry(.2, 6), leafMat('carpet'), n, g), q = V(), cx = (x0 + x1) / 2, rx = (x1 - x0) / 2;
    for (let i = 0; i < n; i++) { let a, b; do { a = rnd(-1, 1); b = rnd(-1, 1); } while (a * a + b * b > 1); const k = 1 - a * a - b * b; q.set(cx + a * rx, GRAVEL + .2 + rnd(0, .25 + .55 * k), D / 2 - 3.3 + b * 2.5); put(im, i, q, -Math.PI / 2 + rnd(-.9, .9), rnd(0, 6), 0, rnd(.7, 1.25)); im.setColorAt(i, col.setHSL(rnd(.25, .29), rnd(.6, .75), rnd(.12, .25))); } return { g };
  }
  const rockT = tex(256, 256, (g, w, h) => { g.fillStyle = '#7f8a8e'; g.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { const v = rnd(70, 175); g.fillStyle = `rgba(${v},${v + 5},${v + 8},.35)`; g.beginPath(); g.ellipse(rnd(0, w), rnd(0, h), rnd(1, 9), rnd(1, 4), rnd(0, 3), 0, 7); g.fill(); } g.strokeStyle = 'rgba(235,240,240,.5)'; for (let i = 0; i < 12; i++) { g.lineWidth = rnd(.6, 2.2); g.beginPath(); let x = rnd(0, w), y = rnd(0, h); g.moveTo(x, y); for (let j = 0; j < 5; j++) g.lineTo(x += rnd(-38, 38), y += rnd(-16, 30)); g.stroke(); } });
  function rock(x, z, w, h, d, yaw, g) {
    const geo = new T.IcosahedronGeometry(1, 3), p = geo.attributes.position, sd = [rnd(0, 9), rnd(0, 9), rnd(0, 9)], cut = Array.from({ length: 9 }, () => [V(rnd(-1, 1), rnd(-.35, 1), rnd(-1, 1)).normalize(), rnd(.58, .88)]), v = V();      // 切掉幾個平面，看起來像敲開的石頭
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); for (const [n, k] of cut) { const o = v.dot(n) - k; if (o > 0) v.addScaledVector(n, -o); } const b = 1 + .05 * Math.sin(v.x * 9 + sd[0]) * Math.sin(v.y * 11 + sd[1]) + .035 * Math.sin(v.z * 17 + sd[2]); p.setXYZ(i, v.x * b * w, Math.max(v.y * b, -.45) * h, v.z * b * d); }
    geo.computeVertexNormals(); const m = mesh(geo, std({ map: rockT, color: 0x8b9192, roughness: .9, flatShading: true }), x, GRAVEL + h * .3, z, g); m.rotation.y = yaw; return m;
  }
  const stone = (x, z) => { const g = new T.Group(); rock(x, z, 1.9, 2.5, 1.5, .4, g).rotation.z = -.14; rock(x + 2.5, z + .9, 1.25, 1.45, 1.1, 1.3, g); rock(x - 2, z + 1.2, 1, .95, .9, 2.2, g); rock(x + .7, z + 2.1, .6, .55, .55, .2, g); return { g }; };
  const barkT = tex(128, 256, (g, w, h) => { g.fillStyle = '#5b3c24'; g.fillRect(0, 0, w, h); for (let i = 0; i < 240; i++) { const v = rnd(.25, 1); g.strokeStyle = Math.random() < .5 ? `rgba(28,16,8,${v * .4})` : `rgba(168,120,76,${v * .35})`; g.lineWidth = rnd(.6, 2.6); const x = rnd(0, w); g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + rnd(-9, 9), h * .3, x + rnd(-9, 9), h * .7, x + rnd(-5, 5), h); g.stroke(); } }, [1, 2]);
  function branch(g, pts, r0, r1) {                                 // 越往末端越細、表面凹凸
    const cv = new T.CatmullRomCurve3(pts), n = 34, k = 12, geo = new T.TubeGeometry(cv, n, 1, k), p = geo.attributes.position, c = V(), v = V(), sd = rnd(0, 9);
    for (let i = 0; i <= n; i++) { cv.getPointAt(i / n, c); const r = r0 + (r1 - r0) * i / n; for (let j = 0; j <= k; j++) { const q = i * (k + 1) + j; v.fromBufferAttribute(p, q).sub(c).multiplyScalar(r * (1 + .17 * Math.sin(j / k * 6.283 * 3 + i * .24 + sd) + .07 * Math.sin(i * 1.3 + sd))); p.setXYZ(q, c.x + v.x, c.y + v.y, c.z + v.z); } }
    geo.computeVertexNormals(); mesh(geo, std({ map: barkT, roughness: .95 }), 0, 0, 0, g); mesh(new T.SphereGeometry(r1 * 1.02, 8, 6), std({ map: barkT, roughness: .95 }), ...pts[pts.length - 1].toArray(), g); mesh(new T.SphereGeometry(r0 * 1.02, 10, 8), std({ map: barkT, roughness: .95 }), ...pts[0].toArray(), g);
  }
  function wood(s, x, z) {                                           // s：1 或 -1，左右翻面
    const g = new T.Group(), G = GRAVEL, P = (a, b, c) => V(x + s * a, G + b, z + c);
    branch(g, [P(-4, .3, 1.2), P(-1.4, 1.1, .5), P(1.6, 1.5, -.4), P(4.3, 2.5, -1)], 1.05, .34); branch(g, [P(-1.7, 1, .4), P(-2.6, 2.9, -1.6), P(-3.5, 5, -3.1), P(-3, 7, -4.2)], .72, .2); branch(g, [P(1, 1.4, -.2), P(2, 2.6, .7), P(3.5, 3.1, 1.6)], .46, .16); branch(g, [P(-2.8, 3.3, -1.9), P(-1.5, 4.6, -2.5), P(-.5, 5.4, -3.4)], .36, .12); return { g };
  }

  /* 位置 */
  const SPOT = { elodea: [[1.2, -6], [-1.9, -6.6], [4, -6.4]], stone: [[-.6, .3], [6.3, 2.6]], wood: [[1, -9.3, -.3], [-1, 9.6, -.6]], carpet: [[-6.5, 1], [.5, 8.5]], coral: [[-11.6, 4.6], [11.6, 5.2]] };
  SPOT.elodea = SPOT.elodea.map(([x, z]) => [x * KX, back(z)]); SPOT.stone = SPOT.stone.map(([x, z]) => [x * KX, z * KZ]); SPOT.coral = SPOT.coral.map(([x, z]) => [x * KX, z * KZ]); SPOT.wood = SPOT.wood.map(([s, x, z]) => [s, x * KX, z * KZ]); SPOT.carpet = SPOT.carpet.map(a => a.map(v => v * KX));
  const MAKE = { elodea: i => elodea(...SPOT.elodea[i]), stone: i => stone(...SPOT.stone[i]), wood: i => wood(...SPOT.wood[i]), carpet: i => carpet(...SPOT.carpet[i]), coral: i => coral(...SPOT.coral[i]) }, have = {};
  const on = (k, i, x, y, z) => { const p = SPOT[k][i], o = k === 'wood' ? 1 : 0; return [p[o] + x, y, p[o + 1] + z]; };                 // 跟著石頭或沉木的位置
  const anchors = st => [...(st.set.wood > 0 ? [on('wood', 0, .3, 1.9, .1)] : []), ...(st.set.stone > 0 ? [on('stone', 0, 0, 2.5, .2)] : []), ...(st.set.wood > 1 ? [on('wood', 1, -.4, 1.9, .1)] : []), ...(st.set.stone > 1 ? [on('stone', 1, 0, 2.4, .2)] : []), ...(st.set.wood > 0 ? [on('wood', 0, 3.5, 2.4, -.8)] : []), ...(st.set.stone > 0 ? [on('stone', 0, 2.5, 1.5, 1)] : []), [-4, .15, 1], [4, .15, 1.5], [-7, .15, 3]];
  let fernKey = '', ferns = [];
  const kill = o => { root.remove(o.g); o.g.traverse(m => { if (m.geometry) m.geometry.dispose(); }); };

  /* 黑土：同一批小石頭換成黑色的圓土粒 */
  const base = stones.instanceColor.array.slice(), dark = new Float32Array(base.length); for (let i = 0; i < dark.length; i += 3) { const v = .008 + base[i] * .085; dark[i] = v * 1.25; dark[i + 1] = v; dark[i + 2] = v * .85; }
  let isSoil = false; function setSoil(on) { if (on === isSoil) return; isSoil = on; stones.instanceColor.array.set(on ? dark : base); stones.instanceColor.needsUpdate = true; slab.material.color.set(on ? 0x2b221c : 0xffffff); }

  /* 底螺：尖尖的螺旋殼 */
  const shellT = tex(128, 64, (g, w, h) => { g.fillStyle = '#a98352'; g.fillRect(0, 0, w, h); for (let i = 0; i < 46; i++) { g.strokeStyle = `rgba(74,34,14,${rnd(.25, .75)})`; g.lineWidth = rnd(1, 4); const x = rnd(0, w); g.beginPath(); g.moveTo(x, 0); g.lineTo(x + rnd(-8, 8), h); g.stroke(); } });
  const SMAX = 40, prof = []; for (let i = 0; i <= 42; i++) { const t = i / 42; prof.push(new T.Vector2((.02 + .3 * Math.pow(t, .9)) * (1 + .12 * Math.abs(Math.sin(t * 6 * Math.PI))) * (t > .97 ? .7 : 1), t * 1.15)); }
  const shell = new T.LatheGeometry(prof, 14); shell.rotateZ(Math.PI / 2); shell.translate(.55, .24, 0); const sIm = new T.InstancedMesh(shell, std({ roughness: .45, side: T.DoubleSide, map: shellT }), SMAX); sIm.castShadow = true; sIm.frustumCulled = false; root.add(sIm);
  const sn = Array.from({ length: SMAX }, (_, i) => { sIm.setColorAt(i, col.setHSL(rnd(.07, .1), rnd(.2, .4), rnd(.35, .7))); const glass = i % 5 === 4; return { glass, x: rnd(-W / 2 + 3, W / 2 - 3), y: rnd(4, 9), z: rnd(-5, 7.5) * KZ, a: rnd(0, 6.28), s: rnd(.6, 1.05), v: rnd(.1, .26) }; });
  function snails(n, dt) { sn.forEach((q, i) => { if (i < n && dt) { q.a += rnd(-1, 1) * dt * .8; const L = q.glass ? [-W / 2 + 2, W / 2 - 2, GRAVEL + 1, 11] : [-W / 2 + 2, W / 2 - 2, -D / 2 + 1.5, D / 2 - 1]; q.x += Math.cos(q.a) * q.v * dt; if (q.glass) q.y += Math.sin(q.a) * q.v * dt; else q.z -= Math.sin(q.a) * q.v * dt; const w = q.glass ? q.y : q.z; if (q.x < L[0] || q.x > L[1] || w < L[2] || w > L[3]) { q.a += Math.PI; q.x = clamp(q.x, L[0], L[1]); if (q.glass) q.y = clamp(w, L[2], L[3]); else q.z = clamp(w, L[2], L[3]); } }
    const k = i < n ? q.s : 0; if (q.glass) { M.position.set(q.x, q.y, -D / 2 + .12); M.rotation.set(Math.PI / 2, 0, 0); M.rotation.order = 'XYZ'; M.rotation.y = q.a + Math.PI; } else { M.position.set(q.x, GRAVEL + .22, q.z); M.rotation.set(0, q.a + Math.PI, 0, 'YXZ'); } M.scale.setScalar(k); M.updateMatrix(); sIm.setMatrixAt(i, M.matrix); }); sIm.instanceMatrix.needsUpdate = true; }

  /* 二氧化碳瓶：站在魚缸左邊的桌上，氣從細化器冒出來 */
  const gas = new T.Group(); root.add(gas); const metal = std({ color: 0xd2d7d8, metalness: .55, roughness: .3 }), green = std({ color: 0x2f8f63, roughness: .35, metalness: .15 }), bx = -W / 2 - 3.6, bz = 5.2, fx = -W / 2 + 1.8, fz = .8;
  mesh(new T.CylinderGeometry(1.6, 1.6, 7.6, 28), green, bx, 3.8, bz, gas); mesh(new T.SphereGeometry(1.6, 24, 12, 0, 6.3, 0, 1.57), green, bx, 7.6, bz, gas); mesh(new T.CylinderGeometry(.5, .6, 1.6, 14), metal, bx, 9.6, bz, gas); mesh(new T.BoxGeometry(2.3, .8, .9), metal, bx + .5, 10.5, bz, gas); const dialM = mesh(new T.CylinderGeometry(.85, .85, .4, 24), metal, bx + 1.5, 11.5, bz + .3, gas); dialM.rotation.x = Math.PI / 2; const fc = mesh(new T.CircleGeometry(.68, 24), new T.MeshBasicMaterial({ color: 0xfbf6e6 }), bx + 1.5, 11.5, bz + .52, gas, false); const nd = mesh(new T.BoxGeometry(.08, .55, .02), new T.MeshBasicMaterial({ color: 0xc9301a }), 0, .15, .02, fc, false); nd.rotation.z = -.7;
  mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(bx - .6, 10.5, bz), V(bx - 1.2, 14, bz - .6), V(-W / 2 - 1.6, H + 1.1, 2.4), V(fx, H - .6, fz), V(fx, 11, fz), V(fx, GRAVEL + 2.6, fz)]), 40, .12, 8), clearPl, 0, 0, 0, gas, false).renderOrder = 5;
  mesh(new T.CylinderGeometry(.75, .5, .7, 18), clearPl, fx, GRAVEL + 2.5, fz, gas, false).renderOrder = 5; mesh(new T.CylinderGeometry(.72, .72, .12, 18), std({ color: 0xffffff }), fx, GRAVEL + 2.85, fz, gas);
  const GN = 90, gIm = new T.InstancedMesh(new T.SphereGeometry(.055, 6, 5), new T.MeshBasicMaterial({ color: 0xe9fbff, transparent: true, opacity: .75, depthWrite: false }), GN); gIm.frustumCulled = false; gIm.renderOrder = 5; gas.add(gIm); const gb = Array.from({ length: GN }, () => [Math.random(), rnd(-1, 1), rnd(-1, 1), rnd(.6, 1.2)]);

  /* 自動餵食器：夾在後面的缸邊 */
  const auto = new T.Group(); root.add(auto); { const x = 3.2, y = H + 1.5, z = -D / 2 + 1.1, wh = std({ color: 0xf1ece0, roughness: .4 }); mesh(new T.BoxGeometry(3.2, 2.3, 1.9), wh, x, y, z, auto); mesh(new T.BoxGeometry(1.5, .7, .05), std({ color: 0x17333d, roughness: .2 }), x - .55, y + .35, z + .97, auto); for (const k of [0, 1]) mesh(new T.CylinderGeometry(.16, .16, .1, 14), std({ color: k ? 0xd0342c : 0xe0a840 }), x - .9 + k * .7, y - .55, z + .98, auto).rotation.x = Math.PI / 2; const dr = mesh(new T.CylinderGeometry(1, 1, 1.9, 24), std({ color: 0xb5551a, roughness: .6 }), x + 2.5, y, z, auto); dr.rotation.z = Math.PI / 2; mesh(new T.BoxGeometry(.5, 1.6, .4), wh, x, y - 1.7, z - 1.2, auto); auto.drum = dr; }

  /* 風扇：夾在後面的缸邊，斜斜對著水面吹 */
  const fan = new T.Group(), fanB = new T.Group(); root.add(fan); { const dk = std({ color: 0x1d2f38, roughness: .45 }), bl = std({ color: 0x8fd0e6, roughness: .35, side: T.DoubleSide }), x = W / 2 - 2.5, z = -D / 2 + .7;
    mesh(new T.BoxGeometry(.9, 2.6, .5), dk, x, H + .3, z - .55, fan); const hd = new T.Group(); hd.position.set(x, H + 2.9, z); hd.rotation.x = .5; hd.rotation.y = -.25; fan.add(hd);
    mesh(new T.TorusGeometry(2.05, .2, 10, 40), dk, 0, 0, 0, hd); for (const r of [.75, 1.4]) mesh(new T.TorusGeometry(r, .05, 6, 32), dk, 0, 0, .34, hd); for (let i = 0; i < 6; i++) { const b = mesh(new T.BoxGeometry(.07, 2, .05), dk, Math.sin(i * 1.047) * 1, Math.cos(i * 1.047) * 1, .34, hd); b.rotation.z = -i * 1.047; }
    mesh(new T.CylinderGeometry(.5, .5, .7, 20), dk, 0, 0, -.1, hd).rotation.x = Math.PI / 2; hd.add(fanB); for (let i = 0; i < 5; i++) { const g = new T.Group(); g.rotation.z = i * 1.2566; fanB.add(g); const m = mesh(new T.CircleGeometry(.62, 18), bl, 0, 1.12, .08, g); m.scale.set(.85, 1.15, 1); m.rotation.y = .45; } }

  /* 定時燈：放在右邊桌上的定時插座，轉盤跟著一天轉 */
  const timer = new T.Group(), dialT = new T.Group(); root.add(timer); let dialKey = -1, dialC = null; { const x = W / 2 + 4.6, z = 4.4, wh = std({ color: 0xf1ece0, roughness: .4 });
    mesh(new T.BoxGeometry(4.6, 5.6, 1.6), wh, x, 2.8, z, timer); mesh(new T.CylinderGeometry(1.95, 1.95, .3, 36), std({ color: 0xb98a3a, metalness: .5, roughness: .35 }), x, 3.1, z + .85, timer).rotation.x = Math.PI / 2; dialT.position.set(x, 3.1, z + 1.03); timer.add(dialT);
    mesh(new T.ConeGeometry(.22, .5, 3), std({ color: 0xc9301a }), x, 5.2, z + .95, timer).rotation.z = Math.PI;
    mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(x, 5.5, z - .4), V(x + .6, 11, z - 3), V(x - 1.4, H + 3, -3), V(W * .36, H + 4.3, -3)]), 30, .13, 7), std({ color: 0x24282b }), 0, 0, 0, timer); }
  function drawDial(h) {                                             // 黃色是開燈的時間
    if (dialKey === h) return; dialKey = h; if (dialC) { dialT.remove(dialC); dialC.material.map.dispose(); dialC.material.dispose(); dialC.geometry.dispose(); }
    const t = tex(256, 256, (g, w) => { const c = w / 2, a = v => v / 24 * 6.2832 - 1.5708; g.fillStyle = '#21475a'; g.fillRect(0, 0, w, w); g.fillStyle = '#ffd45c'; g.beginPath(); g.moveTo(c, c); g.arc(c, c, c, a(0), a(h)); g.fill(); g.strokeStyle = '#10242d'; for (let i = 0; i < 24; i++) { g.lineWidth = i % 6 ? 3 : 7; g.beginPath(); g.moveTo(c + Math.cos(a(i)) * c * .98, c + Math.sin(a(i)) * c * .98); g.lineTo(c + Math.cos(a(i)) * c * (i % 6 ? .84 : .72), c + Math.sin(a(i)) * c * (i % 6 ? .84 : .72)); g.stroke(); } g.fillStyle = '#f6ecd2'; g.beginPath(); g.arc(c, c, c * .3, 0, 7); g.fill(); });
    dialC = new T.Mesh(new T.CircleGeometry(1.7, 40), new T.MeshBasicMaterial({ map: t })); dialT.add(dialC); }

  /* 珊瑚砂：裝在網袋裡，放在底部 */
  const coralT = tex(64, 64, (g, w) => { g.clearRect(0, 0, w, w); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 3; for (let i = -64; i < 128; i += 11) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 64, 64); g.moveTo(i + 64, 0); g.lineTo(i, 64); g.stroke(); } }, [6, 3]);
  function coral(x, z) {
    const g = new T.Group(), n = 420, im = inst(new T.CylinderGeometry(.13, .1, .5, 6), std({ roughness: .95 }), n, g), q = V(), a = 2.3, b = 1.25, c = 1.5;
    for (let i = 0; i < n; i++) { do q.set(rnd(-1, 1), rnd(-.55, 1), rnd(-1, 1)); while (q.length() > 1 || q.length() < .55); q.set(x + q.x * a, GRAVEL + .6 + q.y * b, z + q.z * c); put(im, i, q, rnd(0, 6), rnd(0, 6), rnd(0, 6), rnd(.7, 1.3)); const v = rnd(.5, .85); im.setColorAt(i, col.setRGB(v, v * .9, v * .76)); }
    const net = mesh(new T.SphereGeometry(1, 28, 18), std({ map: coralT, transparent: true, side: T.DoubleSide, alphaTest: .3, roughness: .8 }), x, GRAVEL + .6, z, g); net.scale.set(a * 1.08, b * 1.1, c * 1.08); const tie = mesh(new T.ConeGeometry(.55, 1.1, 12, 1, true), net.material, x + .2, GRAVEL + 2.3, z, g); tie.rotation.x = Math.PI; mesh(new T.TorusGeometry(.24, .09, 8, 16), std({ color: 0xc9301a }), x + .2, GRAVEL + 1.9, z, g).rotation.x = Math.PI / 2; return { g };
  }

  /* 藻：長在後面和兩側的玻璃上 */
  const algT = tex(512, 256, (g, w, h) => { g.clearRect(0, 0, w, h); for (let i = 0; i < 900; i++) { const y = h * Math.pow(Math.random(), .8), x = rnd(0, w), r = rnd(4, 26), k = g.createRadialGradient(x, y, 0, x, y, r); k.addColorStop(0, `rgba(${rnd(60, 110)},${rnd(120, 160)},${rnd(30, 55)},.5)`); k.addColorStop(1, 'rgba(80,130,40,0)'); g.fillStyle = k; g.fillRect(x - r, y - r, r * 2, r * 2); } });
  const algM = new T.MeshLambertMaterial({ map: algT, transparent: true, opacity: 0, depthWrite: false, side: T.DoubleSide }), al = new T.Group(); root.add(al); const ah = WATER - GRAVEL, ay = (WATER + GRAVEL) / 2;
  mesh(new T.PlaneGeometry(W - .5, ah), algM, 0, ay, -D / 2 + .06, al, false); for (const s of [-1, 1]) mesh(new T.PlaneGeometry(D - .6, ah), algM, s * (W / 2 - .22), ay, 0, al, false).rotation.y = Math.PI / 2;

  const N = (st, k) => st.set ? st.set[k] : 0;
  return {
    root, tint,
    sync(st) {
      for (const k in MAKE) { have[k] = have[k] || []; for (let i = 0; i < SPOT[k].length; i++) { const on = i < N(st, k); if (on && !have[k][i]) { have[k][i] = MAKE[k](i); root.add(have[k][i].g); } if (have[k][i]) have[k][i].g.visible = on; } }
      const a = anchors(st).slice(0, N(st, 'fern')), key = JSON.stringify(a); if (key !== fernKey) { ferns.forEach(kill); ferns = a.map(p => fern(V(p[0], GRAVEL + p[1], p[2]))); ferns.forEach(f => root.add(f.g)); fernKey = key; }
      setSoil(N(st, 'soil') > 0); gas.visible = N(st, 'co2') > 0; auto.visible = N(st, 'auto') > 0; fan.visible = N(st, 'fan') > 0; timer.visible = N(st, 'timer') > 0; if (timer.visible) drawDial([0, 6, 10, 14][st.set.timer]);
    },
    frame(st, time, dt, top = WATER) {
      if (fan.visible) fanB.rotation.z -= dt * 21; if (timer.visible) dialT.rotation.z = st.long ? st.day % 1 * 6.2832 : 0; al.scale.y = (top - GRAVEL) / (WATER - GRAVEL); al.position.y = GRAVEL * (1 - al.scale.y);
      for (const k of ['elodea', 'fern', 'carpet']) if (mats[k]) tint(mats[k], st.hp[k]); algM.opacity = st.algae * .95; al.visible = st.algae > .03; snails(Math.min(SMAX, Math.round(st.snail)), dt);
      if (gas.visible) { const n = st.set.co2 > 1 ? GN : 30; gb.forEach((s, i) => { const t = (s[0] + time * .16 * s[3]) % 1, y = GRAVEL + 2.95 + t * (top - GRAVEL - 3.1); M.position.set(fx + s[1] * (.35 + t * .5) + Math.sin(time * 3 + i) * .1, y, fz + s[2] * (.35 + t * .6)); M.rotation.set(0, 0, 0); M.scale.setScalar(i < n ? .7 + s[3] * .6 : 0); M.updateMatrix(); gIm.setMatrixAt(i, M.matrix); }); gIm.instanceMatrix.needsUpdate = true; }
      (have.elodea || []).forEach((o, i) => { o.g.rotation.z = Math.sin(time * .6 + i) * .008; }); ferns.forEach((o, i) => { o.g.position.x = Math.sin(time * .5 + i * 2) * .04; });
    },
    leafy: st => (have.elodea || []).slice(0, N(st, 'elodea')).flatMap(o => o.pts),
    // 某一種水草的位置，看爛葉子用
    clumps: st => (have.elodea || []).slice(0, N(st, 'elodea')).map(o => o.pts),
    spots: (st, k) => k === 'fern' ? anchors(st).slice(0, N(st, k)).map(p => V(p[0], GRAVEL + p[1] + 1.5, p[2])) : SPOT.carpet.slice(0, N(st, k)).map(([x]) => V(x, GRAVEL + 1, D / 2 - 3.3)),
    nooks: st => SPOT.stone.slice(0, N(st, 'stone')).map(([x, z]) => V(x + 1.2, GRAVEL + 1.4, z + 1.8)).concat(SPOT.wood.slice(0, N(st, 'wood')).map(([s, x, z]) => V(x + s * 2, GRAVEL + 2, z + 1.6))),
    /* 商店用的照片：在空的水裡擺一個。回傳 [物件, 鏡頭位置, 看哪裡, 視角] */
    model(k) {
      const g = new T.Group(), y = GRAVEL; let c; for (const q of ['elodea', 'fern', 'carpet']) if (mats[q]) mats[q].color.copy(A);       // 照片一律拍健康的樣子，下一格 frame() 會改回來
      if (k === 'elodea') { g.add(elodea(0, 0, 6).g); c = [[0, 9.5, 14], [0, 7.8, 0], 42]; } if (k === 'fern') { g.add(fern(V(0, y + .4, 1)).g); c = [[0, 6.3, 11], [0, 4.6, 1], 44]; } if (k === 'carpet') { g.add(carpet(-3.6, 3.6).g); c = [[0, 7.6, 12.6], [0, 2.9, 5.7], 46]; }
      if (k === 'stone') { g.add(stone(0, 0).g); c = [[.2, 5.6, 11], [.2, 3.5, .8], 40]; } if (k === 'wood') { g.add(wood(1, 0, 0).g); c = [[0, 7, 15.5], [0, 5.4, 0], 42]; }
      if (k === 'snail') { const m = mesh(shell, std({ map: shellT, roughness: .4, side: T.DoubleSide }), 0, y + .45, 3, g); m.scale.setScalar(3.6); m.rotation.y = -.35; c = [[0, 5.2, 11], [0, 3.5, 3], 34]; }
      if (k === 'soil') { const n = 700, im = inst(new T.DodecahedronGeometry(.3, 0), std({ roughness: 1 }), n, g); const q = V(); for (let i = 0; i < n; i++) { const r = Math.sqrt(Math.random()) * 3.8, a = rnd(0, 6.28); q.set(Math.cos(a) * r, y + .2 + (1 - r / 3.8) * 2.5 + rnd(-.15, .15), 2 + Math.sin(a) * r * .7); put(im, i, q, rnd(0, 6), rnd(0, 6), 0, rnd(.7, 1.2)); const v = rnd(.02, .075); im.setColorAt(i, col.setRGB(v * 1.35, v, v * .8)); } c = [[0, 7, 13], [0, 3.6, 2], 40]; }
      return [g, ...c];
    },
    soilLook: setSoil
  };
}
