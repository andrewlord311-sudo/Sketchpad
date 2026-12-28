# Sketchpad

A sketching teacher for an eight-year-old, used on a screen beside real paper.
Plain HTML, JavaScript and CSS: no build step, no dependencies, no accounts, no sound.
Open `index.html`.

- **Pick a picture**: 34 pictures in five groups: 10 nice and easy, 6 magic ones and 6 dinosaurs (4 steps, no guide lines, nothing to rub out; our own designs with plain names, no film names), then a bit harder and tricky (6 to 8 steps). Each step has a short instruction. New lines are blue; earlier ones are pencil grey.
- **Draw anything you like**: a photo becomes six drawing steps with a grid. Worked out on the device; the photo is never uploaded or saved.
- **Pencil or felt pens**: any picture or photo can be finished either way. Felt steps say which end of the pen to use (broad or narrow) and which colours; each picture has three colour sets.
- **Learn the tricks**: 11 lessons (line, shapes, looking, shadow, hatching, texture, sizes, near and far, planning, felt pens, how to draw anything).

Progress is in `localStorage` (`sketchpad_v1`).

## Folders
- `js/pencil.js`: draws lines, fur, scales and shading as pencil strokes. `js/photo.js`: photo mode. `js/app.js`: screens.
- `js/pictures-easy.js`, `js/pictures-magic.js`, `js/pictures-dinos.js`, `js/pictures-animals.js`, `js/pictures-more.js`, `js/lessons.js`: the drawings and words. `js/felt.js`: the felt pen steps and colours for each picture, and the felt pen lesson.
- `thumbs/`: finished pictures for the cards, made by the tool below.
- `tools/`: `sheet.mjs` draws every step for checking; `check.mjs` walks the whole app in WebKit.

## Add a picture
The paper is 800 x 600. Add an entry to a pictures file with `steps`, each with `t` (title), `s` (what to do), optional `tip`, and `draw`:
`G(path)` light guide line, `L(path, width)` pencil line, `rub(path)` erase, `shade(path, darkness)`, `fur(path, {n, len, dir})`, `scales`, `dots`.
`c('x,y x,y ...')` makes a smooth curve through points, `cc` a closed one, `el` an oval. `rubGuides: true` marks the step where the light lines go.

    node tools/sheet.mjs /tmp/sheets my-picture --thumbs
    node tools/sheet.mjs /tmp/sheets my-picture --felt --thumbs
    node tools/check.mjs /tmp/sheets          (add --felt for the felt pen part only)

A new picture also needs `level` (1 easy, 2, 3) and a felt version: in `js/felt.js`, or as `felt` on the picture itself, as in `js/pictures-easy.js`.

## Publishing
When any `js` or `css` file changes, raise every `?v=` number in `index.html`. Otherwise a device can mix old and new files for ten minutes and the page breaks.
