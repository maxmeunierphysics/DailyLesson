# Daily Lesson

A few minutes a day: one short lesson, three multiple-choice questions, then spaced review of past questions.
Works offline on iPhone (add to Home Screen from Safari).

## Content
- `curriculum.js` — subjects and their roadmap of modules, from lycée to Master level.
- `content-<subject>-<n>.js` — one module: lessons (`body`) and questions (`q`, choices `c`, correct index `a`, explanation `why`).
  Text supports paragraphs, `- ` lists, `1. ` lists, `**bold**`, `*italic*`, `$inline maths$` and `$$display maths$$` (LaTeX).

Diagrams: `LEARN.addFigs({name: {svg, cap}})`, then `[[fig:name]]` on its own line in a lesson.
Medical atlas: `LEARN.addAtlas([...])` with category (bone, muscle, organ, mechanism, disease), body system, name, description and related lesson.

The app has three tabs: **Today** (daily goal, next lessons, reviews), **Library** (every lesson, searchable, recently opened first) and **Atlas** (medicine cards by category or body system, with a flashcard mode).

### Adding a module
1. Add the new `content-…js` file.
2. Add `<script src="content-….js"></script>` in `index.html`, before `app.js`.
3. Add `'./content-….js'` to `CORE` in `sw.js` and bump the cache name (`learn-v2`, …).

## Privacy
Everything runs on the device. No account, no tracking, no network requests (strict Content-Security-Policy).
Progress is stored locally; Settings › Back up lets you copy it as text.

## Credits and licences
- Lessons and questions written for this app.
- Maths typesetting: KaTeX © Khan Academy and contributors, MIT licence (see `katex/LICENSE.txt`).
- Icons: original.
