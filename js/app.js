/* app.js: the home page, the drawing screen and what is remembered on this device. */
(function () {
  const $ = id => document.getElementById(id), KEY = 'sketchpad_v1';
  let mem = { done: {}, at: {} };
  try { mem = Object.assign(mem, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) {} };
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let sheet = null, step = 0, kind = '', lock = null, photo = null, cameFrom = null;

  // ---------- home ----------
  function card(it, type) {
    const b = document.createElement('button'); b.className = 'card';
    const n = mem.done[it.id];
    b.innerHTML = `<img src="thumbs/${it.id}.jpg" alt="" width="800" height="600" loading="lazy"><b>${it.name}</b>` +
      (type === 'p' ? `<span class="pencils" role="img" aria-label="${['Easy', 'Medium', 'Tricky'][it.level - 1]}">${[1, 2, 3].map(i => `<i class="${i <= it.level ? 'on' : ''}"></i>`).join('')}</span>` : `<span>${it.blurb}</span>`) +
      (n ? `<span class="done">${type === 'p' ? 'Drawn' + (n > 1 ? ' ' + n + ' times' : '') : 'Learnt'}</span>` : '');
    b.onclick = () => { location.hash = `/${type}/${it.id}`; };
    return b;
  }
  function home() {
    if (sheet) sheet.stop(); sheet = null; sleepOk(); document.body.classList.remove('big');
    $('draw').hidden = true; $('home').hidden = false; document.title = 'Sketchpad';
    $('pics').replaceChildren(...[...PICTURES].sort((a, b) => a.level - b.level).map(p => card(p, 'p')));
    $('tricks').replaceChildren(...LESSONS.map(p => card(p, 'l')));
  }

  // ---------- drawing screen ----------
  function open(type, id) {
    kind = type;
    $('home').hidden = true; $('draw').hidden = false; scrollTo(0, 0);
    if (sheet) sheet.stop();
    if (type === 'photo') { sheet = new PhotoSheet($('cv'), photo); step = 0; }
    else { const it = (type === 'p' ? PICTURES : LESSONS).find(x => x.id === id); if (!it) { location.hash = ''; return; } sheet = new Pencil.Sheet($('cv'), it); step = Math.min(mem.at[id] || 0, it.steps.length - 1); }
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
    const x = $('d-extra'); x.replaceChildren();
    if (end) {
      sheet.finished();
      $('d-count').textContent = 'All done'; $('d-title').textContent = kind === 'l' ? 'Trick learnt!' : 'You did it!';
      $('d-say').textContent = kind === 'l' ? 'Try this trick in your next picture.' : 'Hold your drawing up next to the screen. Which part of yours do you like best?';
      $('d-tip').textContent = kind === 'l' ? '' : 'Now make it your own. Can you add a background, or change something?';
      if (kind === 'l') { const use = PICTURES.filter(p => p.uses.includes(P.id)); if (use.length) chips(x, 'Pictures that use it', use, 'p'); }
    } else {
      $('d-count').textContent = `Step ${step + 1} of ${n}`; $('d-title').textContent = s.t; $('d-say').textContent = s.s; $('d-tip').textContent = s.tip || '';
      sheet.show(step, !calm.matches);
      if (kind === 'p' && step === 0) chips(x, 'Tricks this picture uses', P.uses.map(u => LESSONS.find(l => l.id === u)), 'l');
      if (cameFrom && kind === 'l') { const b = document.createElement('button'); b.className = 'chip'; b.textContent = 'Back to my picture'; const to = cameFrom; b.onclick = () => { location.hash = to; }; x.append(b); }
    }
    document.querySelector('.words').scrollTop = 0;
    $('cv').setAttribute('aria-label', `${P.name}: ${end ? 'finished drawing' : s.t}`);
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
