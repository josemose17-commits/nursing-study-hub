#!/usr/bin/env node
// Checks the Exam 5 material (data/mh5/exam5-material.js: Ch 12, Ch 18 and the six HESI cases): notes are complete
// and keep the trap and "when sources disagree" cards, every question is well-formed with a specific reason for each
// option and no length giveaway, every question names a real Exam 5 concept, the topic groups say which ones the
// material covers, and Exam 5 Study, Final Study and Exam 5 Map load and merge it before the concept layer.
// Run: node tools/check_exam5_material.js
const assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const M = require('../data/mh5/exam5-material.js'), D = require('../data/e5-diagnostic.js');
assert.deepEqual(M.topics.map(t => t.id), ['e5m-schizo', 'e5m-eating', 'e5m-hesi']);
M.topics.forEach(t => {
  assert(t.lead && t.short && t.terms.length >= 5 && t.cards.length >= 5 && t.recall.length >= 8, t.id + ' complete');
  assert(t.cards.some(c => /^Traps/.test(c.h)), t.id + ' keeps the trap table');
  assert(t.cards.some(c => /sources disagree/.test(c.h)), t.id + ' keeps the conflict register');
  t.terms.forEach(x => assert(x.t && x.see && x.why && x.means, t.id + ' term ' + x.t));
});
const links = { 't-e5m-schizo': 13, 't-e5m-eating': 14, 't-e5m-hesi': 12 }, concepts = new Set(D.concepts.map(c => c.id));
const ids = M.qs.map(q => q.id); assert.equal(new Set(ids).size, ids.length, 'unique ids');
assert(M.qs.length >= 90, 'about 100 questions from the material (' + M.qs.length + ')');
M.qs.forEach(q => {
  assert(q.id.startsWith('q5-mat-') && links[q.link] === q.wk, q.id + ' link and week');
  assert(concepts.has(q.c5) && D.conceptFor(q) === q.c5, q.id + ' maps to concept ' + q.c5);
  assert.equal(new Set(q.opts).size, q.opts.length, q.id + ' distinct options');
  assert.equal(q.optionWhy.length, q.opts.length, q.id + ' reason per option');
  q.optionWhy.forEach((w, i) => assert(w.length > 15, q.id + ' option ' + i + ' needs a specific reason'));
  const keys = Array.isArray(q.a) ? q.a : [q.a]; assert(keys.every(k => Number.isInteger(k) && k >= 0 && k < q.opts.length), q.id + ' key');
  assert(q.why && q.why.length > 30 && q.stem.length > 20, q.id + ' stem and explanation');
});
const single = M.qs.filter(q => !Array.isArray(q.a));
const longest = single.filter(q => { const l = q.opts.map(o => o.length); return l[q.a] > Math.max(...l.filter((_, i) => i !== q.a)); }).length;
assert(longest / single.length <= 0.35, `correct answer longest in ${Math.round(longest / single.length * 100)}% (max 35%)`);
assert.equal(new Set(single.map(q => q.a)).size, 4, 'answer positions vary');
// Weighted toward the material's two chapters, and every new concept is tested.
const per = {}; M.qs.forEach(q => { const g = D.concepts.find(c => c.id === q.c5).chapter; per[g] = (per[g] || 0) + 1; });
assert(per.psy >= 30 && per.eat >= 25 && per.anx >= 8 && per.mood >= 8 && per.sui >= 5, 'weighted toward Ch 12 and Ch 18 ' + JSON.stringify(per));
['psychosis-care', 'feeding-disorders', 'relationship'].forEach(c => assert(M.qs.filter(q => q.c5 === c).length >= 2, c + ' has questions'));
// Concept notes point at real material cards.
D.concepts.forEach(c => c.sections.filter(s => /^e5m-/.test(s[0])).forEach(s => {
  const t = M.topics.find(x => x.id === s[0]); assert(t, c.id + ' notes topic ' + s[0]);
  s[1].forEach(i => assert(t.cards[i], c.id + ' card ' + i + ' of ' + s[0]));
}));
assert(['schizo', 'antipsychotic-safety', 'anorexia', 'bulimia', 'ocd', 'mdd', 'suicide'].every(id => D.concepts.find(c => c.id === id).sections.some(s => /^e5m-/.test(s[0]))), 'covered concepts link the material notes');
// Topic groups: material groups first, the rest labelled as outside it.
assert.deepEqual(D.groupIds.slice(0, 5), ['psy', 'eat', 'anx', 'mood', 'sui'], 'material groups listed first');
D.groups.forEach(([id, name]) => assert(/in your Exam 5 material/.test(name), id + ' says whether the material covers it'));
D.groupIds.slice(5).forEach(id => assert(/not in your Exam 5 material/.test(D.groupName(id)), id + ' is marked outside the material'));
// Pages: load the file after week12.js and merge it before the concept layer.
for (const page of ['Exam 5 Study.html', 'Final Study.html', 'Exam 5 Map.html']) {
  const html = read(page), at = f => html.indexOf(f);
  assert(at('data/mh5/exam5-material.js?v=') > at('data/mh5/week12.js'), page + ' loads the material after week 12');
  assert(/W\.MH_TOPICS = M\.topics\.concat\(L\.topics/.test(html) && /W\.MH_Q = A\.qs\.concat\(L\.qs, M\.qs/.test(html) && /window\.MH_E5M\);/.test(html), page + ' merges the material');
  if (at('data/e5-diagnostic.js') > 0) assert(at('data/mh5/exam5-material.js') < at('data/e5-diagnostic.js'), page + ': concepts load after the merge');
}
console.log(`✓ Exam 5 material: ${M.topics.length} note topics, ${M.qs.length} questions (psychosis ${per.psy}, eating ${per.eat}, anxiety/OCD/communication ${per.anx}, depression ${per.mood}, suicide ${per.sui}); correct longest ${Math.round(longest / single.length * 100)}%`);
