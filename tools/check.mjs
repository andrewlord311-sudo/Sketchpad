// Walks the whole app in WebKit (iPad engine). node tools/check.mjs <outDir> [photo.jpg ...]
import { createRequire } from 'module'; import path from 'path';
const require = createRequire(process.env.HOME + '/Projects/family-reel/package.json'); const { webkit } = require('playwright');
// add --felt to run only the felt pen part
const only = process.argv.includes('--felt'), [out, ...photos] = process.argv.slice(2).filter(a => a !== '--felt'), url = process.env.SKETCHPAD_URL || 'file://' + path.resolve(new URL('../index.html', import.meta.url).pathname);
const b = await webkit.launch(); let bad = 0; const fail = m => { bad++; console.log('FAIL', m); };
const SIZES = { ipad: [1180, 820], ipadTall: [820, 1180], phone: [390, 844], phoneWide: [844, 390], mac: [1440, 900] };
const mk = async (s, touch = true) => { const c = await b.newContext({ viewport: { width: s[0], height: s[1] }, deviceScaleFactor: 1, reducedMotion: 'reduce', hasTouch: touch }); const p = await c.newPage(); p.on('pageerror', e => fail(e.message)); p.on('console', m => m.type() === 'error' && fail(m.text())); await p.goto(url); return p; };
// 1. every step of everything fits at every size
if (!only) await Promise.all(Object.entries(SIZES).map(async ([name, s]) => {
  const p = await mk(s); await p.screenshot({ path: `${out}/home-${name}.png` });
  if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)) fail(name + ' home scrolls sideways');
  if (await p.evaluate(() => [...document.images].some(i => i.complete && !i.naturalWidth))) fail(name + ' missing thumbnail');
  const list = await p.evaluate(() => [...PICTURES.map(x => ['p', x.id, x.steps.length]), ...LESSONS.map(x => ['l', x.id, x.steps.length])]);
  for (const [t, id, n] of list) {
    if (name !== 'ipad' && !['fox', 'castle', 'triceratops', 'sizes'].includes(id)) continue;
    await p.evaluate(h => { location.hash = h; }, `/${t}/${id}`); await p.waitForFunction(id => document.querySelector('#dots .now') && location.hash.endsWith(id), id);
    for (let i = 0; i <= n; i++) {
      const r = await p.evaluate(() => { const w = document.querySelector('.words'), k = document.querySelector('#next').getBoundingClientRect(), c = document.querySelector('#cv').getBoundingClientRect(); return { cut: w.scrollHeight - w.clientHeight, off: k.bottom > innerHeight + 1 || k.right > innerWidth + 1, side: document.documentElement.scrollWidth > innerWidth, w: Math.round(c.width) }; });
      if (r.off || r.side) fail(`${name} ${id} step ${i + 1}: button or page off screen`);
      if (r.cut > 2) console.log(`note: ${name} ${id} step ${i + 1}: words scroll by ${r.cut}px`);
      if (id === 'fox' && (i === 6 || i === n)) await p.screenshot({ path: `${out}/fox-${name}-${i}.png` });
      await p.click('#next');
    }
    await p.waitForFunction(() => !document.querySelector('#home').hidden);
  }
  if (name === 'ipad') { const d = await p.evaluate(() => document.querySelectorAll('.card .done').length); if (d !== list.length) fail(`only ${d} of ${list.length} marked done`); await p.reload(); if (await p.evaluate(() => document.querySelectorAll('.card .done').length) !== d) fail('progress lost on reload'); }
}));
// 1b. felt pens: every picture, every step; colours change; switching mid-picture keeps the place
await Promise.all([['ipad', 0], ['ipadTall', 1], ['phone', 2], ['phoneWide', 3]].map(async ([name, part]) => {
  const p = await mk(SIZES[name]); await p.click('#home-switch button >> nth=1'); await p.screenshot({ path: `${out}/felt-home-${name}.png` });
  if (await p.evaluate(async () => { await Promise.all([...document.images].map(i => { i.loading = 'eager'; return i.decode().catch(() => 0); })); return [...document.images].some(i => !i.naturalWidth); })) fail(name + ' missing felt thumbnail');
  const ids = await p.evaluate(() => PICTURES.map(x => x.id));
  for (const id of ids.filter((_, i) => i % 4 === part).concat(name === 'ipad' ? [] : ['fox'])) {
    await p.evaluate(id => { location.hash = '/p/' + id; }, id); await p.waitForFunction(id => location.hash === '#/p/' + id && document.querySelector('#d-count').textContent.startsWith('Step'), id);
    const n = await p.evaluate(() => document.querySelectorAll('#dots button').length);
    for (let i = 0; i <= n; i++) {
      const r = await p.evaluate(() => { const w = document.querySelector('.words'), k = document.querySelector('#next').getBoundingClientRect(); return { cut: w.scrollHeight - w.clientHeight, off: k.bottom > innerHeight + 1 || k.right > innerWidth + 1 || document.documentElement.scrollWidth > innerWidth, pens: !!document.querySelector('#d-pens .pens'), re: !!document.querySelector('#recolour') }; });
      if (r.off) fail(`felt ${name} ${id} step ${i + 1} off screen`); if (r.cut > 2) console.log(`note: felt ${name} ${id} step ${i + 1}: words scroll by ${r.cut}px`);
      if (i === n - 1 && !(r.pens && r.re)) fail(`felt ${id}: no pens or colour button`);
      if (i === n - 4) await p.screenshot({ path: `${out}/felt-${name}-${id}.png` });
      await p.click('#next');
    }
    await p.waitForFunction(() => !document.querySelector('#home').hidden);
  }
}));
{ const p = await mk(SIZES.ipad), sum = () => p.evaluate(() => { const v = document.querySelector('#cv'), d = v.getContext('2d').getImageData(0, 0, v.width, v.height).data; let a = 0; for (let i = 0; i < d.length; i += 64) a += d[i] * 3 + d[i + 2]; return a; });
  await p.click('text=Cupcake'); await p.click('#dots button >> nth=5'); await p.click('#d-extra .switch button >> nth=1'); if (!(await p.textContent('#d-title')).startsWith('Get your pens')) fail('switch to felt lost the place');
  await p.click('#next'); const a = await sum(); await p.click('#recolour'); if (a === await sum()) fail('colours did not change'); if (await p.textContent('#d-title') !== 'Icing') fail('recolour lost the place'); }
{ const p = await mk(SIZES.ipad); if (await p.evaluate(() => document.querySelectorAll('#pics h3').length !== 5 || document.querySelectorAll('#pics .card').length !== PICTURES.length)) fail('home groups wrong');
  await p.screenshot({ path: `${out}/home-groups.png`, fullPage: true });
  await p.click('text=Bunny face'); for (let i = 0; i < 4; i++) await p.click('#next'); await p.click('#colour-it'); if (!(await p.textContent('#d-title')).startsWith('Get your pens')) fail('colour-it goes to the wrong step'); }
// 2. trick detour, resume, toggles, photos
if (only) { await b.close(); console.log(bad ? bad + ' problems' : 'FELT OK'); process.exit(bad ? 1 : 0); }
const p = await mk(SIZES.ipad);
await p.click('text=Rose'); await p.click('.chip >> nth=0'); await p.waitForFunction(() => location.hash.startsWith('#/l/')); await p.click('text=Back to my picture'); await p.waitForFunction(() => location.hash === '#/p/rose');
await p.click('#next'); await p.click('#next'); await p.click('#back-home'); await p.click('text=Rose');
if (!(await p.textContent('#d-count')).startsWith('Step 3')) fail('did not resume at step 3');
await p.click('#dots button >> nth=1'); for (const t of ['#guides', '#grid', '#big']) await p.click(t); await p.screenshot({ path: `${out}/big.png` }); await p.click('#big'); await p.click('#back-home');
for (const f of photos) {
  await p.setInputFiles('.photo-in >> nth=1', f); await p.waitForFunction(() => location.hash === '#/photo' && document.querySelector('#d-count').textContent.startsWith('Step 1'));
  for (let i = 0; i < 6; i++) { await p.locator('.paper').screenshot({ path: `${out}/photo-${path.basename(f, '.jpg')}-${i}.png` }); await p.click('#next'); }
  await p.click('#next'); await p.waitForFunction(() => !document.querySelector('#home').hidden);
  await p.click('#home-switch button >> nth=1'); await p.setInputFiles('.photo-in >> nth=1', f); await p.waitForFunction(() => location.hash === '#/photo' && document.querySelector('#d-count').textContent === 'Step 1 of 7');
  for (let i = 0; i < 7; i++) { if (i > 2) await p.screenshot({ path: `${out}/pfelt-${path.basename(f, '.jpg')}-${i}.png` }); await p.click('#next'); }
  await p.click('#next'); await p.waitForFunction(() => !document.querySelector('#home').hidden); await p.click('#home-switch button >> nth=0');
}
// 3. the drawing animation really plays, and heavy steps start quickly
{ const c = await b.newContext({ viewport: { width: 1180, height: 820 }, deviceScaleFactor: 2 }), q = await c.newPage(); q.on('pageerror', e => fail(e.message)); await q.goto(url + '#/p/guinea-pig');
  const ink = () => q.evaluate(() => { const v = document.querySelector('#cv'), d = v.getContext('2d').getImageData(0, 0, v.width, v.height).data; let n = 0; for (let i = 0; i < d.length; i += 16) if (d[i] < 150) n++; return n; });
  await q.waitForTimeout(1200); await q.click('#dots button >> nth=5'); await q.waitForTimeout(500); const a = await ink(); await q.waitForTimeout(6000); const z = await ink(); console.log('animation ink', a, '->', z); if (!(z > a * 1.2)) fail('animation did not draw');
  const ms = await q.evaluate(() => { const out = {}; for (const p of PICTURES) { const s = new Pencil.Sheet(document.createElement('canvas'), p, { px: 1600 }), t = performance.now(); s.show(p.steps.length - 1, false); out[p.id] = Math.round(performance.now() - t); } return out; }); console.log('whole picture from cold, ms', JSON.stringify(ms)); }
await b.close(); console.log(bad ? bad + ' problems' : 'ALL OK'); process.exit(bad ? 1 : 0);
