(function () {
  'use strict';
  const D = window.NRS114_SKILLS, core = window.LabPracticeCore.create(D);
  const KEY = 'clin-skill-trainer-v1', app = document.getElementById('skill-practice'), manual = document.getElementById('manual-records');
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let raw; try { raw = JSON.parse(localStorage.getItem(KEY)); } catch (_) {}
  let state = core.restore(raw), includeResolved = false;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); document.getElementById('sp-save-status').textContent = ''; }
    catch (_) { document.getElementById('sp-save-status').textContent = 'This browser could not save practice progress. Keep this page open; export your progress when storage is available.'; }
  }
  function button(text, action, more, disabled) { return '<button type="button" class="sp-button" data-action="' + action + '" ' + (more || '') + (disabled ? ' disabled' : '') + '>' + esc(text) + '</button>'; }
  const link = (text, hash) => '<a class="sp-button" href="' + esc(hash) + '">' + esc(text) + '</a>';
  const list = a => '<ul>' + a.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>';
  const sources = ids => '<ul>' + ids.map(id => '<li><a href="' + esc(D.refs[id].url) + '" target="_blank" rel="noopener">' + esc(D.refs[id].title) + '</a></li>').join('') + '</ul>';
  const selected = () => state.selected;
  function go(hash) { if (location.hash === hash) render(true); else location.hash = hash; }
  function wrap(title, content, back) {
    app.innerHTML = (back ? '<div class="sp-row sp-no-print">' + link('← Practice home', '#practice') + '</div>' : '') + '<header><div class="kicker">NRS 114 · skills lab</div><h1 tabindex="-1">' + esc(title) + '</h1></header>' + content;
  }
  const performance = window.LabPerformance.create({ data: D, core, state, save, esc, wrap, link, app, render });
  const partsTest = window.LabParts.create({ data: D, wrap, esc, link, app, render });
  // Check-off sheets: only the printed rows, a rationale under each; do it for real, then mark what you missed.
  const sheetCheck = window.LabSheet.create({ data: D, esc, wrap, link, app });
  // One card and one page per check-off on the syllabus. IV push + piggyback and trach suctioning + care are
  // each one check-off with two parts; every part keeps its own steps in its own printed order.
  const groupOf = id => D.checkoffs.find(g => g.stations.includes(id));
  const partsOf = g => g.stations.map(id => core.stations[id]);
  let scrollPart = '';
  function home() {
    const open = core.bank(state, selected(), false).length, all = core.bank(state, selected(), true).length;
    const active = state.session && !state.session.complete;
    wrap('Practice your check-offs', '<p class="lead">Open a <b>check-off sheet</b>: only the rows your manual lists, in its order, with the rationale under every row. Do the skill for real, then tap each row you missed. Four cards: IV push + piggyback, blood transfusion + reaction, trach suctioning + care, and G-tube medications.</p>' +
      '<p class="sp-note">Practice scores and self-ratings are separate from your instructor’s test-off record. Safety checkpoints are study priorities; faculty determines the grading rubric.</p>' +
      (active ? '<section class="sp-panel"><h2>Continue your round</h2><p>' + core.score(state).checked + ' of ' + core.score(state).total + ' questions checked. Your answers and position are saved.</p>' + link('Resume round', '#practice-test') + '</section>' : '') +
      sheetCheck.homeHTML() + performance.weakHTML() +
      '<section class="sp-panel"><h2>Choose your check-offs</h2><p class="sp-dim">Select check-offs for a mixed round or for reviewing misses. You can study or rehearse any of them.</p><div class="sp-row">' + button('Select all', 'select-all') + button('Clear selection', 'select-none') + link('Test all equipment parts', '#practice-parts-all') + '<button type="button" class="sp-button" data-performance="steps-all" data-resume="1"' + (selected().length ? '' : ' disabled') + '>Test all steps</button></div><p class="sp-dim">Test all steps: tap what comes next through every step of the selected check-offs, with a picture of each step.</p><div class="sp-grid" style="margin-top:12px">' + D.checkoffs.map(g => {
        const parts = partsOf(g), ids = g.stations, sum = f => parts.reduce((t, st) => t + f(st), 0);
        const total = sum(st => st.steps.length), n = core.bank(state, ids, false).length, weakSteps = core.stepBank(state, ids, false).length;
        const rated = sum(st => st.steps.filter(step => state.rehearsal[step.id] && state.rehearsal[step.id].rating).length);
        const practise = st => sheetCheck.sheetLink(st.id) + link('Next step', '#practice-rehearse-' + st.id) + link('Whole procedure', '#practice-full-' + st.id);
        return '<article class="sp-card"><label><input type="checkbox" data-group="' + g.id + '"' + (ids.every(id => selected().includes(id)) ? ' checked' : '') + '><span>' + esc(parts.length > 1 ? g.title : parts[0].title) + '</span></label><p class="sp-dim">Week ' + g.week + ' · ' + (parts.length > 1 ? parts.length + ' parts · ' : '') + total + ' checkpoints · ' + sum(st => st.questions.length) + ' questions</p><p class="sp-dim">' + weakSteps + ' weak procedure steps · ' + n + ' decision-question misses</p><p class="sp-dim">' + rated + '/' + total + ' checkpoints self-reviewed' + (partsTest.bestText(g.id) ? ' · ' + partsTest.bestText(g.id) : '') + '</p><div class="sp-row">' + link('Study guide', '#practice-' + g.id) + link('Test the parts', '#practice-parts-' + g.id) + (parts.length > 1 ? '' : practise(parts[0])) + '</div>' +
          (parts.length > 1 ? parts.map((st, i) => '<p class="sp-part-label">Part ' + (i + 1) + ' · ' + esc(st.title) + '</p><div class="sp-row sp-part-row">' + practise(st) + '</div>').join('') : '') + '</article>';
}).join('') + '</div></section>' +
      performance.homeHTML() + '<section class="sp-panel" id="practice-round"><h2>Decision questions</h2><p>New rounds mix decisions, safety problems, select-all questions, and sequencing. Short rounds include every selected station.</p><div class="sp-row">' + button(active ? 'Start new short round' : 'Start short round', 'start-short', '', !selected().length) + button(active ? 'Start new full round' : 'Test all selected questions', 'start-all', '', !selected().length) + '</div><p class="sp-dim">Short: up to 14 questions. Full: 6 per selected station. Select-all and sequence questions require the complete correct response for this practice score.</p><h3>Redo misses from every attempt</h3><p>' + open + ' open misses · ' + (all - open) + ' previously corrected, in selected stations.</p><label class="sp-row"><input type="checkbox" id="sp-include-resolved"' + (includeResolved ? ' checked' : '') + '> Include previously corrected misses</label><p>' + button('Redo selected misses', 'start-misses', '', !(includeResolved ? all : open)) + '</p><p class="sp-dim">A correct retry marks a miss corrected and keeps it available. A future wrong answer reopens it.</p></section>' +
      '<section class="sp-panel"><h2>Rehearse for the practical</h2><ol><li>Do the whole skill for real, without looking.</li><li>Open its <b>Check-off sheet</b> and tap every row you missed, then save the check.</li><li>Read the rationale for each row you missed.</li><li>Do it again and re-check until nothing is missed. Your misses stay on this page until then.</li></ol><p class="sp-note">Knowing an answer does not demonstrate sterile technique, a secure airway, or correct pump use. Use the school’s supervised lab and faculty validation.</p></section>' +
      historyHTML() + sourceHTML());
  }
  function historyHTML() {
    if (!state.history.length) return '';
    return '<details><summary>Recent completed rounds (' + state.history.length + ')</summary><ul>' + state.history.slice().reverse().slice(0, 10).map(h => '<li>' + esc(new Date(h.at).toLocaleDateString()) + ': ' + h.right + '/' + h.total + ' · ' + (h.mode === 'misses' ? 'Miss review' : 'Mixed practice') + ' · ' + h.stations.map(id => esc(core.stations[id].title)).join(', ') + '</li>').join('') + '</ul><p class="sp-dim">History keeps the latest 50 completed rounds. The cumulative miss bank is retained separately.</p></details>';
  }
  function sourceHTML() {
    return '<section class="sp-panel"><h2>What is actually tested?</h2><p class="sp-dim">Scope comes from your uploaded syllabus, PDF pp. 15–18; not every skill in the whole-program manual is a named NRS 114 test-off.</p><div class="sp-table-wrap"><table><thead><tr><th>Week</th><th>Named test-off group</th><th>Practice stations / source</th></tr></thead><tbody>' + D.groups.map(g => '<tr><td>' + g.week + '</td><td>' + esc(g.title) + '</td><td>' + g.stations.map(id => '<a href="#practice-' + id + '">' + esc(core.stations[id].title) + '</a>').join('<br>') + '<br>Syllabus PDF p. ' + g.syllabusPage + (g.note ? '<p>' + esc(g.note) + '</p>' : '') + '</td></tr>').join('') + '</tbody></table></div>' +
      '<details id="practice-clarifications"><summary>Checklist corrections and questions for faculty</summary><p>Use the current approved safe procedure and actual device instructions. Resolve these discrepancies with faculty before the evaluation; an unsafe printed step is not made safe by being on a checklist.</p>' + D.discrepancies.map(d => '<article class="sp-card" style="margin-top:12px"><h3>' + esc(d.title) + '</h3><p><b>Printed checklist:</b> ' + esc(d.manual) + '</p><p><b>Practice safely:</b> ' + esc(d.practice) + '</p><p><b>Ask faculty:</b> ' + esc(d.ask) + '</p>' + (d.refs.length ? sources(d.refs) : '') + '</article>').join('') + '</details>' +
      '<details><summary>Other syllabus labs and supporting checklists</summary><p>These are lab/practice topics, not additional named test-offs inferred by this app. Their older supporting summaries have not all received this station-by-station review.</p><ul>' + D.supporting.map(l => '<li><b>Week ' + l.week + ':</b> ' + esc(l.title) + ' (syllabus PDF p. ' + l.page + '). ' + l.links.map(a => '<a href="' + esc(a[0]) + '">' + esc(a[1]) + '</a>').join(' · ') + '</li>').join('') + '</ul></details>' +
      '<details><summary>Sources and limits · checked ' + D.checked + '</summary><p>' + esc(D.courseSources.syllabus) + '</p><p>' + esc(D.courseSources.manual) + '</p><p>These guides are original study explanations supplemented by the primary textbooks and clinical/manufacturer references below. The complete assigned Ignatavicius 11th edition text was not separately verified for these additions; the checklist and linked clinical references are the source trail here. Patient orders, local policy, actual equipment instructions, and the current evaluator rubric still need to be supplied for the lab scenario.</p>' + sources(Object.keys(D.refs)) + '</details></section>';
  }
  // Demonstration videos and the equipment parts guide (data/checkoff-equipment.js).
  const EQ = window.CHECKOFF_EQUIPMENT || { diagrams: {}, stations: {} };
  const eqList = (parts, key) => parts.flatMap(st => (EQ.stations[st.id] || {})[key] || []).filter((x, i, a) => a.findIndex(y => (y.id || y) === (x.id || x)) === i);
  function videosHTML(parts) {
    const v = eqList(parts, 'videos'); if (!v.length) return '';
    return '<section class="sp-panel"><h2>Watch it done</h2><p class="sp-dim">Tap a video to play it here. Your printed check-off sheet wins wherever a video does something differently.</p><div class="eq-videos">' +
      v.map(x => '<div class="eq-video" data-vid="' + esc(x.id) + '"><button type="button" class="eq-play" data-action="play-video" data-vid="' + esc(x.id) + '" aria-label="Play ' + esc(x.title) + '"><img src="https://i.ytimg.com/vi/' + esc(x.id) + '/mqdefault.jpg" alt="" loading="lazy" width="320" height="180"><span class="eq-play-icon" aria-hidden="true">▶</span></button>' +
        '<p><b>' + esc(x.title) + '</b><br><span class="sp-dim">' + esc(x.channel) + ' · ' + esc(x.length) + ' · </span><a href="https://www.youtube.com/watch?v=' + esc(x.id) + '" target="_blank" rel="noopener">Open in YouTube</a></p></div>').join('') + '</div></section>';
  }
  function equipmentHTML(parts) {
    const keys = eqList(parts, 'diagrams'); if (!keys.length) return '';
    const g = groupOf(parts[0].id);
    return '<section class="sp-panel"><h2>Know your equipment</h2><p class="sp-dim">Every part you will touch, what it looks like and what it is for. Drawings are simplified, not to scale; numbers match the list.</p><div class="sp-row sp-no-print">' + link('Test the parts: find it, name it, what it is for', '#practice-parts-' + g.id) + '</div>' +
      keys.map(k => { const d = EQ.diagrams[k]; return '<figure class="eq-fig"><figcaption><b>' + esc(d.title) + '</b></figcaption>' + d.svg + '<ol class="eq-parts">' +
        d.parts.map(p => '<li><b>' + esc(p[0]) + '</b><span class="eq-looks">Looks like: ' + esc(p[1]) + '</span><span>' + esc(p[2]) + '</span></li>').join('') + '</ol></figure>'; }).join('') + '</section>';
  }
  function partHTML(st, label, shared) {
    return (label ? '<div class="sp-part-head" id="sp-part-' + st.id + '"><span class="sp-pill">' + esc(label) + '</span><h2>' + esc(st.title) + '</h2></div>' : '') +
      '<section class="sp-panel"><p class="sp-pill">Week ' + st.week + ' · Manual PDF pp. ' + esc(st.pages) + '</p><p>' + esc(st.goal) + '</p><p class="sp-note">' + esc(st.status) + '</p>' + (st.steps.every(x => x.added) ? '<p class="lp-sheet lp-mustdo"><b>Not printed on your check-off sheet.</b> The syllabus names this skill, so every step here is a must-do from the course sources.</p>' : '') + '<div class="sp-row sp-no-print">' + sheetCheck.sheetLink(st.id) + link('Practice the next step', '#practice-rehearse-' + st.id) + link('Whole procedure without hints', '#practice-full-' + st.id) + button(label ? 'Quiz this part' : 'Quiz this station', 'quiz-station', 'data-id="' + st.id + '"') + link('Practice dates / original record', '#' + st.manualId) + '</div><h3>Gather your supplies</h3>' + list(st.supplies) + '<h3>Stop and assess / get help for</h3>' + list(st.stops) + '</section>' + (shared ? '' : videosHTML([st]) + equipmentHTML([st])) +
      (performance.pictureGuide ? performance.pictureGuide(st) : '') + '<section class="sp-panel"><h2>' + (label ? esc(label) + ': complete procedure and reasoning' : 'Complete procedure and reasoning') + '</h2>' + performance.guideSteps(st) + '</section>' + performance.coverageHTML(st) +
      '<section class="sp-panel"><h2>Document and explain</h2><p>' + esc(st.chart) + '</p><h3>Terms used in this skill</h3><dl>' + st.terms.map(t => '<dt><b>' + esc(t[0]) + '</b></dt><dd>' + esc(t[1]) + '</dd>').join('') + '</dl><details><summary>References and checklist location</summary><p>Syllabus PDF p. ' + st.syllabusPage + '; manual PDF pp. ' + esc(st.pages) + '.</p>' + sources(st.refs) + '</details></section>';
  }
  function guide(g) {
    const parts = partsOf(g);
    if (parts.length === 1) { wrap(parts[0].title, partHTML(parts[0], '', false), true); return; }
    const n = parts.length;
    wrap(g.title, '<section class="sp-panel"><p class="sp-pill">Week ' + g.week + ' · one check-off · ' + n + ' parts</p><p>' + esc(g.intro || 'Your syllabus lists this as one check-off. Both parts are here on one page; each keeps its own steps in its own printed order, and no steps are merged.') + '</p>' + (g.note ? '<p class="sp-note">' + esc(g.note) + '</p>' : '') +
      '<ol class="sp-part-list">' + parts.map((st, i) => '<li><button type="button" class="sp-button" data-action="jump-part" data-id="' + st.id + '">Part ' + (i + 1) + ': ' + esc(st.title) + ' · ' + st.steps.length + ' steps</button></li>').join('') + '</ol><div class="sp-row sp-no-print">' + button('Quiz the whole check-off', 'quiz-station', 'data-id="' + g.stations.join(',') + '"') + '</div></section>' +
      videosHTML(parts) + equipmentHTML(parts) + parts.map((st, i) => partHTML(st, 'Part ' + (i + 1) + ' of ' + n, true)).join(''), true);
  }
  function feedback(q, item) {
    if (!item.checked) return '';
    return '<section class="sp-feedback" aria-live="polite"><h3 class="' + (item.correct ? 'sp-correct' : 'sp-retry') + '">' + (item.correct ? 'Correct' : 'Review and retry') + '</h3>' + (q.kind === 'order' ? '<p><b>Correct checkpoint order:</b></p><ol class="lv-order">' + q.items.map(x => '<li>' + (window.LabVisuals ? window.LabVisuals.chipForText(x) : '') + esc(x) + '</li>').join('') + '</ol><p>' + esc(q.why) + '</p>' : '<ul>' + q.options.map(o => '<li><b>' + (o.correct ? '✓ Right answer' : '✗ Not the answer') + (item.answer.includes(o.id) ? ' · You selected' : '') + ':</b> ' + esc(o.text) + '<br>' + esc(o.why) + '</li>').join('') + '</ul>') + '<p>' + (item.correct ? 'Previously corrected misses stay available under “Include previously corrected misses.”' : 'Saved in your cumulative misses. You can retry it from any future round.') + '</p><details><summary>Check the sources</summary>' + sources(q.refs) + '</details></section>';
  }
  function quiz() {
    if (!state.session) { go('#practice'); return; }
    const se = state.session, sc = core.score(state);
    if (se.complete) {
      const byStation = se.stations.map(id => { const a = se.items.filter(i => core.questions[i.qid].station === id); return a.length ? '<li>' + esc(core.stations[id].title) + ': ' + a.filter(i => i.correct).length + '/' + a.length + '</li>' : ''; }).join('');
      wrap('Round complete', '<section class="sp-panel"><h2>' + sc.right + ' of ' + sc.total + ' correct</h2><p>Knowledge practice is one part of preparation. Rehearse the physical procedure and obtain the required faculty validation.</p><ul>' + byStation + '</ul><div class="sp-row">' + button('Redo open misses from these stations', 'retry-round', '', !core.bank(state, se.stations, false).length) + link('Choose stations / all past misses', '#practice') + '</div></section>', true); return;
    }
    const item = core.current(state), q = core.questions[item.qid], st = core.stations[q.station];
    const responses = q.kind === 'order' ? '<p class="sp-dim">Use Up/Down to move checkpoints. The scenario leaves out steps that are already complete.</p><ol class="sp-order">' + item.order.map((id, i) => '<li><b>' + (i + 1) + '</b><span>' + (window.LabVisuals ? window.LabVisuals.chipForText(q.items[Number(id)]) : '') + esc(q.items[Number(id)]) + '</span><div class="sp-order-controls">' + button('↑', 'move', 'data-index="' + i + '" data-delta="-1" aria-label="Move checkpoint ' + (i + 1) + ' up"', item.checked || i === 0) + button('↓', 'move', 'data-index="' + i + '" data-delta="1" aria-label="Move checkpoint ' + (i + 1) + ' down"', item.checked || i === item.order.length - 1) + '</div></li>').join('') + '</ol>' : '<p class="sp-dim">' + (q.kind === 'multi' ? 'Select all appropriate actions.' : 'Choose one answer.') + '</p>' + item.order.map(id => { const o = q.options.find(x => x.id === id); return '<label class="sp-option"><input type="' + (q.kind === 'multi' ? 'checkbox' : 'radio') + '" name="sp-answer" value="' + esc(id) + '"' + (item.answer.includes(id) ? ' checked' : '') + (item.checked ? ' disabled' : '') + '><span>' + esc(o.text) + '</span></label>'; }).join('');
    wrap('Test your decisions', '<section class="sp-panel"><p class="sp-dim">Question ' + (se.index + 1) + ' of ' + sc.total + ' · ' + esc(st.title) + '</p><progress max="' + sc.total + '" value="' + sc.checked + '" aria-label="Questions checked"></progress><p>' + esc(q.scene) + '</p>' + (window.LabVisuals ? window.LabVisuals.questionVisual(q, item.checked) : '') + '<fieldset><legend>' + esc(q.ask) + '</legend>' + responses + '</fieldset>' + feedback(q, item) + '<div class="sp-row" style="margin-top:16px">' + (item.checked ? button(se.index === sc.total - 1 ? 'Finish round' : 'Next question', 'next', '') : button('Check answer', 'check', 'id="sp-check"', q.kind !== 'order' && !item.answer.length)) + link('Pause / change stations', '#practice') + '</div></section>' + (item.checked ? '<div class="sp-row">' + link('Review this procedure', '#practice-' + st.id) + '</div>' : ''), true);
  }
  function render(focus) {
    const hash = location.hash.slice(1), isPractice = !hash || hash === 'practice' || hash.startsWith('practice-');
    const isDaily = hash === 'daily' || hash.startsWith('daily-'), daily = document.getElementById('lab-daily'), view = isDaily ? 'daily' : isPractice ? 'practice' : 'records';
    app.hidden = !isPractice; manual.hidden = isPractice || isDaily; if (daily) daily.hidden = !isDaily;
    document.querySelectorAll('.sp-tabs a').forEach(a => { if (a.dataset.view === view) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (window.LabDaily) { if (isDaily) { window.LabDaily.render(); return; } window.LabDaily.stop(); }
    if (!isPractice) { const target = document.getElementById(hash); if (target) target.scrollIntoView(); return; }
    if (sheetCheck.route(hash) || performance.route(hash) || partsTest.route(hash)) {}
    else if (hash === 'practice-test') quiz();
    else if (D.checkoffs.some(g => g.id === hash.slice(9))) guide(D.checkoffs.find(g => g.id === hash.slice(9)));
    else if (core.stations[hash.slice(9)]) { const g = groupOf(hash.slice(9)); if (g.stations.length > 1 && g.stations[0] !== hash.slice(9)) scrollPart = hash.slice(9); guide(g); }
    else home();
    if (focus) { app.querySelector('h1').focus({ preventScroll: true }); app.scrollIntoView({ block: 'start' }); }
    if (scrollPart) { const el = document.getElementById('sp-part-' + scrollPart); scrollPart = ''; if (el) el.scrollIntoView({ block: 'start' }); }
  }
  app.addEventListener('change', e => {
    if (e.target.matches('[data-group]')) { const id = e.target.dataset.group, ids = D.checkoffs.find(g => g.id === id).stations; state.selected = state.selected.filter(x => !ids.includes(x)).concat(e.target.checked ? ids : []); save(); home(); const el = app.querySelector('[data-group="' + id + '"]'); if (el) el.focus({ preventScroll: true }); }
    else if (e.target.id === 'sp-include-resolved') { includeResolved = e.target.checked; home(); document.getElementById('sp-include-resolved').focus({ preventScroll: true }); }
    else if (e.target.name === 'sp-answer') { core.pick(state, e.target.value); save(); const b = document.getElementById('sp-check'); if (b) b.disabled = !core.current(state).answer.length; }
  });
  app.addEventListener('click', e => {
    const b = e.target.closest('[data-action]'); if (!b || b.disabled) return;
    const a = b.dataset.action;
    if (a === 'play-video') { const box = b.closest('.eq-video'), id = b.dataset.vid; b.outerHTML = '<div class="eq-frame"><iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0&playsinline=1" title="Demonstration video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>'; if (box) box.classList.add('eq-playing'); return; }
    if (a === 'jump-part') { const el = document.getElementById('sp-part-' + b.dataset.id); if (el) { el.scrollIntoView({ block: 'start' }); const h = el.querySelector('h2'); h.tabIndex = -1; h.focus({ preventScroll: true }); } return; }
    if (a === 'select-all' || a === 'select-none') { state.selected = a === 'select-all' ? D.stations.map(s => s.id) : []; save(); home(); app.querySelector('[data-action="' + a + '"]').focus({ preventScroll: true }); }
    else if (a.startsWith('start-') || a === 'quiz-station' || a === 'retry-round') {
      const stations = a === 'quiz-station' ? b.dataset.id.split(',') : a === 'retry-round' ? state.session.stations : selected();
      const mode = a === 'start-misses' || a === 'retry-round' ? 'misses' : 'mixed';
      if (core.start(state, stations, mode, a === 'start-short' ? 14 : 'all', includeResolved && a !== 'retry-round')) { save(); go('#practice-test'); }
    }
    else if (a === 'check') { if (core.submit(state)) { save(); render(false); app.querySelector('.sp-feedback').setAttribute('tabindex', '-1'); app.querySelector('.sp-feedback').focus({ preventScroll: true }); } }
    else if (a === 'next') { if (core.next(state)) { save(); render(true); } }
    else if (a === 'move') { const at = Number(b.dataset.index), delta = Number(b.dataset.delta); if (core.move(state, at, delta)) { save(); render(false); const target = app.querySelector('[data-action="move"][data-index="' + (at + delta) + '"][data-delta="' + delta + '"]:not(:disabled)') || app.querySelector('[data-action="check"]'); target.focus({ preventScroll: true }); } }

  });
  window.addEventListener('hashchange', () => render(true));
  // E2Sync imports a progress file by reloading the page; clin-* stores are included by nav.js.
  render(false);
})();
