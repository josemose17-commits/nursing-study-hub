/* Check-off sheet self-check: each check-off exactly as the sheet lists it (data/checkoff-sheet.js), nothing added,
 * with the rationale under every row. Do the skill for real, then tap every row you missed and save the check.
 * Misses are kept per check in 'clin-sheet-check-v1' (included in the clin- progress export). */
(function (root) {
  'use strict';
  const KEY = 'clin-sheet-check-v1', MAX = 200;
  root.LabSheet = { create, KEY };
  function create(ctx) {
    const { data: D, esc, wrap, link, app } = ctx;
    const SH = root.CHECKOFF_SHEET || { sections: {}, rows: {}, heads: {} };
    const WHY = root.CHECKOFF_WHY || {};
    const stations = Object.fromEntries(D.stations.map(s => [s.id, s]));
    let S = load();
    let openAll = false;

    function blank() { return { v: 1, marks: {}, attempts: [], hideWhy: false }; }
    function load() { let x = null; try { x = JSON.parse(root.localStorage.getItem(KEY)); } catch (_) {} return clean(x); }
    // Keep only well-formed marks and attempts for rows that still exist.
    function clean(x) {
      const out = blank(); if (!x || typeof x !== 'object') return out;
      const known = id => Object.values(stations).some(st => (st.requirements || []).some(r => r.id === id));
      const ids = a => Array.from(new Set((Array.isArray(a) ? a : []).filter(id => typeof id === 'string' && known(id))));
      if (x.marks && typeof x.marks === 'object') Object.keys(x.marks).forEach(st => { const m = x.marks[st]; if (stations[st] && m && typeof m === 'object') { const missed = ids(m.missed); if (missed.length) out.marks[st] = { missed, at: typeof m.at === 'string' ? m.at : '' }; } });
      if (Array.isArray(x.attempts)) out.attempts = x.attempts.filter(a => a && stations[a.station] && typeof a.at === 'string' && !isNaN(Date.parse(a.at)) && Number.isInteger(a.total) && a.total > 0).map(a => ({ station: a.station, at: a.at, total: a.total, missed: ids(a.missed) })).slice(-MAX);
      out.hideWhy = x.hideWhy === true;
      return out;
    }
    function save() {
      let ok = true; try { root.localStorage.setItem(KEY, JSON.stringify(S)); } catch (_) { ok = false; }
      const el = root.document && root.document.getElementById('sp-save-status');
      if (el) el.textContent = ok ? '' : 'This browser could not save your sheet check. Keep this page open; export your progress when storage is available.';
      return ok;
    }

    // ---- The sheet -------------------------------------------------------------------------------------------------
    const numOf = r => (String(r.location).match(/(\d+)\s*$/) || [, ''])[1];
    const placeOf = r => String(r.location).replace(' section', '');
    function sheet(st) {
      const reqs = st.requirements || [];
      return (SH.sections[st.id] || []).map(([prefix, title, explain]) => ({ title, explain: !!explain,
        rows: reqs.filter(r => r.id.startsWith(prefix + '.')).map(r => ({ id: r.id, n: numOf(r), place: placeOf(r), page: r.page, text: SH.rows[r.id] || r.label, head: SH.heads[r.id] || '', explain: !!explain })) })).filter(s => s.rows.length);
    }
    const rowsOf = st => sheet(st).flatMap(s => s.rows);
    const hasSheet = id => !!stations[id] && rowsOf(stations[id]).length > 0;
    function stepsFor(st, id) { return st.steps.filter(s => s.covers.includes(id)); }
    function notesFor(st, id) { return (st.learningNotes || []).filter(n => n.covers.includes(id)).map(n => n.text); }
    // The short rationale shown under the row: what the row is for.
    function shortWhy(st, row) {
      if (row.explain) { const n = notesFor(st, row.id); if (n.length) return n.join(' '); }
      const seen = new Set();
      return stepsFor(st, row.id).map(s => (WHY[s.id] && WHY[s.id].purpose) || s.why).filter(t => t && !seen.has(t) && seen.add(t)).join(' ');
    }
    const sec = (h, body) => '<section class="lp-bd"><h3>' + h + '</h3>' + body + '</section>';
    const list = (tag, items) => '<' + tag + '>' + items.map(x => '<li>' + esc(x) + '</li>').join('') + '</' + tag + '>';
    // The full rationale: what it is, what it is for, exactly how, what happens if it is skipped, common mistakes.
    function fullWhy(st, row) {
      const steps = stepsFor(st, row.id);
      const parts = steps.map(s => { const b = WHY[s.id];
        return (steps.length > 1 ? '<p class="sh-sub">' + esc(s.title) + '</p>' : '') + (b ? sec('What it is', '<p>' + esc(b.what) + '</p>') + sec('What it’s for', '<p>' + esc(b.purpose) + '</p>') + sec('Exactly how', list('ol', b.how || [])) + sec('If you skip it or get it wrong', '<p>' + esc(b.skip) + '</p>') + (b.traps && b.traps.length ? sec('Common mistakes', list('ul', b.traps)) : '') : '<p>' + esc(s.action) + '</p>') +
          (s.say ? sec('What to say', '<p class="lp-say">“' + esc(s.say) + '”</p>') : '') + '<p><b>Bottom line:</b> ' + esc(s.why) + '</p>'; }).join('');
      const notes = notesFor(st, row.id);
      return '<div class="lp-breakdown">' + (row.explain && notes.length ? sec('What to explain', '<p>' + esc(notes.join(' ')) + '</p>') : '') + (parts || '<p>' + esc(shortWhy(st, row)) + '</p>') + '<p class="sp-dim">Manual PDF p. ' + esc(row.page) + ' · ' + esc(row.place) + '</p></div>';
    }

    // ---- Saved checks ----------------------------------------------------------------------------------------------
    const attemptsOf = id => S.attempts.filter(a => a.station === id);
    const lastOf = id => { const a = attemptsOf(id); return a[a.length - 1] || null; };
    const marksOf = id => (S.marks[id] && S.marks[id].missed) || [];
    function timesMissed(id, rowId) { return attemptsOf(id).filter(a => a.missed.includes(rowId)).length; }
    const when = iso => { const d = new Date(iso); return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) + ', ' + d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }); };
    const plural = (n, one, many) => n + ' ' + (n === 1 ? one : many);
    function missedLabel(n) { return n ? plural(n, 'row', 'rows') + ' marked missed' : 'No rows marked missed yet'; }

    function rowHTML(st, row, marked) {
      const before = timesMissed(st.id, row.id), why = shortWhy(st, row);
      return '<li class="sh-row' + (marked ? ' sh-missed' : '') + '" id="sh-row-' + esc(row.id) + '">' +
        '<div class="sh-top"><span class="sh-n" aria-hidden="true">' + esc(row.n) + '</span><p class="sh-text"><span class="sh-sr">' + esc(row.place) + ': </span>' + esc(row.text) + '</p></div>' +
        '<p class="sh-meta">p. ' + esc(row.page) + (before ? ' · <span class="sh-before">missed ' + before + '× before</span>' : '') + '</p>' +
        (S.hideWhy ? '' : (why ? '<p class="sh-why"><b>Why:</b> ' + esc(why) + '</p>' : '') + (row.head ? '<p class="sh-head"><b>Heads-up:</b> ' + esc(row.head) + '</p>' : '')) +
        '<details class="sh-full"' + (openAll ? ' open' : '') + '><summary>Full rationale</summary>' + fullWhy(st, row) + '</details>' +
        toggleHTML(row, marked) + '</li>';
    }
    function toggleHTML(row, marked) {
      const say = row.explain ? 'I couldn’t explain this' : 'I missed this';
      return '<button type="button" class="sp-button sh-toggle" data-sheet="toggle" data-row="' + esc(row.id) + '" aria-pressed="' + marked + '" aria-label="' + esc(say + ': ' + row.place) + '">' + (marked ? '✗ Missed · tap to undo' : say) + '</button>';
    }
    function historyHTML(id, total) {
      const a = attemptsOf(id); if (!a.length) return '';
      const rows = Object.fromEntries(rowsOf(stations[id]).map(r => [r.id, r]));
      return '<details class="sh-history"><summary>Your past checks (' + a.length + ')</summary><ul>' + a.slice(-15).reverse().map(x => '<li><b>' + esc(when(x.at)) + ':</b> ' + (x.missed.length ? x.missed.length + ' of ' + x.total + ' missed · ' + x.missed.map(r => rows[r] ? esc(rows[r].place) : '').filter(Boolean).join(', ') : 'nothing missed') + '</li>').join('') + '</ul></details>';
    }
    function noSheet(st) {
      const g = D.checkoffs.find(c => c.stations.includes(st.id)), other = g && g.stations.find(hasSheet);
      wrap(st.title, '<section class="sp-panel"><p>Your check-off sheet prints this heading but <b>no rows</b> for it: the rows under the heading are the IV push steps. There is nothing to check off here.</p><div class="sp-row">' + (other ? link('Open the ' + stations[other].title + ' sheet', '#practice-sheet-' + other) : '') + link('Study guide', '#practice-' + st.id) + '</div></section>', true);
    }
    function page(st) {
      if (!hasSheet(st.id)) { noSheet(st); return; }
      const secs = sheet(st), all = secs.flatMap(s => s.rows), marked = marksOf(st.id), last = lastOf(st.id);
      const nRows = all.filter(r => !r.explain).length, nExplain = all.length - nRows;
      const intro = '<section class="sp-panel sh-intro"><p class="sp-pill">Week ' + esc(st.week) + ' · Manual PDF pp. ' + esc(st.pages) + ' · ' + plural(nRows, 'numbered row', 'numbered rows') + (nExplain ? ' + ' + nExplain + ' to explain' : '') + '</p>' +
        '<p><b>Only what your sheet lists, in its order. Nothing added.</b> Each row has its rationale under it.</p>' +
        '<ol class="sh-how"><li><b>Do the whole skill for real</b> first (manikin, partner or your own setup), without looking.</li><li><b>Tap “I missed this”</b> on every row you skipped or did wrong. Leave the rest alone.</li><li><b>Save my check.</b> You get just your misses with their rationales, and they stay on your practice home until a later check shows you did them.</li></ol>' +
        (last ? '<p class="sp-dim">Last check ' + esc(when(last.at)) + ': ' + (last.missed.length ? last.missed.length + ' of ' + last.total + ' missed.' : 'nothing missed.') + '</p>' : '') +
        (st.supplies && st.supplies.length ? '<details><summary>Have these ready</summary>' + list('ul', st.supplies) + '</details>' : '') +
        '<div class="sp-row sh-tools">' + '<button type="button" class="sp-button" data-sheet="why">' + (S.hideWhy ? 'Show the why under each row' : 'Hide the why lines') + '</button><button type="button" class="sp-button" data-sheet="open-all">' + (openAll ? 'Close every full rationale' : 'Open every full rationale') + '</button></div></section>';
      const body = secs.map(s => '<section class="sp-panel sh-sec"><h2>' + esc(s.title) + '</h2><ol class="sh-list">' + s.rows.map(r => rowHTML(st, r, marked.includes(r.id))).join('') + '</ol></section>').join('');
      const bar = '<div class="sh-bar" role="group" aria-label="Your marks"><p id="sh-count" aria-live="polite">' + missedLabel(marked.length) + '</p><div class="sp-row"><button type="button" class="sp-button sp-primary" data-sheet="save">Save my check</button>' + (marked.length ? '<button type="button" class="sp-button" data-sheet="clear">Clear marks</button>' : '') + '</div></div>';
      wrap(st.title + ': check-off sheet', intro + body + bar + historyHTML(st.id) + '<p class="sp-dim sh-src">Row wording is a plain summary of each printed row, in the manual’s order and numbering. Where the sheet and current guidance differ, the heads-up says so; ask your instructor which they want shown.</p>', true);
    }
    function done(st) {
      const last = lastOf(st.id); if (!last) { page(st); return; }
      const all = rowsOf(st), byId = Object.fromEntries(all.map(r => [r.id, r]));
      const prev = attemptsOf(st.id).slice(-2, -1)[0], fixed = prev ? prev.missed.filter(id => !last.missed.includes(id) && byId[id]) : [];
      const again = last.missed.filter(id => prev && prev.missed.includes(id));
      const missed = all.filter(r => last.missed.includes(r.id));
      const head = '<section class="sp-panel sh-result"><h2>' + (missed.length ? 'You missed ' + missed.length + ' of ' + last.total : 'Every row done') + '</h2><p class="sp-dim">Checked ' + esc(when(last.at)) + '.</p>' +
        (missed.length ? '<p>Read why each one matters below, then do the whole skill again and re-check.</p>' : '<p>Nothing marked missed. Do it again another day to make it stick.</p>') +
        (fixed.length ? '<p class="sh-fixed"><b>✓ Fixed since your last check:</b> ' + fixed.map(id => esc(byId[id].place)).join(', ') + '</p>' : '') +
        (again.length ? '<p class="sh-again"><b>Missed again:</b> ' + again.map(id => esc(byId[id].place)).join(', ') + '</p>' : '') +
        '<div class="sp-row">' + link('Do it again, then check', '#practice-sheet-' + st.id) + link('Practice home', '#practice') + '</div></section>';
      const list2 = missed.length ? '<section class="sp-panel"><h2>What you missed and why it matters</h2><ol class="sh-list sh-review">' + missed.map(r => '<li class="sh-row sh-missed"><div class="sh-top"><span class="sh-n" aria-hidden="true">' + esc(r.n) + '</span><p class="sh-text"><span class="sh-place">' + esc(r.place) + ':</span> ' + esc(r.text) + '</p></div><p class="sh-meta">p. ' + esc(r.page) + (timesMissed(st.id, r.id) > 1 ? ' · <span class="sh-before">missed ' + timesMissed(st.id, r.id) + '×</span>' : '') + '</p>' + (r.head ? '<p class="sh-head"><b>Heads-up:</b> ' + esc(r.head) + '</p>' : '') + fullWhy(st, r) + '</li>').join('') + '</ol></section>' : '';
      wrap(st.title + ': your check', head + list2 + historyHTML(st.id), true);
    }

    // ---- Practice home panel and card buttons ----------------------------------------------------------------------
    function homeHTML() {
      const ids = D.stations.map(s => s.id).filter(hasSheet);
      const open = ids.map(id => ({ id, last: lastOf(id) })).filter(x => x.last && x.last.missed.length);
      const items = ids.map(id => { const st = stations[id], last = lastOf(id), byId = Object.fromEntries(rowsOf(st).map(r => [r.id, r])), m = marksOf(id).length;
        return '<li class="sh-home-item"><div class="sh-home-head">' + link(st.title, '#practice-sheet-' + id) + '<span class="sp-dim">' + (last ? 'Last check ' + esc(when(last.at)) + ': ' + (last.missed.length ? last.missed.length + ' missed' : 'nothing missed') : 'Not checked yet') + (m ? ' · ' + m + ' marked, not saved' : '') + '</span></div>' +
          (last && last.missed.length ? '<ul class="sh-home-miss">' + last.missed.filter(r => byId[r]).map(r => '<li><b>' + esc(byId[r].place) + ':</b> ' + esc(byId[r].text) + (timesMissed(id, r) > 1 ? ' <span class="sh-before">· missed ' + timesMissed(id, r) + '×</span>' : '') + '</li>').join('') + '</ul>' : '') + '</li>'; }).join('');
      return '<section class="sp-panel sh-home" id="practice-sheets"><h2>Your check-off sheets' + (open.length ? ' · ' + plural(open.reduce((n, x) => n + x.last.missed.length, 0), 'row', 'rows') + ' to fix' : '') + '</h2><p>Do a check-off for real, then open its sheet and tap every row you missed. Each sheet has only the rows your manual lists, with the rationale under each one. Rows you missed stay listed here until a later check shows you did them.</p><ul class="sh-home-list">' + items + '</ul></section>';
    }
    const sheetLink = id => hasSheet(id) ? link('Check-off sheet', '#practice-sheet-' + id) : '';

    function route(hash) {
      let m = /^practice-sheet-(.+)$/.exec(hash); if (m && stations[m[1]]) { page(stations[m[1]]); return true; }
      m = /^practice-sheetdone-(.+)$/.exec(hash); if (m && stations[m[1]]) { done(stations[m[1]]); return true; }
      return false;
    }
    function current() { const m = /^#practice-sheet-(.+)$/.exec(root.location.hash); return m && stations[m[1]] ? stations[m[1]] : null; }
    function updateCount(st) {
      const n = marksOf(st.id).length, c = app.querySelector('#sh-count'); if (c) c.textContent = missedLabel(n);
      const bar = app.querySelector('.sh-bar .sp-row'), clear = bar && bar.querySelector('[data-sheet="clear"]');
      if (bar && n && !clear) bar.insertAdjacentHTML('beforeend', '<button type="button" class="sp-button" data-sheet="clear">Clear marks</button>');
      if (clear && !n) clear.remove();
    }
    app.addEventListener('click', e => {
      const b = e.target.closest('[data-sheet]'); if (!b) return;
      const st = current(); if (!st) return;
      const act = b.dataset.sheet;
      if (act === 'toggle') {
        const id = b.dataset.row, row = rowsOf(st).find(r => r.id === id); if (!row) return;
        const list0 = marksOf(st.id), on = !list0.includes(id), next = on ? list0.concat(id) : list0.filter(x => x !== id);
        if (next.length) S.marks[st.id] = { missed: next, at: (S.marks[st.id] && S.marks[st.id].at) || new Date().toISOString() }; else delete S.marks[st.id];
        save();
        const li = b.closest('.sh-row'); if (li) li.classList.toggle('sh-missed', on);
        b.outerHTML = toggleHTML(row, on);
        const nb = app.querySelector('#sh-row-' + CSS.escape(id) + ' .sh-toggle'); if (nb) nb.focus({ preventScroll: true });
        updateCount(st);
      } else if (act === 'save') {
        const total = rowsOf(st).length, missed = rowsOf(st).map(r => r.id).filter(id => marksOf(st.id).includes(id));
        S.attempts.push({ station: st.id, at: new Date().toISOString(), total, missed }); S.attempts = S.attempts.slice(-MAX);
        delete S.marks[st.id]; save();
        root.location.hash = '#practice-sheetdone-' + st.id;
      } else if (act === 'clear') {
        delete S.marks[st.id]; save(); const y = root.scrollY; page(st); root.scrollTo(0, y);
      } else if (act === 'why') {
        S.hideWhy = !S.hideWhy; save(); page(st); const t = app.querySelector('[data-sheet="why"]'); if (t) t.focus({ preventScroll: true });
      } else if (act === 'open-all') {
        openAll = !openAll; app.querySelectorAll('details.sh-full').forEach(d => { d.open = openAll; });
        b.textContent = openAll ? 'Close every full rationale' : 'Open every full rationale';
      }
    });
    return { route, homeHTML, sheetLink, hasSheet, rowsOf, sheet, state: () => S, reload: () => { S = load(); } };
  }
})(typeof window === 'object' ? window : globalThis);
