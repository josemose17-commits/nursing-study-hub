#!/usr/bin/env node
// Visual check-off steps and the parts test: every checkpoint has an action icon, every lit-up part exists on a
// drawing that its own station shows, the drawing helper lights exactly those markers, and the parts test can
// build a round for every check-off from the equipment drawings.
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const ROOT = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const ctx = { window: {}, console }; ctx.window.window = ctx.window; vm.createContext(ctx);
for (const f of ['data/nrs114-skills.js', 'data/nrs114-checkoff-details.js', 'data/checkoff-equipment.js', 'data/checkoff-step-visuals.js', 'lab-visuals.js', 'lab-parts.js']) vm.runInContext(read(f), ctx, { filename: f });
const W = ctx.window, D = W.NRS114_SKILLS, EQ = W.CHECKOFF_EQUIPMENT, SV = W.CHECKOFF_STEP_VISUALS, V = W.LabVisuals;
const seen = new Set(); let lit = 0, steps = 0;
for (const st of D.stations) for (const step of st.steps) {
  const key = V.keyOf(step), e = SV[key]; steps++;
  assert(e, 'No visual for ' + key); seen.add(key);
  assert(V.ICONS[e[0]], key + ': unknown icon ' + e[0]);
  if (e.length > 1) {
    assert((EQ.stations[st.id].diagrams || []).includes(e[1]), key + ': drawing ' + e[1] + ' is not one of ' + st.id + '’s drawings');
    const parts = e.slice(2); assert(parts.length, key + ': a drawing needs at least one lit part');
    for (const n of parts) assert(Number.isInteger(n) && n >= 1 && n <= EQ.diagrams[e[1]].parts.length, key + ': part ' + n + ' is not on ' + e[1]);
    const html = V.stepVisual(step);
    assert.equal((html.match(/class="eq-num eq-hot"/g) || []).length, parts.length, key + ': lit markers must match its parts');
    assert.equal((html.match(/class="lv-part"/g) || []).length, parts.length, key + ': every lit part is named under the drawing');
    lit++;
  } else assert(!/<figure/.test(V.stepVisual(step)), key + ': no drawing without parts');
}
for (const k of Object.keys(SV)) assert(seen.has(k), 'Visual entry for a step that does not exist: ' + k);
// Every icon draws and has a label; text guesses always land on a real icon.
for (const [id, ic] of Object.entries(V.ICONS)) { assert(ic[0] && ic[2].includes('<'), id + ' needs a label and drawing'); }
for (const t of ['Hand hygiene', 'Verify the order', 'Do not flush the blood tubing', 'Document the procedure', 'zzz']) assert(V.ICONS[V.guess(t)], 'guess ' + t);
// Tap mode: every marker of every drawing becomes a tap target with a large hit area.
for (const [k, d] of Object.entries(EQ.diagrams)) {
  const tap = V.drawing(k, [], 'tap');
  assert.equal((tap.match(/data-parts="tap"/g) || []).length, d.parts.length, k + ': every marker is tappable');
  assert.equal((tap.match(/class="eq-hit"/g) || []).length, d.parts.length, k + ': every marker has a hit area');
}
// Parts test: a round covers every part of the check-off's drawings once, with 2-4 choices that include the answer.
const listeners = [];
const fake = { addEventListener: (t, f) => listeners.push([t, f]), querySelector: () => null };
let shown = '';
const store = {}; W.localStorage = { getItem: k => store[k] || null, setItem: (k, v) => { store[k] = v; } };
vm.runInContext('localStorage = window.localStorage', ctx);
const PT = W.LabParts.create({ data: D, wrap: (t, h) => { shown = t + '\n' + h; }, esc: s => String(s), link: (t, h) => t, app: fake, render: () => {} });
let parts = 0;
for (const g of D.checkoffs.concat([{ id: 'all' }])) {
  const keys = PT.groupDiagrams(g.id); assert(keys.length, g.id + ' has drawings to test');
  assert(PT.route('practice-parts-' + g.id), 'route opens for ' + g.id);
  const r = JSON.parse(store['clin-parts-v1']).round, want = keys.reduce((t, k) => t + EQ.diagrams[k].parts.length, 0);
  assert.equal(r.total, want, g.id + ': one question per part'); assert.equal(r.items.length, want);
  assert.deepEqual(new Set(r.items.map(i => i.kind)), new Set(['find', 'name', 'use']), g.id + ': all three question kinds appear');
  for (const it of r.items) assert(it.opts.includes(it.n) && it.opts.length >= 2 && it.opts.length <= 4 && new Set(it.opts).size === it.opts.length, g.id + ': choices');
  assert(/Test the parts/.test(shown));
  if (g.id !== 'all') parts += want;
}
assert(!PT.route('practice-parts-nope'), 'unknown check-off is not a parts route');
// Decision questions: every one has a drawing from its own station, valid parts, and lit answer parts after Check.
const QV = W.CHECKOFF_QUESTION_VISUALS; let qn = 0;
for (const st of D.stations) for (const q of st.questions) {
  const e = QV[q.id]; assert(e, 'No drawing for question ' + q.id); qn++;
  assert((EQ.stations[st.id].diagrams || []).includes(e[0]), q.id + ': drawing ' + e[0] + ' is not one of ' + st.id + '’s drawings');
  for (const n of e[1].concat(e[2])) assert(Number.isInteger(n) && n >= 1 && n <= EQ.diagrams[e[0]].parts.length, q.id + ': part ' + n + ' is not on ' + e[0]);
  assert(e[2].length, q.id + ': the answer lights at least one part');
  assert.equal((V.questionVisual(q, false).match(/class="eq-num eq-hot"/g) || []).length, e[1].length, q.id + ': scenario parts lit before Check');
  assert.equal((V.questionVisual(q, true).match(/class="eq-num eq-hot"/g) || []).length, e[2].length, q.id + ': answer parts lit after Check');
}
assert.equal(Object.keys(QV).length, qn, 'no drawings for questions that do not exist');
const page = read('Lab Check-offs.html');
const at = f => page.indexOf(f);
assert(at('data/checkoff-step-visuals.js') > 0 && at('lab-visuals.js') > 0 && at('lab-parts.js') > 0 && at('lab-parts.js') < at('lab-practice.js'), 'Lab Check-offs loads the visual scripts before lab-practice.js');
console.log('✓ Visual check-offs: ' + steps + ' steps with action icons, ' + lit + ' with lit-up equipment parts; parts test rounds for ' + D.checkoffs.length + ' check-offs (' + parts + ' part questions) and all equipment; drawings on all ' + qn + ' decision questions.');
