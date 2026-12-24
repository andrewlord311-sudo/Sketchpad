/* photo.js: turns any photo into the same six drawing steps. It all happens on
   the device: the photo is never uploaded and never saved. */
(function () {
  const W = 800, H = 600, N = W * H;
  function blur(src, sigma) {             // three box blurs are nearly a gaussian
    let a = Float32Array.from(src), b = new Float32Array(N); const r = Math.max(1, Math.round(sigma * .95)), d = 2 * r + 1;
    for (let n = 0; n < 3; n++) {
      for (let y = 0; y < H; y++) { const o = y * W; let s = 0; for (let i = -r; i <= r; i++) s += a[o + Math.max(0, i)]; for (let x = 0; x < W; x++) { b[o + x] = s / d; s += a[o + Math.min(W - 1, x + r + 1)] - a[o + Math.max(0, x - r)]; } }
      for (let x = 0; x < W; x++) { let s = 0; for (let i = -r; i <= r; i++) s += b[Math.max(0, i) * W + x]; for (let y = 0; y < H; y++) { a[y * W + x] = s / d; s += b[Math.min(H - 1, y + r + 1) * W + x] - b[Math.max(0, y - r) * W + x]; } }
    }
    return a;
  }
  // dark pencil-like lines where the picture changes from light to dark
  function edges(g, sigma, amount, cut) {
    const a = blur(g, sigma), b = blur(g, sigma * 1.7), out = new Float32Array(N);
    for (let i = 0; i < N; i++) { const d = (b[i] - a[i]) * amount - cut; out[i] = d <= 0 ? 0 : Math.min(1, d); }
    return out;
  }
  function layer(alpha, rgb) {
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), im = g.createImageData(W, H);
    for (let i = 0; i < N; i++) { im.data[i * 4] = rgb[0]; im.data[i * 4 + 1] = rgb[1]; im.data[i * 4 + 2] = rgb[2]; im.data[i * 4 + 3] = alpha[i] * 255; }
    g.putImageData(im, 0, 0); return c;
  }
  const INK = [51, 52, 58], BLUE = [28, 99, 196];

  function analyse(img) {
    const src = document.createElement('canvas'); src.width = W; src.height = H; const g = src.getContext('2d', { willReadFrequently: true });
    g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
    const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height, s = Math.min(W / iw, H / ih), w = iw * s, h = ih * s, x0 = Math.round((W - w) / 2), y0 = Math.round((H - h) / 2);
    g.drawImage(img, x0, y0, w, h);
    const d = g.getImageData(0, 0, W, H).data, grey = new Float32Array(N), hist = new Uint32Array(256), inPic = i => { const x = i % W, y = (i / W) | 0; return x >= x0 + 3 && x < x0 + w - 3 && y >= y0 + 3 && y < y0 + h - 3; };
    let count = 0;
    for (let i = 0; i < N; i++) { grey[i] = (d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11); if (inPic(i)) { hist[grey[i] | 0]++; count++; } }
    const pct = p => { let t = 0; for (let i = 0; i < 256; i++) { t += hist[i]; if (t >= count * p) return i; } return 255; };
    const lo = pct(.02), hi = Math.max(lo + 30, pct(.98));
    for (let i = 0; i < N; i++) grey[i] = Math.max(0, Math.min(1, (grey[i] - lo) / (hi - lo)));
    // carry the photo's edge outwards so its border is not mistaken for a line
    const cx = x => Math.max(x0 + 2, Math.min(Math.floor(x0 + w) - 3, x)), cy = y => Math.max(y0 + 2, Math.min(Math.floor(y0 + h) - 3, y));
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!inPic(y * W + x)) grey[y * W + x] = grey[cy(y) * W + cx(x)];
    const keep = a => { for (let i = 0; i < N; i++) if (!inPic(i)) a[i] = 0; return a; };

    // big shapes: blur a lot, split into three tones, draw where they meet
    const soft = blur(grey, 17), vals = Array.from(soft).filter((_, i) => i % 37 === 0 && inPic(i)).sort((a, b) => a - b), q = [.33, .68].map(p => vals[(vals.length * p) | 0]);
    const lev = i => (soft[i] > q[0]) + (soft[i] > q[1]), rough = new Float32Array(N);
    for (let y = 1; y < H - 2; y++) for (let x = 1; x < W - 2; x++) { const i = y * W + x, v = lev(i); if (v !== lev(i + 1) || v !== lev(i + W)) rough[i] = rough[i + 1] = rough[i + W] = .8; }
    const big = keep(edges(grey, 3.4, 26, .35)), fine = keep(edges(grey, 1.3, 26, .5));
    const tone = blur(grey, 2.5), hatch = new Float32Array(N), full = new Float32Array(N), gl = blur(grey, 9);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x, v = tone[i], wob = Math.sin(x * .05) * .8;
      if (v < .62 && (x + y + wob + 1200) % 6 < 2) hatch[i] = .5;
      if (v < .4 && (x + y + wob + 1203) % 6 < 2) hatch[i] = .6;
      if (v < .24 && (x - y + wob + 1200) % 5 < 2) hatch[i] = .8;
      const dodge = Math.max(0, 1 - grey[i] / Math.max(.02, gl[i])), stroke = .78 + .22 * Math.sin((x + y) * 1.05 + wob);
      full[i] = Math.min(1, (dodge * 1.25 + Math.max(0, .75 - v) * .62) * stroke + fine[i] * .5);
    }
    keep(rough); keep(hatch); keep(full);
    return { src, rect: [x0, y0, w, h], roughBlue: layer(rough, BLUE), rough: layer(rough, INK), bigBlue: layer(big, BLUE), big: layer(big, INK), fineBlue: layer(fine, BLUE), fine: layer(fine, INK), hatch: layer(hatch, INK), full: layer(full, INK) };
  }

  const STEPS = [
    { t: 'Look first', s: 'Look at your photo for one whole minute. What is the biggest shape? Lightly draw the red grid lines on your paper to help you put things in the right place.', tip: 'Each red box on the screen matches a box on your paper. Work one box at a time.' },
    { t: 'Big blobby shapes', s: 'These blobs show the main light and dark shapes. Very lightly, draw only the biggest ones. Ignore the tiny ones.', tip: 'Think in circles, eggs, boxes and triangles.' },
    { t: 'Main lines', s: 'Now draw the most important edges. Look at where each line starts and stops inside its grid box.' },
    { t: 'Small details', s: 'Rub out your light shapes. Add the smaller lines. You are the artist, so leave out anything you do not need.', tip: 'Busy background? Just skip it!' },
    { t: 'Shade it in', s: 'Shade where you see slanting lines. Where the lines criss-cross, go darker. Leave the rest as white paper.' },
    { t: 'The finished sketch', s: 'Compare your drawing with this one. Make the darkest places darker, and add texture: is it furry, shiny or rough?', tip: 'Yours should not look exactly the same. Yours is better, because you made choices.' }
  ];

  class PhotoSheet {
    hasGuides(i) { return i === 2; }
    constructor(canvas, img) { this.cv = canvas; this.data = analyse(img); this.pic = { id: 'photo', name: 'Your photo', steps: STEPS }; this.grid = true; this.showGuides = true; this.peek = false; this.step = 0; this.resize(); }
    resize() { const px = Math.min(1600, Math.max(400, Math.round(this.cv.clientWidth * Math.min(2, window.devicePixelRatio || 1)))); this.cv.width = px; this.cv.height = Math.round(px * H / W); }
    stop() { cancelAnimationFrame(this.raf); }
    show(i, animate, done) {
      this.stop(); this.step = i;
      if (!animate || i === 0) { this.compose(1); if (done) done(); return; }
      const t0 = performance.now(), tick = now => { const k = Math.min(1, (now - t0) / 1500); this.compose(k); if (k < 1) this.raf = requestAnimationFrame(tick); else if (done) done(); };
      this.raf = requestAnimationFrame(tick);
    }
    compose(k) {
      k = k === undefined ? 1 : k;
      const g = this.cv.getContext('2d'), s = this.cv.width / W, d = this.data, i = this.step; g.setTransform(s, 0, 0, s, 0, 0); g.globalAlpha = 1; g.fillStyle = '#fffdf7'; g.fillRect(0, 0, W, H);
      const put = (im, a, fresh) => { g.save(); g.globalAlpha = a; if (fresh && k < 1) { g.beginPath(); g.rect(0, 0, W * k, H); g.clip(); } g.drawImage(im, 0, 0); g.restore(); };
      if (i === 0 || this.peek) put(d.src, 1);
      else {
        if (i === 1) put(d.roughBlue, 1, true);
        if (i === 2) { if (this.showGuides) put(d.rough, .25); put(d.bigBlue, 1, true); }
        if (i === 3) { put(d.big, .95); put(d.fineBlue, .9, true); }
        if (i === 4) { put(d.big, .8); put(d.fine, .8); put(d.hatch, 1, true); }
        if (i >= 5) { if (k < 1) { put(d.big, .8 * (1 - k)); put(d.fine, .8 * (1 - k)); put(d.hatch, 1 - k); } put(d.full, k); }
      }
      if (this.grid) { g.strokeStyle = 'rgba(201,60,40,.6)'; g.lineWidth = 1.4; g.beginPath(); for (let n = 1; n < 4; n++) { g.moveTo(W * n / 4, 0); g.lineTo(W * n / 4, H); } for (let n = 1; n < 3; n++) { g.moveTo(0, H * n / 3); g.lineTo(W, H * n / 3); } g.stroke(); }
    }
    finished() { this.step = 5; this.compose(1); }
  }
  window.PhotoSheet = PhotoSheet;
})();
