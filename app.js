{
const $ = id => document.getElementById(id);
const el = (tag, props, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const svgEl = s => el('div', { innerHTML: s }).firstElementChild;
const sum = v => String(v || '').split('+').reduce((a, n) => a + (parseInt(n, 10) || 0), 0);
const points = n => t('points', n);
const list = a => a.length < 2 ? a[0] : a.slice(0, -1).join(', ') + t('and') + a.at(-1);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const KEY = 'deskovky:';
const read = k => { try { return JSON.parse(localStorage.getItem(KEY + k)); } catch (e) { return null; } };
const write = (k, v) => { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) {} };
const cache = {}, opt = Object.assign({ live: true, sound: true }, read('nastaveni'));
let game = null, st = null, undo = null, asked = false;

const freeFace = (ps, from = 0) => { for (let k = 0; k < HEADS.length; k++) { const n = (from + k) % HEADS.length; if (!ps.some(p => p.a === n)) return n; } return from; };
const newPlayer = ps => ({ name: '', v: {}, a: freeFace(ps) });
const load = g => {
  let s = cache[g.id] || read(g.id) || read(g.old);
  if (!s) { s = { players: [] }; while (s.players.length < g.start) s.players.push(newPlayer(s.players)); }
  s.players.forEach(p => { if (!HEADS[p.a]) p.a = freeFace(s.players); }); // i barvy, které už nejsou v nabídce
  return cache[g.id] = s;
};
const save = () => { cache[game.id] = st; write(game.id, st); };
const nameOf = i => st.players[i].name.trim() || t('player', i + 1);
const rowPts = (r, p) => r.group || r.raw ? 0 : r.from ? Math.floor(r.from.reduce((a, id) => a + sum(p.v[id]), 0) / r.per) : sum(p.v[r.id]);
const allRows = () => [...game.rows.filter(r => !r.group), ...(game.tie ? [game.tie] : [])];

/* ===== Tabulka ===== */
function row(r) {
  if (r.group) { const th = el('th', { colSpan: st.players.length + 1 }, L(r.group)); th.style.setProperty('--g', r.color); return el('tr', { className: 'group' }, th); }
  const tr = el('tr', { className: r === game.tie ? 'tie' : '' }, el('th', { scope: 'row' }, L(r.label), r.hint ? el('small', {}, L(r.hint)) : ''));
  st.players.forEach((p, i) => {
    if (r.from) return tr.append(el('td', {}, el('output', { id: 'o-' + r.id + '-' + i, className: 'calc' })));
    const inp = el('input', { id: r.id + '-' + i, value: p.v[r.id] || '', placeholder: '0', inputMode: 'tel', autocomplete: 'off', enterKeyHint: 'next' });
    inp.setAttribute('aria-label', L(r.label) + ', ' + nameOf(i));
    inp.oninput = () => { const c = inp.value.replace(/[^\d+]/g, ''); if (c !== inp.value) inp.value = c; p.v[r.id] = c; update(); };
    inp.onkeydown = e => { if (e.key !== 'Enter') return; const all = [...document.querySelectorAll('tbody input[id$="-' + i + '"]')].filter(x => x.offsetParent); all[all.indexOf(inp) + 1]?.focus(); };
    tr.append(el('td', {}, inp, el('output', { id: 'o-' + r.id + '-' + i })));
  });
  return tr;
}
/* Přesun sloupce: podržet draka a táhnout, na klávesnici šipky */
let dragged = false, drag = null;
const move = (i, to) => { if (to < 0 || to >= st.players.length || to === i) return; st.players.splice(to, 0, st.players.splice(i, 1)[0]); say(''); build(); };
const column = i => [...document.querySelectorAll('.wrap tr:not(.group)')].map(t => t.children[i + 1]);
function grab(pic, i) {
  let timer = 0, x0 = 0, y0 = 0;
  pic.oncontextmenu = e => e.preventDefault();
  pic.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); move(i, i + d); $('face-' + Math.max(0, Math.min(st.players.length - 1, i + d))).focus(); } };
  pic.onpointerdown = e => {
    if (e.button || st.players.length < 2) return;
    x0 = e.clientX; y0 = e.clientY; dragged = false; try { pic.setPointerCapture(e.pointerId); } catch (x) {}
    clearTimeout(timer); timer = setTimeout(() => {
      dragged = true; drag = { i, to: i, w: pic.closest('td').getBoundingClientRect().width, cols: st.players.map((p, k) => column(k)) };
      $('game').classList.add('moving'); drag.cols[i].forEach(c => c.classList.add('held')); navigator.vibrate?.(15);
    }, 350);
  };
  pic.onpointermove = e => {
    if (!drag) { if (Math.hypot(e.clientX - x0, e.clientY - y0) > 10) clearTimeout(timer); return; }
    const n = st.players.length, dx = Math.max(-i * drag.w, Math.min((n - 1 - i) * drag.w, e.clientX - x0)); drag.to = i + Math.round(dx / drag.w);
    drag.cols.forEach((c, k) => { const s = k === i ? dx : k > i && k <= drag.to ? -drag.w : k < i && k >= drag.to ? drag.w : 0; c.forEach(x => x.style.transform = s ? `translateX(${s}px)` : ''); });
  };
  const end = ok => { clearTimeout(timer); if (!drag) return; const { to, cols } = drag; drag = null; $('game').classList.remove('moving'); cols.flat().forEach(c => { c.style.transform = ''; c.classList.remove('held'); }); if (ok) move(i, to); setTimeout(() => dragged = false, 60); };
  pic.onpointerup = () => end(true); pic.onpointercancel = () => end(false);
}
document.addEventListener('touchmove', e => { if (drag) e.preventDefault(); }, { passive: false }); // při tažení nerolovat

/* Barva draka: kruh všech draků kolem toho vybraného. Pořadí je pořád stejné, obsazení jsou menší a vybledlí
   a klepnutí na ně barvy obou hráčů prohodí (při plném počtu hráčů žádná volná barva nezbývá). */
const ring = $('ring');
const hop = pic => { if (!calm) pic.firstChild.animate?.([{ transform: 'scale(.4) rotate(-20deg)' }, { transform: 'scale(1.15) rotate(8deg)' }, { transform: 'none' }], 350); };
let pickFace = null;
function openRing(pic, p) {
  const b = pic.getBoundingClientRect(), root = document.documentElement;
  pickFace = n => { const j = st.players.findIndex(q => q !== p && q.a === n); if (j >= 0) { st.players[j].a = p.a; $('face-' + j).innerHTML = face(p.a); hop($('face-' + j)); } p.a = n; pic.innerHTML = face(n); hop(pic); update(); };
  ring.replaceChildren(el('div', { innerHTML: face(p.a) }), ...HEADS.map((h, n) => {
    const j = st.players.findIndex(q => q !== p && q.a === n), o = el('button', { type: 'button', value: n, className: j < 0 ? '' : 'taken', innerHTML: face(n) }), turn = n / HEADS.length * 2 * Math.PI;
    o.title = t('dragon', n) + (j < 0 ? '' : ', ' + t('swap', nameOf(j))); o.setAttribute('aria-label', o.title); o.setAttribute('aria-pressed', n === p.a);
    o.style.cssText = `--x:${Math.sin(turn).toFixed(3)};--y:${(-Math.cos(turn)).toFixed(3)};--n:${n}`; return o;
  }));
  ring.showModal();
  // střed kruhu je na drakovi, u kraje obrazovky se posune dovnitř
  const half = ring.offsetWidth / 2 + 8, inside = (v, max) => Math.max(half, Math.min(max - half, v));
  ring.style.left = inside(b.left + b.width / 2, root.clientWidth) + 'px'; ring.style.top = inside(b.top + b.height / 2, root.clientHeight) + 'px';
  ring.querySelector('[aria-pressed=true]').focus();
}
ring.onclick = e => { const b = e.target.closest('button'); ring.close(); if (b) pickFace(+b.value); };
ring.onkeydown = e => { const d = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key]; if (!d) return; e.preventDefault(); const free = [...ring.querySelectorAll('button')]; free[(free.indexOf(document.activeElement) + d + free.length) % free.length].focus(); };
addEventListener('resize', () => ring.open && ring.close());

/* Počet hráčů: plus přidá dalšího s první volnou barvou. Mínus ubere posledního, kdo nemá jméno ani body.
   Když už takový není, ukáže mínus u každého draka a samo se změní na Hotovo. */
let editing = false;
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const PEOPLE = svg('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-4 2.700-6.500 6.500-6.500s6.500 2.500 6.500 6.500M16 4.800a3.500 3.500 0 010 6.400M18.500 14c2 1 3 3 3 6"/>');
const less = el('button', { type: 'button', id: 'less' }), more = el('button', { type: 'button', id: 'more', innerHTML: svg('<path d="M12 5v14M5 12h14"/>') }), many = el('output'), stepper = el('div', { className: 'stepper' }, less, many, more);
stepper.setAttribute('role', 'group');
const name = (b, label) => { b.title = label; b.setAttribute('aria-label', label); };
const unused = () => st.players.findLastIndex(p => !p.name.trim() && !allRows().some(r => p.v[r.id]));
function count() {
  const n = st.players.length, full = n >= game.max;
  if (n < 2) editing = false;
  stepper.classList.toggle('editing', editing); stepper.setAttribute('aria-label', t('players')); many.textContent = n; many.hidden = more.hidden = editing;
  less.innerHTML = svg(editing ? '<path d="M4 13l5.500 5.500L20 7"/>' : '<path d="M5 12h14"/>') + (editing ? t('done') : ''); less.disabled = n < 2; name(less, t(editing ? 'done' : 'remove'));
  more.disabled = full; name(more, full ? t('full', game.max) : t('addp'));
}
less.onclick = () => {
  const i = unused();
  if (editing || i < 0) editing = !editing; else { st.players.splice(i, 1); say(''); }
  build(); (less.disabled ? more : less).focus({ preventScroll: true });
};
more.onclick = () => { st.players.push(newPlayer(st.players)); say(''); build(); hop($('face-' + (st.players.length - 1))); (more.disabled ? less : more).focus({ preventScroll: true }); };

function build() {
  count();
  const tops = [], names = st.players.map((p, i) => {
    const inp = el('input', { id: 'name-' + i, value: p.name, placeholder: t('player', i + 1), autocomplete: 'off', maxLength: 20 });
    inp.setAttribute('aria-label', t('nameOf', i + 1));
    inp.oninput = () => { p.name = inp.value; update(); allRows().forEach(r => $(r.id + '-' + i)?.setAttribute('aria-label', L(r.label) + ', ' + nameOf(i))); };
    const pic = el('button', { type: 'button', className: 'face', id: 'face-' + i, title: t('faceTip'), innerHTML: face(p.a) });
    pic.setAttribute('aria-label', t('faceAria', nameOf(i)));
    pic.onclick = () => { if (dragged) { dragged = false; return; } openRing(pic, p); };
    grab(pic, i);
    const minus = el('button', { type: 'button', className: 'minus', id: 'minus-' + i, hidden: !editing });
    minus.setAttribute('aria-label', t('removeX', nameOf(i))); minus.title = t('removeX', nameOf(i));
    minus.onclick = () => { change(t('gone', nameOf(i)), () => st.players.splice(i, 1)); const next = $('minus-' + Math.min(i, st.players.length - 1)); (next.hidden ? more : next).focus({ preventScroll: true }); };
    tops.push(el('td', {}, el('div', { className: 'head' }, pic, minus)));
    return el('th', { scope: 'col' }, inp);
  });
  $('head').replaceChildren(el('tr', {}, el('td', {}, stepper), ...tops), el('tr', {}, el('th', {}, el('span', { className: 'people', innerHTML: PEOPLE }, t('players'))), ...names));
  $('body').replaceChildren(...game.rows.map(row), ...(game.tie ? [row(game.tie)] : []));
  $('foot').replaceChildren(el('tr', {}, el('th', { scope: 'row' }, t('total')), ...st.players.map((p, i) => el('td', { id: 'total-' + i }))));
  update();
}
function standings() {
  const res = st.players.map((p, i) => ({ i, a: p.a, name: nameOf(i), total: game.rows.reduce((a, r) => a + rowPts(r, p), 0), tie: game.tie ? sum(p.v[game.tie.id]) : 0 }));
  const top = Math.max(...res.map(r => r.total)), any = top > 0, level = res.filter(r => r.total === top), tied = any && level.length > 1;
  const cmp = (a, b) => b.total - a.total || (tied && a.total === top ? b.tie - a.tie : 0);
  const order = [...res].sort(cmp);
  order.forEach((r, k) => r.place = k && !cmp(order[k - 1], r) ? order[k - 1].place : k + 1);
  return { order, any, tied, open: tied && order[1].place === 1 };
}
// delší jméno se zmenší, aby se vešlo do sloupce; při psaní má 16 px, jinak iPhone stránku přiblíží
const pen = document.createElement('canvas').getContext('2d');
const fit = () => document.querySelectorAll('thead input').forEach(n => { pen.font = '650 16px ' + getComputedStyle(n).fontFamily; n.style.fontSize = Math.max(11, Math.min(16, 14.2 * n.clientWidth / pen.measureText(n.value || n.placeholder).width)) + 'px'; });
addEventListener('resize', () => game && fit());
function update() {
  save(); fit();
  const s = standings();
  st.players.forEach((p, i) => allRows().forEach(r => { const v = String(p.v[r.id] || ''); $('o-' + r.id + '-' + i).textContent = r.from ? rowPts(r, p) : v.includes('+') ? '= ' + sum(v) : ''; }));
  document.querySelector('tr.tie')?.toggleAttribute('hidden', !s.tied);
  if (!s.open) asked = false;
  $('foot').hidden = $('live-rank').hidden = !opt.live; $('live').checked = opt.live;
  s.order.forEach(r => { const c = $('total-' + r.i); c.textContent = r.total; c.className = s.any && r.place === 1 ? 'win' : ''; });
  $('live-rank').replaceChildren(...s.order.map(r => { const li = el('li', { className: s.any && r.place === 1 ? 'win' : '', title: r.name }, svgEl(face(r.a)), String(r.total)); li.setAttribute('aria-label', r.name + ', ' + points(r.total)); return li; }));
}
const say = (t, canUndo) => { $('msg').hidden = !t; $('msgtext').textContent = t; $('undo').hidden = !canUndo; };
const change = (t, fn) => { undo = JSON.stringify(st); fn(); say(t, true); build(); };
const newRound = () => { asked = false; change(t('fresh'), () => st.players.forEach(p => p.v = {})); scrollTo(0, 0); };
$('game').addEventListener('input', e => { if (e.target.id !== 'live') say(''); }); // návrat by smazal nově zapsané
$('undo').onclick = () => { st = JSON.parse(undo); say(''); build(); };
$('reset').onclick = newRound;
$('live').onchange = () => { opt.live = $('live').checked; write('nastaveni', opt); update(); };
$('copy').onclick = async () => {
  const b = $('copy'), text = L(game.name) + '\n' + standings().order.map(r => r.place + '. ' + r.name + ' – ' + points(r.total)).join('\n');
  try { await navigator.clipboard.writeText(text); b.textContent = t('copied'); } catch (e) { b.textContent = t('nocopy'); }
  setTimeout(() => b.textContent = t('copy'), 1600);
};
$('eval').onclick = () => {
  const s = standings();
  if (!s.any) return say(t('empty'));
  if (s.open && game.tie && !asked) { asked = true; say(t('tie', L(game.tie.label))); const box = $(game.tie.id + '-' + s.order[0].i); box.scrollIntoView({ block: 'center' }); return; }
  openShow();
};

/* ===== Zvuk: vše syntetizované, bez souborů ===== */
let ac = null, bus = null;
const audio = () => { if (!opt.sound) return null; try { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); bus = ac.createGain(); bus.gain.value = .5; bus.connect(ac.destination); } if (ac.state === 'suspended') ac.resume(); return ac; } catch (e) { return null; } };
function note(f, at, len, vol = .2, type = 'sawtooth') {
  const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(), lp = ac.createBiquadFilter();
  o.type = type; o.frequency.value = f; lp.type = 'lowpass'; lp.frequency.setValueAtTime(700, t); lp.frequency.linearRampToValueAtTime(2600, t + .06);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .025); g.gain.setValueAtTime(vol * .8, t + len * .6); g.gain.linearRampToValueAtTime(0, t + len);
  o.connect(lp).connect(g).connect(bus); o.start(t); o.stop(t + len + .05);
}
function noise(at, len, freq, vol, roll) {
  const t = ac.currentTime + at, n = Math.ceil(ac.sampleRate * len), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) { const s = i / ac.sampleRate; d[i] = (Math.random() * 2 - 1) * (roll ? Math.exp(-(s % .05) * 60) * (.35 + .65 * s / len) : Math.exp(-s * 30)); }
  const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); src.buffer = b; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = .8; g.gain.value = vol; src.connect(f).connect(g).connect(bus); src.start(t);
}
const drum = len => audio() && noise(0, len, 220, 1.6, true);
const crack = place => { if (!audio()) return; noise(0, .18, 1900, .9); noise(.07, .15, 2600, .7); const r = [0, 0, 392, 330, 294, 262][place] || 262; [1, 1.25, 1.5].forEach((m, k) => note(r * m, .1 + k * .09, .45, .16, 'triangle')); };
const fanfare = () => { if (!audio()) return; noise(0, .2, 1900, 1);
  [[392, 0, .16], [392, .18, .16], [392, .36, .16], [523, .54, .5], [466, 1.08, .3], [523, 1.4, .3], [587, 1.72, 1.5]].forEach(([f, t, l]) => { note(f, t, l, .2); note(f / 2, t, l, .13); });
  [349, 466, 698].forEach(f => note(f, 1.72, 1.5, .11)); noise(1.72, .9, 5200, .35); };

/* ===== Konfety ===== */
const fx = $('fx'), g2 = fx.getContext('2d'); let bits = [], raf = 0, last = 0;
const sizeFx = () => { const d = Math.min(devicePixelRatio || 1, 2); fx.width = innerWidth * d; fx.height = innerHeight * d; g2.setTransform(d, 0, 0, d, 0, 0); };
addEventListener('resize', () => { if (!$('show').hidden) sizeFx(); });
function burst(x, y, n, dir, spread, power) {
  if (calm) return;
  const col = ['#f5c65a', '#d9483b', '#8f6bd0', '#3f9c8f', '#fff1c4'];
  for (let i = 0; i < n && bits.length < 420; i++) { const a = dir + (Math.random() - .5) * spread, v = power * (.45 + Math.random() * .75); bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 6, vr: (Math.random() - .5) * 12, s: 5 + Math.random() * 6, c: col[i % 5], k: i % 3 }); }
  if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
}
function tick(now) {
  const dt = Math.min(.04, (now - last) / 1000); last = now; g2.clearRect(0, 0, innerWidth, innerHeight);
  bits = bits.filter(b => b.y < innerHeight + 20);
  for (const b of bits) {
    b.vx *= 1 - 1.3 * dt; b.vy += (420 - b.vy * 1.3) * dt; b.x += (b.vx + Math.sin(b.r) * 25) * dt; b.y += b.vy * dt; b.r += b.vr * dt;
    g2.save(); g2.translate(b.x, b.y); g2.rotate(b.r); g2.scale(1, Math.abs(Math.cos(b.r * 1.3)) + .15); g2.fillStyle = b.c; g2.beginPath();
    if (b.k) g2.rect(-b.s / 2, -b.s / 3, b.s, b.s * .66); else { g2.moveTo(0, -b.s * .7); g2.quadraticCurveTo(b.s, 0, 0, b.s * .7); g2.quadraticCurveTo(-b.s, 0, 0, -b.s * .7); }
    g2.fill(); g2.restore();
  }
  raf = bits.length ? requestAnimationFrame(tick) : 0;
}

/* ===== Vyhlášení: vejce na stupních, každé klepnutí odhalí další místo ===== */
let steps = [], board = false, busy = false, run = 0, back = null;
const later = (ms, fn) => { const id = run; setTimeout(() => id === run && fn(), calm ? 0 : ms); };
function spot(r) {
  const [c, d] = r.place === 1 ? ['#f7cf6e', '#b27a17'] : ['#cfe3da', '#6f9d96'];
  const s = el('div', { className: 'spot k' + Math.min(r.place, 5) }, el('div', { className: 'fig', innerHTML: face(r.a) + egg('b', c, d) + egg('t', c, d) + (r.place === 1 ? cup(...METAL[1], 'cup') : '') }), el('b'), el('span', {}, '\u00a0'));
  r.spot = s; return s;
}
function openShow() {
  run++; $('tags').replaceChildren(); bits = []; busy = false; say('');
  const { order } = standings(), pod = order.filter(r => r.place <= 3), rest = order.filter(r => r.place > 3);
  const line = [...pod.filter((r, k) => k % 2).reverse(), ...pod.filter((r, k) => !(k % 2))];
  $('podium').replaceChildren(...line.map(r => el('div', { className: 'p' + r.place }, spot(r), el('div', { className: 'block', innerHTML: cup(...METAL[r.place]) }, r.place + '.'))));
  $('ground').replaceChildren(...rest.map(spot));
  // Vyhlašují se nejvýš 3 místa a před vítězem musí zůstat neodhalený ještě někdo další, aby nebyl předem jasný.
  steps = [...new Set(pod.map(r => r.place))].reverse().map(p => order.filter(r => r.place === p));
  if (steps.length > 1 && !rest.length) steps.shift();
  if (!$('fly').innerHTML) $('fly').innerHTML = `<svg viewBox="-12 -12 260 140" overflow="visible">${flyer('#d9483b', '#8f2624', '#f3a07f')}</svg>`;
  const first = $('show').hidden; $('show').hidden = false; $('show').classList.remove('done', 'final'); board = false; $('board').replaceChildren(); document.querySelector('.stage').classList.remove('focus'); $('next').disabled = false;
  if (first) { back = document.activeElement; $('page').style.visibility = 'hidden'; document.documentElement.style.overflow = 'hidden'; }
  $('say').textContent = t('who'); label(); sizeFx(); $('next').focus();
}
function label() {
  const left = steps.length; $('next').hidden = board; $('again').hidden = $('tosheet').hidden = $('replay').hidden = !board;
  if (!left) $('next').textContent = t('showBoard');
  if (left) $('next').textContent = left === 1 ? t('showWin') : t(left === 2 ? 'showTwo' : 'show', steps[0][0].place);
}
function reveal() {
  if (busy || !steps.length) return;
  busy = true;
  const who = steps.shift(), place = who[0].place, win = place === 1, m = who.length, stage = document.querySelector('.stage');
  const shake = win ? 2100 : 800, hold = win ? 2300 : 1700;
  $('next').hidden = false; $('next').disabled = true; $('next').textContent = t(win ? 'tense' : 'guess');
  $('say').textContent = win ? t('winnerIs') : t('place', place) + '…';
  // 1. vejce přiletí doprostřed
  stage.classList.add('focus');
  who.forEach((r, k) => {
    const f = r.spot.firstChild, b = f.getBoundingClientRect(), z = Math.min(innerWidth * .62, innerHeight * .38, 380) / b.width / m ** .75;
    r.spot.classList.add('lift'); r.at = [innerWidth / 2 + (k - (m - 1) / 2) * Math.min(innerWidth / m, 460), innerHeight * .42, b.width * z];
    f.style.transform = `translate(${r.at[0] - b.left - b.width / 2}px,${r.at[1] - b.top - b.height / 2}px) scale(${z})`;
  });
  drum(calm ? .1 : (450 + shake) / 1000);
  // 2. třese se
  later(450, () => who.forEach(r => r.spot.classList.add('shake')));
  // 3. praskne a vylíhne se drak
  later(450 + shake, () => {
    who.forEach(r => { r.spot.classList.remove('shake'); r.spot.classList.add('open'); burst(r.at[0], r.at[1], win ? 90 : 45, -Math.PI / 2, 6.2, win ? 620 : 430); });
    // jméno hned pod drakem, kam se všichni dívají
    $('tags').replaceChildren(...who.map(r => { const tag = el('b', {}, r.name), w = Math.min(innerWidth, 460 * m) / m - 20; tag.style.cssText = `left:${r.at[0]}px;top:${r.at[1] + r.at[2] * .52}px;width:${w}px`; pen.font = '800 100px ' + getComputedStyle(document.body).fontFamily; tag.style.fontSize = Math.max(22, Math.min(80, innerHeight * .1, 92 * w / pen.measureText(r.name).width)) + 'px'; return tag; }));
    const small = Math.min(...[...$('tags').children].map(t => parseFloat(t.style.fontSize))); for (const t of $('tags').children) t.style.fontSize = small + 'px';
    $('say').textContent = win ? t('winTop', m) : t('place', place);
    if (win) fanfare(); else crack(place);
  });
  // 4. doletí na své místo a naskočí body
  later(450 + shake + hold, () => {
    stage.classList.remove('focus'); $('tags').replaceChildren();
    if (win) $('say').textContent = t('win', list(who.map(r => r.name)), m);
    who.forEach(r => {
      r.spot.firstChild.style.transform = ''; r.spot.classList.add('home'); r.spot.children[1].textContent = r.name;
      const out = r.spot.children[2], t0 = performance.now(), id = run, pre = place > 3 ? t('place', place) + ', ' : '';
      const count = t => { if (id !== run) return; const k = calm ? 1 : Math.min(1, Math.max(0, (t - t0) / 800)); out.textContent = pre + points(Math.round(r.total * k)); if (k < 1) requestAnimationFrame(count); }; count(t0);
    });
    if (!win) $('say').textContent = t('place', place) + ': ' + list(who.map(r => r.name));
    if (win) { $('show').classList.add('done'); const p = Math.max(620, innerHeight * 1.15), side = () => { burst(0, innerHeight * .8, 50, -1.15, .7, p); burst(innerWidth, innerHeight * .8, 50, -Math.PI + 1.15, .7, p); }; side(); later(800, side); later(1700, side); }
    later(win ? 1200 : 500, () => { who.forEach(r => r.spot.classList.remove('lift')); busy = false; if (!win && steps.length === 1) { busy = true; return later(700, () => { busy = false; reveal(); }); } $('next').disabled = false; label(); $('next').focus(); });
  });
}
// Druhá obrazovka: celé pořadí s body, řádky naskakují postupně
function openBoard() {
  board = true; const { order } = standings(), top = order[0].total;
  $('show').classList.add('final'); $('say').textContent = t('board');
  $('board').replaceChildren(...order.map((r, k) => {
    const bar = el('i'); bar.style.width = r.total / top * 100 + '%';
    const li = el('li', { className: r.place === 1 ? 'win' : '' }, el('em', {}, r.place + '.'), svgEl(face(r.a)), el('b', {}, r.name), el('span', {}, points(r.total), r.total < top ? el('small', {}, '−' + (top - r.total)) : ''), bar);
    li.style.animationDelay = k * .45 + 's'; return li;
  }));
  label(); $('again').focus();
}
function closeShow() { run++; $('tags').replaceChildren(); bits = []; steps = []; busy = false; $('show').hidden = true; $('page').style.visibility = ''; document.documentElement.style.overflow = ''; back?.focus?.({ preventScroll: true }); if (ac) ac.suspend(); }
const soundLabel = () => { $('sound').textContent = t(opt.sound ? 'mute' : 'unmute'); };
$('show').onclick = e => { const b = e.target.closest('button'); if (b && b.id !== 'next') return; if (steps.length || busy) reveal(); else if (b) openBoard(); else burst(e.clientX, e.clientY, 30, -Math.PI / 2, 6, 360); };
$('sound').onclick = () => { opt.sound = !opt.sound; write('nastaveni', opt); soundLabel(); if (!opt.sound) ac?.suspend(); };
$('close').onclick = $('tosheet').onclick = closeShow;
$('replay').onclick = openShow;
$('again').onclick = () => { closeShow(); newRound(); };
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('show').hidden) closeShow(); });

/* ===== Přepínání her ===== */
// games.nck.cz/#wyrmspan, #wyrmspan-rules, #wyrmspan-faq (i games.nck.cz/wyrmspan)
const addr = () => location.hash.slice(1) || location.pathname.split('/').filter(Boolean).at(-1) || '';
const where = () => addr().replace(/-(rules|faq)$/, '');
const view = () => /-(rules|faq)$/.exec(addr())?.[1] || 'score';
function setLang(l) {
  lang = TEXT[l] ? l : 'en'; document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
  document.querySelectorAll('[data-a]').forEach(e => e.setAttribute('aria-label', t(e.dataset.a)));
  const all = Object.keys(TEXT), next = all[(all.indexOf(lang) + 1) % all.length]; $('lang').textContent = TEXT[next].language; $('lang').lang = next; $('lang').onclick = () => { opt.lang = next; write('nastaveni', opt); const y = scrollY; setLang(next); show(); scrollTo(0, y); };
  soundLabel();
}
function show() {
  if (!$('show').hidden) closeShow();
  if ($('ring').open) $('ring').close();
  editing = false;
  if (game) for (const k in game.theme) document.body.style.removeProperty(k);
  const before = game;
  game = GAMES.find(g => g.id === where() || g.old === where()) || null;
  $('list').hidden = !!game; $('game').hidden = $('back').hidden = $('hero').hidden = !game;
  document.body.classList.toggle('themed', !!game); document.body.style.colorScheme = game ? 'dark' : '';
  document.title = game ? t('scoring', L(game.name)) : t('list');
  asked = false; say(''); $('games').innerHTML = game ? '' : GAMES.map(g => `<li><a href="#${g.id}">${g.scene()}<div><h2>${L(g.name)}</h2><p>${L(g.about)}</p></div></a></li>`).join('');
  $('hero').innerHTML = game ? game.scene() : '';
  if (!game) return;
  for (const k in game.theme) document.body.style.setProperty(k, game.theme[k]);
  st = load(game); $('title').textContent = L(game.name); $('help').textContent = L(game.help); showInfo(game, view()); build(); if (before !== game) scrollTo(0, 0);
}
addEventListener('hashchange', show);
setLang(opt.lang || (/^(cs|sk)\b/i.test(navigator.language || '') ? 'cs' : 'en'));
const boot = d => { Object.assign(cache, d?.cache); show(); };
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ cache })); hot?.ready ? hot.ready(boot) : boot(hot?.data);
}
