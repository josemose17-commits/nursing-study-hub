/* Test the equipment parts by tapping. Three kinds of question, all on the drawing:
   find it (tap the marker), name it (which part is lit up), and what it is for. Misses come back once at the end.
   Saved in localStorage "clin-parts-v1" (clin-* stores travel with the site's progress export). */
(function (root) {
  'use strict';
  const KEY = 'clin-parts-v1', KINDS = ['find', 'name', 'use'];
  root.LabParts = { create };
  function create(ctx) {
    const { data: D, wrap, esc, link, app, render } = ctx;
    const V = root.LabVisuals, EQ = root.CHECKOFF_EQUIPMENT || { diagrams: {}, stations: {} };
    let S; try { S = JSON.parse(localStorage.getItem(KEY)); } catch (_) {}
    if (!S || typeof S !== 'object') S = {};
    S.best = S.best && typeof S.best === 'object' ? S.best : {};
    let justFinished = false;
    function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (_) {} }
    const B = (text, action, attrs) => '<button type="button" class="sp-button" data-parts="' + action + '" ' + (attrs || '') + '>' + esc(text) + '</button>';
    function groupDiagrams(id) {
      const groups = id === 'all' ? D.checkoffs : D.checkoffs.filter(g => g.id === id);
      return groups.flatMap(g => g.stations).flatMap(s => (EQ.stations[s] || {}).diagrams || []).filter((k, i, a) => a.indexOf(k) === i && EQ.diagrams[k]);
    }
    function title(id) { const g = D.checkoffs.find(x => x.id === id); return id === 'all' ? 'All check-off equipment' : g ? g.title : ''; }
    function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
    function options(k, n) { const d = EQ.diagrams[k], others = shuffle(d.parts.map((_, i) => i + 1).filter(x => x !== n)).slice(0, 3); return shuffle(others.concat(n)); }
    function start(id) {
      const items = shuffle(groupDiagrams(id).flatMap(k => EQ.diagrams[k].parts.map((_, i) => ({ k, n: i + 1 }))));
      const offset = Math.floor(Math.random() * 3);
      S.round = { id, index: 0, total: items.length, done: false, items: items.map((x, i) => ({ k: x.k, n: x.n, kind: KINDS[(i + offset) % 3], opts: options(x.k, x.n), pick: null, retry: false })) };
      save();
    }
    function kindText(it) {
      const name = V.partName(it.k, it.n);
      return it.kind === 'find' ? 'Tap the <b>' + esc(name) + '</b> on the picture.' : it.kind === 'name' ? 'What is the lit-up part <b>' + it.n + '</b>?' : 'What is the <b>' + esc(name) + '</b> for?';
    }
    function part(k, n) { return EQ.diagrams[k].parts[n - 1]; }
    function answerBox(it) {
      const p = part(it.k, it.n), right = it.pick === it.n;
      let html = '<div class="sp-reveal lpq-answer"><p class="lp-verdict" role="status">' + (right ? '✓ Right' : '✗ Not that one') + '</p>' +
        '<p class="lpq-name"><b class="lv-n">' + it.n + '</b><b>' + esc(p[0]) + '</b></p><p><b>Looks like:</b> ' + esc(p[1]) + '</p><p><b>What it is for:</b> ' + esc(p[2]) + '</p>';
      if (!right && it.pick) { const q = part(it.k, it.pick); html += '<div class="lp-opt lp-opt-picked"><p class="lp-opt-title"><b class="lv-n">' + it.pick + '</b><b>' + esc(q[0]) + '</b> <span class="sp-pill lp-pill-you">Your pick</span></p><p>' + esc(q[2]) + '</p></div>'; }
      if (it.kind !== 'find') {
        const rest = it.opts.filter(x => x !== it.n && x !== it.pick);
        if (rest.length) html += '<div class="lp-why-not"><h3>The other choices</h3>' + rest.map(x => { const q = part(it.k, x); return '<div class="lp-opt"><p class="lp-opt-title"><b class="lv-n">' + x + '</b><b>' + esc(q[0]) + '</b></p><p>' + esc(q[2]) + '</p></div>'; }).join('') + '</div>';
      }
      return html + '</div>';
    }
    function question(r) {
      const it = r.items[r.index], answered = it.pick !== null, d = EQ.diagrams[it.k];
      const pic = it.kind === 'find' && !answered ? V.drawing(it.k, [], 'tap') : V.drawing(it.k, it.kind === 'find' && !answered ? [] : [it.n], '', answered && it.pick !== it.n ? it.pick : 0);
      const firstPass = Math.min(r.index + 1, r.total);
      const choices = it.kind === 'find' ? (answered ? '' : '<p class="sp-dim">Tap a numbered marker.</p>') : '<div class="lp-choices">' + it.opts.map(x => {
        const p = part(it.k, x), cls = answered ? (x === it.n ? ' lp-right' : x === it.pick ? ' lp-wrong' : '') : '';
        return '<button type="button" class="lp-choice' + cls + '" data-parts="pick" data-n="' + x + '"' + (answered ? ' disabled' : '') + '>' + (it.kind === 'name' ? '<b>' + esc(p[0]) + '</b><span class="lp-choice-detail">' + esc(p[1]) + '</span>' : esc(p[2])) + '</button>';
      }).join('') + '</div>';
      wrap('Test the parts', '<section class="sp-panel"><p class="sp-dim">' + esc(title(r.id)) + ' · ' + (r.index < r.total ? 'Question ' + firstPass + ' of ' + r.total : 'Second try ' + (r.index - r.total + 1) + ' of ' + (r.items.length - r.total)) + '</p><progress value="' + r.index + '" max="' + r.items.length + '" aria-label="Parts test position"></progress>' +
        '<p class="lpq-kind">' + (it.kind === 'find' ? 'Find it' : it.kind === 'name' ? 'Name it' : 'What is it for?') + (it.retry ? ' · second try' : '') + '</p><p class="lpq-ask">' + kindText(it) + '</p>' +
        '<figure class="lpq-fig"><figcaption class="sp-dim">' + esc(d.title) + '</figcaption>' + pic + '</figure>' + choices + (answered ? answerBox(it) : '') +
        '<div class="sp-row lp-bottom">' + (answered ? B(r.index === r.items.length - 1 ? 'See my results' : 'Next part', 'next') : '') + link('Stop / practice home', '#practice') + '</div></section>', true);
    }
    function results(r) {
      const first = r.items.slice(0, r.total), right = first.filter(x => x.pick === x.n).length, missed = first.filter(x => x.pick !== x.n);
      const best = S.best[r.id];
      wrap('Parts test results', '<section class="sp-panel"><h2>' + right + ' of ' + r.total + ' right the first time</h2><p class="sp-dim">' + esc(title(r.id)) + (best ? ' · your best: ' + best.right + '/' + best.total : '') + '</p>' +
        (missed.length ? '<h3>Parts to look at again</h3><div class="lpq-missed">' + missed.map(x => { const p = part(x.k, x.n); return '<figure class="lv-fig lv-fig-small">' + V.drawing(x.k, [x.n]) + '<figcaption><span class="lv-part"><b class="lv-n">' + x.n + '</b>' + esc(p[0]) + '</span><span class="sp-dim">' + esc(p[1]) + '</span><span>' + esc(p[2]) + '</span></figcaption></figure>'; }).join('') + '</div>' : '<p>Every part right on the first try.</p>') +
        '<div class="sp-row">' + B('Test these parts again', 'start', 'data-id="' + esc(r.id) + '"') + link('Practice home', '#practice') + '</div></section>', true);
    }
    function route(hash) {
      if (!hash.startsWith('practice-parts-')) return false;
      const id = hash.slice(15);
      if (id !== 'all' && !D.checkoffs.some(g => g.id === id)) return false;
      // A finished round shows its results once; coming back later starts a fresh round. An unfinished round resumes.
      if (!S.round || S.round.id !== id || (S.round.done && !justFinished)) start(id);
      justFinished = false;
      const r = S.round;
      if (r.done) results(r); else question(r);
      return true;
    }
    function answer(n) {
      const r = S.round; if (!r || r.done) return;
      const it = r.items[r.index]; if (it.pick !== null) return;
      it.pick = n;
      if (n !== it.n && !it.retry) r.items.push({ k: it.k, n: it.n, kind: KINDS[(KINDS.indexOf(it.kind) + 1) % 3], opts: options(it.k, it.n), pick: null, retry: true });
      save(); render(false);
      const box = app.querySelector('.lpq-answer'); if (box) { box.setAttribute('tabindex', '-1'); box.focus({ preventScroll: true }); box.scrollIntoView({ block: 'nearest' }); }
    }
    function next() {
      const r = S.round; if (!r) return;
      if (r.index < r.items.length - 1) r.index++;
      else {
        r.done = true;
        const right = r.items.slice(0, r.total).filter(x => x.pick === x.n).length, b = S.best[r.id];
        if (!b || right / r.total >= b.right / b.total) S.best[r.id] = { right, total: r.total, at: new Date().toISOString() };
      }
      justFinished = r.done;
      save(); render(true);
    }
    function bestText(id) { const b = S.best[id]; return b ? 'Parts test best: ' + b.right + '/' + b.total : ''; }
    app.addEventListener('click', e => {
      const b = e.target.closest('[data-parts]'); if (!b || b.disabled) return;
      const a = b.dataset.parts;
      if (a === 'tap' || a === 'pick') answer(Number(b.dataset.n));
      else if (a === 'next') next();
      else if (a === 'start') { start(b.dataset.id); render(true); }
    });
    app.addEventListener('keydown', e => { const b = e.target.closest && e.target.closest('[data-parts="tap"]'); if (b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); answer(Number(b.dataset.n)); } });
    return { route, bestText, start, groupDiagrams };
  }
})(typeof window !== 'undefined' ? window : globalThis);
