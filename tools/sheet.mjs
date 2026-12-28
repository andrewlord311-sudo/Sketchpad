// Contact sheets of every step, drawn in WebKit (the iPad's engine).
// node tools/sheet.mjs <outDir> [id id ...]     add --thumbs to rewrite thumbs/, --felt for the felt pen versions
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path';
const require = createRequire(process.env.HOME + '/Projects/family-reel/package.json');
const { webkit } = require('playwright');
const args = process.argv.slice(2), thumbs = args.includes('--thumbs'), felt = args.includes('--felt'), [out, ...ids] = args.filter(a => !a.startsWith('--'));
const root = path.resolve(new URL('..', import.meta.url).pathname); fs.mkdirSync(out, { recursive: true });
const b = await webkit.launch(), p = await b.newPage({ viewport: { width: 1640, height: 1000 } });
p.on('pageerror', e => console.log('ERROR', e.message));
await p.setContent('<body style="margin:0;background:#888"></body>');
for (const f of ['pencil', 'pictures-animals', 'pictures-more', 'pictures-easy', 'pictures-magic', 'pictures-dinos', 'lessons', 'felt'].map(n => n + '.js')) await p.addScriptTag({ path: root + '/js/' + f });
const all = await p.evaluate(felt => [...PICTURES, ...(felt ? [] : LESSONS)].map(x => x.id), felt);
for (const id of ids.length ? ids : all) {
  const t = Date.now();
  const thumb = await p.evaluate(([id, felt]) => {
    document.body.innerHTML = ''; const pic = [...PICTURES, ...LESSONS].find(x => x.id === id), use = felt ? feltVersion(pic, 0) : pic, mk = (px, P) => { const c = document.createElement('canvas'); c.style.cssText = 'width:400px;margin:4px;display:inline-block'; document.body.append(c); return new Pencil.Sheet(c, P || use, { px }); };
    use.steps.forEach((_, i) => { if (!felt || i >= use.from) mk(800).show(i, false); }); if (felt) for (let n = 1; n < use.palettes; n++) mk(800, feltVersion(pic, n)).finished(); const s = mk(800); s.finished(); return s.cv.toDataURL('image/jpeg', .82);
  }, [id, felt]);
  await p.screenshot({ path: `${out}/${id}${felt ? '-felt' : ''}.png`, fullPage: true });
  if (thumbs) fs.writeFileSync(`${root}/thumbs/${id}${felt ? '-felt' : ''}.jpg`, Buffer.from(thumb.split(',')[1], 'base64'));
  console.log(id, Date.now() - t + 'ms');
}
await b.close();
