#!/usr/bin/env node
// Every check-off step has a full breakdown (data/checkoff-why/*.js): what it is, what it's for, how (steps), why it
// comes now, what goes wrong if skipped, why not too early (shown when it is a wrong choice), and common mistakes.
// The Lab Check-offs page loads every file before the step renderer, which shows the breakdown after each answer and
// in the step guide. Run: node tools/check_checkoff_why.js
const assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), clone = x => JSON.parse(JSON.stringify(x));
const D = require('../data/nrs114-checkoff-details').apply(clone(require('../data/nrs114-skills')));
const files = fs.readdirSync(path.join(ROOT, 'data/checkoff-why')).filter(f => f.endsWith('.js')).sort();
assert.deepEqual(files.map(f => f.replace('.js', '')), D.stations.map(s => s.id).sort(), 'one breakdown file per check-off');
files.forEach(f => require('../data/checkoff-why/' + f));
const W = globalThis.CHECKOFF_WHY, ids = D.stations.flatMap(s => s.steps.map(x => x.id));
assert.deepEqual(Object.keys(W).sort(), ids.slice().sort(), 'a breakdown for every step and no stray ids');
for (const id of ids) {
  const b = W[id];
  for (const k of ['what', 'purpose', 'now', 'skip', 'early']) assert(typeof b[k] === 'string' && b[k].length >= 40, id + ' ' + k + ' needs a full explanation');
  assert(Array.isArray(b.how) && b.how.length && b.how.every(x => x.length > 5), id + ' how');
  assert(Array.isArray(b.traps) && b.traps.length, id + ' common mistakes');
}
const html = fs.readFileSync(path.join(ROOT, 'Lab Check-offs.html'), 'utf8'), at = f => html.indexOf(f);
files.forEach(f => assert(at('data/checkoff-why/' + f + '?v=') > 0 && at('data/checkoff-why/' + f) < at('lab-performance.js'), 'page loads ' + f + ' before the renderer'));
const perf = fs.readFileSync(path.join(ROOT, 'lab-performance.js'), 'utf8');
assert(/breakdownHTML\(station, step\) \+ optionsHTML/.test(perf), 'the answer screen shows the breakdown');
assert(/Why not now:/.test(perf) && /function whyNot/.test(perf), 'every wrong choice says why not now');
assert(/breakdownHTML\(st, step\)/.test(perf), 'the step guide shows the breakdown');
console.log('✓ check-off breakdowns: ' + ids.length + ' steps in ' + files.length + ' check-offs, each with what / for / how / why now / if skipped / why not yet');
