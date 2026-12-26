// The journey on top of the page: turns scrolling, keys, presses and drags into one number, p, and hands it to the world.
// p = 0 is the whole route and 1 to 5 are the stops: there the page comes to rest. After the last stop the CV slides up
// over the scene like a sheet of paper, p runs on to 6, and scrolling is free.
import { Vector3 } from './three.slim.js';
import { STOPS } from './story.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], LAST = STOPS.length;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), smooth = t => t * t * (3 - 2 * t);
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const root = document.documentElement, journey = $('#journey'), canvas = $('#view'), track = $('#track'), line = $('#line'), stations = $('#stations'), playButton = $('#play'), cv = $('#cv');

/* ---------- build the stops from the story ---------- */
$('#stops').innerHTML = STOPS.map((s, i) => `
  <section class="page stop" data-page="${i + 1}" aria-labelledby="t-${s.id}" tabindex="-1" style="--dot:${s.floor}">
    <p class="dates">${s.dates}</p><h2 id="t-${s.id}">${s.title}</h2><p class="job">${s.role}</p>
    <ul class="facts">${s.facts.map(([title, text], j) => `
      <li><button type="button" aria-expanded="false" aria-controls="m-${s.id}-${j}" data-stop="${i}" data-spot="${j}">${title}<i></i></button><div class="more" id="m-${s.id}-${j}"><p>${text}</p></div></li>`).join('')}
    </ul>${i === LAST - 1 ? '<a class="onward" href="#cv">Read the CV</a>' : ''}
  </section>`).join('');
stations.innerHTML = `${STOPS.map((s, i) => `<li><button type="button" data-go="${i + 1}" style="--dot:${s.floor}"><b>${s.year}</b><span>${s.short}</span></button></li>`).join('')}
  <li id="head" aria-hidden="true"><img src="pictures/khoi.svg" alt="" width="42" height="42"></li>`;
const pages = $$('.page').sort((a, b) => a.dataset.page - b.dataset.page), goButtons = $$('[data-go]'), factButtons = $$('[data-spot]');
const pins = STOPS.flatMap((s, i) => s.facts.map(([title], j) => { const b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1; b.title = title; b.innerHTML = '<i></i>'; b.dataset.stop = i; b.dataset.spot = j; $('#pins').append(b); return b; }));

/* ---------- state ---------- */
let p = 0, speed = 0, target = 0, stop = 0, shownPage = null;   // p follows target; stop is the last place we settled on
let live = -1, zoom = 0, spin = 0, spinSpeed = 0, cheerUntil = 0, playing = false, nextPlay = 0;
let step = 0, screen = 0, W = innerWidth, HGT = innerHeight, still = calm.matches;
let lastScroll = 0, touching = false, expected = 0, below = false, errand = null, opened = 0; // errand: what is left to do when a scroll of our own comes to rest
let world = null, over = false, greet = -1, mark = null; // greet: page that takes the focus when we get there; mark: what the reader is looking at in the CV

const edge = () => LAST * step; // scrolled this far, the CV starts to cover the scene
function ofScroll() {
  if (scrollY >= edge()) return LAST + clamp((scrollY - edge()) / (HGT * .75));
  const raw = Math.max(0, scrollY / step), k = Math.floor(raw); return k + smooth(clamp((raw - k - .06) / .88));
}
function settle() { expected = Math.round(stop * step); lastScroll = 0; below = false; scrollTo(0, expected); } // the scene is fixed, so nobody sees this jump
function go(to, { keepPlaying = false } = {}) {
  to = clamp(Math.round(to), 0, LAST); if (!keepPlaying) play(false);
  if (to !== Math.round(p)) open(-1);
  stop = target = to; settle();
}
// Slide the paper up over whatever is on screen, instead of rushing through the stops in between.
function toCV(place) {
  play(false); open(-1); if (scrollY < edge()) scrollTo(0, Math.ceil(edge()));
  errand = () => {}; lastScroll = performance.now(); below = true;
  place.scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); place.focus({ preventScroll: true });
}
// Change the scene behind the paper, then slide the paper away.
function toStop(k) {
  if (scrollY > edge() + 2) {
    play(false); open(-1); p = target = stop = k; speed = 0; lastScroll = performance.now();
    errand = () => { if (scrollY < edge() + 4) settle(); }; scrollTo({ top: Math.ceil(edge()), behavior: still ? 'auto' : 'smooth' });
  } else go(k);
  greet = k;
}
function note() { const el = $$('#cv h2, #cv h3, #cv p, #cv li').find(q => q.getBoundingClientRect().top > 70); mark = el && { el, top: el.getBoundingClientRect().top }; }
function rest() { // the wheel or the finger has stopped
  lastScroll = 0;
  if (errand) { const job = errand; errand = null; job(); if (!lastScroll && scrollY <= edge()) return; }
  if (scrollY > edge() + 2) {
    below = true; stop = LAST; target = ofScroll(); note(); return;
  }
  const raw = scrollY / step, d = raw - stop;
  go(below || Math.abs(d) < .035 ? raw : d > 0 ? Math.max(stop + 1, Math.round(raw)) : Math.min(stop - 1, Math.round(raw)));
}
function play(on) {
  if (playing === on) return; playing = on; playButton.setAttribute('aria-pressed', on); playButton.setAttribute('aria-label', on ? 'Pause the journey' : 'Play the journey');
  if (on) { nextPlay = performance.now() + 300; if (stop >= LAST) { stop = target = 0; settle(); } }
}
function open(spot) { // -1 closes
  live = spot; const at = Math.round(target) - 1;
  factButtons.concat(pins).forEach(b => { const on = +b.dataset.stop === at && +b.dataset.spot === spot; b.classList.toggle('live', on); if (b.hasAttribute('aria-expanded')) { b.setAttribute('aria-expanded', on); b.nextElementSibling.classList.toggle('open', on); if (on) setTimeout(reveal, still ? 0 : 340, b); } });
}
// On a low screen the card is taller than its room: bring the words that have just opened into it.
function reveal(b) {
  const card = b.closest('.stop'), row = b.parentElement, short = row.offsetTop + row.offsetHeight - card.clientHeight;
  if (b.classList.contains('live') && short > card.scrollTop) card.scrollTo({ top: Math.min(short, row.offsetTop), behavior: still ? 'auto' : 'smooth' });
}
const toggle = b => { play(false); open(live === +b.dataset.spot ? -1 : +b.dataset.spot); };
function showPage(k) {
  if (k === shownPage) return; shownPage = k; root.classList.toggle('start', k === 0);
  pages.forEach((el, i) => { el.classList.toggle('on', i === k); el.inert = i !== k; });
  goButtons.forEach(b => +b.dataset.go === k ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
  if (k >= 0 && k === greet) { greet = -1; pages[k].focus({ preventScroll: true }); }
}

/* ---------- input ---------- */
const off = new AbortController(), on = (el, types, fn, o = {}) => types.split(' ').forEach(type => el.addEventListener(type, fn, { signal: off.signal, ...o }));
let hold = null;
function listen() {
  on(window, 'scroll', () => {
    if (!lastScroll && Math.abs(scrollY - expected) < 2) return;
    lastScroll = performance.now(); expected = -9; if (errand) return;
    play(false); target = ofScroll(); if (scrollY > edge() + 2) below = true;
    if (lastScroll < opened) p = target; // the browser is putting the page back where it was
  }, { passive: true });
  on(window, 'touchstart', () => { touching = true; }, { passive: true });
  on(window, 'touchend touchcancel', () => { touching = false; lastScroll = lastScroll && performance.now(); }, { passive: true });
  on(window, 'keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || scrollY > edge() + 2) return; // the CV scrolls like any page
    const k = e.key, onControl = e.target.closest?.('button, a');
    if (k === 'Escape') { if (live >= 0) { open(-1); e.preventDefault(); } return; }
    const way = { ArrowRight: 1, ArrowDown: 1, PageDown: 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 }[k] ?? (k === ' ' && !onControl ? (e.shiftKey ? -1 : 1) : 0);
    if (!way) return;
    e.preventDefault(); if (stop === LAST && way > 0) toCV(cv); else go(stop + way);
  });
  on(document, 'click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const id = a.hash.slice(1), k = id === 'top' ? 0 : STOPS.findIndex(s => s.id === id) + 1 || -1, place = document.getElementById(id);
    if (k < 0 && !place) return;
    e.preventDefault(); try { history.pushState(null, '', a.hash); } catch { /* not allowed inside some frames */ } if (k >= 0) toStop(k); else toCV(place);
  });
  on(window, 'popstate', () => { opened = performance.now() + 500; expected = -9; errand = null; play(false); }); // Back: the browser scrolls, the scene follows at once
  goButtons.forEach(b => on(b, 'click', () => go(+b.dataset.go)));
  factButtons.concat(pins).forEach(b => on(b, 'click', () => toggle(b)));
  on($('#start'), 'click', () => go(1)); on(playButton, 'click', () => play(!playing));
  on(canvas, 'pointerdown', e => { hold = { x: e.clientX, y: e.clientY, from: spin, moved: false, id: e.pointerId }; });
  on(window, 'pointermove', e => {
    if (!hold || e.pointerId !== hold.id) return; const dx = e.clientX - hold.x;
    if (!hold.moved && Math.abs(dx) > 7) { hold.moved = true; canvas.classList.add('held'); play(false); }
    if (hold.moved) { const s = clamp(hold.from - dx / W * 2.6, -.95, .95); spinSpeed = s - spin; spin = s; }
  });
  on(window, 'pointerup pointercancel', e => {
    if (!hold || e.pointerId !== hold.id) return; const press = !hold.moved && e.type === 'pointerup'; hold = null; canvas.classList.remove('held');
    if (press) pressScene(e.clientX, e.clientY);
  });
  on(window, 'resize', resize); on(calm, 'change', () => { still = calm.matches; });
}

/* ---------- the world ---------- */
const v = new Vector3(), w = new Vector3(), pinAt = [];
function pressScene(x, y) {
  const i = Math.round(p) - 1; if (!world?.built[i] || Math.abs(p - i - 1) > .02) return;
  let best = 74, hit = -1;
  world.built[i].spots.forEach((s, j) => { const [a, b] = world.project(i, v.copy(s.at).setY(s.at.y - 1.2), w), d = Math.hypot(a - x, b - y); if (d < best) { best = d; hit = j; } });
  const st = world.built[i].stand, [a, b] = world.project(i, v.set(st[0], 2.2, st[1]), w); if (Math.hypot(a - x, b - y) < Math.min(best, 46)) { cheerUntil = performance.now() + 1800; return; }
  if (hit >= 0) { play(false); open(live === hit ? -1 : hit); } else if (live >= 0) open(-1);
}

function resize() {
  const was = step, wide = W;
  W = root.clientWidth; HGT = innerHeight; step = track.firstElementChild.offsetHeight; screen = track.lastElementChild.offsetHeight;
  const tall = W / HGT < 1, short = !tall && HGT < 520, card = $('.stop'), left = tall ? 0 : (card.offsetLeft + card.offsetWidth) / W, foot = (line.offsetHeight + 22) / HGT, head = $('#bar').offsetHeight / HGT;
  const intro = pages[0], words = tall ? null : ['h1', '.lead', '.row > :last-child'].map(q => intro.querySelector(q)).filter(el => el.offsetWidth).map(el => [(intro.offsetLeft + el.offsetLeft + el.scrollWidth + 14) / W, (intro.offsetTop + el.offsetTop + el.offsetHeight + 10) / HGT]);
  const introEnd = (intro.offsetTop + intro.offsetHeight) / HGT;
  world?.layout(W, HGT, {
    one: tall ? pages.slice(1).map(el => [0, head + .04, 1, 1 - Math.min(el.offsetHeight / HGT + foot, .6)]) : [left + .015, head + .025, .985, 1 - foot - .015],
    all: tall ? [.03, introEnd + .03, .97, 1 - foot] : [.03, short ? head : .16, .97, 1 - foot - .015], words,
    end: [.05, head, .95, tall ? .56 : .66],
  });
  if (was && (was !== step || wide !== W)) { // a phone that hides its address bar changes neither, so nothing moves there
    if (!below) settle(); else if (mark) scrollBy(0, mark.el.getBoundingClientRect().top - mark.top);
  }
  drawn = ''; if (world?.built[0]) draw(0);
}

function draw(dt) {
  const at = Math.round(p), settled = at > 0 && at <= LAST && Math.abs(p - at) < .03;
  const color = world.frame({ p, back: speed < -.02, t: clock, dt, live: settled ? live : -1, zoom, spin, cheer: performance.now() < cheerUntil || (p > LAST + .4 && !still) });
  if (color) root.style.setProperty('--floor', `#${color.getHexString()}`);
  pins.forEach((b, n) => {
    const i = +b.dataset.stop, j = +b.dataset.spot, s = world.built[i]?.spots[j], show = settled && at - 1 === i && !!s; if (show !== !!pinAt[n]) { pinAt[n] = show; b.classList.toggle('on', show); }
    if (show) { const [x, y] = world.project(i, s.at, v); b.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; }
  });
}

let last = 0, slow = 0, frames = 0, clock = 1.3, drawn = '', away = false;
function tick(now) {
  if (over) return; requestAnimationFrame(tick);
  const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; if (document.hidden) return;
  if (!still) clock += dt;
  if (lastScroll && !touching && now - lastScroll > 170) rest();

  // the paper: once it covers the scene there is nothing to draw
  const top = edge() + screen - scrollY, hide = top < -40; root.classList.toggle('reading', top < 60);
  if (hide !== away) { away = hide; journey.classList.toggle('away', hide); journey.inert = hide; }
  if (away) { if (!errand) { p = target = LAST + 1; speed = 0; showPage(-1); } return; }

  if (playing && now > nextPlay && Math.abs(p - target) < .002) {
    const facts = STOPS[stop - 1]?.facts.length || 0;
    if (facts && live < facts - 1) { open(live + 1); nextPlay = now + (world?.built[stop - 1]?.spots[live].act ? 4200 : 2600); } else if (stop >= LAST) { play(false); open(-1); } else { go(stop + 1, { keepPlaying: true }); nextPlay = now + 1500; }
  }

  // follow the target: quick for long ways, never faster than the eye
  const gap = target - p, far = Math.abs(gap);
  if (still) p = target = Math.round(target);
  else { const fast = target > LAST && p > LAST - .5 ? 1.8 : Math.max(.44, far / 2.6), want = Math.sign(gap) * Math.min(fast, far * 3.2 + .02); speed += (want - speed) * Math.min(1, dt * 7); p = far < .0015 ? (speed = 0, target) : clamp(p + speed * dt, 0, LAST + 1); }
  const near = Math.round(p), at = near <= LAST && Math.abs(p - near) < .16 ? near : -1; showPage(at);
  if (at < 0 && live >= 0 && !playing) open(-1);
  const settled = at > 0 && Math.abs(p - at) < .03;

  zoom += ((live >= 0 && settled ? 1 : 0) - zoom) * (still ? 1 : Math.min(1, dt * 5)); if (zoom < .001) zoom = 0;
  if (!hold) { spin += spinSpeed; spinSpeed *= .9; if (Math.abs(p - near) > .02 || at === 0) spin += (0 - spin) * Math.min(1, dt * 4); spin = clamp(spin, -.95, .95); }
  const u = clamp(p, 1, LAST) - 1; $('#head').style.transform = `translateX(${(stations.clientWidth * (u + .5) / LAST).toFixed(1)}px)`;

  if (!world?.built[0]) return;
  if (still) { const now = [p, live, spin, world.built.length, settled].join(); if (now === drawn) return; drawn = now; } // nothing moves, so draw only on a change
  draw(still ? 1 : dt);

  // drop the resolution on a slow machine
  if (++frames > 20 && frames < 400) { slow = slow * .95 + dt * 1000 * .05; if (frames % 60 === 0 && slow > 27) { const r = world.stage.renderer, n = Math.max(1, r.getPixelRatio() * .75); if (n < r.getPixelRatio()) { r.setPixelRatio(n); world.stage.keepRatio = n; } } }
}

// No 3D here: the page becomes a name, a picture of the route and the CV.
function flat(why) {
  console.warn('No 3D here:', why); over = true; off.abort(); const y = cv.getBoundingClientRect().top;
  root.classList.remove('three', 'start', 'reading'); root.style.removeProperty('--floor'); journey.inert = false; journey.classList.remove('away'); pages.forEach(el => { el.inert = false; });
  if (y < innerHeight) scrollBy(0, cv.getBoundingClientRect().top - y);
}

async function begin() {
  resize(); const named = STOPS.findIndex(s => `#${s.id}` === location.hash) + 1;
  if (named) { stop = named; settle(); } p = target = named || ofScroll(); stop = Math.min(LAST, Math.round(p)); below = scrollY > edge() + 2; opened = performance.now() + 1200;
  listen(); showPage(Math.abs(p - stop) < .16 ? stop : -1); requestAnimationFrame(tick);
  const late = new Promise(r => setTimeout(r, 1800)), fonts = Promise.all([document.fonts.load('800 40px Archivo', 'Trường Đinh Thiện Lý'), document.fonts.load('900 40px Archivo', '2013')]).catch(() => {}); // signs in the scene are painted with the page's font
  try { const { makeWorld } = await import('./world.js'); await Promise.race([late, fonts]); world = makeWorld(canvas); } catch (e) { return flat(e.message); }
  const first = clamp(Math.round(p), 1, LAST) - 1; world.build(first); if (first) world.build(0); resize(); canvas.classList.add('ready');
  for (const i of STOPS.keys()) if (!world.built[i]) { await new Promise(r => setTimeout(r, 90)); world.build(i); }
  drawn = ''; if (below) note(); root.dataset.ready = 'yes';
}
if (root.classList.contains('three')) begin();
