# Sketchpad

A sketching teacher for an eight-year-old, used on a screen beside real paper.
Plain HTML, JavaScript and CSS: no build step, no dependencies, no accounts, no sound.
Open `index.html`.

- **Pick a picture**: 12 pictures, each built up in 6 to 8 steps with a short instruction. New lines are blue; earlier ones are pencil grey.
- **Draw anything you like**: a photo becomes six drawing steps with a grid. Worked out on the device; the photo is never uploaded or saved.
- **Learn the tricks**: 10 lessons (line, shapes, looking, shadow, hatching, texture, sizes, near and far, planning, how to draw anything).

Progress is in `localStorage` (`sketchpad_v1`).

## Folders
- `js/pencil.js`: draws lines, fur, scales and shading as pencil strokes. `js/photo.js`: photo mode. `js/app.js`: screens.
- `js/pictures-animals.js`, `js/pictures-more.js`, `js/lessons.js`: the drawings and words.
- `thumbs/`: finished pictures for the cards, made by the tool below.
- `tools/`: `sheet.mjs` draws every step for checking; `check.mjs` walks the whole app in WebKit.

## Add a picture
The paper is 800 x 600. Add an entry to a pictures file with `steps`, each with `t` (title), `s` (what to do), optional `tip`, and `draw`:
`G(path)` light guide line, `L(path, width)` pencil line, `rub(path)` erase, `shade(path, darkness)`, `fur(path, {n, len, dir})`, `scales`, `dots`.
`c('x,y x,y ...')` makes a smooth curve through points, `cc` a closed one, `el` an oval. `rubGuides: true` marks the step where the light lines go.

    node tools/sheet.mjs /tmp/sheets my-picture --thumbs
    node tools/check.mjs /tmp/sheets
