/* 小樣的介面和流程：把規則（RULES）和 3D 魚缸（makeTank）接起來 */
(async () => {
  'use strict';
  const $ = i => document.getElementById(i), DAYSEC = 6, LONG = RULES.LONG, phone = matchMedia('(max-width:1000px),(max-height:520px)'), slim = matchMedia('(max-width:600px) and (orientation:portrait),(max-width:500px)');      // slim：直拿的手機，面板平常收成一行
  const svg = id => `<svg class="ic" aria-hidden="true"><use href="#${id}"/></svg>`, ni = id => `<svg class="ni" aria-hidden="true"><use href="#n-${id}"/></svg>`;
  const html = (el, h) => { if (el._h === h) return; const a = document.activeElement, k = el.contains(a) && Object.entries(a.dataset)[0]; el._h = h; el.innerHTML = h; if (k) el.querySelector(`[data-${k[0]}="${k[1]}"]`)?.focus({ preventScroll: true }); };   // 重畫後，鍵盤停在原本的按鈕
  const COLOR = ['#f7e65a', '#dbe46a', '#a9d26e', '#5fb06b', '#1f7d5c'], CHIPS = RULES.CHIPS;
  let game, s, shop, shots = {}, speed = 1, pick = 'ju', tab = 'fish', op = null, wide = false, more = false, camMore = false, hit = false, photos = {}, queue = [], camFor = 'ju', mode = null, daySec = DAYSEC;   // mode：long 長期、class 課堂、null 在開場

  const esc = t => String(t).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`), isKid = id => /^f\d/.test(id), name = id => s.adults[id] ? s.adults[id].name : isKid(id) && game.fishOf(id) ? game.fishOf(id).name || '小魚' : '大魚';
  const snd = SOUND.player({ off: (() => { try { return localStorage.getItem('guppy-mute') === '1'; } catch (e) { return false; } })() }), sfx = snd.play, side = p => { const q = tank.project(p), b = tank.box; return b.w ? (q.x - b.x) / b.w * 1.4 - .7 : 0; };      // side：魚在左邊就從左邊出聲
  const tank = makeTank($('cv'), {
    onBorn(p) { sfx('pop', { x: side(p) }); },
    onEaten(id) { sfx('gulp'); const n = name('f' + id); game.eaten(id); if (n !== '小魚' && n !== '大魚') toast(`${n}被母魚吃掉了。`); }, gasp: () => !!game && game.gasp(), night: () => !!game && game.s.long && !game.lit(),       // 課堂模式一天只有 6 秒，不演開關燈，免得一直閃
    onPick(id) { hit = true; if (isKid(id) && !game.fishOf(id)?.name) more = true; select(id); },
    onSeen(kind, photo, info) { Object.assign(info, { momName: name(info.mom), dadName: info.dad ? name(info.dad) : '', whoName: info.who === 'fry' ? '小魚' : info.who ? name(info.who) : '' }); queue.push({ kind, photo, info }); }
  });

  /* ---------- 儀表 ---------- */
  const pol = (cx, cy, r, d) => [cx + r * Math.cos(d * Math.PI / 180), cy + r * Math.sin(d * Math.PI / 180)];
  const ndl = (cx, cy, d, len, w) => { const t = pol(cx, cy, len, d), l = pol(cx, cy, w, d + 90), q = pol(cx, cy, w, d - 90), e = pol(cx, cy, len * .3, d + 180), p = `M${l}L${t}L${q}L${e}z`; return `<path d="${p}" fill="#000" opacity=".3" transform="translate(1.5 2.5)"/><path d="${p}" fill="#c9301a"/><path d="M${t}L${q}L${e}z" fill="#ee5a3a"/><circle cx="${cx}" cy="${cy}" r="${w * 1.55}" fill="url(#hub)" stroke="#3b2607" stroke-width=".8"/>`; };
  {
    let h = ''; for (let i = 0; i <= 56; i++) { const d = -192 + i / 56 * 204, k = i % 16 === 0, o = i % 4 === 0, p = pol(100, 96, 75, d), q = pol(100, 96, k ? 62 : o ? 67 : 71, d); h += `<path d="M${p}L${q}" stroke="${o ? '#14323d' : '#7d6a3e'}" stroke-width="${k ? 3.2 : o ? 1.6 : .8}"/>`; if (k) { const c = pol(100, 96, 50, d); h += `<text x="${c[0]}" y="${c[1] + 5}" text-anchor="middle" font-family="Jost" font-weight="700" font-size="16" fill="#14323d">${18 + i / 4}</text>`; } } $('ticks').innerHTML = h;
    const arc = (a, b, c) => { const p = pol(46, 46, 31, -220 + a * 32.5), q = pol(46, 46, 31, -220 + b * 32.5); return `<path d="M${p}A31 31 0 ${(b - a) * 32.5 > 180 ? 1 : 0} 1 ${q}" fill="none" stroke="${c}" stroke-width="5"/>`; };
    h = arc(0, RULES.CROWD.from, '#5fa886') + arc(RULES.CROWD.from, RULES.CROWD.tight, '#e3a62f') + arc(RULES.CROWD.tight, 8, '#cf4a2c'); for (let i = 0; i <= 8; i++) { const d = -220 + i * 32.5, p = pol(46, 46, 31.5, d), q = pol(46, 46, i % 2 ? 28 : 25, d); h += `<path d="M${p}L${q}" stroke="#14323d" stroke-width="${i % 2 ? 1.1 : 2.2}"/>`; if (i % 8 === 0) { const c = pol(46, 46, 17.5, d); h += `<text x="${c[0]}" y="${c[1] + 5}" text-anchor="middle" font-family="Jost" font-weight="700" font-size="14" fill="#14323d">${i}</text>`; } } $('t2').innerHTML = h;
    h = ''; for (let i = 0; i < 16; i++) { const a = pol(362, 362, 354, i * 22.5 + 11); h += `<circle cx="${a[0]}" cy="${a[1]}" r="5.5" fill="url(#hub)" stroke="#3b2607" stroke-width="1.2"/><path d="M${a[0] - 3} ${a[1] - 2}l6 4" stroke="#3b2607" stroke-width="1.3"/>`; } document.querySelectorAll('#bolts,.bolts').forEach(e => { e.innerHTML = h; });
  }
  const hatch = (() => { let b = ''; for (let i = 0; i < 8; i++) { const a = pol(50, 50, 40, i * 45 + 22); b += `<circle cx="${a[0]}" cy="${a[1]}" r="3.5" fill="#e0a840"/>`; } return `<div class="hatch"><svg viewBox="0 0 100 100" aria-hidden="true">${b}<path d="M34 50h32M50 34v32" stroke="#e0a840" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="50" r="18" fill="none" stroke="#e0a840" stroke-width="5"/></svg></div>`; })();
  const ago = d => d < 1 ? '今天測的' : `${Math.floor(d)} 天前測的${d >= 5 ? '，要再測嗎？' : ''}`;

  const full = v => v >= .6 ? ['n-full', '飽'] : v >= .3 ? ['n-half', '有點餓'] : ['n-half', '很餓'];
  const kidKind = f => f.up ? `${f.up}-${BREEDS.male(f.g) ? 'm' : 'f'}` : { grey: 'wild-j', gold: 'gold-j', albino: 'albino-j' }[BREEDS.young(f.g)];
  const face = id => id === 'fry' ? tank.face('wild-j') : isKid(id) ? tank.face(kidKind(game.fishOf(id)), game.fishOf(id).up && game.fishOf(id).g) : tank.face(tank.kindOf(s.adults[id]), s.adults[id].g), male = id => !!(s.adults[id] && s.adults[id].male), here = id => id === 'fry' ? s.fry.length > 0 : !!game.fishOf(id), some = () => Object.keys(s.adults).concat(game.pets().map(f => 'f' + f.id));
  const list = () => some().concat(isKid(pick) && here(pick) && !game.fishOf(pick).name ? pick : [], s.fry.length ? 'fry' : []);      // 大魚、有名字的小魚、剛點到的那隻、其他小魚
  function info(id) {
    if (id === 'fry') return { name: `小魚 ${s.fry.length} 隻`, sub: `約 ${(s.fry.reduce((a, f) => a + f.len, 0) / s.fry.length / 10).toFixed(1)} 公分${s.fry.some(f => f.up) ? `，${s.fry.filter(f => f.up).length} 隻長大了` : ''}`, sat: s.frySat };
    if (isKid(id)) { const f = game.fishOf(id); return { name: f.name || '這隻小魚', sub: `${f.up ? BREEDS.OF[f.up].n + (BREEDS.male(f.g) ? '公魚' : '母魚') : '小魚'}，${(f.len / 10).toFixed(1)} 公分`, sat: s.frySat }; }
    const a = s.adults[id]; return { name: a.name, sub: `${BREEDS.OF[a.look].n}${a.male ? '公魚' : '母魚'}，${a.cm.toFixed(1)} 公分`, sat: a.sat };
  }
  // 擁擠時，點開的那隻魚會多一句看得到的變化
  const JAM = { fry: ['', '魚多了，長得比較慢。', '太擠了，長得慢，很容易死。'], mom: ['', '魚多了，肚子大得比較慢。', '太擠了，不太生小魚，也容易生病。'], dad: ['', '', '太擠了，容易生病，也老得快。'] };
  const jam = id => JAM[id === 'fry' || isKid(id) ? 'fry' : male(id) ? 'dad' : 'mom'][game.jammed()], say = id => tank.say(id) + jam(id), bare = id => tank.say(id).replace(/。$/, '').replace(/^(身上有小白點)，.*/, '$1').replace('停在水面，嘴巴一開一合', '在水面，嘴巴一開一合').replace(/^(張開嘴巴|張開鰭，彎著身體)，/, '').replace('有一隻沉在砂子上，不動了', '有一隻沉底，不動了');      // 手機收成一行時用的短句
  function drawFish() {
    if (!here(pick)) pick = Object.keys(s.adults)[0] || 'fry'; const ph = phone.matches;
    if (!here(pick)) { const t = '魚缸裡沒有魚了。商店有賣公魚和母魚。'; $('fish').className = ph ? 'row' : 'a fish panel'; html($('says'), ph ? `<span>${t}</span>` : ''); return html($('fish'), ph ? '' : `<i class="plate pp">狀態</i><li class="on inset"><p class="say">${t}</p></li>`); } $('fish').className = ph ? 'row' : `a fish panel${list().length > 4 ? ' many' : ''}`;
    const diary = pick === 'fry' ? '認養小魚' : isKid(pick) && !game.fishOf(pick).name ? '取名字' : '成長紀錄', btn = `<div class="acts"><button class="brassbtn" data-do="cam" aria-label="用相機觀察">${ni('cam')}觀察</button><button class="ghost" data-do="diary">${diary}</button></div>`;
    const focus = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.pick, onBtn = document.activeElement && document.activeElement.closest && document.activeElement.closest('#fish') && !focus && document.activeElement.dataset.do;
    const many = !ph && list().length > 4, cells = list().map(id => {
      const i = info(id), on = id === pick, tight = list().length > 4, [ic, t] = full(i.sat), st = `<div class="st"><svg viewBox="0 0 64 64" aria-hidden="true"><use href="#${ic}"/></svg>${t}</div>`, img = `<img src="${face(id)}" alt="">`, name = `<button class="pick" data-pick="${id}" aria-pressed="${on}">${(ph || tight && !on) && id === 'fry' ? '小魚' : i.name}</button>`;
      if (ph) return `<li class="${on ? 'on' : ''}">${img}<div class="ln">${name}</div></li>`;
      if (tight && !on) return `<li>${img}<div class="ln">${name}</div></li>`;
      return on ? `<li class="on inset">${img}<div>${name}<small>${i.sub}</small>${st}</div><p class="say">${say(id)}</p>${btn}</li>` : `<li>${img}<div><div class="ln">${name}${st}</div><small>${tank.say(id).replace(/。$/, '')}</small></div></li>`;
    }), at = list().indexOf(pick);
    // 魚很多的時候，選到的固定在上面，其他的可以捲
    const h = ph ? cells.join('') : '<i class="plate pp">狀態</i>' + (many ? `${cells[at]}<li class="rest"><ul tabindex="-1">${cells.filter((_, i) => i !== at).join('')}</ul></li>` : cells.join('')), down = $('fish').querySelector('.rest ul')?.scrollTop || 0;
    if (ph) { const i = info(pick), [ic, t] = full(i.sat); const shut = slim.matches && !more, was = document.activeElement?.closest?.('#says [data-do=more]'), low = jam(pick); $('pane').classList.toggle('shut1', shut);
      html($('says'), shut ? `<button class="line" data-do="more" aria-expanded="false" aria-controls="fish"><img src="${face(pick)}" alt=""><b>${pick === 'fry' ? `小魚 ${s.fry.length} 隻` : i.name}</b><svg viewBox="0 0 64 64" role="img" aria-label="${t}"><use href="#${ic}"/></svg><span>${bare(pick)}</span><i class="chev"></i></button>`
        : `<svg viewBox="0 0 64 64" aria-hidden="true"><use href="#${ic}"/></svg><span>${slim.matches ? (bare(pick).length + t.length + 1 <= (innerWidth - 184) / 15 ? t + '，' : '') + bare(pick) : t + '，' + tank.say(pick).replace(/。$/, '')}${low ? `<small>${low}</small>` : ''}</span><button class="ghost" data-do="diary">${diary.slice(-2) === '小魚' ? '認養' : diary.slice(-2) === '紀錄' ? '紀錄' : '取名'}</button><button class="fold" data-do="more" aria-expanded="true" aria-controls="fish" aria-label="收起來"><i class="chev"></i></button>`); if (was) $('says').querySelector('[data-do=more]')?.focus({ preventScroll: true }); }
    if ($('fish')._h !== h) { html($('fish'), h); const u = $('fish').querySelector('.rest ul'); if (u) u.scrollTop = down; if (focus) { const e = $('fish').querySelector(`[data-pick="${focus}"]`); if (e) e.focus(); } else if (onBtn) $('fish').querySelector(`[data-do=${onBtn}]`)?.focus(); }
  }
  // 天氣：熱、冷的分界和規則裡的一樣；字和圖示一起出現，不只靠顏色
  const SKY = { 1: 'hot', 0: 'mild', '-1': 'cold' }, sense = t => t >= 28.5 ? 1 : t <= 19.5 ? -1 : 0, span = f => `${f.lo}～${f.hi}\u00a0°C`, word = t => t >= 28.5 ? '熱' : t > 26 ? '暖' : t >= 21.5 ? '溫和' : t > 19.5 ? '涼' : '冷';
  function openSky() {
    const now = Math.floor(s.day), r = game.room(), at = t => Math.max(0, Math.min(100, (t - 15) / 20 * 100)), l = game.forecast(), b = now >= 3 && game.guess(3, true);
    const row = (d, to, w, a, z, t, on) => `<li${on ? ' class="on"' : ''}><b>${d}</b>${ni(SKY[to])}<span>${w}</span><i class="bar" aria-hidden="true"><i data-to="${to}" style="left:${at(a).toFixed(1)}%;right:${(100 - at(z)).toFixed(1)}%"></i></i><em>${t}</em></li>`;
    $('kday').textContent = `第 ${now + 1} 天`; $('kp').textContent = l.length ? '色條越長，表示越說不準。' : '今天是最後一天了。';
    $('klist').innerHTML = row('今天', sense(r), word(r), r - .6, r + .6, `${Math.round(r)} °C`, 1) + l.map(f => row(f.n === 1 ? '明天' : f.n === 2 ? '後天' : `${f.n} 天後`, f.to, word(f.mid), f.lo, f.hi, span(f))).join('');
    $('kq').textContent = b ? `3 天前的預報說，今天會是 ${span(b)}。` : ''; open('sky');
  }
  function drawData() {
    const t = Math.round(s.temp * 2) / 2, txt = `${Math.round(s.temp)} °C`, d = game.density();
    $('day').textContent = s.long ? Math.floor(s.day) + 1 : Math.min(RULES.DAYS, Math.floor(s.day) + 1); $('found').textContent = Object.keys(s.cards).length; $('foundof').textContent = CARDN; $('cash').textContent = s.cash;
    html($('needle'), ndl(100, 96, -192 + (Math.min(32.4, Math.max(17.6, t)) - 18) / 14 * 204, 43, 5.5)); html($('room'), `${ni(SKY[sense(game.room())])}室溫 ${Math.round(game.room())} °C`); $('tnum').textContent = txt;
    const w = Math.round(game.swing()), sw = Math.abs(game.swing()) >= 2 && `${w > 0 ? '升' : '降'} ${Math.abs(w)}`; html($('swing'), sw ? `一天內${sw} °C` : '');
    html($('sw'), COLOR.map((c, i) => `<i style="background:${c}" class="${s.test && s.test.value === i ? 'me' : ''}"></i>`).join('') + CHIPS.map(v => `<span>${v}</span>`).join(''));
    $('tested').textContent = s.test ? ago(s.day - s.test.day) : '還沒測過'; $('tested').className = s.test && s.day - s.test.day < 5 ? 'ok' : '';
    $('dens').textContent = d.toFixed(1); const j = game.jammed(); $('jam').textContent = ['剛好', '有點擠', '太擠了'][j]; $('jam').dataset.v = j; html($('dn'), ndl(46, 46, -220 + Math.min(8, Math.round(d * 10) / 10) * 32.5, 26, 3.6));
    // 直拿的手機：上面只留水溫，點一下展開全部；有事就亮驚嘆號
    { const why = [j ? ['', '有點擠', '太擠了'][j] : '', sw ? `水溫一天內${sw} 度` : '', s.test && s.test.value >= 2 ? '氨太多' : ''].filter(Boolean); html($('peek'), `<b class="num">${txt}</b>${why.length ? '<em>!</em>' : ''}<i class="chev"></i>`); $('peek').setAttribute('aria-expanded', wide); $('peek').setAttribute('aria-label', `水溫 ${txt}${why.length ? '，' + why.join('，') : ''}，看全部數據`); }
    // 平板、橫拿的手機：數據縮成一條，點一下才展開完整的儀表
    if (phone.matches) html($('strip'), `<button type="button" data-do="data" aria-expanded="${wide}" aria-controls="data"><span><small>${sw ? `<i class="swing">一天${sw}°</i>` : '水溫'}</small><b class="num">${txt}</b></span><span><small>氨 mg/L</small><b class="num">${s.test ? `<i class="chip" style="background:${COLOR[s.test.value]}"></i>${CHIPS[s.test.value]}` : '<em>沒測過</em>'}</b></span><span><small>擁擠</small><b class="jam" data-v="${j}">${['剛好', '有點擠', '太擠了'][j]}</b></span></button><button type="button" data-do="sky" aria-haspopup="dialog"><span><small>天氣預報</small><b class="num">${ni(SKY[sense(game.room())])}${Math.round(game.room())} °C</b></span></button>`);
  }
  const TOOLS = [['照顧', 'care', [['feed', '餵食'], ['water', '換水'], ['siphon', '吸便便'], ['test', '測水']]], ['道具', 'gear', [['scape', '造景'], ['heat', '加熱器'], ['box', '隔離盒'], ['sponge', '水妖精']]], ['', 'shopg', [['shop', '商店']]]];
  function drawTools() {
    const used = { scape: s.plants + Object.values(s.set).reduce((a, b) => a + b, 0) > 0, heat: s.heater > 0, box: s.box || !!s.pair, sponge: true }, left = { feed: s.feedN, test: s.testN }, em = (id, own) => id in left ? left[id] < 6 ? left[id] : '' : id === 'sponge' && own > 1 ? '×' + own : '';
    html($('tools'), TOOLS.map(([t, g, a]) => `<div class="grp ${g} ${tab === g ? 'show' : ''}">${t ? `<i class="plate">${t}</i>` : ''}${a.map(([id, n]) => { const own = id in s.own ? s.own[id] : 1; return `<button class="t ${own ? '' : 'lock'} ${op === id ? 'sel' : ''}" data-tool="${id}"${own ? '' : ' aria-label="' + n + '，還沒得到"'}><span class="well">${ni(id === 'scape' ? 'plant' : id)}<em>${em(id, own)}</em>${used[id] ? '<i class="in">已裝</i>' : ''}</span>${n}</button>`; }).join('')}</div>`).join('<i class="rule"></i>'));
    $('tools').hidden = phone.matches && (tab === 'fish' || !!op); $('pane').hidden = !!op || (phone.matches && tab !== 'fish'); $('fish').hidden = $('pane').hidden || slim.matches && !more;
    document.querySelectorAll('[data-tab]').forEach(b => { const on = b.dataset.tab === tab && (!slim.matches || tab !== 'fish' || more); b.className = on ? 'go' : ''; if (slim.matches) b.setAttribute('aria-expanded', on); else b.removeAttribute('aria-expanded'); });
  }
  function drawTime() {
    html($('time'), [[0, 'pause', '暫停'], [1, 'play', '1 倍'], [3, 'fast', '快轉']].map(([v, i, n]) => `<button data-speed="${v}" class="${speed === v ? 'go' : ''}" aria-pressed="${speed === v}">${svg(i)}${n}</button>`).join(''));
    html($('spd'), speed === 0 ? svg('pause') + '<span>暫停</span>' : speed === 1 ? svg('play') + '<span>1 倍</span>' : svg('fast') + '<span>快轉</span>'); $('spd').setAttribute('aria-label', `時間：${['暫停', '1 倍', '', '快轉'][speed]}，按一下換速度`);
  }
  const coined = new Set();          // 已經提醒過可以取名的那幾胎
  let toastT = 0; const toast = t => { $('toast').textContent = t; $('toast').classList.remove('off'); toastT = 3.6; };
  const select = id => { pick = id; if (phone.matches) { tab = 'fish'; if (op) closeOp(); } draw(); };
  const draw = () => { $('data').classList.toggle('open', wide); drawFish(); drawData(); drawTools(); drawTime(); };
  const rest = () => { tab = 'fish'; more = wide = false; draw(); };      // 全部收起來，只看魚缸
  const spread = v => { wide = v; draw(); };                      // 展開或收起完整的數據

  /* ---------- 道具和照顧 ---------- */
  const tubeColor = a => { let i = 0; while (i < 3 && a > CHIPS[i + 1]) i++; const k = Math.min(1, Math.max(0, (a - CHIPS[i]) / (CHIPS[i + 1] - CHIPS[i]))), p = c => [1, 3, 5].map(j => parseInt(c.slice(j, j + 2), 16)), x = p(COLOR[i]), y = p(COLOR[i + 1]); return `rgb(${x.map((v, j) => Math.round(v + (y[j] - v) * k))})`; };
  function knob(t) {
    let h = ''; for (let v = 18; v <= 32; v++) { const d = -220 + (v - 18) / 14 * 260, p = pol(104, 92, 70, d), q = pol(104, 92, v % 2 ? 65 : 61, d); h += `<path d="M${p}L${q}" stroke="${v % 4 === 2 ? '#ffd270' : '#bcd4d6'}" stroke-width="${v % 2 ? 1.3 : 2.8}" stroke-linecap="round" opacity="${v < 22 ? .35 : 1}"/>`; if (v % 4 === 2 && v >= 22) { const c = pol(104, 92, 84, d); h += `<text x="${c[0]}" y="${c[1] + 6}" text-anchor="middle" font-family="Jost" font-weight="700" font-size="17" fill="#f6ecd2">${v}</text>`; } }
    const e = -220 + (t - 18) / 14 * 260, a = pol(104, 92, 43, e), b = pol(104, 92, 52, e);
    return h + `<circle cx="104" cy="99" r="56" fill="#000" opacity=".55" filter="url(#soft)"/><circle cx="104" cy="92" r="57" fill="url(#bz)" stroke="#06161d" stroke-width="1.5"/><circle cx="104" cy="92" r="46" fill="url(#bzi)"/><circle cx="104" cy="92" r="43.5" fill="#0a222c"/><path d="M${a}L${b}" stroke="#06161d" stroke-width="9" stroke-linecap="round"/><path d="M${a}L${b}" stroke="#ff6a45" stroke-width="5.5" stroke-linecap="round"/><text x="104" y="101" text-anchor="middle" font-family="Jost" font-weight="700" font-size="26" fill="#ffd270">${t} °C</text>`;
  }
  let pending;
  const OPS = {
    test: () => { pending = null; sfx('glass'); return { h: '測水：氨', p: '試管的顏色，最像哪一格？', ok: '記到數據板', body: `<div class="paper"><div class="match"><svg viewBox="0 0 54 212" aria-hidden="true"><path d="M10 12v168a17 17 0 0 0 34 0V12" fill="#fff" stroke="#1d1d1d" stroke-width="3"/><path d="M12 62h30v118a15 15 0 0 1-30 0z" fill="${tubeColor(s.amm)}"/><path d="M5 12h44" stroke="#1d1d1d" stroke-width="5" stroke-linecap="round"/><path d="M18 74v92" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/></svg><div class="chips">${CHIPS.map((v, i) => `<button data-v="${i}"><i style="background:${COLOR[i]}"></i>${v}</button>`).join('')}</div></div><p style="color:#1d1d1d;font-weight:400">單位是 mg/L</p></div>`, done() { sfx('drip'); game.record(pending); toast('記好了。水越髒，氨越多。'); } }; },
    heat: () => { pending = s.heater || 26; return { h: '加熱器', p: `室溫 ${Math.round(game.room())} °C。要把水加熱到幾度？`, ok: '裝進魚缸', off: s.heater ? '拿掉' : '', body: `<svg id="knob" viewBox="0 0 208 176" style="display:block;width:100%;margin-top:4px" aria-hidden="true">${knob(pending)}</svg><input type="range" id="deg" min="22" max="32" step="1" value="${pending}" aria-label="水溫"><div class="look inset"><b>裝好後，觀察改變</b>小魚長大的速度<br>母魚隔多久再生</div>`, done() { sfx('place'); game.heat(pending); toast(pending > game.room() ? `水會慢慢變成 ${pending} °C。` : '室溫比較高，加熱器現在不會加熱。'); }, undo() { game.heat(0); toast('水會慢慢變回室溫。'); } }; },
    feed: () => { pending = s.feedN ? 0 : 1; return { h: '餵食', p: '要餵什麼？', ok: '倒進魚缸', body: `<div class="pickn">${[['飼料', s.feedN], ['豐年蝦', s.shrimp]].map(([n, k], i) => `<button data-v="${i}" class="${i === pending ? 'go' : ''}" ${k ? '' : 'disabled'}>${n}<small style="display:block;font-weight:400">剩 ${k} 次</small></button>`).join('')}</div><div class="look inset"><b>倒下去後，觀察改變</b>誰先游過來吃<br>小魚長大的速度</div>`, done() { serve(!!pending); } }; },
    water: () => { pending = 0; return { h: '換水和加水', p: `有些水蒸發了，水位剩下 ${Math.round(s.level * 100)}%。`, ok: '決定', body: `<div class="pickn">${['換水', '只加水'].map((n, i) => `<button data-v="${i}" class="${i ? '' : 'go'}">${n}<small style="display:block;font-weight:400">${i ? '加到滿' : '換掉 1/4，再加滿'}</small></button>`).join('')}</div><div class="look inset"><b>做完後，觀察改變</b>氨有沒有變少<br>水的硬度有沒有改變</div>`, done() { if (pending) { sfx('pour'); game.topUp(); toast('水加滿了。'); } else change(); } }; },
    box: () => { pending = s.box ? 1 : 0; return { h: '隔離盒', p: '小魚住在哪裡？', ok: '決定', body: `<div class="pickn">${['魚缸裡', '盒子裡'].map((n, i) => `<button data-v="${i}" class="${i === pending ? 'go' : ''}">${n}</button>`).join('')}</div><div class="look inset"><b>放好後，觀察改變</b>小魚剩下幾隻<br>盒子裡擠不擠</div><button class="ghost" data-do="breed" style="width:100%;margin-top:10px">選爸爸媽媽來配種</button>`, done() { sfx('place'); game.setBox(!!pending); } }; },
    give: () => { const max = game.big(); pending = Math.min(max, Math.max(1, Math.ceil(s.fry.length + game.all().length - RULES.CROWD.from * game.litres()))); return { h: '送養小魚', p: `長到 1 公分的有 ${max} 隻，可以送給別人養。`, ok: '送養', body: `<div id="gtxt">${giveText()}</div><input type="range" id="gn" min="1" max="${max}" step="1" value="${pending}" aria-label="送養幾隻"><div class="look inset" style="display:block"><b>不能放進池塘或河裡</b>孔雀魚不是臺灣原本的魚，放出去會影響別的生物。</div>`, done() { sfx('drip'); const n = game.give(pending); toast(`${n} 隻小魚搬到別人的魚缸了。`); } }; }
  };
  const giveText = () => { const d = game.density(), e = (s.fry.length + game.all().length - pending) / game.litres(), w = x => x >= RULES.CROWD.tight ? '太擠了' : x > RULES.CROWD.from ? '有點擠' : '剛好'; return `<p class="giveq">送走 <b>${pending}</b> 隻</p><p style="font-size:16px">擁擠程度 ${d.toFixed(1)} → ${e.toFixed(1)}，${w(e)}</p>`; };
  let cur = null;
  function openOp(id) { if (op === id) return closeOp(); cur = OPS[id](); op = id; $('op').hidden = false; $('op')._h = ''; html($('op'), `<h2>${cur.h}</h2><p>${cur.p}</p>${cur.body}<div class="row"><button class="brassbtn" data-op="ok" ${pending === null ? 'disabled' : ''}>${cur.ok}</button>${cur.off ? `<button class="ghost" data-op="off">${cur.off}</button>` : ''}<button class="ghost" data-op="no">取消</button></div>`); draw(); }
  function closeOp() { const was = op; op = null; cur = null; $('op').hidden = true; draw(); const b = document.querySelector(`[data-tool="${was === 'give' ? 'shop' : was}"]`); if (b) b.focus({ preventScroll: true }); }
  $('op').addEventListener('click', e => {
    const v = e.target.closest('[data-v]'), o = e.target.closest('[data-op]');
    if (v) { pending = +v.dataset.v; $('op').querySelectorAll('[data-v]').forEach(b => { b.className = b === v ? (op === 'test' ? 'me' : 'go') : ''; b.setAttribute('aria-pressed', b === v); }); $('op').querySelector('[data-op=ok]').disabled = false; }
    if (o) { const c = cur; if (o.dataset.op === 'ok') { c.done(); tank.gear(); tank.sync(); } if (o.dataset.op === 'off') { c.undo(); tank.gear(); } closeOp(); if (slim.matches && o.dataset.op !== 'no') rest(); }
  });
  $('op').addEventListener('input', e => { if (e.target.id === 'deg') { pending = +e.target.value; $('knob').innerHTML = knob(pending); } if (e.target.id === 'gn') { pending = +e.target.value; $('gtxt').innerHTML = giveText(); } });
  const LOCK = { heat: '加熱器', box: '隔離盒' };
  let from = 'shop';
  function serve(live) { sfx('feed'); tank.feed(live); const r = game.feed(live), n = live ? '豐年蝦' : '飼料'; toast(r.left > 1 ? `牠們吃不完，${n}沉到砂子上了。` : live ? '小魚游過來搶豐年蝦。' : '餵了幾天份的飼料。'); if (!speed) speed = 1; }
  const change = () => { sfx('pour'); game.change(); tank.change(); toast('換掉四分之一的水。'); };
  function tool(id) {
    if (id in s.own && !s.own[id]) return toast(`得到新的發現卡，就有機會拿到${LOCK[id]}。商店也有賣。`);
    if (id === 'shop' || id === 'scape') { if (op) closeOp(); from = id; return shop[id](); }
    if (id === 'box' && s.pair) return toast(`${name(s.pair.dad)}和${name(s.pair.mom)}還住在隔離盒裡。`);
    if (id === 'test' && !s.testN) return toast('測水劑用完了，商店有賣。');
    if (id === 'feed' && !s.feedN && !s.shrimp) return toast('飼料用完了，商店有賣。');
    if (id === 'give' && op !== 'give' && !game.big()) return toast('小魚要長到 1 公分，才能送養。');
    if (OPS[id] && (id !== 'feed' || s.shrimp) && (id !== 'water' || s.level < .95)) return openOp(id);      // 水位還很高就直接換水
    if (op) closeOp();
    if (id === 'feed') serve(false);
    if (id === 'water') change();
    if (id === 'siphon') { const w = s.waste; sfx('siphon'); game.siphon(); tank.siphon(w); toast('砂子上的便便和飼料吸走了。'); }
    if (id === 'sponge') toast('水妖精的海綿裡有細菌，會把氨變少。');
    draw();
  }

  /* ---------- 相機 ---------- */
  function layoutCam() {                                          // 圓框放在按鈕和說明面板之間，能多大就多大
    const w = innerWidth, h = innerHeight, ph = phone.matches, q = document.querySelector('.q').getBoundingClientRect(), o = $('out').getBoundingClientRect(), up = ph && q.top > h * .45;
    const W = up ? w : q.left, top = up ? o.bottom : 0, H = (up ? q.top : h) - top, d = Math.max(120, Math.min(W - (ph ? 20 : 44), H - (ph ? 16 : 60))), x = (W - d) / 2, y = top + (H - d) / 2;
    const c = $('scope').style; c.setProperty('--sx', x + 'px'); c.setProperty('--sy', y + 'px'); c.setProperty('--sd', d + 'px');
    return { r: d / 2 - (ph ? 10 : 16), cx: x + d / 2, cy: y + d / 2 };
  }
  function openCam(id) { if (!here(id || pick)) return; sfx('hatch'); if (op) closeOp(); camFor = id || pick; wide = false; camMore = false; if (slim.matches && !openCam.told) { openCam.told = true; toast('拖曳畫面，跟著魚看。'); } if (!speed || speed > 1) speed = 1; $('hud').hidden = true; $('camui').hidden = false; drawCam(); tank.openCam(layoutCam()); tank.centre(camFor); drawCam(); $('cv').focus({ preventScroll: true }); }
  function closeCam() { tank.closeCam(); $('camui').hidden = true; $('hud').hidden = false; if (here(camFor)) pick = camFor; draw(); const b = [...document.querySelectorAll('[data-do=cam]')].find(x => x.offsetParent); if (b) b.focus({ preventScroll: true }); }
  function drawCam() {
    if (!here(camFor)) camFor = Object.keys(s.adults)[0] || 'fry'; if (!here(camFor)) return closeCam();
    $('cname').textContent = info(camFor).name; $('csay').textContent = slim.matches ? bare(camFor) : tank.say(camFor); $('camui').classList.toggle('more', camMore); html($('cfold'), `${camMore ? '收起' : '換魚'}<i class="chev"></i>`); $('cfold').setAttribute('aria-expanded', camMore);
    $('jump').classList.toggle('many', some().length > 3); html($('jump'), some().concat('fry').map(id => `<button data-jump="${id}" class="${id === camFor ? 'go' : ''}" aria-pressed="${id === camFor}" ${id === 'fry' && !s.fry.length ? 'disabled' : ''}><img src="${face(id)}" alt="">${id === 'fry' ? '小魚' : name(id)}</button>`).join(''));
  }
  /* ---------- 名字、成長紀錄、看房間 ---------- */
  function diaryOf() { if (op) closeOp(); from = 'shop'; if (pick === 'fry') shop.pets(); else shop.pet(pick); }
  let orbit0 = null; const allRoom = () => Object.assign(tank.box, { x: 0, y: 0, w: innerWidth, h: innerHeight, tight: false });
  function openRoom() { if (op) closeOp(); const o = tank.orbit; orbit0 = { yaw: o.yaw, pitch: o.pitch, dist: o.dist, room: 0 }; Object.assign(o, { yaw: 0, pitch: .14, dist: 1, room: 1 }); $('hud').hidden = true; $('roomui').hidden = false; allRoom(); $('outroom').focus({ preventScroll: true }); }
  function closeRoom() { if (!orbit0) return; Object.assign(tank.orbit, orbit0); orbit0 = null; $('roomui').hidden = true; $('hud').hidden = false; room(); draw(); const b = document.querySelector('[data-tool=shop]'); if (b && b.offsetParent) b.focus({ preventScroll: true }); }
  addEventListener('keydown', e => { if (e.key === 'Escape' && orbit0 && !document.querySelector('dialog[open]')) closeRoom(); });
  $('out').onclick = closeCam;
  $('jump').onclick = e => { const b = e.target.closest('[data-jump]'); if (b) { camFor = b.dataset.jump; tank.centre(camFor); drawCam(); } };
  addEventListener('keydown', e => { if (!tank.view.on || document.querySelector('dialog[open]')) return; const k = { ArrowLeft: [45, 0], ArrowRight: [-45, 0], ArrowUp: [0, 45], ArrowDown: [0, -45] }[e.key]; if (k) { e.preventDefault(); tank.pan(...k); } if (e.key === 'Escape') closeCam(); });

  /* ---------- 發現卡、圖鑑、結束 ---------- */
  const open = id => { if (!$(id).open) $(id).showModal(); }, held = () => !!document.querySelector('dialog[open]');
  const body = document.body, scene = v => { body.dataset.view = v; }, playing = () => body.dataset.view === 'game';      // 三個畫面：home 開場、game 魚缸、bye 離開；對話框開著時，魚缸暫停
  const CARDN = Object.keys(RULES.CARDS).length, gift = k => { const p = RULES.CARDS[k].prize, g = RULES.GOODS[p]; return s.cards[k].full ? '' : `${g.n} 1 ${g.unit}`; };
  // 發現卡的內容：[發生什麼事, 小標, 小標的內容]。不順利的事多說一句可以怎麼做
  const TELL = {
    court: i => [`${i.dad}在${i.mom}面前彎著身體，抖個不停。`, '主角', `${i.dad}，公魚`],
    birth: i => [`${i.who}生小魚了。小魚一隻一隻出來，馬上就會游。`, '這一次生了', `${i.n} 隻`],
    shrimp: i => [`${i.who}張開嘴巴，追著豐年蝦跑。`, '主角', i.who],
    eat: i => [`${i.mom}一口吞下小魚。`, '小魚', `${i.before} 隻 → ${i.after} 隻`],
    hide: i => [`${i.mom}追過來，小魚鑽進水草裡。`, '母魚', '沒有追到'],
    color: () => ['這隻小公魚長大了，身體和尾巴慢慢出現顏色。', '小時候', '灰灰的'],
    spot: i => [`${i.who}身上有小白點。水溫穩定、水乾淨、魚不太擠，牠會慢慢好起來。`, '生病的是', i.who],
    gasp: i => [`${i.who}停在水面，嘴巴一開一合。${i.gas ? '把二氧化碳關小' : '換水、吸便便'}，牠會舒服一點。`, '原因', i.gas ? '二氧化碳太多' : '水太髒'],
    leaf: i => [`${good(i.k).n}的葉子爛了，水也會跟著變髒。想想看，它缺了什麼？`, '爛葉的是', good(i.k).n],
    lost: i => ['一隻小魚沉在砂子上，不動了。看看魚缸，想想能不能幫其他的魚。', '原因', { water: '水太髒', hungry: '吃不夠', heat: '水太熱', crowd: '魚缸太擠', ill: '長白點', old: '老了' }[i.why] || '不知道']
  };
  function showCard(k, fresh) {
    const c = RULES.CARDS[k], p = photos[k], i = { ...p.info, mom: p.info.momName || { hua: '大花', lan: '阿藍' }[p.info.mom] || '母魚', dad: p.info.dadName || '小橘', who: p.info.whoName || '牠' }, [what, t, v] = TELL[k](i), got = gift(k);
    $('cimg').src = p.photo || shots.hero; $('cimg').alt = c.title; $('ct').textContent = c.title; $('cp').textContent = `第 ${p.day} 天，${what}${p.photo ? '' : '（照片留在原本的裝置。）'}`;
    $('cgot').innerHTML = `<div class="inset">${t}<b>${esc(v)}</b></div><div class="inset">${got ? '得到 ' + RULES.BONUS + ' 元和' : '得到'}<b>${got ? (/^(stone|wood|elodea)$/.test(c.prize) ? `<img src="${tank.thumb(c.prize)}" alt="">` : ni(c.prize)) + got : svg('n-coin') + RULES.BONUS + ' 元'}</b></div>`;
    $('cok').textContent = fresh ? '收進圖鑑' : '關閉'; open('card');
  }
  function discovered({ kind, photo, info }) { const r = game.discover(kind); if (!r) return; photos[kind] = { photo, info, day: r.day }; tank.gear(); if (mode === 'long') { put('guppy-photos', Object.fromEntries(Object.entries(photos).map(([k, p]) => [k, p.photo]))); keep(); } sfx(/^(eat|spot|gasp|leaf|lost)$/.test(kind) ? 'soft' : 'card'); showCard(kind, true); drawTools(); drawData(); }
  function drawBook() {
    const n = Object.keys(s.cards).length; $('bfound').textContent = `已發現 ${n} / ${CARDN} 種`; $('hero').src = shots.hero;
    $('holes').innerHTML = Object.entries(RULES.CARDS).map(([k, c]) => s.cards[k] ? `<button data-card="${k}"><img src="${photos[k].photo || shots.hero}" alt=""><b>${c.title}</b><p>第 ${s.cards[k].day} 天看到</p></button>` : `<div>${hatch}<b>還沒發現</b><p>${c.hint}</p></div>`).join('');
    $('births').innerHTML = s.broods.length ? `<p class="empty">一共生了 ${s.born} 隻${s.sold ? `，賣掉 ${s.sold} 隻` : ''}${s.given ? `，送養 ${s.given} 隻` : ''}。</p><table class="births"><tr><th>第幾天<th>爸爸<th>媽媽<th>水溫<th>生幾隻</tr>${s.broods.slice(-8).map(b => `<tr><td>第 ${b.day} 天<td>${esc(b.dad || '小橘')}<td>${esc(b.mom)}<td>${+b.temp} °C<td>${b.n} 隻</tr>`).join('')}</table>` : '<p class="empty">還沒有小魚出生。</p>';
    $('mine2').innerHTML = some().map(id => `<button data-mine="${id}"><img src="${face(id)}" alt="">${name(id)}</button>`).join('') + (s.fry.some(f => !f.name) || s.gone.length ? `<button data-mine=""><span class="more" aria-hidden="true">＋</span>${s.gone.length ? '認養、離開的魚' : '認養小魚'}</button>` : '');
    $('mine3').innerHTML = shop.brands(); shop.fill($('mine3'));
    const got = BREEDS.LIST.filter(b => s.dex[b.k]).length; $('kn').textContent = `已經有 ${got} / ${BREEDS.LIST.length} 種，點圖看介紹`; $('kinds').innerHTML = BREEDS.LIST.map(b => s.dex[b.k] ? `<button data-breed="${b.k}">${shop.art(b.k + '-m')}${b.n}</button>` : `<div><span class="hole" aria-hidden="true">？</span>${b.n}<p>${b.get}</p></div>`).join('');
    const top = Math.max(20, Math.ceil(Math.max(...s.curve.map(c => c.n)) / 10) * 10), end = s.long ? Math.max(RULES.DAYS, Math.ceil(s.day / 20) * 20) : RULES.DAYS, X = d => 36 + d / end * 392, Y = v => 140 - v / top * 112; let h = '';
    for (let v = 0; v <= top; v += top > 30 ? 20 : 10) h += `<path d="M36 ${Y(v)}H430" stroke="${v ? '#d8d2bd' : '#1d1d1d'}" stroke-width="${v ? 1 : 2}"/><text x="28" y="${Y(v) + 5}" text-anchor="end">${v}</text>`;
    for (const d of [0, 1, 2, 3, 4].map(i => end / 4 * i)) h += `<text x="${X(d)}" y="160" text-anchor="middle">${d || 1}</text>`; h += '<text x="430" y="175" text-anchor="end">天</text>';
    // 同一天做好幾件事就合成一個標籤；同一排太近的不寫字，只留虛線
    const days = [], last = [-99, -99, -99]; for (const m of s.marks) { const g = days.at(-1); if (g && Math.floor(g.day) === Math.floor(m.day)) g.all.push(m.text); else days.push({ day: m.day, all: [m.text] }); }
    days.slice(-6).forEach((m, i) => { const r = m.day > end * .7, near = X(m.day) - last[i % 3] < 100; if (!near) last[i % 3] = X(m.day); m.text = near ? '' : m.all.length > 1 ? `${m.all[0]}等 ${m.all.length} 件` : m.all[0]; h += `<path d="M${X(m.day)} 140V${16 + i % 3 * 15}" stroke="#2f7d5c" stroke-width="1.5" stroke-dasharray="4 3"/><text class="v" x="${X(m.day) + (r ? -4 : 4)}" y="${20 + i % 3 * 15}" text-anchor="${r ? 'end' : 'start'}" fill="#2f7d5c">${m.text}</text>`; });
    h += `<path d="${s.curve.concat({ day: s.day, n: s.fry.length }).map((c, i) => i ? `H${X(c.day).toFixed(1)}V${Y(c.n).toFixed(1)}` : `M${X(c.day)} ${Y(c.n)}`).join('')}" fill="none" stroke="#c93a1a" stroke-width="3" stroke-linejoin="round"/>`; $('plot').innerHTML = h; $('plot').setAttribute('aria-label', `小魚數量紀錄，現在 ${s.fry.length} 隻`);
  }
  $('holes').onclick = e => { const b = e.target.closest('[data-card]'); if (b) showCard(b.dataset.card, false); };
  $('mine2').onclick = e => { const b = e.target.closest('[data-mine]'); if (b) { $('dex').close(); if (b.dataset.mine) shop.pet(b.dataset.mine, openBook); else shop.pets(openBook); } };
  $('mine3').onclick = e => { if (e.target.closest('button')) { $('dex').close(); shop.lines(openBook); } };
  $('kinds').onclick = e => { const b = e.target.closest('[data-breed]'); if (b) { $('dex').close(); shop.kind(b.dataset.breed, openBook); } };
  const openBook = () => { if (op) closeOp(); drawBook(); open('dex'); };
  function finish() {
    if (tank.view.on) closeCam(); closeRoom(); const n = Object.keys(s.cards).length, born = s.born, lost = Object.values(s.lost).reduce((a, b) => a + b, 0); speed = 0; draw(); sfx('bell');
    $('et').textContent = n === CARDN ? `${n} 種都發現了` : `發現了 ${n} 種`;
    $('ep').textContent = !born ? '這次沒有小魚出生。' : s.lost.eaten > lost / 2 && lost > 2 ? '少掉的小魚，大多是被母魚吃掉的。再養一次，試試看怎麼保護牠們。' : s.lost.crowd > lost / 2 && lost > 2 ? '少掉的小魚，大多是因為魚缸太擠。再養一次，想想看這一缸養幾隻比較好。' : s.lost.ill > lost / 2 && lost > 2 ? '少掉的小魚，大多是長了白點死的。再養一次，看看長白點以前，水溫有什麼變化。' : lost > born / 3 ? '有些小魚沒有活下來。再養一次，看看水和飼料。' : '大多數的小魚都長大了。再養一次，改一樣東西，看看會怎麼樣。';
    $('esum').innerHTML = `<div class="inset">生了<b>${born} 隻</b></div><div class="inset">被吃掉<b>${s.lost.eaten} 隻</b></div><div class="inset">${s.sold + s.given ? `賣掉或送養 ${s.sold + s.given} 隻，還有` : '現在有'}<b>${s.fry.length} 隻</b></div>`;
    if (!counted) { counted = true; if (klass) klass.touch(SCORE.read(s), true); } drawScore(); open('end');
  }
  // 結算的分數。counted：這一輪算過了，再打開結算不會重複算
  let counted = false; const DAYBAD = ['水太髒', '魚很餓', '太擠'];
  function drawScore() {
    if (!s || !s.env) return; const r = SCORE.read(s), p = SCORE.calc(r), M = SCORE.MAX, why = r.bad.map((n, i) => n ? `${DAYBAD[i]} ${n} 天` : '').filter(Boolean).join('、'), top = klass && klass.ready && klass.me.best ? SCORE.calc(klass.me.best).total : 0;
    const st = !klass || !klass.on ? '' : !klass.ready ? ['還沒填班級和座號，成績沒有送出。', 1] : { busy: ['成績送出中…'], wait: ['成績送出中…'], ok: [`最高 ${top} 分，已經送給老師。`], err: [klass.err, 1] }[klass.state];
    html($('escore'), `<p class="tot">這次<b>${p.total}</b>分</p><ul><li><span>觀察發現：${r.cards.length} 種（${SCORE.GOAL} 種就滿分）</span><b>${p.a} / ${M[0]}</b></li><li><span>照顧環境：${r.good} 天合適</span><b>${p.b} / ${M[1]}</b></li></ul>${why ? `<p class="sline">不合適的日子：${why}</p>` : ''}${st ? `<p class="sline${st[1] ? ' bad' : ''}" role="status">${st[0]}</p>` : ''}`);
  }
  $('end').addEventListener('close', () => { const v = $('end').returnValue; $('end').returnValue = ''; if (v === 'book') { openBook(); $('dex').addEventListener('close', () => { if (s.day >= RULES.DAYS) open('end'); }, { once: true }); } else if (v === 'home') goHome(); else if (mode === 'class') begin(false); });

  /* ---------- 按鈕 ---------- */
  // 視窗的按鈕自己關，不靠送出表單：手機 App 的內建預覽常常禁止送表單，按了會沒反應
  document.addEventListener('click', e => { const b = e.target.closest('form[method=dialog] button'); if (b) { e.preventDefault(); b.closest('dialog').close(b.value); } });
  document.addEventListener('click', e => {
    const q = (a) => { const b = e.target.closest(`[data-${a}]`); return b && b.dataset[a]; }; let v;
    if ((v = q('do'))) v === 'mute' ? hush(!snd.off) : v === 'tune' ? (closeOp(), shop.tunes()) : v === 'cam' ? openCam() : v === 'diary' ? diaryOf() : v === 'outroom' ? closeRoom() : v === 'sky' ? openSky() : v === 'data' ? spread(!wide) : v === 'more' ? (more = !more, draw()) : v === 'camfold' ? (camMore = !camMore, drawCam(), Object.assign(tank.view, layoutCam())) : v === 'breed' ? (closeOp(), shop.breed()) : openBook();
    else if ((v = q('pick'))) select(v);
    else if ((v = q('tool'))) tool(v);
    else if ((v = q('tab'))) { const again = slim.matches && tab === v && !op && !wide && (v !== 'fish' || more); wide = false; if (op) closeOp(); if (again) rest(); else { tab = v; more = v === 'fish'; draw(); } }
    else if (e.target === $('cv')) { const far = Math.hypot(e.clientX - downX, e.clientY - downY) > 8; if (hit || far) hit = false; else if (slim.matches && !op && (wide || more || tab !== 'fish')) rest(); else if (wide) spread(false); }
    else if ((v = q('speed')) !== null && v !== undefined) { if (!s.long && s.day >= RULES.DAYS) return finish(); speed = +v; drawTime(); }
  });
  // 聲音：瀏覽器規定按過畫面才能出聲；每顆按鈕沒有自己的聲音時，就「喀」一下
  function hush(v) { snd.mute(v); music.sync(); try { v ? localStorage.setItem('guppy-mute', '1') : localStorage.removeItem('guppy-mute'); } catch (e) { /* 不能存就只記到關掉網頁 */ } mutes(); }
  function mutes() { const t = snd.off ? '打開聲音' : '關掉聲音'; document.querySelectorAll('[data-do=mute]').forEach(b => { b.setAttribute('aria-label', t); b.title = t; b.classList.toggle('no', snd.off); b.querySelector('use').setAttribute('href', snd.off ? '#n-mute' : '#n-sound'); const w = b.querySelector('span'); if (w) w.textContent = snd.off ? '聲音關著' : '聲音開著'; }); }
  const music = MUSIC.player({ snd, files: window.TUNES, own: k => s && s.own[k], saved: () => localStorage.getItem('guppy-tune'), save: v => { try { localStorage.setItem('guppy-tune', v); } catch (e) { /* 不能存就只記到關掉網頁 */ } } });
  for (const e of ['pointerup', 'keydown', 'click']) document.addEventListener(e, () => { snd.wake(); music.poke(); }, true);
  document.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const n = snd.count; setTimeout(() => { if (snd.count === n) sfx('tick'); }); }, true);
  addEventListener('keydown', e => { if (/^m$/i.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey && !e.isComposing && !e.target.closest?.('input,textarea')) hush(!snd.off); });
  mutes(); snd.warm();
  let downX = 0, downY = 0; $('cv').addEventListener('pointerdown', e => { hit = false; downX = e.clientX; downY = e.clientY; }, true);
  $('spd').onclick = () => { if (!s.long && s.day >= RULES.DAYS) return finish(); speed = speed === 1 ? 3 : speed === 3 ? 0 : 1; drawTime(); };
  if (!('closedBy' in HTMLDialogElement.prototype)) { let out = false; const o = e => { const r = $('dex').firstElementChild.getBoundingClientRect(); return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom; }; $('dex').addEventListener('pointerdown', e => { out = o(e); }); $('dex').addEventListener('pointerup', e => { if (out && o(e)) $('dex').close(); }); }

  /* ---------- 每一格 ---------- */
  let last = 0, uiT = 0, doneT = 0, tocked = -1;
  const good = k => RULES.GOODS[k]; let gaspWas = false, jamWas = 0, deadAt = -9, newsT = 0, grewAt = -9, illAt = -9, notes = [];                        // 擁擠的提醒：變擠時說一次，等前一則訊息消失再出現
  function step(dt) {                                             // dt：魚缸裡過了幾秒
    for (const e of game.step(dt / daySec)) {
      if (e.type === 'birth') { tank.birth(e.mom, e.ids); toast(`${name(e.mom)}在生小魚，一共 ${e.n} 隻。`); }
      if (e.type === 'gone' && e.name) { tank.lost(e.id, e.why); sfx('warn'); deadAt = s.day; toast(e.why === 'old' ? `${e.name}老了，離開了。紀錄留在圖鑑的「我的魚」。` : `${e.name}死了。紀錄留在圖鑑的「我的魚」。`); } else if (e.type === 'gone') { tank.lost(e.id, e.why); if (e.why !== 'ill' && s.day - deadAt > 4) { deadAt = s.day; notes.push(e.why === 'old' ? '有一隻魚老了，離開了。' : e.why === 'crowd' ? '!魚太多，有小魚死了。' : '!有一隻小魚死了。'); } }
      if (e.type === 'old') notes.push(e.male ? `*${e.name}老了，游得比較慢。` : `*${e.name}老了，不會再生小魚。`);
      if (e.type === 'pass') { tank.pass(e.id); tank.gear(); sfx('warn'); toast(e.why === 'old' ? `${e.name}老了，離開了。牠活了 ${e.age} 天。` : `魚缸太擠，${e.name}死了。`); for (const [m, t, u] of [[true, '公魚', '爸爸'], [false, '母魚', '媽媽']]) if (!game.all().some(f => !!f.male === m)) notes.push(`*沒有${t}了。商店有賣，長大的小魚也能當${u}。`); draw(); }
      if (e.type === 'chase') tank.chase(e.mom, e.result);
      if (e.type === 'court') tank.court(e.dad, e.mom);
      if (e.type === 'gone' && !e.name && e.why === 'ill' && s.day - illAt > 3) { illAt = s.day; notes.push('!有一隻長白點的小魚死了。'); }
      if (e.type === 'ill') notes.push('!有魚身上出現小白點。'); if (e.type === 'well') notes.push('魚身上的白點都不見了。');
      if (e.type === 'grown') { const k = game.fishOf('f' + e.id); if (k && k.b && !coined.has(k.b) && !game.coinWhy(k.b).why) { coined.add(k.b); notes.push('這一胎很像，可以取新品種的名字了。按「隔離盒」，到「看結果」。'); } }
      if (e.type === 'grown') { tank.sync(); if (e.name) { const f = game.fishOf('f' + e.id); if (f) sfx('ping'), toast(`${e.name}長大了，是${BREEDS.OF[f.up].n}${BREEDS.male(f.g) ? '公魚' : '母魚'}。`); } else if (s.day - grewAt > 6) { grewAt = s.day; notes.push('有小魚長大了，可以拿到商店賣，也可以留下來當爸媽。'); } }
      if (e.type === 'auto') { tank.feed(); sfx('feed', { vol: .5 }); if (e.last) notes.push('!飼料用完了，自動餵食器是空的。'); }
      if (e.type === 'nogas') { tank.gear(); notes.push('!二氧化碳用完了。'); }
      if (e.type === 'pale') notes.push(`!${good(e.k).n}的葉子${e.state > 1 ? '開始爛了' : '變黃了'}。`);
      if (e.type === 'rot') { tank.gear(); notes.push(`!一${good(e.k).unit}${good(e.k).n}爛掉了，水變髒了。`); }
      if (e.type === 'sprout') notes.push(`${good(e.k).n}長多了，可以再放一${good(e.k).unit}。`);
      if (e.type === 'fore') notes.push(`天氣預報：後天可能變${e.to > 0 ? '熱' : '冷'}，大約 ${span(e)}。`);
      if (e.type === 'season') notes.push(e.to > 0 ? `天氣變熱了，室溫 ${e.room} °C。` : e.to < 0 ? `天氣變冷了，室溫 ${e.room} °C。` : `天氣變溫和了，室溫 ${e.room} °C。`);
      if (e.type === 'low') notes.push('!水蒸發掉一些，水面變低了。');
      if (e.type === 'snails') notes.push('底螺變得好多。想想看，牠們都在吃什麼？');
      if (e.type === 'paired') { tank.gear(); sfx('ping'); toast(`${name(e.dad)}和${name(e.mom)}回到魚缸了。`); }
      if (e.type === 'end') doneT = 1.5;
    }
    if (game.gasp() !== gaspWas) { gaspWas = !gaspWas; if (gaspWas) notes.push('!魚都往水面游，嘴巴一開一合。'); }
    const j = game.jammed(); if (j > jamWas) notes.push(j === 2 ? '!魚缸太擠了，魚容易生病，也容易死。' : '!魚缸有點擠了，水髒得比較快。'); if (j > jamWas || game.density() < RULES.CROWD.from - .3) jamWas = j;
  }
  function tick(real) {
    if (!playing()) return snd.air(0, 0);                         // 不在魚缸畫面就不算也不畫
    const run = !held() && !op && speed > 0; snd.air(run ? Math.min(2, s.own.sponge || 0) : 0, tank.view.on ? 1 : 0);
    if (orbit0 && s.room.clock && !held()) { const c = new Date().getSeconds(); if (c !== tocked) { tocked = c; sfx('tock'); } } let dt = run ? real * speed : 0;
    while (dt > 1e-6) { const d = Math.min(dt, .04); step(d); dt -= d; tank.frame(d, dt > 1e-6); }
    if (!run) tank.frame(0);
    if (queue.length && !held()) discovered(queue.shift());
    // 生出沒看過的體色：先讓學生看一下魚缸，再打開結果
    if (s.news.length && !held() && !op && !tank.view.on && (newsT += real) > 2.5) { newsT = 0; const n = game.claim(); if (mode === 'long') keep(); drawData(); sfx('card'); shop.born(n.brood && n.brood.id, n.k); }
    if (toastT > 0 && (toastT -= real) <= 0) $('toast').classList.add('off'); else if (toastT <= 0 && notes.length && run) { const k = notes.findIndex(x => x[0] === '*'), n = k < 0 ? notes.pop() : notes.splice(k, 1)[0]; notes = notes.filter(x => x[0] === '*'); sfx(n[0] === '!' ? 'warn' : 'ping'); toast(n.replace(/^[!*]/, '')); }      // 開頭是「!」的是壞消息，聲音往下；「*」是重要的事，不會被別的消息蓋掉
    if (doneT > 0 && !held() && (doneT -= real) <= 0) finish();
    const f = tank.adults[pick] || isKid(pick) && tank.kid(pick); $('mark').hidden = !f || !!op || tank.view.on;
    if (f) { const p = tank.project(f.pos); $('mark').style.left = p.x + 'px'; $('mark').style.top = p.y + 'px'; $('mark').firstElementChild.textContent = name(pick); }
    if ((uiT += real) > .3) { uiT = 0; if (klass && mode === 'class' && s.env && klass.touch(SCORE.read(s)) && $('end').open) drawScore(); /* 養完以後也看：最後一刻拍到的發現卡也要算 */ if (tank.view.on) drawCam(); else { drawFish(); drawData(); drawTools(); } }
  }
  const loop = t => { const d = last ? Math.min(.1, (t - last) / 1000) : 0; last = t; heart(); tick(d); requestAnimationFrame(loop); };
  // 量出介面中間留給魚缸的空位，鏡頭和提醒都跟著它
  const room = () => { if (orbit0) return allRoom(); const r = $('view').getBoundingClientRect(); if (!r.width || r.height < 110 && tank.box.w) return; Object.assign(tank.box, { x: r.left, y: r.top, w: r.width, h: r.height, tight: phone.matches }); const c = body.style; c.setProperty('--vx', r.left + r.width / 2 + 'px'); c.setProperty('--vy', r.top + 'px'); c.setProperty('--vw', r.width + 'px'); };
  const layout = () => {
    const z = $('probe').offsetHeight / 100 || 1, w = document.documentElement.clientWidth, up = innerHeight > w, cap = !phone.matches ? 1.1 : up ? Math.min(1.3, Math.max(1, w / 277)) : w > 700 ? 1.15 : 1;      // z：使用者把系統的字放大幾倍
    body.style.setProperty('--tk', Math.min(1, cap / z).toFixed(3)); body.style.setProperty('--td', Math.min(1, Math.min(1.1, Math.max(1, w / 375)) / z).toFixed(3)); document.querySelector('.top').style.setProperty('--tk', slim.matches ? Math.min(1, Math.min(1.3, Math.max(1, w / 380)) / z).toFixed(3) : ''); if (!phone.matches) wide = false; if (s) draw(); room();      // 最上面那一條最擠，字放大得少一點 if (tank.view.on) Object.assign(tank.view, layoutCam());
  };
  new ResizeObserver(() => requestAnimationFrame(room)).observe($('view')); new ResizeObserver(() => requestAnimationFrame(layout)).observe($('probe')); addEventListener('keydown', e => { if (e.key === 'Escape' && !held() && !tank.view.on) { if (slim.matches && !op && (wide || more || tab !== 'fish')) rest(); else if (wide) spread(false); } });
  // 開一缸：新的，或讀回來的存檔 sv
  function play(long, sv) {
    mode = long ? 'long' : 'class'; daySec = long ? LONG.daySec : DAYSEC; game = RULES.create({ long, state: sv && sv.s }); s = game.s; photos = {}; queue = []; coined.clear(); newsT = 0; grewAt = -9; illAt = -9; shop.reset(); pick = Object.keys(s.adults)[0]; tab = 'fish'; speed = 1; op = null; wide = more = false; doneT = 0; counted = false; deadAt = -9; notes = []; jamWas = game.jammed();
    if (sv) { const pics = get('guppy-photos') || {}; for (const k in s.cards) photos[k] = { photo: pics[k] || '', info: (sv.seen[k] || {}).info || { mom: 'hua', before: '?', after: '?' }, day: s.cards[k].day }; }
    sfx('bell'); scene('game'); music.start(); layout(); $('op').hidden = true; $('leave').hidden = !long; tank.start(s); draw(); alive = now(); cloudNext = alive + 12e4 * (.7 + Math.random() * .6);
    if (long) addEventListener('beforeunload', warn); else removeEventListener('beforeunload', warn);
  }
  function begin(long) { play(long); $('hlen').textContent = long ? can ? '離開以後，牠們的時間還會走。' : '' : '你要照顧牠們 60 天。'; $('hsave').hidden = !long || !can; $('hscore').hidden = long; if (long) keep(); open('hello'); }

  /* ---------- 長期飼養：存檔、續玩碼、離開和回來 ---------- */
  const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, put = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const HOWSAVE = window.GUPPY_SITE ? '想要存檔，請用瀏覽器的一般視窗打開這個網頁，不要用無痕模式。' : '想要存檔，請把檔案下載下來，再用瀏覽器打開。';
  const can = put('guppy-try', 1) && put('guppy-try', null);              // 這個畫面能不能存檔：手機 App 的內建預覽常常不行
  // 時間：skew 是小樣試玩用的「假裝過了幾小時」；off 是雲端和這台裝置的時差，所以調裝置的時鐘沒有用
  const SITE = !!window.GUPPY_SITE, URL0 = SITE && window.PSP && PSP.uploadUrl || '';      // SITE：網站版（build.js --site），存檔和圖譜連到真的雲端
  let skew = SITE ? 0 : get('guppy-skew') || 0, meta = get('guppy-code') || { code: '', off: 0, sent: 0 }, keptT = 0, alive = 0, cloudNext = 0, flying = null, reply = null;
  const device = () => Date.now() + skew, now = () => device() + (meta.off || 0);
  const box = { getItem: k => localStorage.getItem(k), setItem: (k, v) => localStorage.setItem(k, v) }, remote = SITE && SAVE.makeRemote(URL0);
  const cloud = remote || SAVE.makeCloud(box, { now: device });
  const atlas = remote ? p => remote({ ...p, op: 'atlas', act: p.op }) : ATLAS.makeAtlas(box, { demo: window.ATLASDEMO });
  // 課堂碼：只有網站版、設定好收資料的網址才有
  const klass = remote && URL0 && can ? KLASS.make({ remote, get, put, changed: () => { drawKin(); if ($('end').open) drawScore(); } }) : null;
  function drawKin() {
    if (!klass) return; const k = klass.me, ok = klass.ready; $('kin').hidden = !k && !klass.said; $('kset').hidden = !k; document.querySelector('[data-mode=class] span').textContent = k ? '大約 6 分鐘養完，最高的一次會送給老師。' : '大約 6 分鐘養完，不會存檔。';
    if (!k) { $('kwho').textContent = klass.said; $('kinfo').textContent = ''; return; }
    $('kwho').textContent = ok ? `${k.cls} 班，第 ${k.grp} 組，${k.seat} 號` : '還沒填班級和座號'; $('kset').textContent = ok ? '更改' : '填資料';
    $('kinfo').textContent = `課堂 ${k.pin}` + (k.best ? `，最高 ${SCORE.calc(k.best).total} 分${klass.state === 'ok' ? '，已送出' : klass.state === 'err' ? '，還沒送出' : ''}` : '');
  }
  function fillKlass() {
    const k = klass.me, i = klass.info, f = $('kform').elements; if (!k) return; $('jh').textContent = klass.ready ? '更改班級和座號' : '加入課堂'; $('jp').textContent = `課堂 ${k.pin}` + (i && (i.label || i.teacher) ? `：${[i.label, i.teacher].filter(Boolean).join('，')}` : '');
    for (const n of ['cls', 'grp', 'seat']) { f[n].value = k[n] || ''; f[n].removeAttribute('aria-invalid'); } $('kerr').textContent = ''; $('kswap').hidden = !klass.ready; open('klass'); f.cls.focus();
  }
  $('kset').onclick = fillKlass;
  $('kform').onsubmit = e => {
    e.preventDefault(); const f = $('kform').elements, w = klass.who({ cls: f.cls.value, grp: f.grp.value, seat: f.seat.value }); for (const n of ['cls', 'grp', 'seat']) f[n].toggleAttribute('aria-invalid', false);
    if (w) { $('kerr').textContent = w[1]; f[w[0]].setAttribute('aria-invalid', 'true'); return f[w[0]].focus(); } $('klass').close(); document.querySelector('[data-mode=class]').focus();
  };
  $('kswap').onclick = () => { klass.swap(); fillKlass(); }; $('kout').onclick = () => { klass.leave(); $('klass').close(); };
  // 用課堂碼加入；回傳錯誤的說明，成功就回傳空字串
  async function joinClass(pin) { try { const r = await klass.join(pin); if (!r.ok) return r; } catch (e) { return { error: '網路好像不通，請再試一次。' }; } return null; }
  const mine = () => { const d = get('guppy-long'); return d && SAVE.unpack(d.save); };
  const packed = t => SAVE.pack(s, Object.fromEntries(Object.entries(photos).map(([k, p]) => [k, { day: p.day, info: p.info }])), t);
  function keep() { if (mode !== 'long') return false; keptT = now(); return put('guppy-long', { save: packed(keptT) }) && put('guppy-code', meta); }        // 存在這台裝置
  function send() {                                                // 存到雲端；回傳有沒有成功
    if (flying) return flying; const m = meta, t = now(), data = packed(t);
    return flying = (async () => {
      try {
        const r = await cloud({ op: 'save', tool: 'guppy', code: m.code, data }); if (!r.ok) throw new Error(r.error);
        const first = !m.code; m.code = r.code; m.sent = t; m.off = r.now - device(); if (m === meta) put('guppy-code', m);
        if (first && playing()) notes.push(`存好了。你的續玩碼是 ${SAVE.show(m.code)}，離開前記得抄下來。`); cloudNext = now() + 3e5 * (.8 + Math.random() * .4); return true;
      } catch (e) { cloudNext = now() + 6e4; return false; } finally { flying = null; }
    })();
  }
  const warn = e => { if (mode === 'long') { keep(); e.preventDefault(); } };     // 直接關掉網頁時，瀏覽器會問一次（平板和手機不一定會出現）
  addEventListener('pagehide', () => { if (playing()) keep(); });        // 已經按了離開，就不要再改存檔的時間
  document.addEventListener('visibilitychange', () => { if (document.hidden && mode === 'long' && playing()) { keep(); send(); } if (document.hidden && klass) klass.flush(); });
  // 每一格檢查：隔太久沒動（切到別的分頁、電腦睡著）就當作離開過；每 10 秒存這台裝置，大約每 5 分鐘存雲端
  function heart() {
    if (mode !== 'long' || !playing()) return; const t = now(), gap = t - alive; alive = t;
    if (gap > 36e4) return comeBack(gap); if (t - keptT > 1e4) keep(); if (t > cloudNext && !flying) send();
  }
  function comeBack(gap) {
    document.querySelectorAll('dialog[open]').forEach(d => d.close()); if (tank.view.on) closeCam(); closeRoom(); if (op) closeOp();
    const d = mine(); if (d && d.t > keptT + 1000) { play(true, d); gap = now() - d.t; }      // 別的分頁養得比較後面，用那一份
    passed(gap);
  }
  function passed(gap) { const was = new Set(s.gone), r = game.away(gap); r.left = s.gone.filter(g => !was.has(g)); queue = []; tank.start(s); jamWas = game.jammed(); alive = now(); keep(); draw(); if (r.days >= .5) report(r, gap); }
  const gapText = ms => { const h = Math.round(ms / 36e5); return h < 1 ? '不到 1 小時' : h < 48 ? `${h} 小時` : `${Math.floor(h / 24)} 天`; };
  function report(r, gap) {                                         // 只說變了什麼，不說原因，讓學生自己去找
    const a = r.from, b = r.to, born = b.born - a.born, less = a.n + born - b.n, W = ['剛好', '有點擠', '太擠了'], f = v => full(v)[1], days = r.days < 1.5 ? 1 : Math.round(r.days);
    $('rday').textContent = `第 ${Math.floor(s.day) + 1} 天`; $('rh').textContent = `你離開了 ${gapText(gap)}`;
    $('rp').textContent = `魚缸裡過了 ${days} 天。` + (r.capped ? `離開再久，最多也只過 ${LONG.max} 天。` : '');
    $('rsum').innerHTML = `<div class="inset">離開前<b>${a.n} 隻</b></div><div class="inset">新出生<b>${born} 隻</b></div><div class="inset">現在有<b>${b.n} 隻</b></div>`;
    const d = b.amm - a.amm, rows = [['水', d > .1 ? '比離開前髒' : d < -.1 ? '比離開前乾淨' : '和離開前差不多']]; if (a.jam !== b.jam) rows.push(['擁擠程度', `${W[a.jam]} → ${W[b.jam]}`]);
    if (Math.abs(b.temp - a.temp) >= 1.5) rows.push(['水溫', `${Math.round(a.temp)} → ${Math.round(b.temp)} °C`]); if (a.ill !== b.ill) rows.push(['長白點', `${a.ill} 隻 → ${b.ill} 隻`]); if (a.level - b.level > .04) rows.push(['水位', `${Math.round(a.level * 100)}% → ${Math.round(b.level * 100)}%`]);
    const LEAF = ['很綠', '變黃', '爛葉']; for (const k in a.veg) if (!(k in b.veg)) rows.push([good(k).n, '爛光了']); else if (a.veg[k] !== b.veg[k]) rows.push([good(k).n, `${LEAF[a.veg[k]]} → ${LEAF[b.veg[k]]}`]);
    if (Math.abs(b.snail - a.snail) > 2) rows.push(['底螺', `${a.snail} 隻 → ${b.snail} 隻`]); if (b.up > a.up) rows.push(['小魚', `有 ${b.up - a.up} 隻長大了`]);
    for (const k in a.sat) if (k in b.sat && f(a.sat[k]) !== f(b.sat[k])) rows.push([name(k), `${f(a.sat[k])} → ${f(b.sat[k])}`]); if (a.n && b.n && f(a.frySat) !== f(b.frySat)) rows.push(['小魚', `${f(a.frySat)} → ${f(b.frySat)}`]);
    for (const k of b.old) if (!a.old.includes(k) && s.adults[k]) rows.push([name(k), '老了']);
    for (const g of r.left || []) rows.unshift([g.name, '離開了']);
    $('rlist').innerHTML = rows.map(([k, v]) => `<li><b>${k}</b>${v}</li>`).join('');
    $('rq').textContent = less > 0 ? `少了 ${less} 隻小魚。去看看魚缸，找找原因。` : born ? '小魚都還在。去看看新來的小魚。' : '去看看魚缸，有沒有要照顧的地方。'; open('rep');
  }
  // 存檔離開
  async function leave() {
    if (op) closeOp();
    if (!can) { $('byh').textContent = '這個畫面不能存檔'; $('byb').innerHTML = `<p>關掉網頁以後，這一缸就不見了。</p><p>${HOWSAVE}</p>`; $('byout').hidden = $('byback').hidden = false; scene('bye'); return $('byh').focus(); }
    music.stop(); keep(); $('byh').textContent = '存檔中…'; $('byb').innerHTML = '<p class="lead">先不要關掉網頁。</p>'; $('byout').hidden = $('byback').hidden = true; $('door').classList.add('turning'); sfx('hatch'); scene('bye'); $('byh').focus();
    if (flying) await flying; const good = await send(); const t = now(); $('door').classList.remove('turning'); $('byout').hidden = $('byback').hidden = false;
    sfx(good ? 'bell' : 'warn'); $('byh').textContent = good ? '存好了，可以關掉網頁了' : '續玩碼還沒存好';
    $('byb').innerHTML = good ? `<div class="codebox inset"><span>你的續玩碼，請抄下來</span><b>${SAVE.show(meta.code)}</b></div><p>離開以後，魚缸的時間還會走：2 小時是 1 天，最多 ${LONG.max} 天。</p><p>請在 <b style="color:var(--gold)">${SAVE.until(t)}</b>前回來玩。超過 ${SAVE.KEEP} 天沒回來，存檔會被清除。</p>` : '<p>網路好像不通。這台裝置已經存好了，之後用這台裝置還能接著養。要換裝置的話，請再試一次。</p><button class="brassbtn" id="again" type="button">再試一次</button>';
    if (good) removeEventListener('beforeunload', warn); ($('again') || $('byh')).focus();
  }
  $('leave').onclick = leave; $('byb').onclick = e => { if (e.target.closest('#again')) leave(); };
  $('byback').onclick = () => { scene('game'); music.start(); addEventListener('beforeunload', warn); $('leave').focus(); };
  $('byout').onclick = goHome;
  // 開場
  const busy = on => { $('home').querySelectorAll('button,input').forEach(b => { b.disabled = on; }); $('goon').textContent = on ? '讀取中…' : '繼續養'; };
  function goHome() {
    mode = null; music.stop(); removeEventListener('beforeunload', warn); if (tank.view.on) closeCam(); $('toast').classList.add('off'); toastT = 0; notes = [];
    const d = mine(); $('mine').hidden = !d; if (d) { $('mday').textContent = `你的魚缸，第 ${Math.floor(d.s.day) + 1} 天`; $('minfo').textContent = `小魚 ${d.s.fry.length} 隻${meta.code ? '，續玩碼 ' + SAVE.show(meta.code) : ''}`; }
    $('hh').textContent = d ? '歡迎回來，魚在等你。' : '你要怎麼養？'; document.querySelector('[data-mode=long] b').textContent = d ? '開新的長期魚缸' : '長期飼養'; if (!can) { document.querySelector('[data-mode=long] span').textContent = '這個畫面不能存檔，關掉就沒有了。'; $('codef').hidden = true; $('fine').textContent = HOWSAVE; } if (klass) $('codel').textContent = '有課堂碼或續玩碼？輸入 6 碼。'; drawKin(); $('codein').value = ''; $('cerr').textContent = ''; $('codein').removeAttribute('aria-invalid'); busy(false); scene('home'); (d ? $('goon') : document.querySelector('[data-mode]')).focus();
  }
  const ask = (h, p, yes) => new Promise(f => { $('ah').textContent = h; $('ap').textContent = p; $('ay').textContent = yes; $('ask').returnValue = ''; $('ask').addEventListener('close', () => f($('ask').returnValue === 'yes'), { once: true }); open('ask'); });
  // 繼續養：先問雲端有沒有更新的進度（在別台裝置玩過），再算離開了多久
  async function goOn() {
    let d = mine(); busy(true);
    if (meta.code) try { const r = await cloud({ op: 'load', tool: 'guppy', code: meta.code }); if (Number.isFinite(r.now)) meta.off = r.now - device(); const c = r.ok && SAVE.unpack(r.data); if (c && (!d || c.t > d.t + 1000)) d = c; } catch (e) { /* 沒有網路：用這台裝置的存檔 */ }
    busy(false); if (!d) return goHome(); const gap = now() - d.t; play(true, d); passed(gap); if (gap > 36e4) send();       // 一回來就存一次，30 天重新算
  }
  // 這台裝置上原本那一缸，換掉之前先確定雲端有存到
  async function stash() {
    const d = mine(); if (!d) return true; if (meta.code && meta.sent >= d.t - 1000) return true;
    try { const r = await cloud({ op: 'save', tool: 'guppy', code: meta.code, data: get('guppy-long').save }); if (r.ok) { meta.code = r.code; meta.sent = d.t; put('guppy-code', meta); return true; } } catch (e) { /* 往下 */ } return false;
  }
  async function swapOk(title, yes) {
    if (!mine()) return true; busy(true); const safe = await stash(); busy(false);
    return ask(title, safe ? `原本那一缸的續玩碼是 ${SAVE.show(meta.code)}。先抄下來，之後還能接著養。` : '原本那一缸還沒存到雲端，換掉就找不回來了。', yes);
  }
  const fresh = (code = '') => { meta = { code, off: meta.off || 0, sent: 0 }; put('guppy-long', null); put('guppy-photos', null); put('guppy-code', meta); };
  $('goon').onclick = goOn;
  $('home').addEventListener('click', async e => {
    const m = e.target.closest('[data-mode]'), k = e.target.closest('[data-skip]');
    if (k) { skew += k.dataset.skip * 36e5; put('guppy-skew', skew); return goOn(); }
    if (!m) return; const long = m.dataset.mode === 'long';
    if (long) { if (!await swapOk('要開新的一缸嗎？', '開新的一缸')) return goHome(); fresh(); }
    begin(long);
  });
  $('codein').addEventListener('input', () => { $('cerr').textContent = ''; $('codein').removeAttribute('aria-invalid'); });
  $('codego').addEventListener('click', async e => {                  // 在輸入格按 Enter，瀏覽器也會按這顆按鈕
    e.preventDefault(); const code = SAVE.clean($('codein').value), bad = t => { busy(false); $('cerr').textContent = t; $('codein').setAttribute('aria-invalid', 'true'); $('codein').focus(); };
    // 6 個數字先當課堂碼；沒有這堂課，再當續玩碼找找看
    if (klass && KLASS.PIN.test(code)) { busy(true); const r = await joinClass(code); if (!r) { goHome(); return klass.ready || fillKlass(); } if (r.code !== 'pin' || !SAVE.CODE.test(code)) return bad(r.error); }
    if (!SAVE.CODE.test(code)) return bad(klass ? '課堂碼是 6 個數字；續玩碼是 6 個英文字母或數字，沒有 0、1、I、L、O。' : '續玩碼是 6 個英文字母或數字，沒有 0、1、I、L、O。');
    if (code === meta.code && mine()) return goOn();
    busy(true); let r; try { r = await cloud({ op: 'load', tool: 'guppy', code }); } catch (x) { return bad('網路好像不通，請再試一次。'); }
    const d = r.ok && SAVE.unpack(r.data); if (!d) return bad(r.ok ? '這份存檔壞了，沒辦法讀取。' : r.error); busy(false);
    if (!await swapOk('要換成這個續玩碼的魚缸嗎？', '換過去')) return goHome();
    fresh(code); meta.off = r.now - device(); meta.sent = d.t; const gap = now() - d.t; play(true, d); passed(gap); if (gap > 36e4) send();
  });

  try { await tank.load(); } catch (err) { document.body.insertAdjacentHTML('beforeend', '<p style="position:fixed;inset:40% 0 auto;text-align:center;font-size:20px">魚的圖片沒有讀到，請重新整理頁面。</p>'); throw err; }
  game = RULES.create(); s = game.s; tank.start(s); shots = tank.portraits();
  shop = makeShop({ sfx, music, quiet: () => snd.off, loud: () => hush(false), ni, pol, ndl, tank, toast, ask, atlas: p => atlas(p), demo: !SITE, room: openRoom, get game() { return game; }, give: () => openOp('give'), changed() { if (mode === 'long') keep(); draw(); }, closed() { draw(); const b = document.querySelector(`[data-tool=${from}]`); if (b && b.offsetParent) b.focus({ preventScroll: true }); } }); shop.sea(shots.sea); $('portimg').src = shots.port; layout(); goHome();
  // 老師的課堂連結（?pin=123456）；不是用連結進來的，就確認上次的課堂還在不在
  if (klass) { const pin = new URLSearchParams(location.search).get('pin'); if (pin && KLASS.PIN.test(pin)) joinClass(pin).then(r => { if (body.dataset.view !== 'home') return; if (r) { $('codein').value = pin; $('cerr').textContent = r.error; } else if (!klass.ready) fillKlass(); else klass.flush(); }); else klass.check(); }
  addEventListener('resize', layout); phone.addEventListener('change', layout); slim.addEventListener('change', layout); requestAnimationFrame(loop);
  if (!SITE || /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) window.TEST = { klass, music, end: finish, snd, hush, tank, shop, rest, slim, openRoom, closeRoom, pick(id) { select(id); }, cloud, atlas, leave, card(k) { s.cards[k] = s.cards[k] || { day: 12 }; photos[k] = photos[k] || { photo: '', day: 12, info: { mom: 'hua', who: 'hua', whoName: '大花', n: 14, k: 'elodea', why: 'water', before: 24, after: 23 } }; showCard(k, true); }, pass(h) { skew += h * 36e5; put('guppy-skew', skew); }, get game() { return game; }, tick(sec) { for (let i = 0; i < sec * 20; i++) tick(.05); } };   // 檢查用：直接往前推幾秒
})();
