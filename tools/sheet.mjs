// Contact sheets of every step, drawn in WebKit (the iPad's engine).
// node tools/sheet.mjs <outDir> [id id ...]     add --thumbs to rewrite thumbs/
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path';
const require = createRequire(process.env.HOME + '/Projects/family-reel/package.json');
const { webkit } = require('playwright');
const args = process.argv.slice(2), thumbs = args.includes('--thumbs'), [out, ...ids] = args.filter(a => a !== '--thumbs');
const root = path.resolve(new URL('..', import.meta.url).pathname); fs.mkdirSync(out, { recursive: true });
const b = await webkit.launch(), p = await b.newPage({ viewport: { width: 1640, height: 1000 } });
p.on('pageerror', e => console.log('ERROR', e.message));
await p.setContent('<body style="margin:0;background:#888"></body>');
for (const f of fs.readdirSync(root + '/js').filter(f => /^(pencil|pictures|lessons)/.test(f)).sort((a, b) => (b === 'pencil.js') - (a === 'pencil.js') || a.localeCompare(b))) await p.addScriptTag({ path: root + '/js/' + f });
const all = await p.evaluate(() => [...PICTURES, ...LESSONS].map(x => x.id));
for (const id of ids.length ? ids : all) {
  const t = Date.now();
  const thumb = await p.evaluate(id => {
    document.body.innerHTML = ''; const pic = [...PICTURES, ...LESSONS].find(x => x.id === id), mk = px => { const c = document.createElement('canvas'); c.style.cssText = 'width:400px;margin:4px;display:inline-block'; document.body.append(c); return new Pencil.Sheet(c, pic, { px }); };
    pic.steps.forEach((_, i) => mk(800).show(i, false)); const s = mk(800); s.finished(); return s.cv.toDataURL('image/jpeg', .82);
  }, id);
  await p.screenshot({ path: `${out}/${id}.png`, fullPage: true });
  if (thumbs) fs.writeFileSync(`${root}/thumbs/${id}.jpg`, Buffer.from(thumb.split(',')[1], 'base64'));
  console.log(id, Date.now() - t + 'ms');
}
await b.close();
