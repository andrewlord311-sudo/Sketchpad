/* Magic and wizards: easy pictures in four steps, our own designs with plain names.
   Same shape as pictures-easy.js; `group: 'magic'` gives them their own row on the home page. */
(function () {
  const { c: cv, l, el, mir, move, L, shade, felt } = Pencil;
  const B = 'broad', N = 'narrow', two = d => [d, mir(d)], lines = (ds, w) => ds.map(d => L(d, w || 2.8));
  const eye = (x, y, r) => [L(el(x, y, r, r), 2.2), shade(el(x, y, r - 1, r - 1), (a, b) => Math.hypot(a - x + r * .3, b - y + r * .35) < r * .32 ? 0 : 1, { gap: 1.3, a: 1 })];
  const star = (x, y, r) => l(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; return [+(x + Math.cos(a) * q).toFixed(1), +(y + Math.sin(a) * q).toFixed(1)]; })) + ' Z';
  // points along a slanting stick: a = how far along, b = how far to the side
  const slant = (ox, oy, ux, uy) => (a, b) => `${(ox + a * ux - b * uy).toFixed(1)},${(oy + a * uy + b * ux).toFixed(1)}`;
  const coat = (d, col, dx, dy, not) => felt(d, col, { edge: 0, angle: 30, not: [move(d, dx, dy), ...(not || [])] });
  const add = p => PICTURES.push(Object.assign({ level: 1, group: 'magic', uses: ['shapes', 'lines'] }, p));

  { // ---------------- winged ball ----------------
    const ball = el(400, 330, 95, 95), wing = 'M478,276 C520,200 610,140 720,130 C706,160 690,176 664,186 C676,196 650,224 624,226 C632,244 600,266 574,262 C576,282 530,306 493,312', feathers = ['M524,268 Q590,212 662,187', 'M522,284 Q572,248 622,227'];
    add({ id: 'winged-ball', name: 'Winged golden ball', steps: [
      { t: 'A small ball', s: 'Draw a circle in the middle of your paper.', tip: 'Keep it small. The wings need lots of room on both sides!', draw: [L(ball, 2.8)] },
      { t: 'One wing', s: 'Start at the side of the ball. Sweep up and out to a point, then come back in bumps, like feathers.', draw: [L(wing, 2.6), ...lines(feathers, 2)] },
      { t: 'The other wing', s: 'Now draw the same wing on the other side.', tip: 'Look at both wings. Are the points the same height?', draw: [L(mir(wing), 2.6), ...lines(feathers.map(d => mir(d)), 2)] },
      { t: 'Patterns and speed', s: 'Draw two curved lines around the ball and one curl at the top. Add wobbly lines underneath. It is zooming!', draw: [...lines(['M306,316 Q400,366 494,316', 'M311,362 Q400,410 489,362'], 2.2), L(cv('336,296 366,274 402,264 430,276 432,298 412,304 404,290'), 2), ...lines([cv('356,450 346,490 358,526'), cv('400,456 392,508 404,560'), cv('444,450 434,490 446,526')], 2)] }],
    felt: { from: 4, palettes: [{ ball: 'yellow', shade: 'orange', wings: 'light blue' }, { ball: 'pink', shade: 'dark pink', wings: 'purple' }, { ball: 'light green', shade: 'turquoise', wings: 'yellow' }], steps: c => [
      { pen: B, use: ['ball', 'wings'], t: 'Ball and wings', s: 'Colour the ball, but leave a white shiny spot near the top. Then colour the wings.', draw: [felt(ball, c.ball, { not: [el(436, 268, 13, 9, 35)], angle: 30 }), ...two(wing + ' Z').map((d, i) => felt(d, c.wings, { not: [ball], w: 11, angle: i ? 35 : -35 }))] },
      { pen: B, use: ['shade'], t: 'Make it shine', s: 'When the ball is dry, add the darker colour around the bottom. Now it looks round and golden.', draw: [coat(ball, c.shade, -8, -30)] }] } });
  }

  { // ---------------- broomstick ----------------
    const p = slant(338, 363, -.807, .59), stick = `M${p(0, -13)} L${p(-428, -13)} C${p(-446, -10)} ${p(-446, 10)} ${p(-428, 13)} L${p(0, 13)}`, band = `M${p(0, -21)} L${p(36, -21)} L${p(36, 21)} L${p(0, 21)} Z`;
    const brush = `M${p(36, -21)} C${p(90, -84)} ${p(170, -74)} ${p(240, -42)} L${p(268, -26)} L${p(250, -12)} L${p(282, 2)} L${p(252, 14)} L${p(268, 30)} L${p(240, 44)} C${p(170, 74)} ${p(90, 84)} ${p(36, 21)}`, straw = [-2, -1, 0, 1, 2].map(k => `M${p(44, k * 8)} C${p(100, k * 25)} ${p(170, k * 23)} ${p(228, k * 14)}`), stars = [star(180, 150, 30), star(300, 220, 18), star(620, 330, 26), star(520, 450, 20)];
    add({ id: 'broomstick', name: 'Flying broomstick', uses: ['lines', 'texture'], steps: [
      { t: 'A long handle', s: 'Draw two long lines close together, going up to the corner. Round off the top end.', tip: 'Slanting makes it look like it is flying.', draw: [L(stick, 2.8)] },
      { t: 'The brush', s: 'Draw a small box at the bottom of the handle. Then draw a fat leaf shape with a jagged end.', draw: lines([band, brush]) },
      { t: 'Twigs', s: 'Draw long curved lines inside the brush. They spread out in the middle and come closer at the end.', draw: lines(straw, 2) },
      { t: 'Whoosh!', s: 'Add stars, and swooshy lines behind the brush. Who could be flying it?', draw: [...lines(stars, 2.2), ...lines([cv('250,560 330,520 400,524 460,500'), cv('60,430 90,380 150,356 176,320')], 2)] }],
    felt: { from: 4, palettes: [{ stick: 'brown', brush: 'light brown', band: 'yellow' }, { stick: 'purple', brush: 'light blue', band: 'yellow' }, { stick: 'red', brush: 'orange', band: 'yellow' }], steps: c => [
      { pen: B, use: ['brush', 'band'], t: 'Brush and stars', s: 'Colour the brush with long stripes, the same way as the twigs. Then do the band and the stars with the narrow end.', draw: [felt(brush + ' Z', c.brush, { angle: -36 }), felt(band, c.band, { w: 7 }), ...stars.map(d => felt(d, c.band, { w: 7 }))] },
      { pen: B, use: ['stick', 'brush'], t: 'Handle and shadow', s: 'Colour the handle in one long line. Then go over the bottom half of the brush again.', draw: [felt(stick + ' Z', c.stick, { w: 11, angle: -36 }), felt(brush + ' Z', c.brush, { edge: 0, angle: -20, in: `M${p(30, -4)} L${p(300, -4)} L${p(300, -110)} L${p(30, -110)} Z` })] }] } });
  }

  { // ---------------- owl with a letter ----------------
    const body = el(400, 280, 140, 180), eyes = [348, 452].map(x => el(x, 210, 38, 38)), beak = 'M400,232 Q418,246 400,274 Q382,246 400,232 Z', wing = 'M274,202 C334,250 334,370 290,391', toes = [350, 371, 429, 450].map(x => el(x, 469, 9.5, 17)), env = l('316,488 484,488 484,580 316,580') + ' Z', seal = el(400, 538, 14, 14);
    const specks = [[362, 320], [400, 312], [438, 320], [380, 350], [420, 350], [362, 382], [400, 380], [438, 382]].map(([x, y]) => `M${x - 8},${y} L${x},${y + 8} L${x + 8},${y}`);
    add({ id: 'owl-post', name: 'Snowy owl post', steps: [
      { t: 'A big egg', s: 'Draw a tall egg shape. Leave a gap at the bottom of your paper for the letter.', draw: [L(body, 2.8)] },
      { t: 'Wise eyes', s: 'Draw two big circles with a smaller dark circle inside each. Put a little pointy beak between them.', draw: [...lines(eyes, 2.5), ...eye(348, 210, 19), ...eye(452, 210, 19), L(beak, 2.5)] },
      { t: 'Wings and toes', s: 'Draw a curved line down each side for the wings. Add two toes on each foot.', draw: [...lines(two(wing)), ...lines(toes, 2.3)] },
      { t: 'A letter for you', s: 'Draw an envelope under the toes, with a V for the flap and a round seal. Add little V shapes for feathers.', tip: 'Write a name on the envelope. Who is it for?', draw: [L(env, 2.6), L('M316,488 L389,530', 2.2), L('M484,488 L411,530', 2.2), L(seal, 2.4), ...lines(specks, 2)] }],
    felt: { from: 4, palettes: [{ eyes: 'yellow', beak: 'orange', letter: 'light brown', seal: 'red', shadow: 'light blue' }, { eyes: 'light green', beak: 'yellow', letter: 'yellow', seal: 'purple', shadow: 'grey' }, { eyes: 'orange', beak: 'yellow', letter: 'light blue', seal: 'dark pink', shadow: 'pink' }], steps: c => [
      { pen: N, use: ['eyes', 'beak', 'seal', 'letter'], t: 'Bright little bits', s: 'Colour the eyes, beak, toes and seal with the narrow end. Swap to the broad end for the letter.', draw: [...eyes.map((d, i) => felt(d, c.eyes, { w: 7, not: [el([348, 452][i], 210, 20, 20)] })), felt(beak, c.beak, { w: 6 }), ...toes.map(d => felt(d, c.beak, { w: 6, not: [body] })), felt(env, c.letter, { not: [seal], angle: 0 }), felt(seal, c.seal, { w: 6 })] },
      { pen: B, use: ['shadow'], t: 'Snowy shadow', s: 'Snowy owls are white, so leave most of the paper bare. Just colour the wings and a little along the bottom.', draw: [...two(body).map((d, i) => felt(d, c.shadow, { w: 11, angle: i ? 70 : 110, in: i ? mir('M274,202 C334,250 334,370 290,391 L240,391 L240,202 Z') : 'M274,202 C334,250 334,370 290,391 L240,391 L240,202 Z' })), felt(body, c.shadow, { edge: 0, angle: 10, not: [move(body, 0, -34), 'M200,60 L600,60 L600,391 L200,391 Z'] })] }] } });
  }

  { // ---------------- wizard hat ----------------
    const cone = 'M255,419 C300,330 320,220 390,130 C420,90 480,70 530,96 C500,110 486,130 484,160 C490,260 520,340 545,419 Q400,470 255,419 Z', brim = 'M255,419 C60,440 110,532 400,532 C690,532 740,440 545,419', band = 'M280,363 Q400,414 530,371', bandFull = 'M280,363 Q400,414 530,371 L560,430 Q400,480 240,430 Z', stars = [star(396, 226, 28), star(362, 296, 22), star(456, 310, 26)];
    add({ id: 'wizard-hat', name: 'Wizard hat', steps: [
      { t: 'A floppy point', s: 'Draw a tall triangle with a bent tip. Make the bottom edge curve down like a smile.', draw: [L(cone, 2.8)] },
      { t: 'A wide brim', s: 'Start at one bottom corner. Sweep out, around underneath, and back to the other corner.', draw: [L(brim, 2.8)] },
      { t: 'Band and creases', s: 'Draw a curved line above the bottom edge to make a band. Add two short lines on the side where the tip bends.', draw: [L(band, 2.5), L('M484,164 Q462,182 436,176', 2), L('M485,192 Q470,206 452,203', 2)] },
      { t: 'Stars', s: 'Cover the hat with stars. You could add moons and planets too.', tip: 'For an easy star, draw a tall A shape, then join it up across the middle.', draw: lines(stars, 2.3) }],
    felt: { from: 4, palettes: [{ hat: 'purple', gold: 'yellow' }, { hat: 'blue', gold: 'light green' }, { hat: 'grey', gold: 'red' }], steps: c => [
      { pen: B, use: ['gold', 'hat'], t: 'Stars, then hat', s: 'Colour the stars and the band first, because they are lighter. Then colour the hat around them.', draw: [...stars.map(d => felt(d, c.gold, { w: 7 })), felt(cone, c.gold, { in: bandFull, w: 11, angle: 5 }), felt(cone, c.hat, { not: [bandFull, ...stars], angle: 75 }), felt(brim + ' Q400,470 255,419 Z', c.hat, { angle: 0 })] },
      { pen: B, use: ['hat'], t: 'A second coat', s: 'Let it dry. Go over one side of the hat and the bottom of the brim again.', draw: [coat(cone, c.hat, -44, -4, [bandFull, ...stars]), coat(brim + ' Q400,470 255,419 Z', c.hat, 0, -26)] }] } });
  }

  { // ---------------- potion ----------------
    const flask = 'M360,200 L360,262 C250,290 210,390 250,470 C290,545 510,545 550,470 C590,390 550,290 440,262 L440,200', rim = l('344,176 456,176 456,200 344,200') + ' Z', cork = 'M366,176 L372,130 L428,130 L434,176', wave = cv('240,370 290,350 345,380 400,360 455,380 510,350 560,370'), under = wave + ' L640,600 L160,600 Z', bub = [el(330, 440, 18, 18), el(400, 420, 12, 12), el(450, 470, 21, 21), el(380, 488, 11, 11), el(490, 416, 11, 11)], stars = [star(200, 200, 26), star(610, 170, 30), star(650, 300, 18), star(156, 330, 16)];
    add({ id: 'potion', name: 'Potion bottle', steps: [
      { t: 'A round bottle', s: 'Draw two short lines for the neck. Join them with a big round curve underneath.', draw: [L(flask, 2.8)] },
      { t: 'The top', s: 'Draw a thin box across the neck. Put a cork on top.', draw: lines([rim, cork]) },
      { t: 'The potion', s: 'Draw a wavy line across the bottle. Everything below it is magic potion!', draw: [L(wave, 2.5)] },
      { t: 'Bubbles and stars', s: 'Draw bubbles of different sizes in the potion. Add stars around the outside.', tip: 'What does your potion do? Write its name on a label.', draw: [...lines(bub, 2.2), ...lines(stars, 2.2), L(cv('292,330 304,312 322,300'), 2)] }],
    felt: { from: 4, palettes: [{ potion: 'light green', star: 'yellow', cork: 'light brown' }, { potion: 'purple', star: 'pink', cork: 'light brown' }, { potion: 'turquoise', star: 'orange', cork: 'brown' }], steps: c => [
      { pen: B, use: ['potion'], t: 'Pour in the potion', s: 'Colour below the wavy line. Leave the bubbles white, so they glow.', draw: [felt(flask + ' Z', c.potion, { in: under, not: bub, angle: 0 }), felt(under, c.potion, { in: flask + ' Z', not: [move(under, 0, 12), ...bub], w: 9, angle: 0 })] },
      { pen: B, use: ['potion', 'cork', 'star'], t: 'Cork, stars and shadow', s: 'Colour the cork and the stars. When the potion is dry, go over one side again.', draw: [felt(cork + ' Z', c.cork, { w: 9, angle: 90 }), ...stars.map(d => felt(d, c.star, { w: 7 })), felt(flask + ' Z', c.potion, { in: under, edge: 0, angle: 40, not: [move(flask, -40, -26) + ' Z', ...bub] })] }] } });
  }

  { // ---------------- wand ----------------
    const p = slant(300, 420, .807, -.59), rod = `M${p(0, -13)} L${p(384, -7)} C${p(394, -5)} ${p(394, 5)} ${p(384, 7)} L${p(0, 13)}`, grip = `M${p(0, -22)} L${p(-128, -22)} C${p(-176, -28)} ${p(-176, 28)} ${p(-128, 22)} L${p(0, 22)} Z`, rings = [-18, -36, -106, -124].map(a => `M${p(a, -22)} Q${p(a + 7, 0)} ${p(a, 22)}`), stars = [star(690, 130, 42), star(590, 96, 20), star(730, 246, 24), star(500, 160, 16)], swirl = cv(Array.from({ length: 30 }, (_, i) => { const t = i / 29, a = (-68 + 500 * t) * Math.PI / 180, q = 140 * (1 - t) + 14; return [+(596 + Math.cos(a) * q).toFixed(1), +(400 + Math.sin(a) * q).toFixed(1)]; }));
    add({ id: 'wand', name: 'Magic wand', uses: ['lines'], steps: [
      { t: 'A fat handle', s: 'Draw a slanting sausage near the bottom corner. Make one end round and one end flat.', draw: [L(grip, 2.8)] },
      { t: 'The wand', s: 'Draw two long lines from the flat end. Let them get closer together towards the tip.', draw: [L(rod, 2.7)] },
      { t: 'Stripes', s: 'Draw curved lines across the handle, two near each end.', tip: 'Curved lines make the handle look round.', draw: lines(rings, 2.3) },
      { t: 'Cast a spell!', s: 'Add stars bursting from the tip, and a curly swirl of magic.', draw: [...lines(stars, 2.3), L(swirl, 2.2, { a: .5 })] }],
    felt: { from: 4, palettes: [{ wand: 'light brown', grip: 'brown', star: 'yellow', magic: 'light blue' }, { wand: 'pink', grip: 'purple', star: 'yellow', magic: 'turquoise' }, { wand: 'light blue', grip: 'blue', star: 'orange', magic: 'light green' }], steps: c => [
      { pen: N, use: ['star', 'wand', 'magic'], t: 'Stars and swirl', s: 'Colour the stars and the thin part of the wand. Go over the swirl with one smooth line of the broad end.', draw: [...stars.map(d => felt(d, c.star, { w: 7 })), felt(rod + ' Z', c.wand, { w: 9, angle: -36 }), L(swirl, 13, { col: c.magic, taper: 0, a: .7 })] },
      { pen: B, use: ['grip'], t: 'The handle', s: 'Colour the handle. Let it dry, then go over the bottom edge again to make it look round.', draw: [felt(grip, c.grip, { angle: -36 }), felt(grip, c.grip, { edge: 0, angle: -36, w: 9, in: `M${p(-200, 6)} L${p(10, 6)} L${p(10, 40)} L${p(-200, 40)} Z` })] }] } });
  }
})();
