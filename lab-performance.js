/* Procedure practice by tapping: pick the next step, or put the whole procedure in order. Scored from the taps; no saying, writing or self-rating. */
(function (root) {
  'use strict';
  root.LabPerformance = { create };
  function create(ctx) {
    const { data: D, core, state: S, save, esc, wrap, link, app } = ctx;
    const rows = Object.fromEntries(D.sourceRows.map(r => [r.id,r]));
    let includeCorrected = false;
    const labels = { independent: 'Remembered / demonstrated', prompted: 'Needed a prompt', missed: 'Missed', sequence: 'Unsafe sequence / prerequisite missed', 'not-applicable': 'Not in this scenario' };
    const B = (text, action, attrs = '', disabled = false) => '<button type="button" class="sp-button" data-performance="' + action + '" ' + attrs + (disabled ? ' disabled' : '') + '>' + esc(text) + '</button>';
    // Step pictures (data/checkoff-images.js). One picture can illustrate several detailed checkpoints.
    const PICS = root.CHECKOFF_IMAGES || {};
    // Action icons and lit-up equipment parts for every step (lab-visuals.js); plain text if it did not load.
    const VIS = root.LabVisuals || { stepVisual: () => '', stepChip: () => '' };
    function picFor(step) {
      const list = PICS[step.station || String(step.id).split(':')[0]] || [], key = step.key || String(step.id).replace(/^.*:detail-/, '');
      return list.find(p => p.keys.includes(key)) || null;
    }
    function picHTML(p, cls) { return p ? '<figure class="' + cls + '"><img src="' + esc(p.src) + '" alt="' + esc(p.alt) + '" loading="lazy" width="720" height="720"><figcaption>Step ' + p.n + ' · ' + esc(p.title) + '</figcaption></figure>' : ''; }
    function pictureGuide(st) {
      const list = PICS[st.id] || []; if (!list.length) return '';
      return '<section class="sp-panel"><h2>Picture guide</h2><p class="sp-dim">' + list.length + ' step picture' + (list.length === 1 ? '' : 's') + '. Tap one to see it larger. They are memory aids; the step text is the checklist.</p><div class="lp-pics">' +
        list.map(p => '<a href="' + esc(p.src) + '" target="_blank" rel="noopener">' + picHTML(p, 'lp-pic') + '</a>').join('') + '</div></section>';
    }
    function navigate(hash) { if (location.hash === hash) ctx.render(true); else location.hash = hash; }
    // What the printed check-off sheet says for this checkpoint, or a must-do label when the sheet does not print it.
    function sheetWords(step) { return step.covers.map(id => rows[id] && rows[id].label).filter(Boolean); }
    function sheetHTML(step) {
      const w = sheetWords(step);
      return w.length ? '<p class="lp-sheet"><b>On your sheet:</b> ' + w.map(x => '“' + esc(x) + '”').join(' · ') + '</p>' : '<p class="lp-sheet lp-mustdo"><b>Must-do · not printed on your sheet.</b> Do it anyway: skipping it is unsafe.</p>';
    }
    function firstSentence(t, n = 110) { const m = String(t).match(/^.*?[.!?](\s|$)/); let x = (m ? m[0] : String(t)).trim(); return x.length > n ? x.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : x; }
    function whereIs(station, o, step) {
      const i = station.steps.findIndex(x => x.id === step.id), k = station.steps.findIndex(x => x.id === o.id), n = station.steps.length;
      const pos = 'Step ' + (k + 1) + ' of ' + n + (o.phase !== step.phase ? ' · ' + o.phase + ' phase' : '');
      return k < i ? pos + ' · already done ' + (i - k === 1 ? 'just before' : (i - k) + ' steps before') + ' this one' : pos + ' · comes ' + (k - i === 1 ? 'right after' : (k - i) + ' steps after') + ' this one';
    }
    // Full breakdown per checkpoint (data/checkoff-why/*.js): what it is, what it's for, how, why now, if skipped,
    // common mistakes; and for every wrong choice, what it is and why it is not the next step.
    const WHY = root.CHECKOFF_WHY || {};
    const sec = (h, body) => '<section class="lp-bd"><h3>' + h + '</h3>' + body + '</section>';
    const list = (tag, items) => '<' + tag + '>' + items.map(x => '<li>' + esc(x) + '</li>').join('') + '</' + tag + '>';
    const isViva = step => step.phase === 'Explain when asked';
    function breakdownHTML(station, step) {
      const b = WHY[step.id]; if (!b) return explain(step);
      const i = station.steps.findIndex(x => x.id === step.id), prev = station.steps[i - 1], next = station.steps[i + 1];
      return '<div class="lp-breakdown">' + sec('What it is', '<p>' + esc(b.what) + '</p>') + sec('What it’s for', '<p>' + esc(b.purpose) + '</p>') + sec('Exactly how', list('ol', b.how)) +
        sec(isViva(step) ? 'When you do it' : 'Why it comes now', '<p>' + esc(b.now) + '</p>' + (isViva(step) ? '' : '<p class="lp-where">' + (prev ? 'Comes after: ' + esc(prev.title) : 'This is the first step') + ' · ' + (next && !isViva(next) ? 'Next: ' + esc(next.title) : 'Last hands-on step') + '</p>')) +
        sec('If you skip it or get it wrong', '<p>' + esc(b.skip) + '</p>') + (b.traps && b.traps.length ? sec('Common mistakes', list('ul', b.traps)) : '') +
        (step.say ? sec('What to say', '<p class="lp-say">“' + esc(step.say) + '”</p>') : '') + (step.note ? sec('Checklist clarification', '<p class="sp-note">' + esc(step.note) + '</p>') : '') +
        '<p><b>Bottom line:</b> ' + esc(step.why) + '</p><p class="sp-dim">' + esc(sourceText(step)) + '</p></div>';
    }
    function whyNot(station, step, o) {
      const b = WHY[o.id], i = station.steps.findIndex(x => x.id === step.id), k = station.steps.findIndex(x => x.id === o.id), prev = station.steps[i - 1];
      if (isViva(o)) return b ? b.early : 'It is an explain-when-asked item, not a hands-on step.';
      if (k < i) return 'Already done: this was step ' + (k + 1) + ', ' + (i - k === 1 ? 'the step just before' : (i - k) + ' steps back') + '. You are past it. ' + (prev ? 'The question is what comes right after “' + prev.title + '”.' : '');
      return (b ? b.early + ' ' : '') + (k - i === 1 ? 'It is the step right after this one.' : 'It belongs ' + (k - i) + ' steps later, after “' + station.steps[k - 1].title + '”.');
    }
    function optionsHTML(station, step, picked) {
      const others = nextOptions(station, step).filter(o => o.id !== step.id);
      return '<div class="lp-why-not"><h3>Why not the other choices</h3>' + others.map(o => { const b = WHY[o.id];
        return '<div class="lp-opt' + (o.id === picked ? ' lp-opt-picked' : '') + '"><p class="lp-opt-title"><b>' + esc(o.title) + '</b>' + (o.id === picked ? ' <span class="sp-pill lp-pill-you">Your pick</span>' : '') + '</p><p class="lp-where">' + esc(whereIs(station, o, step)) + '</p>' +
          '<p><b>Why not now:</b> ' + esc(whyNot(station, step, o)) + '</p>' + (b ? '<p><b>What it is:</b> ' + esc(b.what) + '</p><p><b>What it’s for:</b> ' + esc(b.purpose) + '</p>' : '<p>' + esc(o.action) + '</p>') + sheetHTML(o) + '<p class="sp-dim"><b>Why it matters:</b> ' + esc(o.why) + '</p></div>'; }).join('') + '</div>';
    }
    function sourceText(step) {
      return step.covers.length ? step.covers.map(id => { const r = rows[id]; return 'p. ' + r.page + ' · ' + r.location; }).join('; ') : 'Added to make the procedure safe/complete; not a separate printed checklist row';
    }
    function explain(step) {
      return '<p>' + esc(step.action) + '</p>' + (step.note ? '<p class="sp-note"><b>Checklist clarification:</b> ' + esc(step.note) + '</p>' : '') + '<p><b>Why:</b> ' + esc(step.why) + '</p>' + (step.say ? '<p class="lp-say"><b>Example words to the patient:</b> “' + esc(step.say) + '”</p>' : '') + '<p class="sp-dim">' + esc(sourceText(step)) + '</p>';
    }
    function marks(step, value, action, hinted) {
      return '<div class="sp-row lp-marks" role="group" aria-label="Self-rating for ' + esc(step.title) + '">' + Object.entries(labels).filter(([id]) => id !== 'not-applicable' || step.conditional).map(([id,label]) => B(label,action,'data-step="' + step.id + '" data-rating="' + id + '" aria-pressed="' + (value === id) + '"', hinted && id === 'independent')).join('') + '</div>';
    }
    function countsHTML(counts) {
      return '<ul class="lp-counts">' + Object.keys(labels).map(id => '<li><b>' + (counts[id] || 0) + '</b> ' + esc(labels[id]) + '</li>').join('') + '</ul>';
    }
    // Tap-to-answer helpers: no saying, writing or self-rating. Results are scored from the taps.
    function hash(t) { let x = 0; for (let i = 0; i < t.length; i++) x = (x * 31 + t.charCodeAt(i)) >>> 0; return x; }
    function seededOrder(list, seed) { return list.slice().sort((a, b) => hash(seed + a.id) - hash(seed + b.id)); }
    // Four choices for "what comes next": the step itself plus the steps most easily confused with it.
    function nextOptions(station, step) {
      const i = station.steps.findIndex(x => x.id === step.id), pick = [], seen = new Set([step.title]);
      [i + 1, i + 2, i - 2, i + 3, i - 3, i + 4].forEach(k => { const x = station.steps[k]; if (x && pick.length < 3 && !seen.has(x.title)) { seen.add(x.title); pick.push(x); } });
      station.steps.forEach(x => { if (pick.length < 3 && !seen.has(x.title)) { seen.add(x.title); pick.push(x); } });
      return seededOrder([step].concat(pick), step.id);
    }
    // Whole procedure as ordering sets of up to 6 consecutive steps; progress lives in the run's saved note.
    function runChunks(st) { const n = st.steps.length, k = Math.ceil(n / 6), size = Math.ceil(n / k), out = []; for (let a = 0; a < n; a += size) out.push(st.steps.slice(a, a + size)); return out; }
    function runProgress(r, st) {
      let p = null; try { p = JSON.parse(r.note); } catch (_) {}
      const chunks = runChunks(st);
      if (!p || p.v !== 2 || !Number.isInteger(p.ci) || p.ci < 0 || p.ci >= chunks.length || !Array.isArray(p.placed)) p = { v: 2, ci: 0, placed: [], wrong: {}, streak: 0 };
      p.chunk = chunks[p.ci]; p.count = chunks.length; p.order = seededOrder(p.chunk, st.id + '|' + p.ci + '|' + (r.at || ''));
      return p;
    }
    function storeProgress(p) { const { chunk, count, order, ...keep } = p; core.runNote(S, JSON.stringify(keep)); }
    let flashWrong = null;
    function homeHTML() {
      const flow = S.flow && !S.flow.complete, run = S.run && S.run.stage !== 'complete';
      const prior = (D.legacySteps || []).filter(s => S.rehearsal[s.id] && S.rehearsal[s.id].rating).length;
      return '<section class="sp-panel lp-main"><h2>Know the whole procedure from memory</h2><p>Every one of the <b>' + D.coverage.numberedRows + ' numbered rows</b> in the required check-offs is represented, plus ' + D.coverage.headerNotes + ' printed header/goal/objective notes. Related rows are combined where they describe the same action; compound tasks are explained fully.</p><p>Choose <b>Next step</b> to pick what comes next from four choices, then <b>Whole procedure</b> to put every step of the skill in order. Just tap: nothing to say, write or rate. Each step is scored from your taps, and the ones you miss go to your weak-step list.</p><p class="sp-dim">The guides use one practical sequence; your instructor may accept another safe order. Faculty sets the evaluation requirements.</p>' +
        (flow || run ? '<div class="sp-row">' + (flow ? link(S.flow.mode === 'all' ? 'Resume test all steps' : 'Resume next-step practice',S.flow.mode === 'weak' ? '#practice-weak' : S.flow.mode === 'all' ? '#practice-steps-all' : '#practice-rehearse-' + S.flow.station) : '') + (run ? link('Resume whole procedure: ' + core.stations[S.run.station].title,'#practice-full-' + S.run.station) : '') + '</div>' : '') +
        (prior ? '<details><summary>Your earlier summary ratings are preserved (' + prior + ')</summary><p>These belong to the shorter guides and are kept separately. The expanded checkpoints start unrated so an earlier broad rating does not claim you remembered every newly detailed action.</p><ul>' + D.legacySteps.filter(s => S.rehearsal[s.id] && S.rehearsal[s.id].rating).map(s => '<li><b>' + esc(s.title) + ':</b> ' + esc(S.rehearsal[s.id].rating) + (S.rehearsal[s.id].note ? ' · ' + esc(S.rehearsal[s.id].note) : '') + '</li>').join('') + '</ul></details>' : '') +
        (S.runHistory.length ? '<details><summary>Completed whole-procedure runs (' + S.runHistory.length + ')</summary><ul>' + S.runHistory.slice(-10).reverse().map(h => '<li>' + esc(core.stations[h.station].title) + ': ' + h.counts.independent + '/' + h.total + ' independently recalled; ' + (h.counts.prompted+h.counts.missed+h.counts.sequence) + ' need practice; ' + h.counts['not-applicable'] + ' not in the scenario.</li>').join('') + '</ul><p class="sp-dim">The latest 30 complete self-reviews are kept. These are self-reports, not faculty passes.</p></details>' : '') + '</section>';
    }
    // Your weak steps: every check-off step you picked wrong (or needed a hint for) and have not gotten right since,
    // across all check-offs, grouped by check-off, with one-tap practice. Shown near the top of practice home.
    const allIds = () => Object.keys(core.stations);
    function stepList(ids) {
      const by = {}; ids.forEach(id => { const st = core.steps[id].station; (by[st] = by[st] || []).push(id); });
      return allIds().filter(st => by[st]).map(st => {
        const station = core.stations[st], list = by[st].sort((x, y) => station.steps.findIndex(z => z.id === x) - station.steps.findIndex(z => z.id === y));
        return { st, station, list, html: '<ul class="lp-weak-list">' + list.map(id => { const step = core.steps[id], m = S.stepMisses[id];
          return '<li><b>Step ' + (station.steps.findIndex(z => z.id === id) + 1) + ': ' + esc(step.title) + '</b>' + (m && m.count > 1 ? ' <span class="sp-dim">· missed ' + m.count + '×</span>' : '') + '<br><span class="sp-dim">' + esc(firstSentence(step.action)) + '</span></li>'; }).join('') + '</ul>' };
      });
    }
    function weakHTML() {
      const open = core.stepBank(S, allIds(), false), fixed = core.stepBank(S, allIds(), true).length - open.length;
      const resume = S.flow && S.flow.mode === 'weak' && !S.flow.complete ? link('Resume weak-step practice', '#practice-weak') : '';
      if (!open.length) return '<section class="sp-panel lp-weak" id="practice-weak-steps"><h2>Your weak steps</h2><p>' + (fixed ? 'None open. You fixed ' + (fixed === 1 ? 'the 1 step' : 'all ' + fixed + ' steps') + ' you used to miss. ' : 'None yet. ') + 'Tap <b>Test all steps</b>: every step you get wrong lands here so you can redo just those.</p>' + (fixed ? '<div class="sp-row">' + B('Redo the ' + fixed + ' I fixed', 'weak-all', 'data-fixed="1"') + '</div>' : '') + '</section>';
      return '<section class="sp-panel lp-weak" id="practice-weak-steps"><h2>Your weak steps · ' + open.length + '</h2><p>Steps you got wrong or needed a hint for, and have not gotten right since. Get one right and it moves to fixed' + (fixed ? ' (' + fixed + ' fixed so far)' : '') + '.</p><div class="sp-row">' + (resume || B(open.length === 1 ? 'Practice my 1 weak step' : 'Practice all ' + open.length + ' weak steps', 'weak-all')) + (fixed ? B('Include the ' + fixed + ' fixed', 'weak-all', 'data-fixed="1"') : '') + '</div>' +
        stepList(open).map(g => '<h3>' + esc(g.station.title) + ' · ' + g.list.length + '</h3>' + g.html + '<div class="sp-row">' + B('Practice these ' + g.list.length, 'station-weak', 'data-station="' + g.st + '"') + '</div>').join('') + '</section>';
    }
    function guideSteps(st) {
      return '<p class="sp-note"><b>One practical flow, complete content.</b> You may group related checks or use another safe order. The checklist coverage below shows where each numbered row is represented. “Explain when asked” items are printed objectives rather than extra physical actions.</p><ol class="sp-steps">' + st.steps.map((step,i) => '<li id="lp-step-' + step.id + '">' + (i === 0 || st.steps[i-1].phase !== step.phase ? '<p class="lp-phase">' + esc(step.phase) + '</p>' : '') + '<h3>' + esc(step.title) + '</h3>' + VIS.stepVisual(step) + (step.safety ? '<span class="sp-pill">Safety checkpoint</span>' : '') + (step.viva ? '<span class="sp-pill">Printed goal / objective</span>' : '') + (step.added ? '<span class="sp-pill lp-pill-must">Must-do · not on your sheet</span>' : '') + '<p>' + esc(step.action) + '</p>' + (step.added ? '' : sheetHTML(step)) + (step.note ? '<p class="sp-note">' + esc(step.note) + '</p>' : '') + (WHY[step.id] ? '<details><summary>Full breakdown: what, what for, how, why now, if skipped</summary>' + breakdownHTML(st, step) + '</details>' : '<details><summary>Why, example words and checklist source</summary><p><b>Why:</b> ' + esc(step.why) + '</p>' + (step.say ? '<p><b>Say:</b> “' + esc(step.say) + '”</p>' : '') + '<p class="sp-dim">' + esc(sourceText(step)) + '</p></details>') + '</li>').join('') + '</ol>';
    }
    function coverageHTML(st) {
      if (!st.requirements.length) return '<section class="sp-panel"><h2>Checklist coverage</h2><p>The manual’s IV/piggyback heading is followed by IV push steps, so there are no secondary-infusion rows to match here. This station remains a clearly identified supplement pending faculty clarification.</p></section>';
      const numbered = st.requirements.filter(r => r.kind === 'row').length;
      return '<section class="sp-panel"><h2>Everything from this checklist</h2><p><b>' + numbered + ' numbered rows</b>' + (st.requirements.length-numbered ? ' and ' + (st.requirements.length-numbered) + ' header/goal/objective notes' : '') + ' are represented in the expanded flow. The wording below describes each printed row; open its matching practice action for the safe procedure and any clarification.</p><details><summary>Check every row against the guide</summary><div class="sp-table-wrap"><table><thead><tr><th>Printed location and content</th><th>Where you practice it</th></tr></thead><tbody>' + st.requirements.map(r => '<tr><td><b>p. ' + esc(r.page) + ' · ' + esc(r.location) + '</b><br>' + esc(r.label) + '</td><td>' + st.steps.map((step,i) => ({step,i})).filter(x => x.step.covers.includes(r.id)).map(x => B('Step ' + (x.i+1) + ': ' + x.step.title,'scroll','data-step="' + x.step.id + '"')).join(' ') + '</td></tr>').join('') + '</tbody></table></div></details></section>';
    }
    // Test all steps: next-step practice straight through every step of the selected check-offs ("all" mode).
    function startAll() { if (!core.startFlow(S,S.selected,false)) return false; S.flow.mode = 'all'; return true; }
    function flowRoute(st, weak, all) {
      const want = all ? 'all' : weak ? 'weak' : 'flow';
      if (!S.flow || S.flow.mode !== want || (want === 'flow' && S.flow.station !== st.id)) {
        if (weak || !(all ? startAll() : core.startFlow(S,[st.id],false))) { wrap('No procedure-step review is active','<p>Choose your stations and start a review of weak steps.</p>' + link('Choose stations','#practice'),true); return; }
        save();
      }
      const f = S.flow;
      if (f.complete) {
        const missed = f.items.filter(i => ['prompted', 'missed', 'sequence'].includes(i.rating)).map(i => i.sid), open = core.stepBank(S, allIds(), false).length;
        const again = f.mode === 'flow' ? link('Try the whole procedure','#practice-full-' + f.station) + B('Next step again','flow-again','data-station="' + f.station + '"') : f.mode === 'all' ? B('Test all steps again','steps-all') : '';
        wrap(f.mode === 'weak' ? 'Weak-step practice done' : 'Round done','<section class="sp-panel"><h2>' + (f.items.length - missed.length) + ' of ' + f.items.length + ' right</h2>' +
          (missed.length ? '<p>Steps you missed or needed a hint for are saved to <b>Your weak steps</b>.</p><div class="sp-row">' + B(missed.length === 1 ? 'Redo the 1 I just missed' : 'Redo the ' + missed.length + ' I just missed','weak-these','data-ids="' + esc(missed.join('|')) + '"') + '</div><h3>Missed this round · ' + missed.length + '</h3>' + stepList(missed).map(g => '<p class="lp-phase">' + esc(g.station.title) + '</p>' + g.html).join('') : '<p>No misses this round.' + (f.mode === 'weak' ? ' Those steps move to fixed.' : '') + '</p>') +
          '<div class="sp-row">' + (open ? B('All my weak steps · ' + open,'weak-all') : '') + again + link('Practice home','#practice') + '</div></section>',true); return;
      }
      const item = core.flowCurrent(S), step = core.steps[item.sid], station = core.stations[step.station];
      const previous = f.index ? core.steps[f.items[f.index-1].sid] : null;
      const fullIndex = station.steps.findIndex(s => s.id === step.id), anchor = fullIndex > 0 ? station.steps[fullIndex-1] : null;
      const weakContext = (anchor ? 'In this station’s practice flow, this checkpoint follows: ' + anchor.title + '.' : 'This is the beginning of this station’s practice flow.') + ' Pick the action that comes next. This queue skips other steps; it is not a complete bedside procedure.';
      wrap('What comes next?','<section class="sp-panel"><p class="sp-dim">' + esc(station.title) + ' · ' + (f.index+1) + '/' + f.items.length + (f.mode === 'weak' ? ' weak steps' : ' checkpoints') + '</p><progress value="' + f.index + '" max="' + f.items.length + '" aria-label="Procedure recall position"></progress><p class="lp-phase">' + esc(step.phase) + '</p>' + (f.mode !== 'weak' && previous && previous.station === step.station ? '<div class="lp-done"><p class="sp-dim">You just finished:</p><p><b>' + esc(previous.title) + '</b></p>' + VIS.stepVisual(previous, { small: true }) + '<p>' + esc(previous.action) + '</p>' + sheetHTML(previous) + '</div><p><b>What do you do next?</b></p>' : '<p>' + esc(f.mode === 'weak' ? weakContext : 'You are at the very start of ' + station.title + ', before touching anything. What do you do first?') + '</p>') +
        (item.hint && !item.rating ? '<p class="sp-note"><b>Hint, why this step matters:</b> ' + esc(step.why) + '</p>' : '') +
        '<p class="sp-dim">' + (item.rating ? '' : 'Tap the action that comes next.') + '</p><div class="lp-choices">' + nextOptions(station, step).map(o => {
          const picked = item.note.indexOf('pick:') === 0 ? item.note.slice(5) : '', cls = item.rating ? (o.id === step.id ? ' lp-right' : o.id === picked ? ' lp-wrong' : '') : '';
          return '<button type="button" class="lp-choice' + cls + '" data-performance="flow-pick" data-sid="' + esc(o.id) + '"' + (item.rating ? ' disabled' : '') + '>' + VIS.stepChip(o) + '<span class="lv-choice-text"><b>' + esc(o.title) + '</b><span class="lp-choice-detail">' + esc(firstSentence(o.action)) + '</span></span></button>';
        }).join('') + '</div>' +
        (!item.rating ? '<div class="sp-row">' + B('Give me a small hint','flow-hint','',item.hint) + '</div>' : '<div class="sp-reveal"><p class="lp-verdict" role="status">' + (item.rating === 'independent' ? 'Correct' : item.rating === 'prompted' ? 'Correct, with a hint' : 'Not quite. The next step is:') + '</p><h2>' + esc(step.title) + '</h2>' + VIS.stepVisual(step) + picHTML(picFor(step), 'lp-pic lp-pic-answer') + '<p class="lp-where">' + esc('Step ' + (station.steps.findIndex(x => x.id === step.id) + 1) + ' of ' + station.steps.length + ' · ' + step.phase + ' phase') + '</p>' + sheetHTML(step) + breakdownHTML(station, step) + optionsHTML(station, step, item.note.indexOf('pick:') === 0 ? item.note.slice(5) : '') + '</div>') +
        '<div class="sp-row lp-bottom">' + B('Previous checkpoint','flow-prev','',f.index===0) + B(f.index===f.items.length-1 ? 'Finish next-step practice' : 'Next checkpoint','flow-next','',!item.rating) + link('Pause / practice home','#practice') + '</div></section>',true);
    }
    function runRoute(st) {
      if (S.run && S.run.station !== st.id && S.run.stage !== 'complete') {
        wrap('A procedure rehearsal is paused','<section class="sp-panel"><p>Your ' + esc(core.stations[S.run.station].title) + ' rehearsal is saved.</p><div class="sp-row">' + link('Resume saved rehearsal','#practice-full-' + S.run.station) + B('Start ' + st.title + ' instead','run-start','data-station="' + st.id + '"') + '</div></section>',true); return;
      }
      if (!S.run || S.run.station !== st.id) { core.startRun(S,st.id); save(); }
      const r = S.run;
      if (r.stage === 'perform') {
        const p = runProgress(r, st), done = p.placed.length === p.chunk.length, atStep = p.placed.length;
        const placed = p.placed.map(id => p.chunk.find(x => x.id === id)).map(x => '<li class="lp-placed">' + VIS.stepChip(x) + (done && picFor(x) ? '<img class="lp-thumb" src="' + esc(picFor(x).src) + '" alt="" loading="lazy" width="72" height="72">' : '') + esc(x.title) + (done ? (x.safety ? ' <span class="sp-pill">safety</span>' : '') + '<small>' + esc(x.why) + '</small>' : '') + '</li>').join('');
        const hint = (p.streak || 0) >= 2 ? p.chunk[atStep] : null;
        const choices = done ? '' : '<div class="lp-choices">' + p.order.filter(x => !p.placed.includes(x.id)).map(x => '<button type="button" class="lp-choice' + (flashWrong === x.id ? ' lp-wrong' : hint && hint.id === x.id ? ' lp-hint' : '') + '" data-performance="run-pick" data-sid="' + esc(x.id) + '">' + VIS.stepChip(x) + '<span class="lv-choice-text">' + esc(x.title) + '</span></button>').join('') + '</div>';
        const startN = st.steps.findIndex(x => x.id === p.chunk[0].id) + 1;
        flashWrong = null;
        wrap('Whole procedure: ' + st.title,'<section class="sp-panel"><p class="sp-dim">' + esc(st.scene) + '</p><p class="lp-phase">Set ' + (p.ci + 1) + ' of ' + p.count + ' · ' + esc(p.chunk[0].phase) + ' · steps ' + startN + '–' + (startN + p.chunk.length - 1) + ' of ' + st.steps.length + '</p>' +
          '<p>' + (done ? 'In order. Read the reasons, then go on.' : 'Tap the step that comes <b>next</b>.' + (hint ? ' The highlighted step is next.' : '')) + '</p>' + (placed ? '<ol class="lp-list" start="' + startN + '">' + placed + '</ol>' : '') + choices +
          '<div class="sp-row">' + (done ? B(p.ci < p.count - 1 ? 'Next steps →' : 'Finish and see my results','run-next','','') : '') + link('Pause / practice home','#practice') + link('Use next-step practice','#practice-rehearse-' + st.id) + '</div></section>',true); return;
      }
      if (r.stage === 'review') { core.startRun(S,st.id); save(); runRoute(st); return; } // older self-rating runs restart in tap mode
      const count = core.ratingCounts(Object.values(r.ratings)), reviewed = Object.keys(r.ratings).length;
      if (r.stage === 'complete') {
        wrap('Whole procedure complete','<section class="sp-panel"><h2>' + esc(st.title) + '</h2>' + countsHTML(count) + '<p><b>' + st.steps.length + ' checkpoints put in order.</b> Scored from your taps: no wrong tap = remembered, one = needed a prompt, two or more = missed. This includes the printed rows and goals/objectives, along with clearly marked additions.</p><p>Redo weak steps, then perform the whole skill again. “Not in this scenario” does not establish independent recall or remove a previous weak-step entry.</p><div class="sp-row">' + B('Redo this station’s weak steps','station-weak','data-station="' + st.id + '"',!core.stepBank(S,[st.id],false).length) + B('Start a fresh whole-procedure rehearsal','run-start','data-station="' + st.id + '"') + link('Practice home','#practice') + '</div></section>',true); return;
      }
      wrap('Compare every action: ' + st.title,'<section class="sp-panel"><p class="sp-note">Compare with what you actually recalled or demonstrated before opening this list. Rate every item. Mark “unsafe sequence” for a missed safety prerequisite, not for an equivalent safe order. Conditional items can be marked not in this scenario; explain their branch when preparing for faculty questions.</p><p id="lp-run-progress" role="status">' + reviewed + ' of ' + st.steps.length + ' checkpoints self-reviewed.</p><details><summary>Your original recall outline</summary><p class="lp-outline">' + esc(r.note || 'You rehearsed without a typed outline.') + '</p></details></section><ol class="sp-steps lp-review-list">' + st.steps.map((step,i) => '<li id="lp-review-' + step.id + '">' + (i===0 || st.steps[i-1].phase!==step.phase ? '<p class="lp-phase">' + esc(step.phase) + '</p>' : '') + '<h3>' + esc(step.title) + '</h3>' + explain(step) + marks(step,r.ratings[step.id] || '','run-rate',false) + '</li>').join('') + '</ol><section class="sp-panel"><p class="sp-dim">Unrated checkpoints prevent completion of this self-review. These ratings do not create an instructor pass or practice date.</p><div class="sp-row">' + B('Finish whole-procedure self-review','run-finish','id="lp-run-finish"',reviewed!==st.steps.length) + link('Pause / practice home','#practice') + '</div></section>',true);
    }
    function route(hash) {
      if (hash === 'practice-weak') { flowRoute(null,true); return true; }
      if (hash === 'practice-steps-all') { flowRoute(null,false,true); return true; }
      if (hash.startsWith('practice-rehearse-') && core.stations[hash.slice(18)]) { flowRoute(core.stations[hash.slice(18)],false); return true; }
      if (hash.startsWith('practice-full-') && core.stations[hash.slice(14)]) { runRoute(core.stations[hash.slice(14)]); return true; }
      return false;
    }
    app.addEventListener('input',e => {
      if (e.target.id === 'lp-flow-note') { core.flowNote(S,e.target.value); save(); }
      if (e.target.id === 'lp-run-note') { core.runNote(S,e.target.value); save(); }
    });
    app.addEventListener('change',e => {
      if (e.target.id === 'lp-include-corrected') { includeCorrected = e.target.checked; ctx.render(false); app.querySelector('#lp-include-corrected').focus({preventScroll:true}); }
    });
    app.addEventListener('click',e => {
      const b=e.target.closest('[data-performance]'); if (!b || b.disabled) return;
      const a=b.dataset.performance;
      if (a==='scroll') { const el=document.getElementById('lp-step-'+b.dataset.step); if(el){el.scrollIntoView({block:'start'});const h=el.querySelector('h3');h.tabIndex=-1;h.focus({preventScroll:true});} return; }
      if (a==='weak-all') { if(core.startFlow(S,allIds(),true,!!b.dataset.fixed)){save();navigate('#practice-weak');} return; }
      if (a==='weak-these') { if(core.startFlowSteps(S,String(b.dataset.ids||'').split('|'))){save();navigate('#practice-weak');} return; }
      if (a==='weak' || a==='station-weak') { if(core.startFlow(S,a==='station-weak'?[b.dataset.station]:S.selected,true,a==='weak'&&includeCorrected)){save();navigate('#practice-weak');} return; }
      if (a==='steps-all') { if (S.flow && S.flow.mode === 'all' && !S.flow.complete && b.dataset.resume) { navigate('#practice-steps-all'); return; } if (startAll()) { save(); navigate('#practice-steps-all'); } return; }
      if (a==='flow-again') { core.startFlow(S,[b.dataset.station],false);save();navigate('#practice-rehearse-'+b.dataset.station);return; }
      if (a==='run-start') { core.startRun(S,b.dataset.station);save();navigate('#practice-full-'+b.dataset.station);return; }
      if (a==='run-rate') {
        if(core.runRate(S,b.dataset.step,b.dataset.rating)) {
          save();const card=b.closest('li');card.querySelectorAll('[data-rating]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.rating===b.dataset.rating)));
          const st=core.stations[S.run.station], n=Object.keys(S.run.ratings).length;app.querySelector('#lp-run-progress').textContent=n+' of '+st.steps.length+' checkpoints self-reviewed.';app.querySelector('#lp-run-finish').disabled=n!==st.steps.length;
        } return;
      }
      if (a==='flow-pick') {
        const item = core.flowCurrent(S); if (!item || item.rating) return;
        core.flowNote(S,'pick:'+b.dataset.sid); core.flowReveal(S,false); core.flowRate(S,b.dataset.sid===item.sid?'independent':'missed');
        save(); ctx.render(false); const v=app.querySelector('.lp-verdict'); if(v){v.tabIndex=-1;v.focus({preventScroll:true});} return;
      }
      if (a==='run-pick') {
        const st=core.stations[S.run.station], p=runProgress(S.run,st), want=p.chunk[p.placed.length]; if (!want) return;
        if (b.dataset.sid===want.id) { p.placed.push(want.id); p.streak=0; }
        else { p.wrong[want.id]=(p.wrong[want.id]||0)+1; p.streak=(p.streak||0)+1; flashWrong=b.dataset.sid; }
        storeProgress(p); save(); ctx.render(false); return;
      }
      if (a==='run-next') {
        const st=core.stations[S.run.station], p=runProgress(S.run,st); if (p.placed.length<p.chunk.length) return;
        if (p.ci<p.count-1) { p.ci++; p.placed=[]; p.streak=0; storeProgress(p); }
        else if (core.runReview(S)) { st.steps.forEach(x=>{ const w=p.wrong[x.id]||0; core.runRate(S,x.id,w===0?'independent':w===1?'prompted':'missed'); }); core.runFinish(S); }
        save(); ctx.render(false); window.scrollTo(0,0); const h=app.querySelector('h1'); if(h){h.tabIndex=-1;h.focus({preventScroll:true});} return;
      }
      if (a==='flow-reveal') core.flowReveal(S,false);
      else if (a==='flow-hint') core.flowReveal(S,true);
      else if (a==='flow-rate') core.flowRate(S,b.dataset.rating);
      else if (a==='flow-prev') core.flowPrevious(S);
      else if (a==='flow-next') core.flowNext(S);
      else if (a==='run-review') core.runReview(S);
      else if (a==='run-finish') core.runFinish(S);
      else return;
      save();ctx.render(false);
      const focus = a==='flow-reveal' ? app.querySelector('.sp-reveal h2') : a==='flow-rate' ? app.querySelector('[data-rating="'+core.flowCurrent(S).rating+'"]') : app.querySelector('h1');
      if(focus){focus.tabIndex=-1;focus.focus({preventScroll:a==='flow-rate'});}
    });
    return { homeHTML, weakHTML, guideSteps, coverageHTML, route, pictureGuide };
  }
})(window);
