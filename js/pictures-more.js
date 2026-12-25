/* Everything that is not an animal, plus the butterfly, unicorn and triceratops. */
(function () {
  const { c, cc, l, poly, el, mir, mapPath, G, L, rub, shade, fur, dots, scales } = Pencil;
  const both = (d, w, o) => [L(d, w, o), L(mir(d), w, o)];
  const right = (a, b, k) => x => Math.max(0, (x - a) / (b - a)) * (k || .6);
  const cache = new Map(), g2 = document.createElement('canvas').getContext('2d');
  const isIn = (d, x, y) => { let p = cache.get(d); if (!p) { p = new Path2D(d); cache.set(d, p); } return g2.isPointInPath(p, x, y); };

  // ---------------- cupcake ----------------
  const t1 = cc('400,368 300,362 226,342 212,304 250,272 330,262 400,260 470,262 550,272 588,304 574,342 500,362'),
    t2 = cc('400,286 326,282 274,260 278,220 336,200 400,196 464,200 522,220 526,260 474,282'),
    t3 = cc('400,214 354,210 326,188 344,156 382,132 400,104 420,132 456,156 474,188 446,210'),
    caseP = 'M236,340 L284,524 Q400,560 516,524 L564,340 Q400,388 236,340 Z';
  const pleat = i => { const t = i / 12, x = 236 + 328 * t, xb = 284 + 232 * t, sag = Math.sin(Math.PI * t); return `M${x},${340 + 24 * sag} L${xb},${524 + 18 * sag}`; };
  const spr = [[270, 310, 30], [330, 330, -40], [392, 318, 70], [456, 334, 10], [522, 314, -30], [320, 240, 60], [376, 252, -20], [440, 236, 40], [486, 252, 100], [378, 180, 20], [424, 176, -50]];
  const capsule = ([x, y, r]) => el(x, y, 13, 5, r);
  PICTURES.push({
    id: 'cupcake', name: 'Cupcake', level: 2, uses: ['shapes', 'shade'],
    steps: [
      { t: 'A bucket and a triangle', s: 'Lightly draw a line down the middle. Draw a bucket shape at the bottom and a big triangle sitting on top.', draw: [G('M400,50 L400,570'), G(poly('236,350 564,350 516,530 284,530')), G(poly('400,80 600,350 200,350'))] },
      { t: 'Swirls of icing', s: 'Start at the bottom. Draw a wide squashy cloud, then a smaller one on top, then a little one with a point.', tip: 'Each swirl sits in front of the one below it, so rub out any lines you can see through it.', draw: [L(t1, 2.8), rub(t2), L(t2, 2.8), rub(t3), L(t3, 2.8)] },
      { t: 'The paper case', s: 'Draw two slanting sides, tucked under the icing. Join them with a curve at the bottom.', tip: 'The bottom is curved because the cake is round.', draw: [L('M240,356 L284,524 Q400,560 516,524 L560,356', 2.8)] },
      { t: 'Folds in the paper', s: 'Rub out your guide lines. Draw lines down the case. They all lean in towards the bottom.', rubGuides: true, draw: Array.from({ length: 11 }, (_, i) => pleat(i + 1)).map(d => L(d.replace(/^M([\d.]+),([\d.]+)/, (_, x, y) => `M${x},${Math.max(+y, 352 + 16 * Math.sin(Math.PI * (x - 236) / 328))}`), 1.8)) },
      { t: 'Cherry and sprinkles', s: 'Pop a cherry on the top with a bendy stalk. Scatter sprinkles all over, pointing in different directions.', draw: [rub(el(400, 96, 30, 28)), L(el(400, 96, 30, 28), 2.7), L(c('402,72 410,44 436,24'), 2.4), ...spr.map(p => L(capsule(p), 1.9))] },
      { t: 'Shade one side', s: 'Pretend the light comes from the left. Shade the right side of everything, and under each swirl.', tip: 'Leave a white shiny spot on the cherry.', draw: [
        shade(t1, (x, y) => isIn(t2, x, y) ? 0 : Math.max((x - 420) / 260, y < 300 && Math.abs(x - 400) < 150 ? .5 - (y - 282) / 40 : 0, (y - 335) / 60), { a: .5 }),
        shade(t2, (x, y) => isIn(t3, x, y) ? 0 : Math.max((x - 420) / 200, Math.abs(x - 400) < 90 ? .5 - (y - 212) / 36 : 0), { a: .5 }),
        shade(t3, (x, y) => Math.hypot(x - 400, y - 96) < 30 ? 0 : Math.max((x - 410) / 110, 0), { a: .5 }),
        shade(el(400, 96, 30, 28), (x, y) => Math.hypot(x - 390, y - 86) < 8 ? 0 : .6 + (x - 400) / 80, { gap: 1.8, a: .8 }),
        shade(caseP, (x, y) => y < 356 + 18 * Math.sin(Math.PI * (x - 236) / 328) ? 0 : Math.max(.12, (x - 360) / 220 + ((x - 236 + (y - 340) * .26 * (400 - x) / 164) / 27.3 % 1 > .5 ? .22 : 0)), { angle: 80, a: .55 }),
        ...spr.map(p => shade(capsule(p), .8, { gap: 1.6 })), shade(el(420, 548, 170, 12), (x, y) => y < 540 ? 0 : .7, { angle: -8 })] }
    ]
  });

  // ---------------- butterfly ----------------
  const up = 'M417,258 C440,190 500,100 604,74 C684,56 726,92 716,158 C706,226 650,286 560,306 C500,318 440,318 414,298 Z';
  const lo = 'M412,304 C470,314 540,308 592,330 C654,358 660,420 630,466 C606,504 558,512 520,484 C474,450 428,390 412,338 Z';
  const upIn = 'M446,262 C474,206 530,136 604,112 C656,98 684,118 676,162 C666,214 616,262 548,278 C508,286 470,284 446,262 Z';
  const veins = [c('414,270 500,190 612,96'), c('414,274 540,200 690,150'), c('414,282 540,254 672,226'), c('414,292 500,296 590,290')], veinsLo = [c('414,310 520,340 626,370'), c('414,316 510,380 622,452'), c('414,324 470,400 544,488')];
  const spots = [el(640, 118, 15, 12), el(668, 166, 12, 12), el(640, 212, 11, 10), el(592, 366, 17, 16), el(596, 424, 15, 15), el(552, 452, 12, 12)];
  PICTURES.push({
    id: 'butterfly', name: 'Butterfly', level: 2, uses: ['lines', 'shapes', 'sizes'],
    steps: [
      { t: 'A line and four circles', s: 'Lightly draw a line down the middle of your paper. Add two big circles at the top and two smaller ones below.', tip: 'Measure with your finger: both sides should be the same distance from the line.', draw: [G('M400,60 L400,540'), G(el(580, 190, 122, 106)), G(el(220, 190, 122, 106)), G(el(550, 405, 92, 92)), G(el(250, 405, 92, 92))] },
      { t: 'The body', s: 'Draw a small round head, an oval middle and a long thin tail end. Add two curly feelers.', draw: [L(el(400, 226, 15, 15), 2.6), L(el(400, 274, 15, 34), 2.6), L(el(400, 366, 12, 60), 2.6), ...both(c('408,213 424,172 452,140 462,124 450,120 446,130'), 2)] },
      { t: 'Top wings', s: 'Draw one top wing, using the circle to help. Now do the same on the other side, back to front.', tip: 'Draw a bit on the left, then a bit on the right. It is easier than doing one whole side first.', draw: both(up, 2.8) },
      { t: 'Bottom wings', s: 'Add the two bottom wings. They are rounder, and they tuck in under the top ones.', draw: both(lo, 2.8) },
      { t: 'Lines in the wings', s: 'Rub out your circles. Draw thin lines that fan out from the body, like the ribs of an umbrella.', rubGuides: true, draw: [...veins, ...veinsLo].flatMap(d => both(d, 1.6)) },
      { t: 'Spots', s: 'Add spots near the edges. Copy each one across so both sides match.', tip: 'These are your wings now. Make the pattern any way you like!', draw: spots.flatMap(d => [rub(d), rub(mir(d)), ...both(d, 2.2)]) },
      { t: 'Dark edges, light middles', s: 'Shade a dark border around the wings. Let it fade as you get closer to the body. Fill in the body too.', draw: [...[up, mir(up)].map(d => shade(d, (x, y) => { const X = x < 400 ? 800 - x : x; return spots.some(s => isIn(s, X, y)) ? 0 : isIn(upIn, X, y) ? Math.max(.05, (X - 520) / 460) : .95 * Math.min(1, .25 + (X - 410) / 110); }, { gap: 2.2, a: .75, seg: 3 })), ...[lo, mir(lo)].map(d => shade(d, (x, y) => { const X = x < 400 ? 800 - x : x, r = Math.hypot(X - 410, y - 310); return spots.some(s => isIn(s, X, y)) ? 0 : Math.max(.06, (r - 130) / 130); }, { gap: 2.2, a: .75 })), shade(el(400, 226, 15, 15), .9, { gap: 1.6 }), shade(el(400, 274, 15, 34), .8, { gap: 1.8 }), shade(el(400, 366, 12, 60), (x, y) => (y % 14 < 9 ? .95 : .3), { gap: 1.8, angle: 0 }), ...spots.flatMap(d => [d, mir(d)]).map(d => shade(d, .15))] }
    ]
  });

  // ---------------- rose ----------------
  const RX = 400, RY = 214;
  const petal = (r0, r1, a0, span) => { const P = []; for (let i = 0; i <= 14; i++) { const t = i / 14, a = (a0 + span * t) * Math.PI / 180, r = r0 + (r1 - r0) * Math.pow(Math.sin(Math.PI * t), .42) * (1 + .05 * Math.sin(t * 9)); P.push([+(RX + Math.cos(a) * r).toFixed(1), +(RY + Math.sin(a) * r * .94).toFixed(1)]); } return c(P); };
  const spiral = c(Array.from({ length: 26 }, (_, i) => { const a = i * .55, r = 3 + i * 1.05; return [+(RX + Math.cos(a) * r).toFixed(1), +(RY + Math.sin(a) * r * .9).toFixed(1)]; }));
  const ring1 = [20, 145, 265].map(a => petal(27, 56, a, 140)), ring2 = [-20, 72, 160, 250].map(a => petal(50, 96, a, 108)), ring3 = [30, 100, 172, 244, 316].map(a => petal(86, 146, a, 84));
  const leafR = 'M424,470 C450,416 520,392 592,408 C576,470 500,500 424,470 Z', leafL = 'M396,520 C366,464 296,446 228,470 C250,528 326,552 396,520 Z';
  PICTURES.push({
    id: 'rose', name: 'Rose', level: 2, uses: ['lines', 'near', 'hatching'],
    steps: [
      { t: 'Three circles', s: 'Lightly draw a small circle, then a bigger one around it, then a bigger one again. Add a curved line for the stem.', draw: [G(el(400, 214, 30, 28)), G(el(400, 214, 88, 83)), G(el(400, 214, 142, 134)), G(c('404,350 412,440 398,590'))] },
      { t: 'The swirl', s: 'In the middle circle, draw a curl that goes round and round like a snail shell.', tip: 'It does not need to be neat. Real roses are wobbly.', draw: [L(spiral, 2.3)] },
      { t: 'First petals', s: 'Wrap three curved petals around the swirl. Each one starts behind the last one.', draw: ring1.map(d => L(d, 2.5)) },
      { t: 'Bigger petals', s: 'Add four bigger petals around those. Start each one in the gap between two petals.', draw: ring2.map(d => L(d, 2.6)) },
      { t: 'Outside petals', s: 'Add five wide petals around the outside. Give them wavy edges.', draw: ring3.map(d => L(d, 2.8)) },
      { t: 'Stem and leaves', s: 'Rub out your circles. Draw two lines for the stem and two pointed leaves. Add a line down the middle of each leaf.', rubGuides: true, draw: [L(c('396,350 403,440 389,592'), 2.6), L(c('414,348 421,440 408,592'), 2.6), L(leafR, 2.6), L(leafL, 2.6), L(c('424,470 500,448 584,412'), 1.8), L(c('396,520 320,500 238,474'), 1.8), L('M420,400 L436,392 L421,412', 2), L('M401,436 L385,432 L402,448', 2), L('M462,460 L474,430 M462,460 L484,476 M500,448 L514,414 M500,448 L526,462 M540,432 L552,408 M360,512 L344,480 M360,512 L340,530 M320,500 L304,464 M320,500 L298,514 M280,488 L268,464', 1.4)] },
      { t: 'Shade the gaps', s: 'Go dark deep inside, where each petal tucks under the next. Fade to white at the petal edges.', tip: 'Dark next to light makes the petals pop forward.', draw: [shade(el(400, 214, 152, 143), (x, y) => { const r = Math.hypot(x - RX, (y - RY) / .94); if (r < 27) return .85 - r / 90; if (r > 142) return 0; const inner = r < 54 ? 27 : r < 92 ? 52 : 90, w = r < 54 ? 27 : r < 92 ? 40 : 52; return Math.max(0, .85 - (r - inner) / w * 1.25) + (x > RX && y > RY ? .08 : 0); }, { gap: 2.2, a: .72 }), shade(leafR, (x, y) => y > 470 - (x - 424) * .36 ? .7 : .25, { angle: -20 }), shade(leafL, (x, y) => y > 520 - (396 - x) * .29 ? .7 : .25, { angle: 20 }), shade('M396,350 L403,440 L389,592 L408,592 L421,440 L414,348 Z', (x, y) => .3 + (x - 398) / 30, { angle: 88 })] }
    ]
  });

  // ---------------- triceratops ----------------
  const trBody = 'M372,206 C430,170 540,172 612,224 C660,262 710,306 772,366 C710,366 672,360 646,350 C650,390 652,440 656,500 Q654,516 634,516 L588,516 Q574,514 576,498 C574,470 566,440 552,418 C510,430 450,430 408,418 C404,450 404,476 406,500 Q404,516 386,516 L344,516 Q330,514 332,498 C334,460 330,420 316,380 Z';
  const trFrill = 'M262,226 C262,160 296,108 350,102 C412,100 440,160 432,226 C426,290 392,340 334,360 C308,364 290,356 282,342 Z';
  const trFace = 'M268,212 C232,206 200,232 180,262 C158,276 130,300 112,336 C106,350 108,364 118,372 C130,362 146,362 160,368 C196,390 244,394 282,372 C318,344 318,250 268,212 Z';
  const trH1 = 'M222,232 C214,176 186,126 140,92 C186,104 240,150 262,214 Z', trH2 = 'M262,214 C262,160 246,108 212,66 C258,92 292,150 296,218 Z', trH3 = 'M164,276 C158,256 148,240 134,230 C158,232 178,244 190,262 Z';
  const bumps = [[266, 180, 200], [286, 134, 225], [324, 106, 255], [370, 104, 285], [410, 134, 320], [430, 182, 350], [430, 236, 10], [412, 290, 30], [378, 332, 50]].map(([x, y, a]) => { const r = a * Math.PI / 180, px = -Math.sin(r) * 15, py = Math.cos(r) * 15; return `M${x + px},${y + py} L${x + Math.cos(r) * 20},${y + Math.sin(r) * 20} L${x - px},${y - py}`; });
  PICTURES.push({
    id: 'triceratops', name: 'Triceratops', level: 3, uses: ['shapes', 'near', 'texture'],
    steps: [
      { t: 'Three big shapes', s: 'Lightly draw a big egg for the body. Add a circle for the bony frill and a smaller egg in front for the face. Draw a line for the tail.', draw: [G(el(500, 310, 160, 116)), G(el(342, 232, 92, 128, 8)), G(el(210, 306, 106, 70, -28)), G(c('640,270 700,310 772,366')), G(poly('334,400 404,400 404,516 334,516')), G(poly('566,400 650,400 654,516 578,516'))] },
      { t: 'The face', s: 'Draw the face with a hooked beak at the front, like a parrot. The top slopes down to the nose.', tip: 'Start with the part that is closest to you.', draw: [L(trFace, 2.8)] },
      { t: 'Three horns', s: 'Add two long curved horns above the eye and one short horn on the nose.', draw: [rub(trH2), L(trH2, 2.7), rub(trH1), L(trH1, 2.7), rub(trH3), L(trH3, 2.6)] },
      { t: 'The frill', s: 'Draw a big rounded frill behind the head. Stop at the horns and the face. Add pointy bumps all around the edge.', draw: [L('M291,170 C300,130 320,106 350,102 C412,100 440,160 432,226 C426,290 392,340 334,360 C322,363 312,363 300,358', 2.8), ...bumps.slice(2).map(d => L(d, 2.2))] },
      { t: 'Body, legs and tail', s: 'Draw a high round back that slides down into the tail. Add two thick legs like tree trunks.', draw: [L(c('428,184 500,178 566,194 624,232 690,296 772,366 700,366 646,352'), 2.8), L('M646,350 C650,390 652,440 656,500 Q654,516 634,516 L588,516 Q574,514 576,498 C574,470 566,440 552,418 C510,430 450,430 408,418 C404,450 404,476 406,500 Q404,516 386,516 L344,516 Q330,514 332,498 C334,460 330,420 320,364', 2.8)] },
      { t: 'The far legs and face', s: 'Rub out your guide lines. Add the two legs on the other side: a bit shorter, and higher up. Then the eye, the mouth and the toenails.', tip: 'Things further away sit a little higher on the page.', rubGuides: true, draw: [L('M428,424 L430,488 Q432,498 446,498 L478,498 Q488,496 486,484 L482,428', 2.3), L('M512,428 L516,488 Q518,498 530,498 L560,498 Q572,496 573,484', 2.3), L(el(232, 270, 12, 10), 2.4), shade(el(232, 270, 12, 10), (x, y) => Math.hypot(x - 229, y - 266) < 3 ? 0 : 1, { gap: 1.3, a: 1 }), L(c('212,258 230,250 250,258'), 2.2), L(c('120,366 160,346 210,346 256,330'), 2.3), L(c('140,310 148,304 154,312'), 2.2), L('M338,516 Q344,500 354,516 Q362,500 372,516 Q380,500 390,516 M582,516 Q590,500 600,516 Q608,500 618,516 Q626,500 638,516', 1.8), L(c('300,340 340,300 372,230 380,160'), 1.6, { a: .5 })] },
      { t: 'Scaly skin', s: 'Cover the body with little U shapes and dots. You do not need them everywhere: a few patches make us imagine the rest.', draw: [scales(cc('456,204 540,206 610,250 650,310 600,340 540,300 470,280'), { size: 21 }), scales(cc('592,350 636,352 640,440 600,440'), { size: 19 }), scales(cc('346,390 396,410 392,470 346,470'), { size: 19 }), dots(trBody, { n: 260, f: (x, y) => isIn(trFrill, x, y) || isIn(trFace, x, y) ? 0 : 1 }), dots(trFace, { n: 60, w: 2 })] },
      { t: 'Heavy shadows', s: 'Shade under the tummy, the far legs and behind the frill. Add a dark shadow on the ground so it looks really heavy.', draw: [shade(trBody, (x, y) => isIn(trFace, x, y) || isIn(trFrill, x, y) ? 0 : Math.max(.08, (y - 290) / 190, x < 480 && y < 380 ? .75 - (x - 420) / 60 : 0, (y > 420 ? (x % 240 > 140 ? .4 : .2) : 0)), { a: .6 }), shade('M428,426 L430,498 L486,498 L482,428 Z M512,428 L516,498 L573,498 L566,440 L552,418 Z', .9, { a: .7 }), shade(trFrill, (x, y) => isIn(trFace, x, y) || isIn(trH2, x, y) || isIn(trH1, x, y) ? 0 : Math.max(.1, .75 - (Math.hypot(x - 270, y - 290) - 60) / 90), { a: .6, angle: -70 }), shade(trFace, (x, y) => Math.max(.05, (y - 320) / 80, isIn(trH1, x, y) ? 0 : (x - 262) / 70), { a: .55 }), ...[trH1, trH2, trH3].map((d, i) => shade(d, (x, y) => i === 1 && isIn(trH1, x, y) ? 0 : .3 + (y - 120) / 400, { angle: 20, a: .5 })), shade(el(500, 520, 230, 17), (x, y) => .95 - Math.abs(x - 500) / 330, { angle: -6 })] }
    ]
  });

  // ---------------- unicorn ----------------
  const unFace = 'M428,142 C404,146 384,164 370,190 C348,234 322,274 294,322 C276,350 256,374 246,398 C236,424 244,446 266,452 C278,462 300,464 314,452 C330,442 344,432 362,424 C396,420 436,404 458,372';
  const unNeck = 'M458,372 C468,420 462,500 430,594', unBack = 'M474,140 C552,176 616,262 646,372 C662,440 672,520 676,594';
  const unAll = unFace + ' C468,420 462,500 430,594 L676,594 C672,520 662,440 646,372 C616,262 552,176 474,140 Z';
  const unEar = 'M428,146 C420,104 432,70 462,44 C484,82 486,118 474,148', unHorn = 'M376,180 L292,18 L408,150';
  const mane = [c('452,96 506,110 556,150 600,220 628,300 668,350 700,352'), c('470,120 520,170 540,240 536,310 566,380 620,420 664,416'), c('474,146 508,210 508,280 494,350 512,430 566,482 616,480'), c('470,160 484,220 470,290 462,350'), c('616,250 660,300 712,310'), c('494,350 486,430 506,510 556,560 600,556'), c('566,380 590,450 640,500 690,498')];
  const fore = [c('440,122 404,136 380,172 364,212'), c('446,126 424,152 408,184 392,222'), c('364,212 376,224 392,222')];
  PICTURES.push({
    id: 'unicorn', name: 'Unicorn', level: 3, uses: ['shapes', 'sizes', 'lines', 'shade'],
    steps: [
      { t: 'Circle, box and neck', s: 'Lightly draw a circle for the cheek and a small egg for the nose. Join them with two lines. Add two curved lines for the neck.', tip: 'The space from the cheek to the nose is longer than you might think.', draw: [G(el(408, 296, 82, 88)), G(el(288, 408, 48, 50, 30)), G('M352,236 L248,390 M430,382 L320,446'), G(c('470,340 474,440 430,594')), G(c('450,140 570,200 644,360 676,594'))] },
      { t: 'The face', s: 'Start between the ears. Slide down the long straight nose, go around the soft lips, then back up along the jaw to the round cheek.', draw: [L(unFace, 2.8)] },
      { t: 'Ear, neck and horn', s: 'Add a pointed ear like a leaf. Draw the front of the neck. Then draw a long thin horn coming out of the forehead.', draw: [L(unEar, 2.7), L(unNeck, 2.8), rub('M376,180 L292,18 L408,150 Z'), L(unHorn, 2.7)] },
      { t: 'Eye, nostril and mouth', s: 'The eye goes high up, on the side of the head. Add a curved nostril and a short smile. Draw slanting lines around the horn.', draw: [L(cc('352,250 370,234 394,240 398,258 378,268 358,264'), 2.6), L(c('344,240 368,222 396,226'), 2), L(c('394,240 408,234 M398,250 414,248'.split(' M')[0]), 2), L(c('264,396 276,390 280,404 268,412'), 2.4), L(c('254,436 280,430 302,434 318,424'), 2.2), L(c('306,46 312,44 318,38'), 1.8), L(c('318,68 330,66 338,58'), 1.8), L(c('332,95 350,92 360,82'), 1.8), L(c('348,126 370,122 382,110'), 1.8), L(c('363,155 388,148 402,138'), 1.8), L(c('456,76 446,104 450,134'), 1.6)] },
      { t: 'A flowing mane', s: 'Rub out your guide lines. Draw the mane as big, long S shapes that start at the top of the neck. Do the big waves before any small hairs.', tip: 'Move your whole arm, not just your fingers.', rubGuides: true, draw: [...mane.map(d => L(d, 2.4)), ...fore.map(d => L(d, 2.3)), L(c('634,392 660,480 674,594'), 2.5)] },
      { t: 'Hairs in the mane', s: 'Now fill in with thin lines that follow the same waves. Let some gaps stay white so the hair looks shiny.', draw: [].concat(...mane.slice(0, 6).map((d, i) => [6, 11, 19, 27].map(o => L(mapPath(d, (x, y) => [x + o * (y - 60) / 330 * (i === 3 ? -.4 : 1), y - o * .45]), 1.2, { a: .55 }))), [5, 10].map(o => L(mapPath(fore[0], (x, y) => [x + o, y + 2]), 1.2, { a: .6 }))) },
      { t: 'Soft shading', s: 'Fill in the eye, leaving a white spot. Shade under the cheek and jaw, behind the ear and down the neck. Keep the nose pale.', tip: 'A white unicorn is mostly paper. Only shade the places that turn away from the light.', draw: [shade(cc('352,250 370,234 394,240 398,258 378,268 358,264'), (x, y) => Math.hypot(x - 370, y - 245) < 5 ? 0 : 1, { gap: 1.3, a: 1 }), shade(el(272, 402, 7, 9), .9, { gap: 1.6 }), shade(unFace + ' Z', (x, y) => { const ch = Math.hypot(x - 408, (y - 300) * .95); return Math.max(ch > 58 && x < 462 ? Math.min(1, (y - 296) / 90) * (ch - 58) / 62 * Math.max(0, Math.min(1, (x - 280) / 130)) : 0, Math.min(.8, (y - 418) / 60) * Math.max(0, Math.min(1, (360 - x) / 70))); }, { a: .55, seg: 3 }), shade('M452,378 C468,420 462,500 430,594 L674,594 C670,520 660,440 636,372 C616,300 560,200 480,150 C492,230 478,320 452,378 Z', (x, y) => Math.max(.14, .72 - Math.hypot(x - 456, (y - 380) * .8) / 150), { a: .55, seg: 3 }), shade('M392,165 L292,18 L408,150 Z', .6, { angle: 56, gap: 2 }), shade('M456,70 C440,96 440,126 446,142 L466,142 C462,116 462,94 456,70 Z', .6)] }
    ]
  });

  // ---------------- castle on a hill ----------------
  const tower = (x, y, w, h) => `M${x},${y + h} L${x},${y} L${x + w},${y} L${x + w},${y + h} Z`;
  const cren = (x, y, w, n) => { const u = w / (2 * n - 1); let d = `M${x},${y}`; for (let i = 0; i < 2 * n - 1; i++) { const X = x + u * i, Y = i % 2 ? y : y - 14; d += ` L${X.toFixed(1)},${Y} L${(X + u).toFixed(1)},${Y}`; } return d + ` L${x + w},${y}`; };
  const hill = 'M40,470 C160,420 250,372 330,356 C420,340 520,346 590,364 C660,386 720,430 770,452';
  const T1 = tower(338, 196, 58, 164), T2 = tower(508, 170, 64, 190), keep = tower(396, 250, 112, 104), roof1 = 'M326,198 L367,104 L408,198 Z', roof2 = 'M494,172 L540,64 L586,172 Z';
  const path = 'M436,354 C426,384 500,400 480,430 C456,462 330,470 300,520 C286,548 300,574 310,592', path2 = 'M468,354 C470,378 556,396 540,434 C520,476 420,490 410,530 C404,556 424,578 440,592';
  const tree = cc('130,170 176,150 222,176 238,226 268,266 256,322 206,346 150,350 96,340 56,310 60,252 88,222 92,184');
  const trunk = 'M134,342 C138,410 132,480 108,560 L206,560 C184,490 180,410 184,344 Z';
  PICTURES.push({
    id: 'castle', name: 'Castle on a hill', level: 3, uses: ['planning', 'near', 'texture'],
    steps: [
      { t: 'Plan the picture', s: 'Lightly split your paper into three across and three down. The castle will go where two lines cross, not in the very middle.', tip: 'Artists call this the rule of thirds. It makes pictures more interesting.', draw: [G('M267,20 L267,580 M533,20 L533,580 M20,200 L780,200 M20,400 L780,400'), G(hill), G(poly('326,100 586,100 586,356 326,356')), G(el(162, 260, 106, 100))] },
      { t: 'Towers first', s: 'Draw two tall towers, one a bit taller than the other. Join them with a lower wall.', tip: 'Check that your towers stand straight up, even though the hill is curved.', draw: [L(T1.replace(/ Z$/, ''), 2.6), L(T2.replace(/ Z$/, ''), 2.6), L('M396,250 L508,250', 2.6)] },
      { t: 'Roofs and battlements', s: 'Add pointed roofs that stick out past the towers. Draw square bumps along the wall, and fly a flag from each roof.', draw: [L(roof1, 2.7), L(roof2, 2.7), rub('M397,248 L507,248 L507,253 L397,253 Z'), L(cren(398, 250, 108, 6), 2.4), L('M367,104 L367,72 M367,72 Q384,66 398,76 Q384,84 367,88', 2.2), L('M540,64 L540,30 M540,30 Q558,22 576,34 Q558,42 540,48', 2.2)] },
      { t: 'Hill and path', s: 'Draw the hill curving under the castle. Add a wiggly path that starts thin at the door and gets wide near you.', tip: 'Thin far away, wide up close: that is what makes the path look long.', draw: [L('M250,382 C290,364 310,360 330,356 M330,358 L436,354 M468,354 L574,360 C660,386 720,430 770,452', 2.5), L(path, 2.5), L(path2, 2.5), L('M432,354 L432,306 Q452,278 472,306 L472,354', 2.5)] },
      { t: 'A big tree in front', s: 'Rub out your guide lines. Draw a big tree close to you on the left. It covers part of the hill because it is nearer.', rubGuides: true, draw: [rub(tree), L(tree, 2.8), rub(trunk), L('M134,350 C138,410 132,480 108,560 M184,350 C180,410 184,490 206,560', 2.8), L(c('20,566 60,556 108,560'), 2.2), L(c('206,560 250,566 292,560'), 2.2), L(c('20,470 80,450 132,430'), 2), L(c('186,410 220,396 252,382'), 2.2)] },
      { t: 'Far-away hills', s: 'Behind the castle, draw pale mountains with a very light line. Far-away things look paler and have less detail.', draw: [L('M262,300 L300,262 L334,300', 1.4, { a: .45 }), L('M574,290 L640,214 L690,268 L724,236 L778,310', 1.4, { a: .45 }), L('M640,214 L646,244 L634,262 M724,236 L728,258', 1.2, { a: .35 }), L('M640,110 q10,-12 20,0 q10,-12 20,0 M694,146 q8,-10 16,0 q8,-10 16,0 M668,176 q7,-8 14,0 q7,-8 14,0', 1.8)] },
      { t: 'Windows and stones', s: 'Add tall thin windows. Draw a few bricks here and there, not every one. Use tiny scribbles for the leaves.', draw: [...[[362, 232], [362, 290], [535, 212], [535, 280]].flatMap(([x, y]) => { const d = `M${x},${y + 26} L${x},${y + 8} Q${x + 6},${y - 4} ${x + 12},${y + 8} L${x + 12},${y + 26} Z`; return [L(d, 2), shade(d, 1, { gap: 1.6, a: .9 })]; }), L('M344,214 l16,0 l0,8 l-16,0 M374,262 l16,0 M380,270 l12,0 M344,320 l14,0 l0,8 M376,330 l16,0 M514,190 l16,0 l0,8 M552,240 l16,0 M548,248 l18,0 M514,316 l16,0 l0,8 M552,330 l16,0 M404,270 l18,0 l0,9 l-18,0 M478,268 l20,0 M486,278 l18,0 M406,320 l16,0 M484,330 l16,0', 1.3, { a: .6 }), fur(tree, { n: 900, len: 13, spread: 720, a: .6, keep: 1, f: (x, y) => .25 + (x + y - 330) / 330 }), fur('M20,570 L290,566 L290,592 L20,592 Z', { n: 90, len: 16, dir: -85, a: .6 }), fur('M600,430 L770,470 L770,590 L560,590 Z', { n: 90, len: 13, dir: -85, a: .45 })] },
      { t: 'Light and dark', s: 'The sun is on the left, so shade the right side of the towers and roofs. Make the tree the darkest thing, because it is closest.', draw: [shade(T1, (x, y) => right(352, 396, .75)(x), { angle: 86 }), shade(T2, (x, y) => right(524, 572, .75)(x), { angle: 86 }), shade(keep, (x, y) => y < 250 ? 0 : (x < 414 ? .6 : .16), { angle: 86 }), shade(roof1, (x, y) => x > 367 ? .85 : .4, { angle: -65 }), shade(roof2, (x, y) => x > 540 ? .85 : .4, { angle: -65 }), shade('M432,354 L432,306 Q452,278 472,306 L472,354 Z', .95, { gap: 1.8, a: .8 }), shade(trunk, (x, y) => y < 350 ? 0 : .4 + (x - 150) / 90, { angle: 84 }), shade(tree, (x, y) => (x + y - 420) / 170, { a: .55 }), shade('M560,362 C660,386 720,430 770,452 L770,590 L520,590 Z', (x, y) => .5 - Math.max(0, y - 366 - (x - 580) * .46) / 110 - Math.max(0, 640 - x) / 260, { angle: 24, a: .5 })] }
    ]
  });

  // ---------------- piano (drawn with real perspective) ----------------
  const cam = (x, y, z) => { const a = -.52, X = x * Math.cos(a) - z * Math.sin(a), Z = x * Math.sin(a) + z * Math.cos(a) + 330, k = 1060 / Z; return [+(405 + X * k * .92).toFixed(1), +(46 + (-125 - (y - 190) * k - 74) * .92).toFixed(1)]; };
  const Q = (...p) => poly(p.map(q => cam(...q))), LN = (...p) => l(p.map(q => cam(...q)));
  const HW = 72, D = 20;                    // half width, half depth of the case
  const front = Q([-HW, 0, -D], [HW, 0, -D], [HW, 118, -D], [-HW, 118, -D]), side = Q([HW, 0, -D], [HW, 0, D], [HW, 118, D], [HW, 118, -D]), top = Q([-HW - 2, 118, -D - 2], [HW + 2, 118, -D - 2], [HW + 2, 118, D], [-HW - 2, 118, D]);
  const bedT = Q([-HW, 66, -D], [HW, 66, -D], [HW, 66, -48], [-HW, 66, -48]), bedF = Q([-HW, 66, -48], [HW, 66, -48], [HW, 56, -48], [-HW, 56, -48]), bedS = Q([HW, 66, -48], [HW, 66, -D], [HW, 56, -D], [HW, 56, -48]);
  const kw = 2 * (HW - 7) / 21, kx = i => -HW + 7 + kw * i, keyLines = Array.from({ length: 22 }, (_, i) => LN([kx(i), 66, -47], [kx(i), 66, -27])).join(' ');
  const blacks = []; for (let o = 0; o < 3; o++) for (const k of [1, 2, 4, 5, 6]) { const x = kx(o * 7 + k); blacks.push(Q([x - kw * .3, 66.6, -27], [x + kw * .3, 66.6, -27], [x + kw * .3, 66.6, -38], [x - kw * .3, 66.6, -38])); }
  const leg = s => Q([s * HW - (s > 0 ? 7 : 0), 0, -46], [s * HW + (s > 0 ? 0 : 7), 0, -46], [s * HW + (s > 0 ? 0 : 7), 56, -46], [s * HW - (s > 0 ? 7 : 0), 56, -46]);
  const book = Q([-24, 74, -D - 3], [0, 73, -D - 5], [24, 74, -D - 3], [24, 102, -D - 1], [0, 101, -D - 3], [-24, 102, -D - 1]);
  PICTURES.push({
    id: 'piano', name: 'Piano', level: 3, uses: ['near', 'shapes', 'hatching'],
    steps: [
      { t: 'A big box', s: 'Lightly draw a tall box, seen from one corner. The lines going up are all straight up. The other lines lean a little.', tip: 'A ruler is fine for guide lines.', draw: [G(front), G(side), G(top)] },
      { t: 'A shelf for the keys', s: 'Add a flat box sticking out of the front, just over halfway up. This is where the keys will sit.', draw: [G(bedT), G(bedF), G(bedS)] },
      { t: 'Draw the case', s: 'Go over the edges you can really see. Leave out any line that is hidden behind the shelf.', draw: [L(LN([-HW, 66, -D], [-HW, 118, -D], [HW, 118, -D], [HW, 66, -D]), 2.7), L(LN([HW, 118, -D], [HW, 118, D], [HW, 0, D], [HW, 0, -D], [HW, 56, -D]), 2.7), L(LN([-HW, 118, -D], [-HW, 118, D], [HW, 118, D]), 2.7), L(LN([-HW, 56, -D], [-HW, 0, -D], [HW, 0, -D]), 2.7), rub(bedT), rub(bedF), rub(bedS), L(bedT, 2.6), L(bedF, 2.6), L(bedS, 2.6)] },
      { t: 'Legs, pedals and music', s: 'Rub out your guide lines. Add a leg under each end of the shelf, two pedals at the bottom, and an open book of music.', rubGuides: true, draw: [rub(leg(-1)), rub(leg(1)), L(leg(-1), 2.5), L(leg(1), 2.5), L(LN([-HW + 7, 66, -47], [-HW + 7, 66, -27], [HW - 7, 66, -27], [HW - 7, 66, -47]), 2), L(book, 2.4), L(LN([0, 73, -D - 5], [0, 101, -D - 3]), 2), ...[-7, 7].map(x => L((p => el(p[0], p[1], 13, 5, 14))(cam(x, 5, -30)), 2.2))] },
      { t: 'White keys', s: 'Draw lines close together for the white keys. They all lean the same way as the side of the shelf.', draw: [L(keyLines, 1.6, { taper: 0 })] },
      { t: 'Black keys', s: 'Add the black keys: a group of two, then a group of three, then two again, all the way along.', tip: 'Say it as you go: two, three, two, three, two, three.', draw: blacks.flatMap(d => [L(d, 1.4), shade(d, 1, { gap: 1.3, a: 1 })]) },
      { t: 'Shiny wood', s: 'Shade the side darkest. Shade the front with lines going up and down, and leave a pale stripe so the wood looks polished.', draw: [shade(side, .95, { angle: 88, a: .6 }), shade(front, (x, y) => { if ([bedT, bedF, bedS, book, leg(1), leg(-1)].some(d => isIn(d, x, y))) return 0; const t = (x - 180) / 400; return y > cam(0, 56, -D)[1] ? .85 : (Math.abs(t - .3) < .05 || Math.abs(t - .37) < .015 ? .12 : .55); }, { angle: 89, a: .6 }), shade(top, .2, { angle: 12 }), shade(bedF, .6, { angle: 14 }), shade(bedS, .95, { a: .7 }), shade(leg(1), .7, { angle: 88 }), shade(leg(-1), .7, { angle: 88 }), L([90, 93, 96, 83, 80].map(h => LN([-20, h, -D - 3], [-4, h - .5, -D - 4]) + ' ' + LN([4, h - .5, -D - 4], [20, h, -D - 3])).join(' '), 1, { a: .6 }), shade(Q([-HW - 4, 0, -52], [HW + 14, 0, -52], [HW + 24, 0, D], [HW, 0, D], [HW, 0, -D], [-HW, 0, -D]), .5, { angle: 10 })] }
    ]
  });

  const R = (id, r) => { PICTURES.find(p => p.id === id).r = r; };
  R('cupcake', { t1, t2, t3, caseP, cherry: el(400, 96, 30, 28), spr: spr.map(capsule) });
  R('butterfly', { up, lo, upIn, spots });
  const blob = ring => ring.map(d => d + ` L${RX},${RY} Z`).join(' ');
  R('rose', { all: blob(ring3), mid: blob(ring2), core: blob(ring1), leafR, leafL });
  R('triceratops', { body: c('372,206 400,192 428,184 500,178 566,194 624,232 690,296 772,366 700,366 646,352') + trBody.slice(trBody.indexOf(' C650,390')), frill: 'M291,170 C300,130 320,106 350,102 C412,100 440,160 432,226 C426,290 392,340 334,360 C308,364 290,356 282,342 Z', face: trFace, h1: trH1, h2: trH2, h3: trH3 });
  R('unicorn', { mane, fore, horn: unHorn + ' Z', ear: unEar + ' Z', face: unFace + ' Z' });
  R('castle', { T1, T2, keep, roof1, roof2, tree, trunk });
  R('piano', { front, side, top, bedT, bedF, bedS, book, legL: leg(-1), legR: leg(1) });
})();
