/* Animals. Each step: t = title, s = what to do, tip = a hint, draw = the new lines. */
(function () {
  const { c, cc, l, poly, el, mir, G, L, rub, shade, fur, dots, scales } = Pencil;
  const both = (d, w, o) => [L(d, w, o), L(mir(d), w, o)];
  const light = (cx, cy, r, k) => (x, y) => { const d = ((x - cx) * .55 + (y - cy) * .85) / r; return Math.max(0, (d + .25) * (k || .5)); };

  // ---------------- guinea pig ----------------
  const gpBody = cc('140,372 138,330 164,284 220,244 288,220 372,196 470,188 566,204 638,254 672,330 668,400 636,448 556,466 440,470 320,468 240,456 188,434 154,410');
  const gpEar = cc('270,238 300,222 338,238 354,284 334,320 304,304 282,272');
  const gpPatch = cc('352,202 420,190 492,190 520,240 506,300 524,360 500,420 516,467 430,470 368,468 350,410 366,350 344,290 362,240');
  PICTURES.push({
    id: 'guinea-pig', name: 'Guinea pig', level: 2, uses: ['shapes', 'texture'],
    steps: [
      { t: 'Two eggs', s: 'Very lightly, draw a big egg lying on its side for the body. Add a smaller egg on the left for the head. Let them overlap.', tip: 'Start in the middle of your paper so there is room for the feet.', draw: [G(el(460, 330, 210, 140)), G(el(248, 340, 118, 104, -20))] },
      { t: 'One smooth outline', s: 'Go around the outside of both eggs in one line. There is hardly any neck! Make the nose end a bit blunt.', tip: 'Pull your pencil slowly and keep looking ahead to where the line is going.', draw: [L(gpBody, 2.8)] },
      { t: 'Ear and eye', s: 'Draw a floppy ear like a petal. Put the eye about halfway between the ear and the nose. Leave a tiny white circle inside the eye.', tip: 'The white dot is light shining on the eye. It makes your guinea pig look alive.', draw: [rub(gpEar), L(gpEar, 2.6), L(c('292,240 316,252 330,284'), 1.6), L(el(212, 306, 17, 16), 2.4), shade(el(212, 306, 16, 15), (x, y) => Math.hypot(x - 207, y - 300) < 5.5 ? 0 : 1, { gap: 1.4, a: 1 })] },
      { t: 'Nose, mouth and feet', s: 'Add a small nose, a short smile and four little feet. The back foot is the longest.', draw: [L(c('140,352 154,350 160,362 148,372'), 2.4), L(c('150,374 156,392 176,398 192,390'), 2.2), L(c('228,452 210,472 220,486 262,487 284,468'), 2.6), L(c('300,468 300,484 326,488 344,470'), 2.4), L(c('520,467 498,480 512,492 590,492 614,480 616,456'), 2.6), L('M226,476 L224,486 M240,476 L239,487 M526,480 L520,491 M544,480 L540,492', 1.6)] },
      { t: 'Mark the patches', s: 'Rub out your two eggs. Then lightly draw the edges of a big patch around the middle. Use zigzags, because fur has no sharp edge.', rubGuides: true, draw: [L(c('352,202 366,240 346,288 368,350 350,410 368,466'), 1.4, { a: .5 }), L(c('494,190 520,240 506,300 524,360 500,420 516,465'), 1.4, { a: .5 })] },
      { t: 'Short fur strokes', s: 'Fill the patch with lots of short, quick strokes. Every stroke points the way the fur grows: from the nose towards the tail.', tip: 'Press harder in the patch and softly everywhere else.', draw: [fur(gpPatch, { n: 1500, len: 20, dir: (x, y) => 8 + (y - 330) * .12, a: .75, w: 1.7, clip: gpBody }), fur(gpBody, { n: 420, len: 17, dir: (x, y) => 5 + (y - 330) * .15, a: .4, keep: 1, f: (x, y) => Math.hypot(x - 212, y - 306) < 30 ? 0 : 1 }), fur(gpEar, { n: 90, len: 14, dir: 70, a: .55, keep: 1 })] },
      { t: 'Shadow and whiskers', s: 'Add more strokes under the tummy and chin, where the light cannot reach. Shade a shadow on the ground. Finish with long, quick whiskers.', tip: 'Flick the whiskers: press at the start, then lift off.', draw: [fur(gpBody, { n: 420, len: 16, dir: (x, y) => 12, a: .6, keep: 1, f: (x, y) => Math.max(0, (y - 385) / 80) }), shade(el(420, 494, 260, 15), (x, y) => .75 - Math.abs(x - 420) / 420, { angle: 0, gap: 2.4 }), L(c('172,380 120,372 76,380'), 1.2), L(c('172,386 124,392 84,410'), 1.2), L(c('174,392 136,412 104,438'), 1.2)] }
    ]
  });

  // ---------------- cat ----------------
  const catHalf = '400,190 440,190 478,200';
  const catHead = 'M400,186 C430,186 455,190 478,200 C500,150 530,118 566,92 C582,140 584,200 572,262 C594,300 598,345 582,388 C560,440 480,486 400,486';
  const headFull = catHead + ' C320,486 240,440 218,388 C202,345 206,300 228,262 C216,200 218,140 234,92 C270,118 300,150 322,200 C345,190 370,186 400,186 Z';
  const eyeR = cc('436,318 456,292 488,286 518,304 510,328 484,342 454,338');
  PICTURES.push({
    id: 'cat', name: 'Cat face', level: 2, uses: ['shapes', 'sizes', 'texture'],
    steps: [
      { t: 'Circle and cross', s: 'Lightly draw a wide circle. Add a line down the middle and a line across, just above halfway down.', tip: 'The cross helps both sides of the face match.', draw: [G(el(400, 332, 186, 154)), G('M400,120 L400,520'), G('M200,316 L600,316')] },
      { t: 'Ears and cheeks', s: 'Add two big triangle ears. Then draw around the head, making the cheeks a little fluffy and wide.', draw: [L(catHead, 2.8), L(mir(catHead), 2.8)] },
      { t: 'Eyes on the line', s: 'Sit two almond shapes on the line going across. The gap between them is about one eye wide.', tip: 'Check it: could a third eye fit in the gap? Then it is right.', draw: [...both(eyeR, 2.8), G(el(400, 316, 40, 24))] },
      { t: 'Nose and mouth', s: 'Draw a small upside-down triangle for the nose, on the middle line. Under it, draw a short line and two curves, like an anchor.', draw: [L('M376,376 Q400,366 424,376 Q418,396 400,404 Q382,396 376,376 Z', 2.6), L('M400,404 L400,422', 2.4), ...both(c('400,422 416,440 440,440 458,426'), 2.4), ...both(c('540,130 520,160 508,206'), 1.7), ...both(c('552,136 558,190 548,236'), 1.7)] },
      { t: 'Make the eyes shine', s: 'Rub out your guide lines. Draw a big dark pupil in each eye and leave a white spot in both. Put the white spots on the same side.', rubGuides: true, draw: [...[322, 478].flatMap(x => [L(el(x, 315, 15, 23), 2), shade(el(x, 315, 15, 23), (a, b) => Math.hypot(a - x + 5, b - 306) < 6 ? 0 : 1, { gap: 1.3, a: 1 })]), shade(eyeR, (x, y) => Math.max(0, (318 - y) / 40), { a: .7 }), shade(mir(eyeR), (x, y) => Math.max(0, (318 - y) / 40), { a: .7 }), shade('M376,376 Q400,366 424,376 Q418,396 400,404 Q382,396 376,376 Z', .6)] },
      { t: 'Tabby stripes', s: 'Draw stripes with short fur strokes, not solid lines. Make an M on the forehead and three stripes on each cheek.', draw: ['M394,196 L402,196 L404,262 L396,262 Z', 'M426,200 Q440,232 428,272 L418,268 Q428,232 416,198 Z', 'M452,204 Q474,232 468,266 L458,262 Q462,232 442,202 Z', 'M590,320 Q560,322 536,338 L540,348 Q566,336 594,336 Z', 'M588,360 Q560,358 530,368 L532,378 Q560,372 584,376 Z', 'M574,400 Q550,396 520,402 L520,412 Q546,410 566,416 Z'].flatMap(d => [d, mir(d)]).map(d => fur(d, { n: 190, len: 11, dir: (x, y) => y < 280 ? -90 : x > 400 ? 5 : 175, a: .85, w: 1.7, keep: 1 })) },
      { t: 'Soft fur and whiskers', s: 'Add light fur strokes all pointing away from the nose. Shade inside the ears and under the chin. Last of all, flick on the whiskers.', tip: 'Leave the muzzle nearly white. White paper is fur too!', draw: [fur(headFull, { n: 900, len: 15, dir: (x, y) => Math.atan2(y - 385, x - 400) * 180 / Math.PI, a: .42, keep: 1, f: (x, y) => (Math.hypot(Math.abs(x - 400) - 78, (y - 314) * 1.3) < 50 || Math.hypot(x - 400, (y - 415) * 1.3) < 66) ? 0 : .3 + Math.abs(x - 400) / 220 }), ...['M556,124 Q528,156 510,206 L548,238 Q560,190 556,124 Z'].flatMap(d => [d, mir(d)]).map(d => fur(d, { n: 200, len: 22, dir: -80, a: .6 })), fur(headFull, { n: 260, len: 14, dir: 90, a: .6, keep: 1, f: (x, y) => Math.max(0, (y - 440) / 40) }), dots(el(450, 418, 22, 12), { n: 9 }), dots(el(350, 418, 22, 12), { n: 9 }), ...both(c('462,410 550,392 650,396'), 1.3), ...both(c('464,418 556,418 660,432'), 1.3), ...both(c('462,426 540,442 636,474'), 1.3)] }
    ]
  });

  // ---------------- owl ----------------
  const owlHalf = 'M400,128 C430,128 450,122 470,112 C492,96 508,90 522,92 C520,116 520,136 516,156 C536,190 540,240 538,300 C536,390 490,470 400,482';
  const owlFull = owlHalf + ' C310,470 264,390 262,300 C260,240 264,190 284,156 C280,136 280,116 278,92 C292,90 308,96 330,112 C350,122 370,128 400,128 Z';
  const wing = 'M524,240 C566,280 574,360 548,440 C536,466 522,476 512,480 C500,440 486,410 484,360 C484,310 500,270 524,240 Z';
  const chest = cc('400,272 446,276 482,300 482,360 490,410 460,450 400,470 340,450 310,410 318,360 318,300 354,276');
  const branch = 'M60,494 C180,470 300,484 420,480 C540,476 640,456 746,462 L744,500 C640,496 560,516 420,520 C300,526 180,512 62,528 Z';
  PICTURES.push({
    id: 'owl', name: 'Owl on a branch', level: 2, uses: ['shapes', 'texture', 'near'],
    steps: [
      { t: 'Egg and branch', s: 'Lightly draw a tall egg. Add a line down the middle and a line across for the eyes. Draw two wavy lines for the branch.', draw: [G(el(400, 300, 138, 184)), G('M400,90 L400,500'), G('M250,212 L550,212'), G(c('60,494 240,478 420,480 600,460 746,462')), G(c('62,528 240,518 420,520 600,506 744,500'))] },
      { t: 'Body and ear tufts', s: 'Draw around the egg and pull up two pointy tufts at the top, like little horns.', draw: [L(owlHalf, 2.8), L(mir(owlHalf), 2.8)] },
      { t: 'Huge eyes', s: 'Draw two big circles that nearly touch. Put a smaller circle inside each one. Tuck a pointed beak in between.', tip: 'Owls look cute when their eyes are bigger than you think they should be.', draw: [...both(el(452, 212, 46, 46), 2.6), ...both(el(452, 212, 23, 23), 2.4), L('M400,226 Q418,238 416,250 Q410,270 400,282 Q390,270 384,250 Q382,238 400,226 Z', 2.6), ...both(c('412,196 440,152 490,148 516,176'), 2)] },
      { t: 'Wings and feet', s: 'Fold a wing down each side. Hang three rounded toes over the branch for each foot.', draw: [rub(wing), rub(mir(wing)), ...both(wing, 2.7), ...[340, 362, 384, 416, 438, 460].flatMap(x => [rub(el(x, 484, 10, 17)), L(el(x, 484, 10, 17), 2.3)])] },
      { t: 'Draw the branch', s: 'Rub out your guide lines. Draw the branch properly, stopping when you reach the toes. Add a twig with leaves.', tip: 'The toes are in front, so the branch hides behind them.', rubGuides: true, draw: [L(c('60,494 180,476 328,482'), 2.6), L(c('472,478 600,460 746,462'), 2.6), L(c('62,528 180,514 300,524 420,520 560,514 744,500'), 2.6), L(c('640,460 672,426 706,404'), 2.2), L('M706,404 Q706,366 744,350 Q750,392 706,404 Z', 2.2), L('M676,424 Q640,408 636,372 Q676,382 676,424 Z', 2.2), L('M706,404 L734,366 M676,424 L648,386', 1.4)] },
      { t: 'Rows of feathers', s: 'Cover the tummy with rows of little U shapes, like roof tiles. On the wings, draw long feathers that point down.', draw: [scales(chest, { size: 27 }), ...[wing, mir(wing)].map(d => fur(d, { n: 140, len: 44, dir: 90, a: .7, w: 1.8, keep: 1 })), ...both(c('498,330 516,344 540,334'), 1.8), ...both(c('494,374 516,390 550,378'), 1.8)] },
      { t: 'Dark and light', s: 'Fill in the pupils, leaving a white spot. Shade the wings darker than the tummy. Add short strokes around the eyes and lines along the bark.', tip: 'Squint at your drawing. Can you still see the wings? If not, go darker.', draw: [...[348, 452].map(x => shade(el(x, 212, 22, 22), (a, b) => Math.hypot(a - x + 7, b - 203) < 7 ? 0 : 1, { gap: 1.3, a: 1 })), shade(wing, .55), shade(mir(wing), .55), shade('M400,226 Q418,238 416,250 Q410,270 400,282 Q390,270 384,250 Q382,238 400,226 Z', .4), ...[348, 452].map(x => fur(el(x, 212, 44, 44), { n: 170, len: 13, dir: (a, b) => Math.atan2(b - 212, a - x) * 180 / Math.PI, a: .5, f: (a, b) => Math.hypot(a - x, b - 212) > 26 ? 1 : 0, keep: 1 })), fur(owlFull, { n: 330, len: 14, dir: 90, a: .6, keep: 1, f: (x, y) => y < 175 || (y < 300 && Math.abs(x - 400) > 104) ? 1 : 0 }), fur(branch, { n: 260, len: 40, dir: -3, a: .55, keep: 1, f: (x, y) => Math.abs(x - 400) < 76 && y < 502 ? 0 : (y - 455) / 70 }), shade(owlFull, (x, y) => Math.max(0, (y - 430) / 90), { a: .7 })] }
    ]
  });

  // ---------------- sleeping fox ----------------
  const fxBody = cc('190,372 204,280 268,206 368,168 480,170 574,214 626,300 622,392 570,456 470,490 340,494 240,470 202,428');
  const fxTail = cc('604,300 642,340 652,404 622,472 544,524 432,546 330,538 262,508 226,470 300,474 400,468 486,446 548,402 582,350');
  const fxHead = 'M212,395 Q203,352 228,330 L220,254 Q264,270 284,305 Q302,300 320,305 Q342,268 386,254 L376,328 Q401,352 392,395 Q350,405 332,440 Q302,470 272,440 Q254,405 212,395 Z';
  const fxTip = cc('330,538 262,508 226,470 300,474 344,472 330,488 348,500 326,514 344,528');
  PICTURES.push({
    id: 'fox', name: 'Sleeping fox', level: 2, uses: ['shapes', 'near', 'texture'],
    steps: [
      { t: 'A big round loaf', s: 'Lightly draw a wide circle for the curled-up body. Add a smaller circle in front, low on the left, for the head.', draw: [G(el(410, 335, 218, 166)), G(el(302, 370, 92, 78))] },
      { t: 'The head', s: 'Draw a wide face that comes to a point at the nose, with two tall ears. Imagine a fat letter V with ears on.', tip: 'Draw the thing in front first. Then you know which lines to hide.', draw: [L(fxHead, 2.8)] },
      { t: 'The tail', s: 'Sweep a big bushy tail around the front, from the right side to under the chin. It is fat in the middle and pointy at the tip.', draw: [L(c('613,304 642,340 652,404 622,472 544,524 432,546 330,538 262,508 226,470 272,472'), 2.8), L(c('334,472 400,468 486,446 548,402 582,350 588,320'), 2.6)] },
      { t: 'The curved back', s: 'Join it up with one long curve for the back. Stop when you meet the head. Add a curve for the back leg.', draw: [L(c('228,468 200,428 188,372 200,296 221,258'), 2.7), L(c('221,257 268,206 368,168 480,170 570,212 606,262 614,306'), 2.8), L(c('430,452 420,390 456,340 516,330 560,350'), 2.1)] },
      { t: 'A sleepy face', s: 'Rub out your guide lines. Draw two closed eyes like little smiles. Add the nose and a line for the white cheeks on each side.', rubGuides: true, draw: [L(c('238,372 254,384 274,376'), 2.8), L(c('330,376 350,384 366,372'), 2.8), L(el(302, 450, 13, 10), 2.4), shade(el(302, 450, 13, 10), 1, { gap: 1.4, a: 1 }), L(c('214,394 250,382 276,396 288,436'), 1.7), L(c('390,394 354,382 328,396 316,436'), 1.7), L('M234,318 L232,274 Q256,286 270,308 M372,318 L374,272 Q350,284 334,308', 1.7)] },
      { t: 'White tip', s: 'Foxes have a white tip on their tails. Mark it with a zigzag line and keep that part empty.', draw: [L(l('344,472 330,488 348,500 326,514 344,528 332,538'), 2)] },
      { t: 'Fluffy fur', s: 'Add fur strokes that follow the shape. On the back they curve over the top. On the tail they are long and sweep along to the tip.', tip: 'Turn your paper around so your hand is comfy.', draw: [fur(fxBody, { n: 1300, len: 20, dir: (x, y) => Math.atan2(y - 540, x - 410) * 180 / Math.PI + 90, a: .55, keep: 1, f: (x, y) => tinside(fxHead, x, y) || tinside(fxTail, x, y) ? 0 : 1 }), fur(fxTail, { n: 700, len: 30, dir: (x, y) => x > 580 ? 105 + (y - 330) * .3 : 168 + (430 - x) * .06, a: .62, w: 1.7, keep: 1, f: (x, y) => tinside(fxTip, x, y) ? .06 : 1 }), fur(fxHead, { n: 420, len: 13, dir: (x, y) => Math.atan2(y - 440, x - 302) * 180 / Math.PI, a: .55, keep: 1, f: (x, y) => y > 366 && !(x > 280 && x < 324) ? 0 : 1 })] },
      { t: 'Darkest bits', s: 'Go darker in the ears, under the head and where the tail meets the body. Shade a soft shadow on the ground.', draw: [shade('M234,318 L232,274 Q256,286 270,308 Z', .8), shade('M372,318 L374,272 Q350,284 334,308 Z', .8), shade(fxBody, (x, y) => { if (tinside(fxHead, x, y) || tinside(fxTail, x, y)) return 0; const near = Math.min(Math.abs(Math.hypot(x - 302, (y - 372) * 1.1) - 95), 60); return Math.max(0, .75 - near / 38, (y - 380) / 110); }, { a: .7 }), shade(el(440, 552, 270, 14), (x, y) => .8 - Math.abs(x - 440) / 380, { angle: 0 })] }
    ]
  });
  function tinside(d, x, y) { tinside.m = tinside.m || new Map(); let p = tinside.m.get(d); if (!p) { p = new Path2D(d); tinside.m.set(d, p); } tinside.g = tinside.g || document.createElement('canvas').getContext('2d'); return tinside.g.isPointInPath(p, x, y); }

  // ---------------- dolphin ----------------
  const dolTop = '150,404 226,296 336,206 446,168 546,182 606,230', dolBeak = '606,230 644,258 690,296 684,314 636,304', dolBot = '636,304 590,312 520,322 430,326 330,346 240,388 172,432';
  const dolBody = c(dolTop) + ' ' + c(dolBeak).replace('M606,230', '') + ' ' + c(dolBot).replace('M636,304', '') + ' Z';
  const fin = 'M414,176 Q380,112 306,104 Q340,148 334,208', flip = 'M530,318 Q520,382 448,424 Q440,366 468,322', flukes = 'M172,378 Q126,346 62,368 Q100,392 126,416 Q104,458 120,512 Q164,476 186,424';
  PICTURES.push({
    id: 'dolphin', name: 'Leaping dolphin', level: 2, uses: ['lines', 'shade'],
    steps: [
      { t: 'A rainbow line', s: 'Lightly draw one big curve, like a rainbow. This is the way the dolphin is leaping. Draw a long bean shape around it.', tip: 'A curved line makes a drawing look as if it is moving.', draw: [G(c('90,440 200,330 330,250 460,230 580,262 690,320')), G(el(440, 256, 190, 82, -3))] },
      { t: 'Back and tummy', s: 'Draw a smooth curve for the back and a flatter one for the tummy. They get closer together near the tail.', draw: [L(c(dolTop), 2.8), L(c(dolBot), 2.8)] },
      { t: 'Beak and smile', s: 'Add a short, rounded beak. Draw the mouth as a long smile that goes up into the cheek. Put the eye just behind it.', draw: [L(c(dolBeak), 2.8), L(c('688,306 652,290 612,284 594,272'), 2.2), L(el(576, 254, 8, 7), 2.2), shade(el(576, 254, 8, 7), 1, { gap: 1.3, a: 1 })] },
      { t: 'Fins and tail', s: 'Add a curved fin on the back and a flipper underneath. The tail opens out into two points. All the fins lean backwards.', draw: [L(fin, 2.7), rub(flip + ' Z'), L(flip, 2.7), rub(flukes + ' Z'), L(flukes, 2.7)] },
      { t: 'The splash', s: 'Rub out your guide lines. Draw wavy water at the bottom. Add drops flying up under the tail.', rubGuides: true, draw: [L(c('40,556 96,536 150,552 206,530 262,552 322,534 384,554 446,536 508,554 572,536 634,554 700,538 760,552'), 2.4), L(c('90,584 150,570 210,584 270,570 330,584'), 1.8), L(c('440,582 500,568 560,582 620,570 680,582'), 1.8), ...[[92, 528, 6], [140, 534, 9], [190, 512, 7], [168, 540, 5], [226, 520, 5], [76, 548, 5], [118, 496, 0]].filter(d => d[2]).map(d => L(el(d[0], d[1], d[2] * .8, d[2]), 1.8))] },
      { t: 'Smooth shading', s: 'Tilt your pencil and shade the back with soft, close lines. Get lighter as you go down, until the tummy is white paper.', tip: 'Dolphins are smooth, so use no fur strokes here. Lots of light layers work better than one dark one.', draw: [shade(dolBody, (x, y) => { const mid = 268 + Math.pow((x - 470) / 330, 2) * 150; return Math.max(0, Math.min(.85, .55 + (mid - y) / 130)); }, { angle: -28, gap: 2.2 }), shade(fin + ' Z', .8, { angle: -28, gap: 2.2 }), shade(flip + ' Z', (x, y) => .35 + (y - 320) / 200, { angle: -50, gap: 2.2 }), shade(flukes + ' Z', .65, { angle: 40, gap: 2.2 })] },
      { t: 'Shine and shadow', s: 'Rub a pale streak along the back to make it look wet. Shade a darker line where the flipper meets the body. Add a few lines to the water.', draw: [rub(cc('340,226 420,195 510,196 556,216 510,204 424,204')), fur('M60,562 L740,562 L740,592 L60,592 Z', { n: 130, len: 34, dir: 0, a: .5 })] }
    ]
  });

  const R = (id, r) => { PICTURES.find(p => p.id === id).r = r; };
  R('guinea-pig', { body: gpBody, ear: gpEar, patch: gpPatch, eye: el(212, 306, 17, 16) });
  R('cat', { head: headFull, eyeR, eyeL: mir(eyeR) });
  R('owl', { body: owlFull, wing, wingL: mir(wing), branch: c('60,494 180,476 328,482 472,478 600,460 746,462') + c('744,500 560,514 420,520 300,524 180,514 62,528').replace('M', ' L') + ' Z' });
  R('fox', { body: cc('200,428 188,372 200,290 221,257 268,206 368,168 480,170 570,212 606,262 613,306 600,392 560,450 470,490 340,494 240,470'), tail: fxTail, head: fxHead, tip: fxTip });
  R('dolphin', { body: dolBody, fin: fin + ' Z', flip: flip + ' Z', flukes: flukes + ' Z' });
})();
