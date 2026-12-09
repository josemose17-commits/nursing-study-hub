#!/usr/bin/env node
// Check-off sheets (data/checkoff-sheet.js + lab-sheet.js): every check-off shows exactly the rows its sheet lists, in
// the manual's order, nothing added and nothing left out, with a rationale under every row. Doing the skill for real
// and marking missed rows saves a check; misses stay listed until a later check shows the row done.
// Run: node tools/check_checkoff_sheet.js
const assert = require('node:assert/strict'), fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), clone = x => JSON.parse(JSON.stringify(x));
const D = require('../data/nrs114-checkoff-details').apply(clone(require('../data/nrs114-skills')));
const SH = require('../data/checkoff-sheet');
fs.readdirSync(path.join(ROOT, 'data/checkoff-why')).filter(f => f.endsWith('.js')).forEach(f => require('../data/checkoff-why/' + f));
const W = globalThis.CHECKOFF_WHY;

// The sheet text: one plain line per printed row and objective, no extras.
const source = D.sourceRows.map(r => r.id);
assert.deepEqual(Object.keys(SH.rows).sort(), source.slice().sort(), 'a sheet line for every printed row and objective, and no added rows');
for (const [id, t] of Object.entries(SH.rows)) assert(t.length >= 12 && /[.!?]$/.test(t), id + ' sheet line is a full sentence');
for (const id of Object.keys(SH.heads)) assert(SH.rows[id] && SH.heads[id].length >= 30, id + ' heads-up belongs to a real row and explains itself');

// Sections cover each station's rows once, in the manual's own order and numbering.
let numbered = 0;
for (const st of D.stations) {
  const secs = SH.sections[st.id] || [];
  const listed = secs.flatMap(([prefix]) => st.requirements.filter(r => r.id.startsWith(prefix + '.')).map(r => r.id));
  assert.deepEqual(listed.slice().sort(), st.requirements.map(r => r.id).sort(), st.id + ': every row in exactly one section');
  secs.forEach(([prefix, , explain]) => {
    const rows = st.requirements.filter(r => r.id.startsWith(prefix + '.'));
    rows.forEach((r, i) => assert.equal(Number(r.id.split('.').pop()), i + 1, r.id + ' keeps the printed numbering'));
    rows.forEach(r => assert.equal(!!explain, r.kind !== 'row', r.id + ' is in the right kind of section'));
    numbered += explain ? 0 : rows.length;
  });
  // A rationale for every row: the breakdown of the step(s) that cover it, or the printed objective's note.
  for (const r of st.requirements) {
    const steps = st.steps.filter(s => s.covers.includes(r.id)), notes = (st.learningNotes || []).filter(n => n.covers.includes(r.id));
    assert(steps.length || notes.length, r.id + ' has a rationale');
    steps.forEach(s => assert(W[s.id] && W[s.id].purpose && W[s.id].skip, r.id + ' full rationale for ' + s.id));
  }
}
assert.equal(numbered, D.coverage.numberedRows, 'all numbered rows are on the sheets');
assert.equal(D.stations.find(s => s.id === 'ivpb').requirements.length, 0, 'the piggyback heading prints no rows');

// The page module: routes, rows, marking and saving, with a minimal DOM.
function run(stored) {
  const listeners = [], store = { 'clin-sheet-check-v1': stored == null ? null : JSON.stringify(stored) };
  const app = { innerHTML: '', addEventListener: (t, f) => listeners.push(f), querySelector: () => null, querySelectorAll: () => [] };
  const win = { CHECKOFF_SHEET: SH, CHECKOFF_WHY: W, location: { hash: '' }, document: { getElementById: () => null }, scrollY: 0, scrollTo() {},
    localStorage: { getItem: k => store[k] == null ? null : store[k], setItem: (k, v) => { store[k] = String(v); } } };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'lab-sheet.js'), 'utf8'), { window: win, CSS: { escape: s => s } });
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  let page = '';
  const api = win.LabSheet.create({ data: D, esc, link: (t, h) => '<a href="' + h + '">' + esc(t) + '</a>', app, wrap: (t, c) => { page = '<h1>' + esc(t) + '</h1>' + c; } });
  const click = (sheet, row) => { const b = { dataset: { sheet, row }, closest: sel => sel === '.sh-row' ? null : b, outerHTML: '' }; listeners.forEach(f => f({ target: { closest: sel => sel === '[data-sheet]' ? b : null } })); };
  return { api, win, store, click, page: () => page };
}
const t = run(null);
for (const st of D.stations) {
  assert.equal(t.api.route('practice-sheet-' + st.id), true, st.id + ' sheet route');
  if (st.id === 'ivpb') { assert(/no rows/.test(t.page()), 'piggyback says no rows are printed'); continue; }
  const p = t.page(), n = (p.match(/class="sh-row/g) || []).length;
  assert.equal(n, st.requirements.length, st.id + ' shows every sheet row and nothing else');
  st.requirements.forEach(r => assert(p.includes('id="sh-row-' + r.id + '"'), st.id + ' shows ' + r.id));
  assert.equal((p.match(/data-sheet="toggle"/g) || []).length, n, st.id + ' one missed button per row');
  assert.equal((p.match(/class="sh-full"/g) || []).length, n, st.id + ' a full rationale per row');
  assert(!/Must-do/.test(p), st.id + ' adds no must-do steps');
}
assert.equal(t.api.route('practice-sheet-nope'), false, 'unknown station is not routed');
const home = t.api.homeHTML();
D.stations.filter(s => s.requirements.length).forEach(s => assert(home.includes('#practice-sheet-' + s.id), 'home links the ' + s.id + ' sheet'));
assert(!home.includes('#practice-sheet-ivpb'), 'home does not offer an empty piggyback sheet');

// Mark, save, re-check: misses are saved per check, fixed rows drop off, repeated misses are counted.
t.win.location.hash = '#practice-sheet-blood';
t.api.route('practice-sheet-blood');
t.click('toggle', 'blood.row.8'); t.click('toggle', 'blood.row.13'); t.click('toggle', 'blood.row.23'); t.click('toggle', 'blood.row.23');
assert.deepEqual(clone(t.api.state()).marks.blood.missed, ['blood.row.8', 'blood.row.13'], 'tapping again undoes a mark');
t.click('toggle', 'reaction.row.1');
assert.deepEqual(clone(t.api.state()).marks.blood.missed, ['blood.row.8', 'blood.row.13'], 'rows from another sheet are ignored');
t.click('save');
assert.equal(t.win.location.hash, '#practice-sheetdone-blood', 'saving opens the result');
let S = JSON.parse(t.store['clin-sheet-check-v1']);
assert.equal(S.attempts.length, 1); assert.deepEqual(S.attempts[0].missed, ['blood.row.8', 'blood.row.13']); assert.equal(S.attempts[0].total, 30); assert(!S.marks.blood, 'marks clear after saving');
t.api.route('practice-sheetdone-blood'); assert(/You missed 2 of 30/.test(t.page()), 'result counts the misses');
t.win.location.hash = '#practice-sheet-blood'; t.click('toggle', 'blood.row.13'); t.click('save');
t.api.route('practice-sheetdone-blood');
assert(/Fixed since your last check:<\/b> Row 8/.test(t.page()) && /Missed again:<\/b> Row 13/.test(t.page()), 'result shows fixed and repeated rows');
assert(/missed 2×/.test(t.api.homeHTML()) && /1 row to fix/.test(t.api.homeHTML()) && !/Row 8:/.test(t.api.homeHTML()), 'home lists only the open misses');
t.win.location.hash = '#practice-sheet-blood'; t.click('save');
assert(!/to fix/.test(t.api.homeHTML()), 'a clean check clears the list');

// Saved data survives reload and bad data is dropped.
const r2 = run({ v: 1, marks: { blood: { missed: ['blood.row.2', 'bogus'], at: 'x' }, zzz: { missed: ['blood.row.1'] } }, attempts: [{ station: 'blood', at: '2026-12-01T00:00:00Z', total: 30, missed: ['blood.row.5', 'nope'] }, { station: 'blood', at: 'bad', total: 30, missed: [] }, null], hideWhy: 'yes' });
assert.deepEqual(clone(r2.api.state()).marks, { blood: { missed: ['blood.row.2'], at: 'x' } }, 'unknown rows and stations dropped from marks');
assert.equal(clone(r2.api.state()).attempts.length, 1); assert.deepEqual(clone(r2.api.state()).attempts[0].missed, ['blood.row.5']); assert.equal(clone(r2.api.state()).hideWhy, false);
assert.equal(clone(run("not json").api.state()).attempts.length, 0, 'corrupt storage starts fresh');

// The page loads the sheet text and module before the router, and the practice page uses them.
const html = fs.readFileSync(path.join(ROOT, 'Lab Check-offs.html'), 'utf8'), at = f => html.indexOf(f);
assert(at('data/checkoff-sheet.js?v=') > 0 && at('lab-sheet.js?v=') > at('data/checkoff-sheet.js') && at('lab-sheet.js?v=') < at('src="lab-practice.js'), 'page loads the sheet before lab-practice.js');
const lp = fs.readFileSync(path.join(ROOT, 'lab-practice.js'), 'utf8');
assert(/sheetCheck\.route\(hash\)/.test(lp) && /sheetCheck\.homeHTML\(\)/.test(lp) && /sheetCheck\.sheetLink\(st\.id\)/.test(lp), 'practice page routes, lists misses and links each sheet');
assert(/^clin-/.test(require('vm').runInNewContext(fs.readFileSync(path.join(ROOT, 'lab-sheet.js'), 'utf8') + ';window.LabSheet.KEY', { window: {} })), 'saved under the clin- prefix so progress export includes it');
console.log('check-off sheets ok: ' + D.stations.filter(s => s.requirements.length).length + ' sheets, ' + numbered + ' numbered rows + ' + (source.length - numbered) + ' objectives, nothing added');
