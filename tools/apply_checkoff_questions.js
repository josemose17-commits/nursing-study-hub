#!/usr/bin/env node
// Writes the concrete question wording from tools/checkoff_questions_concrete.js into data/nrs114-skills.js.
// Question ids, kinds, option counts and which options are correct must stay the same, so saved progress keeps working.
const fs = require('node:fs'), path = require('node:path');
const ROOT = path.join(__dirname, '..'), FILE = path.join(ROOT, 'data/nrs114-skills.js');
const spec = require('./checkoff_questions_concrete.js'), before = require(FILE);
const sq = s => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
const pair = o => '[' + sq(o[0]) + ', ' + sq(o[1]) + (o.length > 2 ? ', ' + o[2] : '') + ']';
function line(q) {
  if (q[0] === 'Q') return "Q(" + sq(q[1]) + ', ' + sq(q[2]) + ', ' + sq(q[3]) + ', ' + q.slice(4).map(pair).join(', ') + ')';
  if (q[0] === 'M') return "M(" + sq(q[1]) + ', ' + sq(q[2]) + ', ' + sq(q[3]) + ', [' + q.slice(4).map(pair).join(', ') + '])';
  return "O(" + sq(q[1]) + ', ' + sq(q[2]) + ', [' + q[3].map(sq).join(', ') + '], ' + sq(q[4]) + ')';
}
let lines = fs.readFileSync(FILE, 'utf8').split('\n'), station = null, k = 0, changed = 0;
for (let i = 0; i < lines.length; i++) {
  const sid = /^\s+id: '([a-z-]+)',/.exec(lines[i]); if (sid && spec[sid[1]]) { station = sid[1]; k = 0; continue; }
  const m = /^(\s+)([QMO])\('([a-z-]+)'/.exec(lines[i]); if (!m || !station) continue;
  const q = spec[station][k++]; if (!q || q[1] !== m[3] || q[0] !== m[2]) throw Error(station + ': expected ' + m[2] + " '" + m[3] + "' at position " + k);
  const next = m[1] + line(q) + (lines[i].trimEnd().endsWith(',') ? ',' : '');
  if (next !== lines[i]) { lines[i] = next; changed++; }
}
fs.writeFileSync(FILE, lines.join('\n'));
delete require.cache[require.resolve(FILE)];
const after = require(FILE);
for (const st of before.stations) {
  const a = after.stations.find(s => s.id === st.id);
  st.questions.forEach((q, i) => {
    const n = a.questions[i];
    if (n.id !== q.id || n.kind !== q.kind) throw Error('Question ' + q.id + ' changed id/kind');
    if (q.options && (n.options.length !== q.options.length || n.options.some((o, j) => o.correct !== q.options[j].correct))) throw Error(q.id + ': correct answers moved');
    if (q.items && n.items.length !== q.items.length) throw Error(q.id + ': order length changed');
  });
}
console.log('Updated ' + changed + ' question lines; ids, kinds and answer keys unchanged.');
