/* pencil.js: turns a list of drawing "items" into pencil strokes on a canvas.
   Every picture is 800 x 600 units. See README for the item types. */
(function () {
  const W = 800, H = 600;

  // ---------- path helpers (all return absolute M/L/Q/C/Z path strings) ----------
  const pts = s => s.trim().split(/\s+/).map(p => p.split(',').map(Number));
  function spline(P, closed) {            // smooth curve through every point
    const n = P.length, g = i => closed ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))];
    let d = `M${P[0][0]},${P[0][1]}`;
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2);
      d += ` C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)},${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ` +
           `${(c[0] - (e[0] - b[0]) / 6).toFixed(1)},${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0]},${c[1]}`;
    }
    return d + (closed ? ' Z' : '');
  }
  const c = s => spline(typeof s === 'string' ? pts(s) : s, false);
  const cc = s => spline(typeof s === 'string' ? pts(s) : s, true);
  const l = s => 'M' + (typeof s === 'string' ? pts(s) : s).map(p => p.join(',')).join(' L');
  const poly = s => l(s) + ' Z';
  function el(cx, cy, rx, ry, rot) {
    const P = [], r = (rot || 0) * Math.PI / 180;
    for (let i = 0; i < 16; i++) {
      const t = i / 16 * Math.PI * 2, x = Math.cos(t) * rx, y = Math.sin(t) * (ry || rx);
      P.push([+(cx + x * Math.cos(r) - y * Math.sin(r)).toFixed(1), +(cy + x * Math.sin(r) + y * Math.cos(r)).toFixed(1)]);
    }
    return cc(P);
  }
  const mapPath = (d, f) => d.replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, x, y) => f(+x, +y).map(v => +v.toFixed(1)).join(','));
  const mir = (d, cx) => mapPath(d, (x, y) => [2 * (cx === undefined ? 400 : cx) - x, y]);
  const move = (d, dx, dy, s) => mapPath(d, (x, y) => [x * (s || 1) + dx, y * (s || 1) + dy]);

  // ---------- randomness that is the same every time ----------
  function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  // ---------- paths to points ----------
  function sample(d, gap) {
    const out = [];
    for (const sub of d.match(/M[^M]*/g)) {
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', sub);
      const len = p.getTotalLength(), n = Math.max(2, Math.ceil(len / (gap || 4))), a = [];
      for (let i = 0; i <= n; i++) { const q = p.getPointAtLength(len * i / n); a.push([q.x, q.y]); }
      out.push(a);
    }
    return out;
  }
  const bounds = d => { let a = 1e9, b = 1e9, x = -1e9, y = -1e9; sample(d, 8).flat().forEach(p => { a = Math.min(a, p[0]); b = Math.min(b, p[1]); x = Math.max(x, p[0]); y = Math.max(y, p[1]); }); return [a, b, x, y]; };
  const tctx = document.createElement('canvas').getContext('2d');
  const inside = (P, x, y) => tctx.isPointInPath(P, x, y);

  // ---------- items to strokes: {p:[[x,y]..], w, a, tex, taper} or {rub:Path2D} ----------
  const cutout = d => ({ p: new Path2D('M-50,-50 L850,-50 L850,650 L-50,650 Z ' + d), rule: 'evenodd' });
  function strokes(item, seed) {
    if (item.k === 'faint') return [{ faint: true, a: 1, p: [] }];
    if (item.k === 'inkall') {            // the black outline at the end of a felt pen picture
      return [{ clear: true, a: 1, p: [] }].concat(...item.items.map((it, i) => {
        if (it.k === 'rub' || it.k === 'clear') return strokes(it, seed + i);
        if (it.k === 'line' && !(it.a <= .5)) return strokes(Object.assign({}, it, { w: Math.max(2.4, (it.w || 2.6) * 1.25), a: 1, taper: 0 }), seed + i).map(s => Object.assign(s, { black: true }));
        if (it.k === 'shade' && it.a === 1) return strokes(it, seed + i).map(s => Object.assign(s, { black: true }));
        return [];
      }));
    }
    if (item.k === 'felt') return feltStrokes(item, seed);
    const out = plain(item, seed);
    if (item.col) { const clips = [].concat(item.in || [], []).map(d => ({ p: new Path2D(d) })).concat((item.not || []).map(cutout)); out.forEach(s => { s.col = item.col; s.a = item.a || .9; if (clips.length) s.clips = clips; }); }
    return out;
  }
  // felt pen: go round the edge, then fill with stripes that all lie the same way
  function feltStrokes(item, seed) {
    const R = rng(seed), w = item.w || 13, gap = w * .8, col = item.col, a = item.a || .8, out = [];
    const clips = [{ p: new Path2D(item.d) }].concat([].concat(item.in || []).map(d => ({ p: new Path2D(d) })), (item.not || []).map(cutout));
    if (item.edge !== 0) for (const p of sample(item.d, 5)) out.push({ p, w: w * .8, a, col, clips });
    const [x0, y0, x1, y1] = bounds(item.d), P = new Path2D(item.d), ang = (item.angle === undefined ? -35 : item.angle) * Math.PI / 180, ux = Math.cos(ang), uy = Math.sin(ang), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rad = Math.hypot(x1 - x0, y1 - y0) / 2 + 4;
    for (let o = -rad; o < rad; o += gap) {
      const oo = o + (R() - .5) * 1.6, tilt = (R() - .5) * 3; let run = null;
      for (let s = -rad; s <= rad; s += 4) {
        const n = oo + tilt * s / rad, x = cx + ux * s - uy * n, y = cy + uy * s + ux * n;
        if (inside(P, x, y)) { if (!run) out.push({ p: run = [[x - ux * w * .4, y - uy * w * .4]], w, a, col, clips }); run.push([x, y]); } else run = null;
      }
    }
    return out.filter(s => s.p.length > 1);
  }
  function plain(item, seed) {
    const R = rng(seed), out = [], k = item.k;
    if (k === 'clear') return [{ clear: true, a: 1, p: [] }];
    if (k === 'rub') return [{ rub: new Path2D(item.d) }];
    if (k === 'guide' || k === 'line') {
      for (const p of sample(item.d)) {
        const ph = R() * 9;
        out.push({
          p: p.map((q, i) => [q[0] + Math.sin(i * .21 + ph) * .55, q[1] + Math.cos(i * .17 + ph) * .55]),
          w: item.w || (k === 'guide' ? 1.5 : 2.6), a: item.a || (k === 'guide' ? .55 : .9), taper: k === 'line' && item.taper !== 0, twice: k === 'line'
        });
      }
      return out;
    }
    const P = new Path2D(item.d), [x0, y0, x1, y1] = item.box || bounds(item.d);
    if (k === 'shade') {                  // soft tone or hatching; f(x,y) says how dark, 0 to 1
      const ang = (item.angle === undefined ? -50 : item.angle) * Math.PI / 180, gap = item.gap || 2.6;
      const ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux;
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rad = Math.hypot(x1 - x0, y1 - y0) / 2 + 4, seg = item.seg || Math.max(1.2, Math.min(7, Math.min(x1 - x0, y1 - y0) / 14));
      const f = typeof item.f === 'function' ? item.f : () => (item.f === undefined ? .5 : item.f);
      for (let o = -rad; o < rad; o += gap) {
        const oo = o + (R() - .5) * gap * .5; const o_ = R() - .5; let cur = null, bend = (R() - .5) * 2;
        for (let s = -rad; s < rad; s += seg) {
          const x = cx + ux * s + nx * (oo + bend * s / rad), y = cy + uy * s + ny * (oo + bend * s / rad);
          const v = inside(P, x, y) ? Math.max(0, Math.min(1, f(x, y))) : 0;
          if (v > .03) {
            const lev = Math.min(1, Math.max(1, Math.ceil(v * 10 + o_)) / 10);
            if (!cur || cur.lev !== lev) { const last = cur && cur.p[cur.p.length - 1]; cur = { p: last ? [last] : [], lev, w: item.w || 2, a: lev * (item.a || .62), tex: 1 }; out.push(cur); }
            cur.p.push([x, y]);
          } else cur = null;
        }
      }
      return out.filter(s => s.p.length > 1);
    }
    if (k === 'fur') {                    // short strokes that follow a direction
      const n = item.n || 500, len = item.len || 16;
      const dir = typeof item.dir === 'function' ? item.dir : () => item.dir || 0;
      const C = item.clip && new Path2D(item.clip); let guard = n * 8;
      while (out.length < n && guard-- > 0) {
        const x = x0 + R() * (x1 - x0), y = y0 + R() * (y1 - y0);
        if (!inside(P, x, y)) continue;
        if (item.f && R() > item.f(x, y)) continue;
        const L = len * (.6 + R() * .8), p = [[x, y]]; let px = x, py = y, curl = (R() - .5) * 10;
        for (let i = 0; i < 4; i++) { const t = (dir(px, py) + (R() - .5) * (item.spread || 12) + curl * i) * Math.PI / 180; px += Math.cos(t) * L / 4; py += Math.sin(t) * L / 4; p.push([px, py]); }
        if ((item.keep && !inside(P, px, py)) || (C && !p.every(q => inside(C, q[0], q[1])))) continue;
        out.push({ p, w: item.w || 1.4, a: (item.a || .55) * (.6 + R() * .6), tex: 1, taper: true });
      }
      out.sort((a, b) => a.p[0][0] - b.p[0][0]);
      return out;
    }
    if (k === 'dots') {
      let guard = (item.n || 60) * 8;
      while (out.length < (item.n || 60) && guard-- > 0) {
        const x = x0 + R() * (x1 - x0), y = y0 + R() * (y1 - y0);
        if (!inside(P, x, y) || (item.f && R() > item.f(x, y))) continue;
        out.push({ p: [[x, y], [x + 1 + R(), y + R()]], w: (item.w || 2.4) * (.6 + R() * .7), a: item.a || .6, tex: 1 });
      }
      return out;
    }
    if (k === 'scales') {                 // rows of little U shapes: feathers, scales, roof tiles
      const s = item.size || 24; let row = 0;
      for (let y = y0; y < y1; y += s * .62, row++) for (let x = x0 + (row % 2 ? s / 2 : 0); x < x1; x += s) {
        const p = []; let ok = true;
        for (let i = 0; i <= 8; i++) { const t = Math.PI * i / 8, q = [x - Math.cos(t) * s / 2, y + Math.sin(t) * s * .55]; p.push(q); if (!inside(P, q[0], q[1])) ok = false; }
        if (ok) out.push({ p, w: item.w || 1.7, a: item.a || .65, tex: 1, taper: true });
      }
      return out;
    }
    throw new Error('Unknown item ' + k);
  }

  // ---------- drawing ----------
  const GRAPHITE = '#33343a', BLUE = '#1c63c4';
  function drawStroke(g, s, from, to, col, alpha) {
    if (s.clips) { g.save(); for (const c of s.clips) g.clip(c.p, c.rule || 'nonzero'); drawMark(g, s, from, to, col, alpha); g.restore(); } else drawMark(g, s, from, to, col, alpha);
  }
  function drawMark(g, s, from, to, col, alpha) {
    if (s.rub) { g.save(); g.globalCompositeOperation = 'destination-out'; g.globalAlpha = 1; g.fillStyle = '#000'; g.fill(s.rub); g.restore(); return; }
    const p = s.p, n = p.length - 1; g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.globalAlpha = s.a * (alpha || 1);
    const a = Math.floor(from * n), b = Math.ceil(to * n);
    if (!s.taper) { g.lineWidth = s.w; g.beginPath(); g.moveTo(p[a][0], p[a][1]); for (let i = a + 1; i <= b; i++) g.lineTo(p[i][0], p[i][1]); g.stroke(); return; }
    // vary the pressure along the line, in short runs so joins do not show
    const run = Math.max(1, Math.round(n / 24));
    g.globalAlpha = Math.min(1, s.a * (alpha || 1));
    for (let i = a; i < b; i += run) {
      const e = Math.min(b, i + run), t = i / n;
      const press = Math.min(1, .55 + Math.min(t, 1 - t) * 6) * (.86 + .14 * Math.sin(i * .37 + p[0][0]));
      g.lineWidth = s.w * press; g.lineCap = s.tex ? 'round' : 'butt';
      g.beginPath(); g.moveTo(p[i][0], p[i][1]);
      for (let j = i + 1; j <= Math.min(n, e + (s.tex ? 0 : 1)); j++) g.lineTo(p[j][0], p[j][1]);
      g.stroke();
    }
  }

  let grain = null;
  function grainCanvas() {
    if (grain) return grain;
    grain = document.createElement('canvas'); grain.width = grain.height = 256;
    const g = grain.getContext('2d'), im = g.createImageData(256, 256), R = rng(7);
    for (let i = 0; i < im.data.length; i += 4) im.data[i + 3] = 150 + R() * 105;
    g.putImageData(im, 0, 0); return grain;
  }

  class Sheet {
    constructor(canvas, pic, opts) {
      this.cv = canvas; this.pic = pic; this.opts = opts || {}; this.cache = [];
      this.showGuides = true; this.highlight = true; this.grid = false; this.step = 0; this.raf = 0;
      this.ink = document.createElement('canvas'); this.gd = document.createElement('canvas'); this.pen = document.createElement('canvas'); this.tmp = document.createElement('canvas');
      this.resize();
    }
    resize() {
      const px = this.opts.px || Math.min(1600, Math.max(400, Math.round(this.cv.clientWidth * Math.min(2, window.devicePixelRatio || 1))));
      for (const k of [this.cv, this.ink, this.gd, this.pen, this.tmp]) { k.width = px; k.height = Math.round(px * H / W); }
      this.s = px / W;
    }
    list(i) {
      if (!this.cache[i]) this.cache[i] = this.pic.steps[i].draw.flatMap((it, j) => strokes(it, i * 1000 + j * 17 + 3).map(s => ({ s, guide: it.k === 'guide', keepPen: it.k === 'inkall' })));
      return this.cache[i];
    }
    layer(cv) { const g = cv.getContext('2d'); g.setTransform(this.s, 0, 0, this.s, 0, 0); return g; }
    paint(st, from, to, fresh) {
      if (st.s.clear) { for (const cv of st.keepPen ? [this.ink] : [this.ink, this.gd, this.pen]) { const g = cv.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); } return; }
      if (st.s.faint) { const g = this.ink.getContext('2d'); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-in'; g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(0, 0, this.ink.width, this.ink.height); g.restore(); return; }
      if (st.s.col) { const g = this.layer(this.pen); g.globalCompositeOperation = 'multiply'; drawStroke(g, st.s, from, to, st.s.col, 1); return; }
      if (st.s.black) { drawStroke(this.layer(this.ink), st.s, from, to, '#1b1b20', 1); return; }
      const g = this.layer(st.guide ? this.gd : this.ink), hot = fresh && this.highlight && !st.s.tex;
      drawStroke(g, st.s, from, to, hot ? BLUE : GRAPHITE, st.guide && !hot ? .85 : 1);
    }
    hasGuides(i) { const st = this.pic.steps, r = st.findIndex(s => s.rubGuides); return (r < 0 || i < r) && st.slice(0, i + 1).some(s => s.draw.some(d => d.k === 'guide')); }
    guidesOn(i) { const r = this.pic.steps.findIndex(s => s.rubGuides); return this.showGuides && (r < 0 || i < r); }
    base(i) {                              // everything before step i, straight away
      for (const cv of [this.ink, this.gd, this.pen]) { const g = cv.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); }
      for (let j = 0; j < i; j++) this.list(j).forEach(st => this.paint(st, 0, 1, false));
    }
    compose() {
      const g = this.cv.getContext('2d'), w = this.cv.width, h = this.cv.height, t = this.tmp.getContext('2d');
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = '#fffdf7'; g.fillRect(0, 0, w, h);
      if (this.grid) { g.strokeStyle = 'rgba(201,84,60,.45)'; g.lineWidth = Math.max(1, this.s); g.beginPath(); for (let i = 1; i < 4; i++) { g.moveTo(w * i / 4, 0); g.lineTo(w * i / 4, h); } for (let i = 1; i < 3; i++) { g.moveTo(0, h * i / 3); g.lineTo(w, h * i / 3); } g.stroke(); }
      g.globalCompositeOperation = 'multiply'; g.drawImage(this.pen, 0, 0); g.globalCompositeOperation = 'source-over';
      t.setTransform(1, 0, 0, 1, 0, 0); t.globalCompositeOperation = 'copy'; t.drawImage(this.ink, 0, 0);
      if (this.guidesOn(this.step)) { t.globalCompositeOperation = 'source-over'; t.drawImage(this.gd, 0, 0); }
      if (!this.pic.steps.slice(0, this.step + 1).some(s => s.inked)) { t.globalCompositeOperation = 'destination-in'; t.fillStyle = t.createPattern(grainCanvas(), 'repeat'); t.fillRect(0, 0, w, h); }
      t.globalCompositeOperation = 'source-over';
      g.drawImage(this.tmp, 0, 0);
    }
    show(i, animate, done) {
      cancelAnimationFrame(this.raf); this.step = i; this.base(i);
      const list = this.list(i);
      if (!animate || !list.length) { list.forEach(st => this.paint(st, 0, 1, true)); this.compose(); if (done) done(); return; }
      // lines are drawn at a watchable speed; shading strokes share a fixed time
      const len = s => { let t = 0; for (let k = 1; k < s.p.length; k++) t += Math.hypot(s.p[k][0] - s.p[k - 1][0], s.p[k][1] - s.p[k - 1][1]); return t; };
      const texN = list.filter(x => x.s.tex).length || 1;
      let cost = list.map(({ s }) => s.rub || s.clear || s.faint ? 0 : s.col && !s.tex ? 90 + len(s) * 1.1 : s.tex ? 2600 / texN : 140 + len(s) * 2.4);
      const total = cost.reduce((a, b) => a + b, 0), squeeze = Math.min(1, 9000 / total); cost = cost.map(v => v * squeeze);
      let k = 0, into = 0, last = performance.now();
      // see-through felt ink would build up if a stroke were drawn in overlapping bits, so each frame redraws it whole
      const keep = document.createElement('canvas'), kg = keep.getContext('2d'); keep.width = this.pen.width; keep.height = this.pen.height; let held = -1;
      const part = (st, from, to) => {
        if (!st.s.col) { this.paint(st, from, to, true); return; }
        const g = this.pen.getContext('2d');
        if (held !== k) { held = k; kg.globalCompositeOperation = 'copy'; kg.drawImage(this.pen, 0, 0); }
        else { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'copy'; g.drawImage(keep, 0, 0); }
        this.paint(st, 0, to, true);
      };
      const tick = now => {
        let dt = Math.max(0, Math.min(60, now - last)); last = now;   // the first frame's clock can be a touch early
        while (k < list.length) {
          const left = cost[k] - into;
          if (dt >= left) { part(list[k], cost[k] ? into / cost[k] : 0, 1); dt -= left; into = 0; k++; }
          else { part(list[k], into / cost[k], (into + dt) / cost[k]); into += dt; break; }
        }
        this.compose();
        if (k < list.length) this.raf = requestAnimationFrame(tick); else { this.show(i, false); if (done) done(); }
      };
      this.compose(); this.raf = requestAnimationFrame(tick);
    }
    stop() { cancelAnimationFrame(this.raf); }
    finished() { this.highlight = false; this.step = this.pic.steps.length; this.base(this.step); const on = this.showGuides; this.showGuides = !!this.pic.keepGuides; this.compose(); this.showGuides = on; }
  }

  const G = (d, w) => ({ k: 'guide', d, w }), L = (d, w, o) => Object.assign({ k: 'line', d, w }, o),
    rub = d => ({ k: 'rub', d }), clear = { k: 'clear' }, shade = (d, f, o) => Object.assign({ k: 'shade', d, f }, o),
    fur = (d, o) => Object.assign({ k: 'fur', d }, o), dots = (d, o) => Object.assign({ k: 'dots', d }, o),
    felt = (d, col, o) => Object.assign({ k: 'felt', d, col }, o),
    scales = (d, o) => Object.assign({ k: 'scales', d }, o);
  window.Pencil = { W, H, Sheet, c, cc, l, poly, el, mir, move, mapPath, G, L, rub, clear, shade, fur, dots, scales, felt, rng };
  window.PICTURES = []; window.LESSONS = [];
})();
