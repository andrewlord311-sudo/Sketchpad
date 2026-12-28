/* Easy pictures: four pencil steps, no guide lines, nothing to rub out.
   `felt` holds the felt pen ending (same shape as the entries in felt.js). */
(function () {
  const { c: cv, l, el, mir, move, L, shade, felt } = Pencil;
  const B = 'broad', N = 'narrow';
  const blob = d => shade(d, 1, { gap: 1.4, a: 1 });
  const eye = (x, y, r) => [L(el(x, y, r, r * 1.15), 2.2), shade(el(x, y, r - 1, r * 1.15 - 1), (a, b) => Math.hypot(a - x + r * .3, b - y + r * .4) < r * .34 ? 0 : 1, { gap: 1.3, a: 1 })];
  const two = d => [d, mir(d)], lines = (ds, w) => ds.map(d => L(d, w || 2.8));
  const coat = (d, col, dx, dy, o) => felt(d, col, Object.assign({ edge: 0, angle: 30 }, o, { not: [move(d, dx, dy), ...((o && o.not) || [])] }));
  const add = p => PICTURES.push(Object.assign({ level: 1 }, p));

  { // ---------------- fish ----------------
    const body = el(370, 300, 190, 125), tail = 'M545,252 C590,235 640,190 690,180 C668,240 664,260 664,300 C664,340 668,360 690,420 C640,410 590,365 545,348', fins = ['M300,184 C325,95 430,95 460,190', 'M340,423 C350,490 415,490 430,419'];
    const s1 = 'M384,176 Q412,300 384,424', s2 = 'M424,181 Q452,300 424,419', s3 = 'M468,193 Q494,300 468,407', band = 'M384,170 Q412,300 384,430 L424,430 Q452,300 424,170 Z', back = 'M468,185 Q494,300 468,415 L580,415 L580,185 Z', bub = [el(118, 214, 17, 17), el(88, 150, 23, 23), el(132, 98, 13, 13)];
    add({ id: 'fish', name: 'Fish', uses: ['lines', 'shapes'], steps: [
      { t: 'One big oval', s: 'Draw a big fat oval, like an egg lying down. That is the whole body!', tip: 'Leave space on the right for the tail.', draw: [L(body, 2.8)] },
      { t: 'Tail and fins', s: 'Add a wavy tail at the back. Draw one curved fin on the top and one underneath.', draw: lines([tail, ...fins]) },
      { t: 'A friendly face', s: 'Draw a round eye and a smile. Then add a curved line behind the eye.', draw: [...eye(262, 262, 21), L(cv('192,334 220,352 252,344'), 2.6), L(cv('314,212 336,300 314,388'), 2.4)] },
      { t: 'Stripes and bubbles', s: 'Draw three curved lines down the body. Add some bubbles in front of the mouth.', tip: 'Make it yours! Try spots, zigzags or hearts instead.', draw: [...lines([s1, s2, s3], 2.4), ...lines(bub, 2)] }],
    felt: { from: 4, palettes: [{ main: 'orange', stripe: 'yellow', water: 'light blue' }, { main: 'light blue', stripe: 'purple', water: 'turquoise' }, { main: 'pink', stripe: 'light green', water: 'light blue' }], steps: c => [
      { pen: B, use: ['stripe', 'water'], t: 'Stripes first', s: 'Colour the stripe and the back end. Then do the tail and the bubbles.', draw: [felt(band, c.stripe, { in: body, angle: 90 }), felt(back, c.stripe, { in: body, angle: 90 }), felt(tail + ' Z', c.stripe, { angle: 0, not: [body] }), ...bub.map(d => felt(d, c.water, { w: 7 }))] },
      { pen: B, use: ['main'], t: 'The rest of the fish', s: 'Colour the body and fins. Go carefully around the eye.', draw: [felt(body, c.main, { not: [band, back, el(262, 262, 24, 27)], angle: 0 }), ...fins.map(d => felt(d + ' Z', c.main, { not: [body], angle: 70 }))] }] } });
  }

  { // ---------------- ladybird ----------------
    const body = el(400, 330, 180, 170), head = 'M310,183 C310,90 490,90 490,183', sp = [...two(el(312, 268, 30, 30)), ...two(el(290, 370, 26, 26)), ...two(el(350, 436, 22, 22))];
    add({ id: 'ladybird', name: 'Ladybird', uses: ['shapes', 'lines'], steps: [
      { t: 'A big circle', s: 'Draw a big round circle for the body.', tip: 'It does not need to be perfect. Real ladybirds are not perfect circles!', draw: [L(body, 2.8)] },
      { t: 'Head and wings', s: 'Draw a bump on the top for the head. Then draw a line straight down the middle to make two wings.', draw: lines([head, 'M400,160 L400,500']) },
      { t: 'Eyes and legs', s: 'Add two eyes and two curly feelers. Draw three bent legs on each side.', draw: [...eye(362, 150, 12), ...eye(438, 150, 12), ...lines(two(cv('360,119 346,80 312,64')), 2.4), ...['241,250 196,222 168,242', '220,330 168,330 144,356', '241,410 196,440 178,476'].flatMap(p => lines(two(l(p)), 3))] },
      { t: 'Spots', s: 'Draw three spots on one wing. Then copy them on the other wing. Fill them in.', tip: 'How many spots will yours have?', draw: sp.flatMap(d => [L(d, 2.2), blob(d)]) }],
    felt: { from: 4, palettes: [{ wings: 'red', head: 'grey' }, { wings: 'yellow', head: 'brown' }, { wings: 'turquoise', head: 'purple' }], steps: c => [
      { pen: B, use: ['wings'], t: 'Bright wings', s: 'Colour both wings, but leave the spots for later. Go around the edge first.', draw: [felt(body, c.wings, { not: sp, angle: 75 })] },
      { pen: B, use: ['wings', 'head'], t: 'Head and shadow', s: 'Colour the head. When the wings are dry, go over the bottom of them again to make a shadow.', draw: [felt(head + ' Z', c.head, { not: [body, el(362, 150, 14, 16), el(438, 150, 14, 16)], angle: 0 }), coat(body, c.wings, 0, -44, { not: sp })] }] } });
  }

  { // ---------------- snail ----------------
    const shell = el(440, 270, 150, 145), P = []; for (let i = 0; i <= 60; i++) { const t = i / 60, a = Math.PI * (.75 + 4.6 * t), r = 1 - t * .93; P.push([+(440 + Math.cos(a) * 150 * r).toFixed(1), +(270 + Math.sin(a) * 145 * r).toFixed(1)]); }
    const body = 'M322,359 C300,330 290,270 262,236 C236,206 186,222 180,262 C174,310 196,350 204,392 C210,430 240,452 290,452 L600,452 C640,452 680,448 704,440 C650,428 600,400 564,351', full = body + ' L440,270 Z';
    const ticks = Array.from({ length: 11 }, (_, i) => { const a = Math.PI * (-.86 + i * .165), s = (r) => `${(440 + Math.cos(a) * 150 * r).toFixed(1)},${(270 + Math.sin(a) * 145 * r).toFixed(1)}`; return `M${s(.94)} L${s(.76)}`; });
    add({ id: 'snail', name: 'Snail', uses: ['shapes', 'lines'], steps: [
      { t: 'A round shell', s: 'Draw a big circle. Leave space on the left for the head.', draw: [L(shell, 2.8)] },
      { t: 'A swirl', s: 'Start at the edge of the shell. Go round and round, getting smaller, until you reach the middle.', tip: 'Go slowly and try to keep the gap the same size.', draw: [L(cv(P), 2.6)] },
      { t: 'The body', s: 'Start at the shell. Go up and over for the head, then down and along the ground to a pointy tail.', draw: lines([body]) },
      { t: 'Face and stripes', s: 'Add two long stalks with eyes on top, and a smile. Then draw little lines around the shell.', draw: [...lines(['M208,224 L184,164', 'M244,224 L254,154']), ...eye(180, 148, 15), ...eye(257, 138, 15), L(cv('190,284 206,298 228,292'), 2.5), ...lines(ticks, 2.2)] }],
    felt: { from: 4, palettes: [{ shell: 'orange', dark: 'brown', body: 'light green' }, { shell: 'light blue', dark: 'purple', body: 'yellow' }, { shell: 'pink', dark: 'dark pink', body: 'turquoise' }], steps: c => [
      { pen: B, use: ['body', 'shell'], t: 'Body and shell', s: 'Colour the body first. Then colour the whole shell, right over the swirl.', draw: [felt(full, c.body, { not: [shell], angle: 0 }), felt(shell, c.shell, { angle: 45 })] },
      { pen: N, use: ['dark'], t: 'Follow the swirl', s: 'Let it dry. Draw along inside the swirl with a darker pen, so the shell gets a stripe.', draw: [L(cv(P.map(([x, y], i) => { const r = 1 - i / 60 * .93, k = (r - .1) / r; return [440 + (x - 440) * k, 270 + (y - 270) * k]; }).slice(0, 50)), 9, { col: c.dark, taper: 0, a: .7 })] }] } });
  }

  { // ---------------- chick ----------------
    const zig = l('230,330 272,375 315,330 357,375 400,330 443,375 485,330 528,375 570,330'), egg = 'M230,330 C232,470 310,540 400,540 C490,540 568,470 570,330', eggFull = zig + ' ' + 'C568,470 490,540 400,540 C310,540 232,470 230,330 Z', head = 'M256,358 C240,190 320,110 400,110 C480,110 560,190 544,358', headFull = head + ' L528,375 L485,330 L443,375 L400,330 L357,375 L315,330 L272,375 Z';
    const wing = 'M257,265 C214,246 186,262 178,292 C204,296 230,308 253,322', beak = l('400,262 426,284 400,308 374,284') + ' Z', spots = [[290, 420, 17], [350, 474, 13], [400, 416, 15], [452, 480, 17], [512, 420, 13]].map(([x, y, r]) => el(x, y, r, r));
    add({ id: 'chick', name: 'Hatching chick', uses: ['shapes', 'lines'], steps: [
      { t: 'A cracked egg', s: 'Draw a big zigzag. Join the two ends with a round curve underneath, like a bowl.', tip: 'Zig, zag, zig, zag. Four big points going down is plenty.', draw: lines([zig, egg]) },
      { t: 'A round head', s: 'Draw a big hill coming up out of the egg.', draw: lines([head]) },
      { t: 'A sweet face', s: 'Add two eyes, and a diamond for the beak with a line across it.', draw: [...eye(340, 252, 16), ...eye(460, 252, 16), L(beak, 2.6), L('M374,284 L426,284', 2.2)] },
      { t: 'Wings and fluff', s: 'Draw a little wing on each side and three hairs on the top. Add spots to the egg.', draw: [...lines(two(wing)), ...lines([cv('400,110 392,78 368,62'), cv('400,110 402,74 398,48'), cv('400,110 412,80 434,66')], 2.4), ...lines(spots, 2)] }],
    felt: { from: 4, palettes: [{ chick: 'yellow', beak: 'orange', spots: 'light blue', cheeks: 'pink' }, { chick: 'light blue', beak: 'yellow', spots: 'dark pink', cheeks: 'pink' }, { chick: 'pink', beak: 'orange', spots: 'purple', cheeks: 'dark pink' }], steps: c => [
      { pen: B, use: ['chick'], t: 'Fluffy chick', s: 'Colour the head and wings. Leave the eyes and beak. Keep the egg white.', draw: [felt(headFull, c.chick, { not: [beak, el(340, 252, 18, 21), el(460, 252, 18, 21)], angle: 90 }), ...two(wing + ' Z').map(d => felt(d, c.chick, { not: [headFull], w: 9, angle: 10 }))] },
      { pen: N, use: ['beak', 'spots', 'cheeks'], t: 'Little bits', s: 'Use the narrow end for the beak and the spots. Add two round cheeks.', draw: [felt(beak, c.beak, { w: 6 }), ...spots.map(d => felt(d, c.spots, { w: 6 })), ...two(el(304, 298, 21, 15)).map(d => felt(d, c.cheeks, { w: 6 }))] }] } });
  }

  { // ---------------- bunny ----------------
    const head = el(400, 370, 160, 140), ear = 'M318,250 C268,130 280,48 322,46 C368,44 384,140 376,231', inn = 'M334,206 C308,140 310,88 326,84 C346,86 356,140 354,200', nose = 'M380,390 Q400,380 420,390 Q416,408 400,414 Q384,408 380,390 Z', teeth = 'M387,444 L387,470 L413,470 L413,444', bow = 'M383,532 C345,492 302,498 298,540 C302,582 345,580 383,546', knot = el(400, 539, 18, 16);
    add({ id: 'bunny', name: 'Bunny face', uses: ['shapes', 'sizes'], steps: [
      { t: 'A round head', s: 'Draw a wide circle near the bottom of your paper.', tip: 'Leave lots of room above it. Bunny ears are very long!', draw: [L(head, 2.8)] },
      { t: 'Two long ears', s: 'Draw two tall ears. Then draw a smaller shape inside each one.', draw: [...lines(two(ear)), ...lines(two(inn), 2.2)] },
      { t: 'The face', s: 'Add two eyes, and a small nose in the middle. Draw a line down, then two curves for a smile, and two big teeth.', draw: [...eye(338, 350, 18), ...eye(462, 350, 18), L(nose, 2.4), L('M400,414 L400,434', 2.4), ...lines(two(cv('400,434 382,448 358,440')), 2.4), L(teeth, 2.2), L('M400,446 L400,470', 2)] },
      { t: 'Whiskers and a bow', s: 'Flick three whiskers on each side. Draw a bow under the chin.', draw: [...['322,400 260,388 190,390', '322,412 256,412 188,424', '324,424 264,436 200,458'].flatMap(p => lines(two(cv(p)), 1.8)), L(knot, 2.6), ...lines(two(bow), 2.6)] }],
    felt: { from: 4, palettes: [{ fur: 'light brown', soft: 'pink', bow: 'purple' }, { fur: 'grey', soft: 'pink', bow: 'red' }, { fur: 'light blue', soft: 'yellow', bow: 'dark pink' }], steps: c => [
      { pen: B, use: ['fur'], t: 'Soft fur', s: 'Colour the head and the outside of the ears. Leave the eyes, nose and teeth.', draw: [felt(head, c.fur, { not: [nose, teeth + ' Z', el(338, 350, 20, 23), el(462, 350, 20, 23)], angle: 80 }), ...two(ear + ' Z').map((d, i) => felt(d, c.fur, { not: [head, two(inn + ' Z')[i]], angle: 90 }))] },
      { pen: N, use: ['soft', 'bow'], t: 'Ears, nose and bow', s: 'Use the narrow end for the small bits. Colour the nose, inside the ears, and the bow.', draw: [felt(nose, c.soft, { w: 6 }), ...two(inn + ' Z').map(d => felt(d, c.soft, { w: 8, angle: 90 })), ...two(bow + ' Z').map(d => felt(d, c.bow, { w: 9, angle: 0, not: [knot, head] })), felt(knot, c.bow, { w: 6 })] }] } });
  }

  { // ---------------- penguin ----------------
    const body = el(400, 310, 145, 205), tum = 'M400,215 C360,165 300,190 306,260 C280,330 290,480 400,488 C510,480 520,330 494,260 C500,190 440,165 400,215 Z', flip = 'M261,250 C214,290 186,360 198,408 C232,398 250,378 259,355', foot = 'M318,479 C262,496 266,532 320,530 C362,530 380,522 376,512', beak = 'M376,264 L424,264 L400,296 Z';
    const flake = (x, y, r) => [0, 60, 120].map(a => { const t = a * Math.PI / 180, u = Math.cos(t) * r, v = Math.sin(t) * r; return `M${(x - u).toFixed(1)},${(y - v).toFixed(1)} L${(x + u).toFixed(1)},${(y + v).toFixed(1)}`; }).join(' '), snow = [[120, 130, 24], [200, 230, 16], [90, 330, 18], [670, 110, 18], [610, 220, 22], [710, 310, 24]].map(f => flake(...f));
    add({ id: 'penguin', name: 'Penguin', uses: ['shapes', 'lines'], steps: [
      { t: 'A tall egg', s: 'Draw a tall egg shape in the middle of your paper.', draw: [L(body, 2.8)] },
      { t: 'The white tummy', s: 'Inside the egg, draw a shape like a heart with a very round bottom.', tip: 'The two bumps at the top go around the eyes.', draw: [L(tum, 2.6)] },
      { t: 'Eyes and beak', s: 'Put an eye in each bump. Draw a triangle beak between them, pointing down.', draw: [...eye(352, 238, 14), ...eye(448, 238, 14), L(beak, 2.6)] },
      { t: 'Flippers, feet and snow', s: 'Add a flipper on each side and two flat feet. Draw snowflakes by crossing three little lines.', draw: [...lines(two(flip)), ...lines(two(foot)), ...snow.map(d => L(d, 2.4, { a: .5 }))] }],
    felt: { from: 4, palettes: [{ body: 'blue', beak: 'orange', snow: 'light blue' }, { body: 'black', beak: 'yellow', snow: 'light blue' }, { body: 'purple', beak: 'orange', snow: 'pink' }], steps: c => [
      { pen: N, use: ['beak', 'snow'], t: 'Beak, feet and snow', s: 'Use the narrow end. Colour the beak and feet, then go over the snowflakes.', draw: [felt(beak, c.beak, { w: 6 }), ...two(foot + ' Z').map(d => felt(d, c.beak, { w: 7, angle: 0, not: [body] })), ...snow.map(d => L(d, 6, { col: c.snow, taper: 0 }))] },
      { pen: B, use: ['body'], t: 'Body and flippers', s: 'Colour around the outside of the tummy, and the flippers. Keep the tummy white.', draw: [felt(body, c.body, { not: [tum], angle: 90 }), ...two(flip + ' Z').map(d => felt(d, c.body, { w: 10, angle: 90, not: [body] }))] }] } });
  }

  { // ---------------- ice cream ----------------
    const wave = '272,312 300,338 332,318 366,344 400,320 434,344 468,318 500,338 528,312', low = 'M272,312 C256,160 544,160 528,312', lowFull = cv(wave) + ' C544,160 256,160 272,312 Z', top = 'M308,226 C300,84 500,84 492,226', topFull = top + ' Z', cone = 'M298,338 L400,570 L502,338', cherry = el(400, 91, 28, 28);
    const waffle = [340, 380, 420, 460].flatMap(a => { const y = (798.64 - a) / .88, x = a + .44 * (y - 336); return two(`M${a + 4.4},346 L${x.toFixed(1)},${y.toFixed(1)}`); });
    const spr = [[350, 160, 30], [430, 150, -40], [390, 185, 10], [320, 262, -30], [372, 270, 50], [430, 250, 0], [480, 276, 60]].map(([x, y, a]) => { const u = Math.cos(a * Math.PI / 180) * 10, v = Math.sin(a * Math.PI / 180) * 10; return `M${(x - u).toFixed(1)},${(y - v).toFixed(1)} L${(x + u).toFixed(1)},${(y + v).toFixed(1)}`; });
    add({ id: 'ice-cream', name: 'Ice cream', uses: ['shapes', 'lines'], steps: [
      { t: 'The first scoop', s: 'Draw a round hill. Join the bottom with a wavy line, like melting drips.', draw: lines([low, cv(wave)]) },
      { t: 'Another scoop', s: 'Draw a smaller hill sitting on top of the first one.', tip: 'Still hungry? Leave room and add a third!', draw: lines([top]) },
      { t: 'The cone', s: 'Draw a big V under the drips. Add slanting lines one way, then the other way, to make a waffle pattern.', draw: [...lines([cone]), ...lines(waffle, 1.9)] },
      { t: 'Cherry and sprinkles', s: 'Put a cherry on the top with a bendy stalk. Add sprinkles with short little lines.', draw: [...lines([cherry, cv('402,64 412,40 438,26')], 2.6), ...lines(spr, 3)] }],
    felt: { from: 4, palettes: [{ low: 'pink', top: 'light brown', cone: 'orange', cherry: 'red' }, { low: 'light green', top: 'yellow', cone: 'light brown', cherry: 'red' }, { low: 'light blue', top: 'purple', cone: 'orange', cherry: 'dark pink' }], steps: c => [
      { pen: B, use: ['low', 'top'], t: 'Two flavours', s: 'Colour each scoop a different flavour. Let the first one dry before you start the second.', draw: [felt(lowFull, c.low, { angle: 10 }), felt(topFull, c.top, { not: [lowFull], angle: 10 })] },
      { pen: B, use: ['cone', 'cherry'], t: 'Cone and cherry', s: 'Colour the cone, right over the waffle lines. Use the narrow end for the cherry, and leave a white shiny spot.', draw: [felt('M286,310 L400,570 L514,310 Z', c.cone, { not: [lowFull], angle: 66 }), felt(cherry, c.cherry, { w: 7, not: [el(390, 82, 7, 6)] })] }] } });
  }

  { // ---------------- rocket ----------------
    const body = 'M400,60 C470,130 480,250 480,430 L320,430 C320,250 330,130 400,60 Z', fin = 'M322,325 C262,362 236,430 244,496 L320,430', win = el(400, 235, 42, 42), glass = el(400, 235, 27, 27), nose = 'M346,152 Q400,176 454,152', flame = 'M345,430 C326,496 372,506 400,576 C428,506 474,496 455,430', flameIn = 'M372,430 C366,470 390,480 400,520 C410,480 434,470 428,430';
    const star = (x, y, r) => l(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; return [+(x + Math.cos(a) * q).toFixed(1), +(y + Math.sin(a) * q).toFixed(1)]; })) + ' Z', stars = [star(150, 130, 30), star(216, 300, 20), star(660, 180, 28), star(596, 320, 20), star(120, 440, 22)], planet = el(660, 460, 52, 52);
    add({ id: 'rocket', name: 'Rocket', uses: ['shapes', 'lines'], steps: [
      { t: 'The rocket', s: 'Draw a tall shape with a pointy top and a flat bottom, like a big candle flame.', draw: [L(body, 2.8)] },
      { t: 'Window and nose', s: 'Draw a curved line near the top. Then draw a round window with a smaller circle inside.', draw: lines([nose, win, glass], 2.5) },
      { t: 'Fins and fire', s: 'Add a pointy fin on each side. Draw a big flame underneath, with a little flame inside it.', draw: [...lines(two(fin)), ...lines([flame, flameIn], 2.6)] },
      { t: 'Out in space', s: 'Fill the sky with stars and a moon. Who is flying your rocket? Draw them in the window!', draw: [...lines(stars, 2.2), L(planet, 2.5), L(el(642, 444, 12, 10), 1.8), L(el(676, 478, 9, 8), 1.8)] }],
    felt: { from: 4, palettes: [{ body: 'light blue', fins: 'red', flame: 'orange', star: 'yellow' }, { body: 'pink', fins: 'purple', flame: 'orange', star: 'yellow' }, { body: 'light green', fins: 'blue', flame: 'red', star: 'yellow' }], steps: c => [
      { pen: B, use: ['star', 'body'], t: 'Light colours first', s: 'Colour the stars, the little flame and the moon. Then colour the rocket, but leave the window white.', draw: [...stars.map(d => felt(d, c.star, { w: 7 })), felt(flameIn + ' Z', c.star, { w: 9, angle: 90 }), felt(planet, c.star, { angle: -20 }), felt(body, c.body, { not: [win, 'M330,40 L470,40 L470,152 L454,152 Q400,176 346,152 L330,152 Z'], angle: 90 })] },
      { pen: B, use: ['fins', 'flame'], t: 'Nose, fins and fire', s: 'Colour the nose, the fins and the ring around the window. Then do the big flame, stopping at the little one.', draw: [felt(body, c.fins, { in: 'M330,40 L470,40 L470,152 L454,152 Q400,176 346,152 L330,152 Z', w: 11, angle: 0 }), ...two(fin + ' Z').map(d => felt(d, c.fins, { angle: 60, not: [body] })), felt(win, c.fins, { w: 7, not: [glass] }), felt(flame + ' Z', c.flame, { w: 11, not: [flameIn + ' Z'], angle: 90 })] }] } });
  }

  { // ---------------- monster truck ----------------
    const wh = [240, 560], tyre = wh.map(x => el(x, 421, 105, 105)), hub = wh.map(x => el(x, 421, 46, 46)), body = 'M130,316 L130,240 Q130,228 142,228 L300,228 L336,146 Q340,138 350,138 L494,138 Q504,138 508,146 L544,228 L660,240 Q672,242 674,254 L680,316 Z', bars = 'M343,402 L457,402 M344,436 L456,436 M380,316 L372,402 M420,316 L428,402', barFill = 'M343,402 L372,402 L380,316 L420,316 L428,402 L457,402 L456,436 L344,436 Z', win = ['M322,226 L352,160 L416,160 L416,226 Z', 'M432,160 L488,160 L518,226 L432,226 Z'], light = el(656, 268, 11, 14), flame0 = 'M150,304 L150,250 C200,244 220,262 290,250 C270,266 290,272 350,268 C320,284 340,290 400,288 C370,302 340,304 300,304 Z', flame = move(mir(flame0), -16, 0);
    const tread = wh.flatMap(x => Array.from({ length: 14 }, (_, i) => { const a = i * Math.PI / 7, u = Math.cos(a), v = Math.sin(a); return `M${(x + u * 80).toFixed(1)},${(421 + v * 80).toFixed(1)} L${(x + u * 103).toFixed(1)},${(421 + v * 103).toFixed(1)}`; }));
    add({ id: 'monster-truck', name: 'Monster truck', uses: ['shapes', 'lines'], steps: [
      { t: 'Two giant wheels', s: 'Draw two huge circles side by side, with a gap between them.', tip: 'The wheels are the biggest part, so make them really big!', draw: lines(tyre) },
      { t: 'The truck', s: 'Draw a long box on top of the wheels. Add a smaller box above it for the driver. Join it all together with short straight lines in the middle.', draw: lines([body, bars]) },
      { t: 'Windows and hubs', s: 'Draw two windows. Put a smaller circle inside each wheel, and a light at the front.', draw: [...lines(win, 2.4), ...lines(hub, 2.5), L(light, 2.2)] },
      { t: 'Flames and tyres', s: 'Draw flames along the side, starting at the front and blowing backwards. Add short lines around each tyre for grip.', tip: 'Give your truck a name and write it on the door.', draw: [L(flame, 2.4), ...lines(tread, 2.2)] }],
    felt: { from: 4, palettes: [{ truck: 'blue', flame: 'yellow', glass: 'light blue', tyre: 'grey' }, { truck: 'light green', flame: 'orange', glass: 'light blue', tyre: 'grey' }, { truck: 'red', flame: 'yellow', glass: 'light blue', tyre: 'grey' }], steps: c => [
      { pen: B, use: ['flame', 'glass', 'tyre'], t: 'Light colours first', s: 'Colour the flames, hubs and light. Then do the windows and the big tyres.', draw: [felt(flame, c.flame, { w: 9, angle: 0 }), ...hub.map(d => felt(d, c.flame, { w: 10 })), felt(light, c.flame, { w: 6 }), ...win.map(d => felt(d, c.glass, { w: 9, angle: 60 })), ...tyre.map((d, i) => felt(d, c.tyre, { not: [hub[i]], angle: 45 })), felt(barFill, c.tyre, { w: 9, angle: 0 })] },
      { pen: B, use: ['truck'], t: 'Paint the truck', s: 'Let the flames dry. Colour the truck around them, with long stripes from end to end.', draw: [felt(body, c.truck, { not: [flame, light, ...win], angle: 0 })] }] } });
  }

  { // ---------------- snow leopard ----------------
    const head = el(400, 270, 150, 130), ear = 'M278,194 C238,150 250,100 296,104 C326,108 336,134 338,151', muz = el(400, 320, 62, 44), nose = 'M382,296 Q400,288 418,296 Q414,312 400,318 Q386,312 382,296 Z', scarf = 'M300,367 C268,390 274,430 310,438 Q400,464 490,438 C526,430 532,390 500,367', scarfFill = scarf + ' Q400,430 300,367 Z', end = 'M430,450 L444,562 L506,552 L484,440';
    const sp = [[400, 172, 15, 10], [356, 186, 12, 9], [444, 186, 12, 9], [288, 256, 10, 14], [512, 256, 10, 14], [286, 304, 9, 12], [514, 304, 9, 12], [400, 206, 11, 8]].map(q => el(...q)), bandsS = ['M330,392 L336,440', 'M368,400 L370,447', 'M432,400 L430,450', 'M470,392 L464,445'], bandsE = ['M434,484 L491,476', 'M438,516 L497,508'];
    add({ id: 'snow-leopard', name: 'Cheeky snow leopard', uses: ['shapes', 'sizes'], steps: [
      { t: 'A round head', s: 'Draw a big wide circle. Leave some space underneath for the scarf.', draw: [L(head, 2.8)] },
      { t: 'Ears and scarf', s: 'Draw two round ears. Then draw a cosy scarf under the chin, with one end hanging down.', draw: [...lines(two(ear)), ...lines([scarf, end])] },
      { t: 'A cheeky face', s: 'Add two eyes and a nose. Draw a sideways smile with one little tooth peeking out.', draw: [...eye(338, 250, 17), ...eye(462, 250, 17), L(nose, 2.4), L(cv('400,318 402,336 424,344 450,326'), 2.5), L('M420,343 L427,358 L435,339', 2.2)] },
      { t: 'Spots and stripes', s: 'Draw spots around the edge of the face. Add stripes to the scarf.', tip: 'Real snow leopards wrap their long furry tails around them like a scarf!', draw: [...lines(sp, 2.1), ...lines([...bandsS, ...bandsE], 2.2)] }],
    felt: { from: 4, palettes: [{ fur: 'grey', spots: 'black', scarf: 'red' }, { fur: 'light blue', spots: 'blue', scarf: 'yellow' }, { fur: 'light brown', spots: 'brown', scarf: 'turquoise' }], steps: c => [
      { pen: B, use: ['fur', 'scarf'], t: 'Fur and scarf', s: 'Colour the head and ears. Leave the eyes, and keep the part around the mouth white. Then colour the scarf.', draw: [felt(head, c.fur, { not: [muz, ...sp, el(338, 250, 20, 23), el(462, 250, 20, 23)], angle: 80 }), ...two(ear + ' Z').map(d => felt(d, c.fur, { not: [head], w: 10, angle: 90 })), felt(scarfFill, c.scarf, { not: [head], angle: 0 }), felt(end + ' Z', c.scarf, { not: [scarfFill], w: 11, angle: 85 })] },
      { pen: N, use: ['spots', 'scarf'], t: 'Spots and stripes', s: 'Colour the spots with the narrow end. Go over some of the scarf stripes again to make them darker.', draw: [...sp.map(d => felt(d, c.spots, { w: 5 })), ...[['M330,340 L336,470 L370,470 L368,340 Z', scarfFill], ['M432,340 L430,470 L464,470 L470,340 Z', scarfFill], ['M400,486 L530,474 L530,506 L400,520 Z', end + ' Z']].map(([d, i]) => felt(d, c.scarf, { in: i, edge: 0, not: [head], w: 9, angle: 90 }))] }] } });
  }
})();
