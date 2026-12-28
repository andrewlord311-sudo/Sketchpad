/* app.js: the home page, the drawing screen and what is remembered on this device. */
(function () {
  const $ = id => document.getElementById(id), KEY = 'sketchpad_v1';
  let mem = { done: {}, at: {}, pen: 'pencil', pal: {} };
  try { mem = Object.assign(mem, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) {} };
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let sheet = null, step = 0, kind = '', lock = null, photo = null, cameFrom = null;

  // ---------- home ----------
  const ICON = { pencil: '<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M4 22l2-7L18 3l5 5L11 20z" fill="#f2c14e" stroke="#2b2d33" stroke-width="1.8" stroke-linejoin="round"/><path d="M4 22l1-3.6L7.6 21z" fill="#2b2d33"/></svg>', felt: '<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M8 20l-2-2L17 7l2 2z M17 7l3-4 3 3-4 3z" fill="#ee5a9b" stroke="#2b2d33" stroke-width="1.8" stroke-linejoin="round"/><path d="M3 23l3-5 2 2z" fill="#2b2d33"/></svg>' };
  // the Pencil / Felt pens choice, used on the home page and inside a drawing
  function penSwitch(after) {
    return [['pencil', 'Pencil'], ['felt', 'Felt pens']].map(([k, name]) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = ICON[k] + name; b.setAttribute('aria-pressed', String(mem.pen === k)); b.onclick = () => { if (mem.pen === k) return; mem.pen = k; save(); after(); }; return b; });
  }
  function card(it, type) {
    const b = document.createElement('button'); b.className = 'card';
    const n = mem.done[it.id];
    b.innerHTML = `<img src="thumbs/${it.id}${type === 'p' && mem.pen === 'felt' ? '-felt' : ''}.jpg" alt="" width="800" height="600" loading="lazy"><b>${it.name}</b>` +
      (type === 'p' ? `<span class="pencils" role="img" aria-label="${['Easy', 'Medium', 'Tricky'][it.level - 1]}">${[1, 2, 3].map(i => `<i class="${i <= it.level ? 'on' : ''}"></i>`).join('')}</span>` : `<span>${it.blurb}</span>`) +
      (n ? `<span class="done">${type === 'p' ? 'Drawn' + (n > 1 ? ' ' + n + ' times' : '') : 'Learnt'}</span>` : '');
    b.onclick = () => { location.hash = `/${type}/${it.id}`; };
    return b;
  }
  function home() {
    if (sheet) sheet.stop(); sheet = null; sleepOk(); document.body.classList.remove('big');
    $('draw').hidden = true; $('home').hidden = false; document.title = 'Sketchpad';
    $('kit').textContent = mem.pen === 'felt' ? 'Get some paper, a pencil, a rubber and your felt pens. What shall we draw?' : 'Get some paper, a pencil and a rubber. What shall we draw?';
    $('home-switch').replaceChildren(...penSwitch(home));
    $('pics').replaceChildren(...[['Nice and easy', 'Four quick steps, and nothing to rub out.', p => p.level === 1 && !p.group], ['Magic and wizards', 'Easy ones too. Four steps each.', p => p.group === 'magic'], ['Dinosaurs', 'Big, simple shapes. Four steps each.', p => p.group === 'dino'], ['A bit harder', 'More steps, and some shading or colouring tricks.', p => p.level === 2], ['Tricky', 'For when you want a real challenge.', p => p.level === 3]].flatMap(([name, about, fits]) => {
      const h = document.createElement('h3'), d = document.createElement('div'); h.append(name + ' '); const s = document.createElement('span'); s.textContent = about; h.append(s);
      d.className = 'cards'; d.append(...PICTURES.filter(fits).map(p => card(p, 'p'))); return [h, d];
    }));
    $('tricks').replaceChildren(...LESSONS.map(p => card(p, 'l')));
  }

  // ---------- drawing screen ----------
  function open(type, id, at) {
    kind = type;
    $('home').hidden = true; $('draw').hidden = false; scrollTo(0, 0);
    if (sheet) sheet.stop();
    if (type === 'photo') { sheet = new PhotoSheet($('cv'), photo, mem.pen === 'felt'); step = at || 0; }
    else {
      let it = (type === 'p' ? PICTURES : LESSONS).find(x => x.id === id); if (!it) { location.hash = ''; return; }
      if (type === 'p' && mem.pen === 'felt') it = feltVersion(it, mem.pal[id]);
      sheet = new Pencil.Sheet($('cv'), it); step = Math.min(at === undefined ? mem.at[id] || 0 : at, it.steps.length - (at === undefined ? 1 : 0));
    }
    $('peek').hidden = type !== 'photo'; $('d-name').textContent = sheet.pic.name; document.title = sheet.pic.name + ' · Sketchpad';
    press('grid', sheet.grid); press('guides', true); press('peek', false); press('big', document.body.classList.contains('big'));
    $('dots').replaceChildren(...sheet.pic.steps.map((s, i) => { const b = document.createElement('button'); b.setAttribute('aria-label', `Step ${i + 1}: ${s.t}`); b.onclick = () => go(i); return b; }));
    stayAwake(); go(step);
  }
  const press = (id, on) => $(id).setAttribute('aria-pressed', String(!!on));
  function go(i) {
    const P = sheet.pic, n = P.steps.length; step = Math.max(0, Math.min(n, i));
    const end = step === n, s = P.steps[step];
    if (kind !== 'photo') { mem.at[P.id] = end ? 0 : step; save(); }
    [...$('dots').children].forEach((d, k) => { d.className = k < step ? 'past' : k === step ? 'now' : ''; });
    $('prev').disabled = step === 0; $('next').textContent = end ? (kind === 'l' ? 'I tried it!' : 'I drew it!') : step === n - 1 ? 'Finish' : 'Next step';
    $('again').disabled = end; $('guides').disabled = end || !sheet.hasGuides(step);
    const x = $('d-extra'); x.replaceChildren(); showPens(end ? null : s);
    if (end) {
      sheet.finished();
      $('d-count').textContent = 'All done'; $('d-title').textContent = kind === 'l' ? 'Trick learnt!' : 'You did it!';
      $('d-say').textContent = kind === 'l' ? 'Try this trick in your next picture.' : 'Hold your drawing up next to the screen. Which part of yours do you like best?';
      $('d-tip').textContent = kind === 'l' ? '' : 'Now make it your own. Can you add a background, or change something?';
      if (kind === 'l') { const pens = P.id === 'felt', use = pens ? PICTURES.filter(p => p.level === 1).slice(0, 4) : PICTURES.filter(p => p.uses.includes(P.id)).sort((a, b) => a.level - b.level).slice(0, 5); if (pens) { mem.pen = 'felt'; save(); } if (use.length) chips(x, 'Pictures that use it', use, 'p'); }
      // the easy pictures have no pencil shading, so they can go straight on to colour
      if (kind === 'p' && P.felt) { const b = document.createElement('button'); b.className = 'chip'; b.id = 'colour-it'; b.textContent = 'Colour it with felt pens'; b.onclick = () => { mem.pen = 'felt'; save(); open('p', P.id, n); }; x.append(b); }
    } else {
      $('d-count').textContent = `Step ${step + 1} of ${n}`; $('d-title').textContent = s.t; $('d-say').textContent = s.s; $('d-tip').textContent = s.tip || '';
      sheet.show(step, !calm.matches);
      if (kind !== 'l' && (step === 0 || step === fork())) finishWith(x);
      if (kind === 'p' && step === 0) chips(x, 'Tricks this picture uses', P.uses.map(u => LESSONS.find(l => l.id === u)), 'l');
      if (cameFrom && kind === 'l') { const b = document.createElement('button'); b.className = 'chip'; b.textContent = 'Back to my picture'; const to = cameFrom; b.onclick = () => { location.hash = to; }; x.append(b); }
    }
    if (kind === 'p' && P.palettes && step >= P.from) { const b = document.createElement('button'); b.className = 'chip'; b.id = 'recolour'; b.textContent = 'Try different colours'; b.onclick = () => { mem.pal[P.id] = ((mem.pal[P.id] || 0) + 1) % P.palettes; save(); open('p', P.id, step); }; x.append(b); }
    document.querySelector('.words').scrollTop = 0;
    $('cv').setAttribute('aria-label', `${P.name}: ${end ? 'finished drawing' : s.t}`);
  }
  // the step where pencil and felt pens part ways
  const fork = () => sheet.pic.from || (kind === 'p' ? feltVersion(sheet.pic).from : 3);
  function finishWith(x) {
    const p = document.createElement('p'), d = document.createElement('div'); p.textContent = 'Finish it with'; d.className = 'switch';
    const id = sheet.pic.id; d.append(...penSwitch(() => open(kind, id, step))); x.append(p, d);
  }
  function showPens(s) {
    const x = $('d-pens'); x.replaceChildren(); if (!s || !s.pens) return;
    if (s.pen) { const d = document.createElement('div'); d.className = 'nib'; d.innerHTML = (s.pen === 'broad' ? '<svg viewBox="0 0 74 26" aria-hidden="true"><rect x="1" y="3" width="42" height="20" rx="4" fill="#2b2d33"/><path d="M43 6h12v14H43z" fill="#77808c"/><path d="M55 7h11l7 4v9H55z" fill="#1c63c4"/></svg>' : '<svg viewBox="0 0 74 26" aria-hidden="true"><rect x="1" y="3" width="42" height="20" rx="4" fill="#2b2d33"/><path d="M43 6l14 4v6l-14 4z" fill="#77808c"/><path d="M57 11h15v4H57z" fill="#1c63c4"/></svg>') + (s.pen === 'broad' ? 'Broad end' : 'Narrow end'); x.append(d); }
    const u = document.createElement('ul'); u.className = 'pens'; u.append(...s.pens.map(n => { const i = document.createElement('li'); i.innerHTML = `<i style="background:${PENS[n]}"></i>${n}`; return i; })); x.append(u);
  }
  function chips(x, label, list, type) {
    const p = document.createElement('p'), d = document.createElement('div'); p.textContent = label; d.className = 'chips';
    d.append(...list.map(it => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = it.name; b.onclick = () => { cameFrom = type === 'l' ? location.hash : null; location.hash = `/${type}/${it.id}`; }; return b; }));
    x.append(p, d);
  }

  $('next').onclick = () => {
    if (step < sheet.pic.steps.length) return go(step + 1);
    if (kind !== 'photo') { mem.done[sheet.pic.id] = (mem.done[sheet.pic.id] || 0) + 1; save(); }
    const to = kind === 'l' && cameFrom; cameFrom = null; location.hash = to || '';
  };
  $('prev').onclick = () => go(step - 1);
  $('back-home').onclick = () => { cameFrom = null; location.hash = ''; };
  $('again').onclick = () => sheet.show(step, true);
  const redraw = () => { sheet.stop(); step === sheet.pic.steps.length ? sheet.finished() : sheet.show(step, false); };
  const toggle = (id, prop) => { $(id).onclick = () => { sheet[prop] = !sheet[prop]; press(id, sheet[prop]); redraw(); }; };
  toggle('guides', 'showGuides'); toggle('grid', 'grid'); toggle('peek', 'peek');
  $('big').onclick = () => { press('big', document.body.classList.toggle('big')); };
  addEventListener('keydown', e => { if (!sheet) return; if (e.key === 'ArrowRight' && step < sheet.pic.steps.length) go(step + 1); if (e.key === 'ArrowLeft') go(step - 1); });
  let was = 0; new ResizeObserver(() => { const w = $('cv').clientWidth; if (!sheet || !w || w === was) return; was = w; sheet.resize(); redraw(); }).observe($('cv'));

  // ---------- photos ----------
  document.querySelectorAll('.photo-in').forEach(inp => inp.onchange = () => {
    const f = inp.files[0]; if (!f) return; $('photo-err').textContent = '';
    const url = URL.createObjectURL(f), im = new Image();
    im.onload = () => { photo = im; if (location.hash === '#/photo') open('photo'); else location.hash = '/photo'; URL.revokeObjectURL(url); };
    im.onerror = () => { URL.revokeObjectURL(url); $('photo-err').textContent = 'That picture would not open. Try a different one.'; };
    im.src = url; inp.value = '';
  });

  // ---------- keep the screen on while drawing ----------
  async function stayAwake() { try { if (!lock && navigator.wakeLock) { lock = await navigator.wakeLock.request('screen'); lock.onrelease = () => { lock = null; }; if (!sheet) sleepOk(); } } catch (e) {} }
  function sleepOk() { if (lock) { lock.release(); lock = null; } }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && sheet) stayAwake(); });

  function route() {
    const [, type, id] = location.hash.replace('#', '').split('/');
    if (type === 'p' || type === 'l') open(type, id); else if (type === 'photo' && photo) open('photo'); else home();
  }
  addEventListener('hashchange', route); route();
})();
