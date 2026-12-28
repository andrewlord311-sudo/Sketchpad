/* Dinosaurs: easy pictures in four steps. Same shape as pictures-easy.js; `group: 'dino'` gives them their own row. */
(function () {
  const { c: cv, cc, l, el, mir, move, L, shade, felt } = Pencil;
  const B = 'broad', N = 'narrow', two = d => [d, mir(d)], lines = (ds, w) => ds.map(d => L(d, w || 2.8));
  const eye = (x, y, r) => [L(el(x, y, r, r), 2.2), shade(el(x, y, r - 1, r - 1), (a, b) => Math.hypot(a - x + r * .3, b - y + r * .35) < r * .34 ? 0 : 1, { gap: 1.3, a: 1 })];
  const dot = (x, y) => shade(el(x, y, 4, 5), 1, { gap: 1.3, a: 1 });
  // spikes along a curve (four bezier points): t = where, w = half width, h = height
  const spikes = (q, ts, w, h) => ts.map((t, i) => {
    const u = 1 - t, at = k => u * u * u * q[0][k] + 3 * u * u * t * q[1][k] + 3 * u * t * t * q[2][k] + t * t * t * q[3][k], d = k => 3 * u * u * (q[1][k] - q[0][k]) + 6 * u * t * (q[2][k] - q[1][k]) + 3 * t * t * (q[3][k] - q[2][k]);
    const n = Math.hypot(d(0), d(1)), tx = d(0) / n, ty = d(1) / n, x = at(0), y = at(1), H = Array.isArray(h) ? h[i] : h, f = (a, b) => `${(x + tx * a + ty * b).toFixed(1)},${(y + ty * a - tx * b).toFixed(1)}`;
    return `M${f(-w, 0)} Q${f(-w * .7, H * .6)} ${f(0, H)} Q${f(w * .7, H * .6)} ${f(w, 0)}`;
  });
  const leg = (x1, y1, x2, y2, foot) => `M${x1},${y1.toFixed(1)} L${x1},${foot - 10} Q${x1},${foot} ${x1 + 10},${foot} L${x2 - 10},${foot} Q${x2},${foot} ${x2},${foot - 10} L${x2},${y2.toFixed(1)}`;
  const coat = (d, col, dx, dy, not) => felt(d, col, { edge: 0, angle: 30, not: [move(d, dx, dy), ...(not || [])] });
  const add = p => PICTURES.push(Object.assign({ level: 1, group: 'dino', uses: ['shapes', 'lines'] }, p));

  { // ---------------- long neck ----------------
    const body = el(430, 360, 150, 90), under = x => 360 + 90 * Math.sqrt(1 - ((x - 430) / 150) ** 2), neck = 'M325,296 C270,250 250,180 236,130 C226,92 170,84 142,108 C122,126 128,150 156,154 C180,157 194,160 198,180 C208,250 240,320 284,340', tail = 'M545,302 C620,330 680,330 750,260 C720,370 640,420 562,403';
    const legs = [[318, 360], [372, 410], [450, 488], [500, 542]].map(([a, b]) => leg(a, under(a), b, under(b), 530)), spots = [el(380, 330, 17, 15), el(440, 310, 20, 17), el(500, 340, 17, 15), el(446, 372, 14, 12), el(384, 386, 12, 11)];
    add({ id: 'long-neck', name: 'Long-neck dinosaur', steps: [
      { t: 'An egg body', s: 'Draw a big egg lying on its side.', tip: 'Leave lots of room on the left for a very long neck!', draw: [L(body, 2.8)] },
      { t: 'Neck and tail', s: 'Draw a long neck going up, with a small head at the top. Draw a pointy tail at the back.', draw: lines([neck, tail]) },
      { t: 'Four legs', s: 'Draw four thick legs, like tree trunks.', draw: lines(legs) },
      { t: 'Face and spots', s: 'Add an eye and a smile. Draw spots on the body.', draw: [...eye(172, 118, 9), L(cv('134,138 148,144 166,138'), 2.3), ...lines(spots, 2.2)] }],
    felt: { from: 4, palettes: [{ body: 'light green', spots: 'green' }, { body: 'light blue', spots: 'blue' }, { body: 'orange', spots: 'red' }], steps: c => [
      { pen: B, use: ['body'], t: 'Colour the dinosaur', s: 'Colour the body, neck, tail and legs. Leave the spots white.', draw: [felt(body, c.body, { not: spots, angle: 0 }), felt(neck + ' Z', c.body, { not: [body, el(172, 118, 11, 11)], angle: 70 }), felt(tail + ' Z', c.body, { not: [body], angle: -10 }), ...legs.map(d => felt(d + ' Z', c.body, { not: [body], w: 11, angle: 90 }))] },
      { pen: N, use: ['spots', 'body'], t: 'Spots and shadow', s: 'Colour the spots with the narrow end. Then go over the tummy again to make a shadow.', draw: [...spots.map(d => felt(d, c.spots, { w: 6 })), coat(body, c.body, 0, -34, spots)] }] } });
  }

  { // ---------------- t. rex ----------------
    const head = cc('200,120 250,92 330,84 384,108 402,160 388,216 340,240 270,242 206,232 182,200 184,156'), body = 'M397,190 C450,240 480,320 560,350 C630,376 700,340 750,270 C750,380 670,460 560,470 C480,486 380,480 340,440 C290,390 296,300 306,241', arm = 'M299,320 C268,316 246,324 238,344 L252,346 L256,360 C272,346 286,346 300,348';
    const legs = ['M388,467 L388,510 C352,506 332,520 336,540 L440,540 L440,477', 'M488,478 L488,512 C464,510 450,522 454,540 L546,540 L546,472'], teeth = l('204,202 214,218 224,206 234,221 244,208 254,221 264,208 274,220 286,205'), stripes = ['M432,226 Q420,262 432,290', 'M476,284 Q462,316 472,344', 'M530,336 Q516,364 524,392', 'M590,359 Q580,384 588,406'];
    add({ id: 't-rex', name: 'T. rex', steps: [
      { t: 'A huge head', s: 'Draw a big box with round corners.', tip: 'A T. rex skull was longer than you are tall!', draw: [L(head, 2.8)] },
      { t: 'Body and tail', s: 'Start behind the head. Curve down the back to a pointy tail, then come back under the tummy.', draw: [L(body, 2.8)] },
      { t: 'Legs and tiny arms', s: 'Draw two strong legs with big feet. Add one tiny arm at the front.', draw: lines([...legs, arm]) },
      { t: 'Teeth and stripes', s: 'Draw an eye, a nose dot and a long mouth. Add zigzag teeth. Draw stripes down the back.', tip: 'Roar!', draw: [...eye(306, 140, 14), dot(212, 152), L('M184,192 Q250,216 336,190', 2.5), L(teeth, 2.1), ...lines(stripes, 2.2)] }],
    felt: { from: 4, palettes: [{ body: 'green', tum: 'yellow' }, { body: 'orange', tum: 'light brown' }, { body: 'purple', tum: 'pink' }], steps: c => [
      { pen: B, use: ['body'], t: 'Colour the dinosaur', s: 'Colour the head, body, legs and arm. Leave the teeth and the eye white.', draw: [felt(head, c.body, { not: [el(306, 140, 17, 17), 'M200,199 Q244,212 290,203 L286,205 L274,220 L264,208 L254,221 L244,208 L234,221 L224,206 L214,218 Z'], angle: 0 }), felt(body + ' Z', c.body, { not: [head], angle: 40 }), ...legs.map(d => felt(d + ' Z', c.body, { not: [body + ' Z'], w: 11, angle: 90 })), felt(arm + ' Z', c.body, { not: [body + ' Z'], w: 6 })] },
      { pen: B, use: ['body'], t: 'Stripes and shadow', s: 'When it is dry, go over the stripes and the tummy again with the same pen.', draw: [...stripes.map(d => L(d, 13, { col: c.body, taper: 0, a: .8, in: body + ' Z' })), coat(body + ' Z', c.body, 6, -36, [head]), coat(head, c.body, 0, -22, ['M180,186 L340,186 L340,226 L180,226 Z'])] }] } });
  }

  { // ---------------- stegosaurus ----------------
    const body = 'M120,400 C120,370 160,356 200,372 C260,250 480,220 580,350 C630,400 690,410 750,390 C700,450 640,470 580,460 L240,460 C200,460 180,440 160,440 C130,440 118,424 120,400 Z', plates = spikes([[200, 372], [260, 250], [480, 220], [580, 350]], [.12, .27, .42, .57, .72, .87], 27, [48, 68, 82, 82, 68, 48]), tailSp = ['M664,397 L686,346 L692,399', 'M706,398 L734,350 L730,395'];
    const legs = [[236, 284], [310, 352], [456, 500], [526, 574]].map(([a, b]) => leg(a, 460, b, 460, 534)), spots = [el(320, 360, 17, 15), el(390, 336, 20, 17), el(460, 364, 17, 15), el(370, 404, 14, 12), el(520, 400, 15, 13)];
    add({ id: 'stegosaurus', name: 'Stegosaurus', steps: [
      { t: 'A big hill', s: 'Start with a small head on the left. Go up and over like a hill, down to a pointy tail, then back along the bottom.', draw: [L(body, 2.8)] },
      { t: 'Plates', s: 'Draw pointed plates along the back. Make the biggest ones in the middle.', tip: 'Start with a big one in the middle, then do each side.', draw: lines(plates, 2.6) },
      { t: 'Legs and tail spikes', s: 'Draw four short, thick legs. Add two sharp spikes on the tail.', draw: [...lines(legs), ...lines(tailSp, 2.6)] },
      { t: 'Face and spots', s: 'Add an eye, a smile and some spots.', draw: [...eye(158, 390, 9), L(cv('124,416 142,422 162,414'), 2.3), ...lines(spots, 2.2)] }],
    felt: { from: 4, palettes: [{ body: 'light green', plates: 'orange' }, { body: 'light blue', plates: 'purple' }, { body: 'yellow', plates: 'red' }], steps: c => [
      { pen: B, use: ['body'], t: 'Colour the body', s: 'Colour the body and legs. Leave the spots white.', draw: [felt(body, c.body, { not: [...spots, el(158, 390, 11, 11)], angle: 0 }), ...legs.map(d => felt(d + ' Z', c.body, { w: 11, angle: 90 }))] },
      { pen: N, use: ['plates'], t: 'Bright plates', s: 'Colour the plates, the spots and the tail spikes in your brightest pen.', draw: [...plates.map(d => felt(d + ' Z', c.plates, { not: [body], w: 9, angle: 80 })), ...tailSp.map(d => felt(d + ' Z', c.plates, { not: [body], w: 6 })), ...spots.map(d => felt(d, c.plates, { w: 6 }))] }] } });
  }

  { // ---------------- ankylosaurus ----------------
    const body = 'M210,420 C210,270 600,260 610,420 Q410,470 210,420 Z', under = x => { const t = (610 - x) / 400; return 420 + 100 * t * (1 - t); }, head = 'M231,364 C190,330 112,346 104,398 C100,440 160,452 212,421', tail = 'M605,396 C650,404 676,394 698,374 M598,423 C660,436 700,416 714,387', tailFill = 'M605,396 C650,404 676,394 698,374 L714,387 C700,416 660,436 598,423 Z', club = el(728, 358, 34, 31);
    const legs = [[246, 292], [322, 364], [450, 494], [524, 570]].map(([a, b]) => leg(a, under(a), b, under(b), 516)), side = [250, 306, 362, 418, 474, 530].map(x => `M${x},${(under(x) - 24).toFixed(1)} L${x + 20},${(under(x) - 62).toFixed(1)} L${x + 40},${(under(x + 40) - 24).toFixed(1)} Z`), bumps = [[300, 352], [350, 328], [408, 340], [466, 328], [520, 352], [380, 372], [440, 374]].map(([x, y], i) => el(x, y, i > 4 ? 9 : 12, i > 4 ? 8 : 10));
    add({ id: 'ankylosaurus', name: 'Ankylosaurus', steps: [
      { t: 'A turtle shell', s: 'Draw a wide dome, like a turtle shell or a sleepy hill.', tip: 'This dinosaur was as wide as a car, and covered in armour.', draw: [L(body, 2.8)] },
      { t: 'Head and tail', s: 'Draw a round head at one end. At the other end, draw a tail with a big ball on it.', draw: lines([head, tail, club]) },
      { t: 'Short legs', s: 'Draw four short, chunky legs.', draw: lines(legs) },
      { t: 'Armour', s: 'Add an eye and a smile. Draw triangles along the side and bumps all over the back.', draw: [...eye(152, 384, 9), L(cv('108,414 128,422 152,414'), 2.3), ...lines(side, 2.2), ...lines(bumps, 2)] }],
    felt: { from: 4, palettes: [{ shell: 'brown', skin: 'light brown', spikes: 'yellow' }, { shell: 'blue', skin: 'light blue', spikes: 'orange' }, { shell: 'green', skin: 'light green', spikes: 'yellow' }], steps: c => [
      { pen: B, use: ['skin', 'spikes'], t: 'Light colours first', s: 'Colour the head, legs and tail. Then do the triangles and bumps with the narrow end.', draw: [felt(head + ' Z', c.skin, { not: [body, el(152, 384, 11, 11)], angle: 0 }), felt(tailFill, c.skin, { not: [body, club], w: 9, angle: 0 }), ...legs.map(d => felt(d + ' Z', c.skin, { not: [body], w: 11, angle: 90 })), ...[...side, ...bumps].map(d => felt(d, c.spikes, { w: 6 }))] },
      { pen: B, use: ['shell'], t: 'The armour', s: 'Let it dry. Colour the shell and the ball on the tail, going around the triangles and bumps.', draw: [felt(body, c.shell, { not: [...side, ...bumps], angle: 0 }), felt(club, c.shell, { angle: 30 })] }] } });
  }

  { // ---------------- triceratops face ----------------
    const face = el(400, 380, 110, 130), frill = 'M292,404 C150,380 150,90 400,80 C650,90 650,380 508,404', horn = 'M318,293 C300,240 290,190 296,140 C330,180 350,220 362,258', nose = 'M378,412 Q386,374 400,346 Q414,374 422,412 Q400,424 378,412 Z', rim = spikes([[292, 404], [150, 380], [150, 90], [400, 80]], [.2, .37, .54, .71, .88], 22, 34), rims = [...rim, ...rim.map(d => mir(d))];
    add({ id: 'tri-face', name: 'Triceratops face', steps: [
      { t: 'An egg face', s: 'Draw an egg standing up, near the bottom of your paper.', tip: 'Triceratops means "three-horned face". Can you guess what comes next?', draw: [L(face, 2.8)] },
      { t: 'The big frill', s: 'Start at one side of the face. Go up and all the way around to the other side.', draw: [L(frill, 2.8)] },
      { t: 'Three horns', s: 'Draw two tall horns on the top of the head, and one short horn on the nose.', draw: [...lines(two(horn)), L(nose, 2.6)] },
      { t: 'Face and spikes', s: 'Add two eyes and a smile. Draw little spikes all around the frill.', draw: [...eye(346, 350, 13), ...eye(454, 350, 13), L(cv('350,446 376,464 400,468 424,464 450,446'), 2.5), ...lines(rims, 2.4)] }],
    felt: { from: 4, palettes: [{ skin: 'light green', frill: 'orange', horns: 'yellow' }, { skin: 'light blue', frill: 'pink', horns: 'yellow' }, { skin: 'orange', frill: 'turquoise', horns: 'light brown' }], steps: c => [
      { pen: B, use: ['horns', 'skin'], t: 'Horns and face', s: 'Colour the horns and spikes first. Then colour the face, going around the eyes.', draw: [...two(horn + ' Z').map(d => felt(d, c.horns, { not: [face], w: 9, angle: 90 })), felt(nose, c.horns, { w: 7, angle: 90 }), ...rims.map(d => felt(d + ' Z', c.horns, { not: [frill + ' Z'], w: 6 })), felt(face, c.skin, { not: [nose, el(346, 350, 16, 16), el(454, 350, 16, 16)], angle: 90 })] },
      { pen: B, use: ['frill'], t: 'A bright frill', s: 'Let it dry. Colour the frill with stripes, going around the horns.', draw: [felt(frill + ' Z', c.frill, { not: [face, ...two(horn + ' Z')], angle: 90 })] }] } });
  }

  { // ---------------- baby dinosaur ----------------
    const zig = l('230,330 272,375 315,330 357,375 400,330 443,375 485,330 528,375 570,330'), egg = 'M230,330 C232,470 310,540 400,540 C490,540 568,470 570,330', head = 'M352,370 C356,320 350,280 320,266 C270,268 232,244 236,200 C240,150 300,120 370,122 C450,126 478,180 470,250 C468,300 470,330 474,342', headFull = head + ' L443,375 L400,330 L357,375 Z', back = spikes([[370, 122], [450, 126], [478, 180], [470, 250]], [.08, .4, .72], 20, 32).concat(spikes([[470, 250], [468, 300], [470, 330], [474, 342]], [.3], 19, 28)), spots = [[290, 420, 17], [350, 474, 13], [400, 416, 15], [452, 480, 17], [512, 420, 13]].map(([x, y, r]) => el(x, y, r, r));
    add({ id: 'baby-dino', name: 'Baby dinosaur', steps: [
      { t: 'A cracked egg', s: 'Draw a big zigzag. Join the two ends with a round curve underneath, like a bowl.', draw: lines([zig, egg]) },
      { t: 'Peep out!', s: 'Draw a round head with a bumpy nose on the left. Bring the neck down into the egg.', draw: [L(head, 2.8)] },
      { t: 'A happy face', s: 'Add a big eye, a nose dot and a smile.', draw: [...eye(332, 180, 17), dot(262, 184), L(cv('250,224 280,238 314,226'), 2.5)] },
      { t: 'Spikes and spots', s: 'Draw spikes down the back of the head. Add spots to the egg.', tip: 'What will you name your baby dinosaur?', draw: [...lines(back, 2.5), ...lines(spots, 2)] }],
    felt: { from: 4, palettes: [{ dino: 'light green', spikes: 'orange', spots: 'light blue' }, { dino: 'purple', spikes: 'yellow', spots: 'pink' }, { dino: 'turquoise', spikes: 'red', spots: 'orange' }], steps: c => [
      { pen: B, use: ['dino'], t: 'Colour the baby', s: 'Colour the head and neck. Leave the eye, and keep the egg white.', draw: [felt(headFull, c.dino, { not: [el(332, 180, 20, 20)], angle: 0 })] },
      { pen: N, use: ['spikes', 'spots'], t: 'Spikes and spots', s: 'Use the narrow end for the spikes and the spots on the egg.', draw: [...back.map(d => felt(d + ' Z', c.spikes, { not: [headFull], w: 6 })), ...spots.map(d => felt(d, c.spots, { w: 6 }))] }] } });
  }
})();
