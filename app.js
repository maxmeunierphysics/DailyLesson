/* Daily Lesson — app logic. Everything runs on the device; progress is kept in localStorage. */
'use strict';
{
const L = window.LEARN, $ = s => document.querySelector(s), app = $('#app');

/* ---------- helpers ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v; else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (v !== false && v != null) e.setAttribute(k, v);
  }
  for (const c of kids) if (c != null && c !== false) e.append(c);
  return e;
};
const toast = t => { const e = $('#toast'); e.textContent = t; e.style.opacity = 1; clearTimeout(e._t); e._t = setTimeout(() => e.style.opacity = 0, 2200); };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ICON = {
  back: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  gear: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>',
  flame: '<svg width="16" height="16" viewBox="0 0 24 24" fill="#f07830"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z"/></svg>',
  star: (on) => `<svg width="40" height="40" viewBox="0 0 24 24" fill="${on ? '#f0a830' : 'none'}" stroke="${on ? '#f0a830' : 'currentColor'}" stroke-width="1.6" stroke-linejoin="round" opacity="${on ? 1 : .3}"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/></svg>`,
  check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L19 7"/></svg>'
};

/* ---------- dates (local) ---------- */
const dk = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addDays = (k, n) => { const [y, m, d] = k.split('-').map(Number); return dk(new Date(y, m - 1, d + n)); };
const today = () => dk();

/* ---------- state ---------- */
const DEF = { xp: 0, streak: { n: 0, last: '' }, daily: {}, lessons: {}, cards: {}, goal: 1, seen: {} };
let S;
try { S = Object.assign({}, DEF, JSON.parse(localStorage.getItem('learn-state') || '{}')); } catch (e) { S = { ...DEF }; }
const save = () => { try { localStorage.setItem('learn-state', JSON.stringify(S)); } catch (e) {} };
const INTERVALS = [1, 2, 4, 8, 16, 32, 64]; // days, by review box 1..7
function markDay() { const t = today(); if (S.streak.last !== t) { S.streak.n = S.streak.last === addDays(t, -1) ? S.streak.n + 1 : 1; S.streak.last = t; } }
const streakNow = () => (S.streak.last === today() || S.streak.last === addDays(today(), -1)) ? S.streak.n : 0;
const level = () => ({ lv: Math.floor(S.xp / 200) + 1, frac: (S.xp % 200) / 200 });

/* ---------- content index ---------- */
const subj = id => L.subjects.find(s => s.id === id);
const packsOf = sid => L.packs.filter(p => p.subject === sid).sort((a, b) => a.module - b.module);
const lessonsOf = sid => packsOf(sid).flatMap(p => p.lessons.map((l, i) => ({ ...l, pack: p, n: i + 1 })));
const LES = {}, QS = {};
for (const p of L.packs) p.lessons.forEach((l, i) => { LES[l.id] = { ...l, pack: p, n: i + 1 }; l.qs.forEach((q, k) => { QS[l.id + '#' + k] = { ...q, id: l.id + '#' + k, lesson: LES[l.id] }; }); });
const nextLesson = sid => lessonsOf(sid).find(l => !S.lessons[l.id]);
const dueCards = () => Object.entries(S.cards).filter(([id, c]) => c.due <= today() && QS[id]).sort((a, b) => a[1].due.localeCompare(b[1].due)).map(e => e[0]);

/* ---------- rich text: paragraphs, lists, **bold**, *italic*, $math$ and $$display math$$ (KaTeX) ---------- */
function tex(t, display) {
  try { return window.katex ? katex.renderToString(t, { displayMode: display, throwOnError: false }) : esc(t); } catch (e) { return esc(t); }
}
function rich(src, inline) {
  const math = [], figs = new Set();
  const put = h => '\u0000' + (math.push(h) - 1) + '\u0000';
  let s = String(src).replace(/\[\[fig:([\w-]+)\]\]/g, (m, k) => {
    const f = L.figs[k + '@' + LANG] || L.figs[k]; if (!f) return '';
    const i = math.push(`<figure class="fg">${f.svg}<figcaption>${rich(f.cap, true)}</figcaption></figure>`) - 1; figs.add(i); // figures are drawings written in this app
    return '\u0000' + i + '\u0000';
  }).replace(/\$\$([\s\S]+?)\$\$/g, (m, t) => put(tex(t, true))).replace(/\$([^$\n]+?)\$/g, (m, t) => put(tex(t, false)));
  s = esc(s);
  const inl = t => t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
  let html;
  if (inline) html = inl(s.trim());
  else html = s.trim().split(/\n\s*\n/).map(b => {
    const ls = b.split('\n').map(x => x.trim()).filter(Boolean);
    const only = /^\u0000(\d+)\u0000$/.exec(b.trim()); if (only && figs.has(+only[1])) return b.trim();
    if (ls.every(x => /^- /.test(x))) return '<ul>' + ls.map(x => '<li>' + inl(x.slice(2)) + '</li>').join('') + '</ul>';
    if (ls.every(x => /^\d+\. /.test(x))) return '<ol>' + ls.map(x => '<li>' + inl(x.replace(/^\d+\. /, '')) + '</li>').join('') + '</ol>';
    if (ls.every(x => /^&gt; ?/.test(x))) return '<blockquote>' + inl(ls.map(x => x.replace(/^&gt; ?/, '')).join(' ')) + '</blockquote>';
    return '<p>' + inl(ls.join(' ')) + '</p>';
  }).join('');
  return html.replace(/\u0000(\d+)\u0000/g, (m, i) => math[+i]); // KaTeX output of lessons written in this app
}

/* ---------- shared pieces ---------- */
function bar(title, sub, backTo, extra) {
  const b = el('div', { class: 'bar' });
  if (backTo != null) b.append(el('button', { class: 'ib', 'aria-label': 'Back', html: ICON.back, onclick: () => { location.hash = backTo; } }));
  b.append(el('h1', {}, title, sub ? el('span', { class: 'bsub', text: sub }) : null));
  if (extra) b.append(...extra);
  return b;
}
const glyph = (s, size) => el('div', { class: 'gl', style: `background:${s.color}` + (size ? `;width:${size}px;height:${size}px` : ''), text: s.glyph });
function ring(frac, label) {
  const r = 40, c = 2 * Math.PI * r, d = el('div');
  d.innerHTML = `<svg class="ring" viewBox="0 0 96 96"><circle cx="48" cy="48" r="${r}" fill="none" stroke="var(--line)" stroke-width="9"/><circle cx="48" cy="48" r="${r}" fill="none" stroke="${frac >= 1 ? 'var(--ok)' : 'var(--ink)'}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${(c * Math.min(1, frac)).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 48 48)"/><text x="48" y="55" text-anchor="middle" font-size="22" font-weight="800" fill="var(--ink)">${esc(label)}</text></svg>`;
  return d;
}

/* A multiple-choice question; calls done(correct) when the person presses Next */
function quizCard(q, last, done) {
  const box = el('div');
  const order = shuffle(q.c.map((t, i) => ({ t, ok: i === q.a })));
  const why = el('div', { class: 'why', hidden: true });
  const next = el('div', { class: 'row', hidden: true });
  const opts = order.map((o, i) => el('button', { class: 'opt', onclick: () => pick(i) }, el('span', { class: 'lt', text: 'ABCD'[i] }), el('span', { html: rich(o.t, true) })));
  function pick(i) {
    const ok = order[i].ok;
    opts.forEach((b, j) => { b.disabled = true; if (order[j].ok) b.classList.add('ok'); else if (j === i) b.classList.add('bad'); });
    why.innerHTML = `<b>${ok ? tx('Correct!', 'Exact !') : tx('Not quite.', 'Pas tout à fait.')}</b>` + rich(q.why, true);
    why.hidden = false;
    next.replaceChildren(el('button', { class: 'btn', text: last ? tx('See results', 'Voir les résultats') : tx('Next question', 'Question suivante'), onclick: () => done(ok) }));
    next.hidden = false;
    next.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }
  box.append(el('p', { class: 'q', html: rich(q.q, true) }), el('div', { class: 'ch' }, ...opts), why, next);
  return box;
}
function steps(n, results, cur) {
  return el('div', { class: 'steps' }, ...Array.from({ length: n }, (_, i) => el('i', { class: i < results.length ? (results[i] ? 'ok' : 'bad') : i === cur ? 'on' : '' })));
}

/* ---------- languages: some subjects (medicine) also exist in French ---------- */
let LANG = 'en';
const FR = () => L.tr.fr || {};
const hasFr = sid => !!(FR().lessons && lessonsOf(sid).some(l => FR().lessons[l.id]));
const langOf = sid => (S.lang && S.lang[sid] === 'fr' && hasFr(sid)) ? 'fr' : 'en';
const tx = (en, fr) => LANG === 'fr' ? fr : en;
function loc(l) {
  const t = langOf(l.pack.subject) === 'fr' && FR().lessons && FR().lessons[l.id];
  return t ? { ...l, title: t.title, body: t.body, qs: l.qs.map((q, i) => ({ ...q, ...(t.qs[i] || {}) })) } : l;
}
const sName = s => (langOf(s.id) === 'fr' && FR().subjects && FR().subjects[s.id] && FR().subjects[s.id].name) || s.name;
const sNote = s => (langOf(s.id) === 'fr' && FR().subjects && FR().subjects[s.id] && FR().subjects[s.id].note) || s.note;
function langSwitch(sid, after) {
  if (!hasFr(sid)) return null;
  const cur = langOf(sid);
  return el('span', { class: 'seg lsw' }, ...[['en', 'EN'], ['fr', 'FR']].map(([v, t]) => el('button', { text: t, 'aria-pressed': String(cur === v), 'aria-label': v === 'fr' ? 'Français' : 'English',
    onclick: () => { S.lang = S.lang || {}; S.lang[sid] = v; save(); after(); } })));
}

/* ---------- HOME ---------- */
function home() {
  LANG = 'en';
  const t = today(), done = S.daily[t] || 0, due = dueCards().length, lv = level(), st = streakNow();
  const date = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  const goalPage = el('div', { class: 'page' },
    el('div', { class: 'goal' }, ring(done / S.goal, `${Math.min(done, S.goal)}/${S.goal}`),
      el('div', {},
        el('h2', { text: done >= S.goal ? 'Daily goal reached' : `${S.goal - done} lesson${S.goal - done > 1 ? 's' : ''} to go today` }),
        el('p', { text: `Level ${lv.lv} · ${S.xp} XP` + (due ? ` · ${due} question${due > 1 ? 's' : ''} to review` : '') }),
        el('div', { class: 'lvl' }, el('i', { style: `width:${(lv.frac * 100).toFixed(1)}%` })))),
    due ? el('div', { class: 'row' }, el('button', { class: 'btn', text: `Review ${due} question${due > 1 ? 's' : ''}`, onclick: () => { location.hash = 'review'; } })) : null);
  const nexts = L.subjects.filter(s => packsOf(s.id).length).map(s => {
    const all = lessonsOf(s.id), nl = nextLesson(s.id), d = all.filter(l => S.lessons[l.id]).length;
    if (!nl) return el('div', { class: 'page' }, el('div', { class: 'next' }, glyph(s), el('div', {}, el('b', { text: `${s.name}: all written lessons done` }), el('span', { text: 'Ask Claude for the next module.' })), el('span')));
    return el('div', { class: 'page' }, el('div', { class: 'next', role: 'button', tabindex: 0, onclick: () => { location.hash = 'l/' + nl.id; } },
      glyph(s),
      el('div', {}, el('b', { text: loc(nl).title }), el('span', { text: `${s.name} · Module ${nl.pack.module} · Lesson ${nl.n} of ${nl.pack.lessons.length}` }),
        el('div', { class: 'pb' }, el('i', { style: `width:${(d / all.length * 100).toFixed(1)}%;background:${s.color}` }))),
      el('button', { class: 'go', style: `background:${s.color}`, text: 'Start' })));
  });
  const subs = el('div', { class: 'subs' }, ...L.subjects.map(s => {
    const all = lessonsOf(s.id), d = all.filter(l => S.lessons[l.id]).length;
    return el('button', { class: 'sub' + (all.length ? '' : ' off'), onclick: () => { location.hash = 's/' + s.id; } }, glyph(s), el('div', {}, el('b', { text: s.name }), el('span', { text: all.length ? `${d}/${all.length} lessons` : 'Coming later' })));
  }));
  app.replaceChildren(
    bar('Today', date, null, [el('span', { class: 'chipx', title: 'Day streak', html: ICON.flame + ' ' + st }), el('button', { class: 'ib', 'aria-label': 'Settings', html: ICON.gear, onclick: () => { location.hash = 'settings'; } })]),
    goalPage, el('h3', { class: 'sec', text: 'Up next' }), ...nexts, el('h3', { class: 'sec', text: 'Subjects' }), subs);
}

/* ---------- LESSON: read, then quiz, then results ---------- */
function lessonView(l0) {
  const s = subj(l0.pack.subject), first = !S.lessons[l0.id];
  LANG = langOf(s.id);
  const l = loc(l0);
  S.seen = S.seen || {}; S.seen[l.id] = Date.now(); save();
  const seq = lessonsOf(s.id), at = seq.findIndex(x => x.id === l.id), prevL = seq[at - 1] && loc(seq[at - 1]), nextL = seq[at + 1] && loc(seq[at + 1]);
  const modTitle = (LANG === 'fr' && FR().subjects && FR().subjects[s.id] && FR().subjects[s.id].modules && FR().subjects[s.id].modules[l.pack.module]) || l.pack.title;
  let stage = 'read', i = 0, res = [];
  const back = 's/' + s.id;
  function render() {
    if (stage === 'read') {
      app.replaceChildren(bar(sName(s), `Module ${l.pack.module} · ${modTitle}`, back, [langSwitch(s.id, () => lessonView(l0))].filter(Boolean)),
        el('article', { class: 'page lesson' },
          el('div', { class: 'kick', style: `color:${s.color}`, text: tx(`Lesson ${l.n} of ${l.pack.lessons.length}`, `Leçon ${l.n} sur ${l.pack.lessons.length}`) }),
          el('h2', { text: l.title }),
          el('div', { class: 'rich', html: rich(l.body) }),
          el('div', { class: 'row' }, el('button', { class: 'btn', text: (first ? tx('Start the quiz', 'Commencer le quiz') : tx('Quiz again', 'Refaire le quiz')) + ` (${l.qs.length} questions)`, onclick: () => { stage = 'quiz'; render(); } })),
          sNote(s) ? el('p', { class: 'small', style: 'margin:12px 0 0', text: sNote(s) }) : null),
        el('div', { class: 'pn' },
          prevL ? el('a', { href: '#l/' + prevL.id, class: 'pv' }, el('small', { text: tx('‹ Previous', '‹ Précédente') }), el('span', { text: prevL.title })) : el('span'),
          nextL ? el('a', { href: '#l/' + nextL.id, class: 'nx' }, el('small', { text: tx('Next ›', 'Suivante ›') }), el('span', { text: nextL.title })) : el('span')));
      tabbar('lib');
    } else if (stage === 'quiz') {
      const q = { ...l.qs[i], id: l.id + '#' + i };
      tabbar(null);
      app.replaceChildren(bar(l.title, tx(`Question ${i + 1} of ${l.qs.length}`, `Question ${i + 1} sur ${l.qs.length}`), back),
        el('div', { class: 'page' }, steps(l.qs.length, res, i), quizCard(q, i === l.qs.length - 1, ok => { res.push(ok); i++; if (i >= l.qs.length) finish(); else render(); })));
    }
    scrollTo(0, 0);
  }
  function finish() {
    const t = today(), good = res.filter(Boolean).length;
    const prev = S.lessons[l.id];
    S.lessons[l.id] = { done: prev ? prev.done : t, best: Math.max(prev ? prev.best : 0, good) };
    let gain = 0;
    if (first) {
      S.daily[t] = (S.daily[t] || 0) + 1;
      gain = 20 + 10 * good;
      res.forEach((ok, k) => { const id = l.id + '#' + k; if (!S.cards[id]) S.cards[id] = ok ? { box: 2, due: addDays(t, INTERVALS[1]) } : { box: 1, due: addDays(t, 1) }; });
    } else gain = 2 * good;
    S.xp += gain; markDay(); save();
    const nl = nextLesson(s.id), reached = (S.daily[t] || 0) === S.goal && first;
    app.replaceChildren(bar(l.title, tx('Results', 'Résultats'), back),
      el('div', { class: 'page done' },
        el('div', { class: 'stars', html: res.map(ok => ICON.star(ok)).join('') }),
        el('div', { class: 'big', text: `${good}/${res.length}` }),
        el('p', { text: (good === res.length ? tx('Perfect!', 'Parfait !') : good ? tx('Well done.', 'Bien joué.') : tx('Keep going: these questions will come back in your reviews.', 'Courage : ces questions reviendront dans vos révisions.')) + ` +${gain} XP` }),
        reached ? el('p', { style: 'font-weight:700;color:var(--ok)', text: tx(`Daily goal reached · ${streakNow()}-day streak`, `Objectif du jour atteint · série de ${streakNow()} jour(s)`) }) : null,
        el('div', { class: 'row' },
          el('button', { class: 'btn ghost', text: tx('Home', 'Accueil'), onclick: () => { location.hash = ''; } }),
          nl ? el('button', { class: 'btn', text: tx('Next lesson', 'Leçon suivante'), onclick: () => { location.hash = 'l/' + nl.id; } }) : null)));
    scrollTo(0, 0);
  }
  render();
}

/* ---------- REVIEW (spaced repetition) ---------- */
function reviewView() {
  LANG = 'en';
  const queue = dueCards().slice(0, 12);
  if (!queue.length) {
    app.replaceChildren(bar('Review', null, ''), el('div', { class: 'page done' }, el('div', { class: 'big', text: '0' }), el('p', { text: 'Nothing to review today. Questions from your lessons come back here at growing intervals.' }), el('div', { class: 'row' }, el('button', { class: 'btn', text: 'Home', onclick: () => { location.hash = ''; } }))));
    return;
  }
  let i = 0; const res = [];
  function render() {
    const [lid, k] = queue[i].split('#'), s = subj(LES[lid].pack.subject);
    LANG = langOf(s.id);
    const lq = loc(LES[lid]), q = { ...lq.qs[+k], id: queue[i], lesson: lq };
    app.replaceChildren(bar('Review', `${i + 1} of ${queue.length}`, ''),
      el('div', { class: 'page' }, steps(queue.length, res, i),
        el('p', { class: 'src' }, el('span', { style: `color:${s.color};font-weight:700`, text: sName(s) }), ` · ${q.lesson.title}`),
        quizCard(q, i === queue.length - 1, ok => {
          const t = today(), c = S.cards[q.id];
          if (ok) { c.box = Math.min(7, c.box + 1); c.due = addDays(t, INTERVALS[c.box - 1]); S.xp += 5; } else { c.box = 1; c.due = addDays(t, 1); }
          res.push(ok); markDay(); save(); i++;
          if (i < queue.length) render(); else end();
        })));
    scrollTo(0, 0);
  }
  function end() {
    const good = res.filter(Boolean).length;
    app.replaceChildren(bar('Review', 'Done', ''), el('div', { class: 'page done' },
      el('div', { class: 'big', text: `${good}/${res.length}` }),
      el('p', { text: `+${5 * good} XP. Correct answers come back later; missed ones return tomorrow.` }),
      el('div', { class: 'row' }, el('button', { class: 'btn', text: 'Home', onclick: () => { location.hash = ''; } }))));
    scrollTo(0, 0);
  }
  render();
}

/* ---------- SUBJECT roadmap ---------- */
function subjectView(s) {
  LANG = langOf(s.id);
  const T = LANG === 'fr' && FR().subjects && FR().subjects[s.id] || {};
  const all = lessonsOf(s.id), d = all.filter(l => S.lessons[l.id]).length;
  const head = el('div', { class: 'page' }, el('div', { class: 'next' }, glyph(s), el('div', {}, el('b', { text: sName(s) }),
    el('span', { text: all.length ? tx(`${d} of ${all.length} written lessons done · roadmap to Master level`, `${d} leçons faites sur ${all.length} écrites · parcours jusqu’au niveau master`) : 'Not started yet' }),
    all.length ? el('div', { class: 'pb' }, el('i', { style: `width:${(d / all.length * 100).toFixed(1)}%;background:${s.color}` })) : null), el('span')),
    sNote(s) ? el('p', { class: 'small', style: 'margin:10px 0 0', text: sNote(s) }) : null);
  let body;
  if (!s.roadmap.length) body = el('div', { class: 'page' }, el('p', { style: 'margin:0', text: `${s.name} is planned. Ask Claude to write its roadmap and first module, from lycée to Master level.` }));
  else body = el('div', { class: 'page' }, ...s.roadmap.map(([m, title, lvl]) => {
    const p = packsOf(s.id).find(x => x.module === m);
    const row = el('div', { class: 'mod' + (p ? ' av' : '') }, el('div', { class: 'dot', style: p ? `background:${s.color}` : '', text: m }));
    const info = el('div', {}, el('b', { text: (T.modules && T.modules[m]) || title }), el('small', { text: (T.levels && T.levels[lvl]) || lvl }));
    if (p) info.append(el('ul', { class: 'ls' }, ...p.lessons.map((l0, i) => {
      const l = loc(LES[l0.id]), st = S.lessons[l.id];
      return el('li', {}, el('button', { onclick: () => { location.hash = 'l/' + l.id; } },
        el('span', { class: 'ck' + (st ? ' y' : ''), html: st ? ICON.check : '' }), el('span', { text: `${i + 1}. ${l.title}` }), el('small', { text: st ? `${st.best}/${l.qs.length}` : '' })));
    })));
    else info.append(el('div', { class: 'soon', text: tx('Not written yet: ask Claude for this module.', 'Pas encore écrit : demandez ce module à Claude.') }));
    row.append(info); return row;
  }));
  app.replaceChildren(bar(sName(s), null, '', [langSwitch(s.id, () => subjectView(s))].filter(Boolean)), head, body);
}

/* ---------- SETTINGS ---------- */
function settingsView() {
  const seg = el('span', { class: 'seg' }, ...[1, 2, 3].map(g => el('button', { text: g, 'aria-pressed': String(S.goal === g), onclick: () => { S.goal = g; save(); settingsView(); } })));
  const out = el('textarea', { readonly: true }); out.value = JSON.stringify(S);
  const inp = el('textarea', { placeholder: 'Paste a backup here' });
  let armed = false;
  const reset = el('button', { class: 'btn ghost', text: 'Reset all progress', onclick: () => {
    if (!armed) { armed = true; reset.textContent = 'Tap again to erase everything'; setTimeout(() => { armed = false; reset.textContent = 'Reset all progress'; }, 3000); return; }
    S = { ...DEF, streak: { n: 0, last: '' }, daily: {}, lessons: {}, cards: {}, seen: {} }; save(); toast('Progress erased'); location.hash = '';
  } });
  app.replaceChildren(bar('Settings', null, ''),
    el('div', { class: 'page' }, el('div', { class: 'set' }, el('span', { text: 'Daily goal (lessons per day)' }), seg),
      el('p', { class: 'small', text: 'About 5 minutes per lesson, plus a few review questions.' })),
    el('div', { class: 'page' }, el('b', { text: 'Back up your progress' }),
      el('p', { class: 'small', text: 'Your progress lives only on this phone. Copy this text somewhere safe (Notes, for example) to restore it later.' }), out,
      el('div', { class: 'row' }, el('button', { class: 'btn', text: 'Copy backup', onclick: async () => { try { await navigator.clipboard.writeText(out.value); toast('Backup copied'); } catch (e) { out.select(); toast('Select the text and copy it'); } } })),
      el('p', { class: 'small', style: 'margin-top:16px', text: 'Restore from a backup:' }), inp,
      el('div', { class: 'row' }, el('button', { class: 'btn ghost', text: 'Restore', onclick: () => {
        try { const v = JSON.parse(inp.value); if (typeof v !== 'object' || !v || typeof v.lessons !== 'object' || typeof v.cards !== 'object') throw 0;
          S = Object.assign({}, DEF, { xp: +v.xp || 0, streak: v.streak && typeof v.streak === 'object' ? { n: +v.streak.n || 0, last: String(v.streak.last || '') } : DEF.streak, daily: v.daily || {}, lessons: v.lessons, cards: v.cards, goal: [1, 2, 3].includes(v.goal) ? v.goal : 1, seen: v.seen && typeof v.seen === 'object' ? v.seen : {} });
          save(); toast('Progress restored'); location.hash = ''; } catch (e) { toast('This is not a valid backup'); } } }))),
    el('div', { class: 'page' }, reset),
    el('p', { class: 'small', style: 'margin:6px 4px', text: 'Lessons written for this app. Maths typesetting: KaTeX (MIT licence). Nothing leaves your phone: no account, no tracking, no network requests.' }));
}


/* ---------- tab bar ---------- */
const TB = $('#tabbar');
function tabbar(active) {
  TB.hidden = active === null;
  TB.querySelectorAll('a').forEach(a => a.setAttribute('aria-current', String(a.dataset.t === active)));
  $('#tbAtlas').hidden = !L.atlas.length;
}
const norm = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const plain = t => norm(String(t).replace(/\$[^$]*\$/g, ' ').replace(/\[\[[^\]]*\]\]/g, ' ').replace(/[*#>]/g, ' '));

/* ---------- LIBRARY: every lesson, searchable, recent first ---------- */
const lib = { q: '', sub: 'all' };
function libraryView() {
  LANG = 'en';
  const subs = L.subjects.filter(s => packsOf(s.id).length);
  const list = el('div');
  const search = el('input', { type: 'search', class: 'srch', placeholder: 'Search lessons…', value: lib.q, 'aria-label': 'Search lessons', oninput: e => { lib.q = e.target.value; draw(); } });
  const chips = el('div', { class: 'chips' }, ...[['all', 'All'], ...subs.map(s => [s.id, s.name])].map(([id, t]) =>
    el('button', { class: 'chip', text: t, 'aria-pressed': String(lib.sub === id), onclick: () => { lib.sub = id; libraryView(); } })));
  const item = l => {
    const s = subj(l.pack.subject), st = S.lessons[l.id];
    return el('a', { class: 'li', href: '#l/' + l.id },
      el('i', { style: `background:${s.color}` }),
      el('span', {}, el('b', { text: loc(l).title }), el('small', { text: `${s.name} · Module ${l.pack.module} · Lesson ${l.n}` + (st ? ` · ${st.best}/${l.qs.length}` : '') })),
      st ? el('span', { class: 'ck y', html: ICON.check }) : el('span', { class: 'ck' }));
  };
  function draw() {
    const pool = (lib.sub === 'all' ? subs : subs.filter(s => s.id === lib.sub)).flatMap(s => lessonsOf(s.id));
    const q = norm(lib.q.trim());
    if (q) {
      const hits = pool.filter(l => { const f = loc(l); return norm(l.title).includes(q) || plain(l.body).includes(q) || norm(f.title).includes(q) || plain(f.body).includes(q); });
      list.replaceChildren(el('h3', { class: 'sec', text: `${hits.length} result${hits.length === 1 ? '' : 's'}` }), el('div', { class: 'page lst' }, ...(hits.length ? hits.map(item) : [el('p', { class: 'small', text: 'No lesson matches.' })])));
      return;
    }
    const seen = S.seen || {}, recent = pool.filter(l => seen[l.id]).sort((a, b) => seen[b.id] - seen[a.id]).slice(0, 6);
    const groups = [];
    for (const s of (lib.sub === 'all' ? subs : subs.filter(x => x.id === lib.sub)))
      for (const p of packsOf(s.id)) groups.push(el('h3', { class: 'sec', text: `${s.name} · Module ${p.module}: ${p.title}` }), el('div', { class: 'page lst' }, ...lessonsOf(s.id).filter(l => l.pack === p || l.pack.id === p.id).map(item)));
    list.replaceChildren(recent.length ? el('h3', { class: 'sec', text: 'Recently opened' }) : null, recent.length ? el('div', { class: 'page lst' }, ...recent.map(item)) : null, ...groups);
  }
  draw();
  app.replaceChildren(bar('Library', 'Every lesson, to reread any time', null), search, chips, list);
  tabbar('lib');
}

/* ---------- ATLAS (medicine): bones, muscles, organs, mechanisms, diseases ---------- */
const at = { group: 'cat', filter: 'all', q: '', flash: false };
function atlasView() {
  LANG = langOf('medicine');
  const F = LANG === 'fr' ? FR() : {};
  const SYS = Object.fromEntries(Object.entries(L.systems).map(([k, v]) => [k, [(F.systems && F.systems[k]) || v[0], v[1]]]));
  const CATS = L.atlasCats.map(([k, v]) => [k, (F.cats && F.cats[k]) || v]), catName = Object.fromEntries(CATS);
  const AN = a => (F.atlas && F.atlas[a.n]) ? { ...a, n: F.atlas[a.n][0], d: F.atlas[a.n][1] } : a;
  const list = el('div');
  const seg = (opts, key, after) => el('span', { class: 'seg' }, ...opts.map(([v, t]) => el('button', { text: t, 'aria-pressed': String(at[key] === v), onclick: () => { at[key] = v; if (after) after(); atlasView(); } })));
  const filterOpts = at.group === 'cat'
    ? [['all', 'All'], ...CATS]
    : [['all', 'All'], ...Object.keys(SYS).filter(k => L.atlas.some(a => a.s === k)).map(k => [k, SYS[k][0]])];
  const chips = el('div', { class: 'chips' }, ...filterOpts.map(([v, t]) => el('button', { class: 'chip', text: t, 'aria-pressed': String(at.filter === v), onclick: () => { at.filter = v; atlasView(); } })));
  const search = el('input', { type: 'search', class: 'srch', placeholder: tx('Search the atlas…', 'Rechercher dans l’atlas…'), value: at.q, 'aria-label': tx('Search the atlas', 'Rechercher dans l’atlas'), oninput: e => { at.q = e.target.value; draw(); } });
  const card = a0 => {
    const a = AN(a0);
    const [sn, sc] = SYS[a.s] || ['', '#888'];
    const c = el('div', { class: 'acard' + (at.flash ? ' fl' : ''), style: `--sc:${sc}`, onclick: () => { if (at.flash) c.classList.toggle('open'); } },
      el('div', { class: 'ah' }, el('b', { text: a.n }), el('span', { class: 'tag', text: at.group === 'cat' ? sn : catName[a.c] })),
      el('p', { text: a.d }),
      at.flash ? el('em', { text: tx('Tap to reveal', 'Touchez pour révéler') }) : null,
      a.l && LES[a.l] ? el('a', { class: 'al', href: '#l/' + a.l, onclick: e => e.stopPropagation(), text: tx('Lesson: ', 'Leçon : ') + loc(LES[a.l]).title + ' ›' }) : null);
    return c;
  };
  function draw() {
    const q = norm(at.q.trim());
    let items = L.atlas.filter(a => { const b = AN(a); return !q || norm(a.n).includes(q) || norm(a.d).includes(q) || norm(b.n).includes(q) || norm(b.d).includes(q); });
    const keys = at.group === 'cat' ? CATS.map(c => c[0]) : Object.keys(SYS);
    const field = at.group === 'cat' ? 'c' : 's';
    const label = k => at.group === 'cat' ? catName[k] : SYS[k][0];
    const order = Object.fromEntries(CATS.map((c, i) => [c[0], i]));
    const secs = keys.filter(k => at.filter === 'all' || at.filter === k).map(k => {
      const its = items.filter(a => a[field] === k).sort((x, y) => (at.group === 'sys' ? order[x.c] - order[y.c] : 0) || AN(x).n.localeCompare(AN(y).n, LANG));
      return its.length ? [el('h3', { class: 'sec', text: `${label(k)} (${its.length})` }), el('div', { class: 'agrid' }, ...its.map(card))] : [];
    }).flat();
    list.replaceChildren(...(secs.length ? secs : [el('p', { class: 'small', text: tx('Nothing matches.', 'Aucun résultat.') })]));
  }
  draw();
  app.replaceChildren(bar('Atlas', tx(`Medicine · ${L.atlas.length} cards`, `Médecine · ${L.atlas.length} cartes`), null, [langSwitch('medicine', atlasView)].filter(Boolean)),
    el('div', { class: 'page atop' },
      el('div', { class: 'set' }, el('span', { text: tx('Organize by', 'Organiser par') }), seg([['cat', tx('Category', 'Catégorie')], ['sys', tx('Body system', 'Système')]], 'group', () => { at.filter = 'all'; })),
      el('div', { class: 'set' }, el('span', { text: tx('Flashcard mode', 'Mode cartes') }), seg([[false, tx('Off', 'Non')], [true, tx('On', 'Oui')]], 'flash')),
      el('p', { class: 'small', style: 'margin:8px 0 0', text: tx('For learning only, not medical advice.', 'Pour apprendre uniquement, ce n’est pas un avis médical.') })),
    search, chips, list);
  tabbar('atlas');
}

/* ---------- router ---------- */
function route() {
  const [v, a] = location.hash.slice(1).split('/');
  if (v === 'l' && LES[a]) return lessonView(LES[a]);
  if (v === 's' && subj(a)) { tabbar('today'); return subjectView(subj(a)); }
  if (v === 'review') { tabbar(null); return reviewView(); }
  if (v === 'settings') { tabbar('today'); return settingsView(); }
  if (v === 'lib') { scrollTo(0, 0); return libraryView(); }
  if (v === 'atlas') { scrollTo(0, 0); return atlasView(); }
  tabbar('today'); home(); scrollTo(0, 0);
}
addEventListener('hashchange', route);
route();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
}
