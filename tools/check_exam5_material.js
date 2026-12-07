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
// "Only my Exam 5 material" (the page's default): the concept layer keeps just the material questions (the new ones plus
// the older Ch 12 and Ch 18 questions), its five groups and the concepts those questions cover.
const vm = require('vm');
function pageData(source) {
  const ctx = vm.createContext({ window: {} }); ctx.window.window = ctx.window; const load = f => vm.runInContext(read(f), ctx, { filename: f });
  load('data/mh/questions.js'); const a12 = ctx.window.MH_Q.filter(q => q.wk === 12 && ['bipolar', 'mdd', 'suicide', 'nssi', 'anxiety', 'ocd'].includes(q.link.slice(2)));
  delete ctx.window.MH_Q; ['data/mh5/questions.js', 'data/mh5/week12.js', 'data/mh5/exam5-material.js'].forEach(load);
  ctx.window.MH_Q = a12.concat(ctx.window.MH_WK12.qs, ctx.window.MH_E5M.qs, ctx.window.MH_Q);
  if (source) ctx.window.E5_SOURCE = source; load('data/e5-diagnostic.js'); return { D: ctx.window.E5DiagnosticData, qs: ctx.window.MH_Q };
}
const mine = pageData('mine'), every = pageData('all');
const older = mine.qs.filter(q => /^q5-(sz|ap|ea)-\d+$/.test(q.id)).length;
assert.equal(mine.D.source, 'mine'); assert.equal(every.D.source, 'all');
assert.equal(Object.keys(mine.D.legacy).length, M.qs.length + older, 'material only: the new questions plus the older Ch 12/18 ones');
assert(mine.qs.filter(q => mine.D.legacy[q.id]).every(q => mine.D.fromMaterial(q)), 'material only: nothing from outside the material');
assert.equal(mine.D.counts.mine, Object.keys(mine.D.legacy).length); assert.equal(mine.D.counts.all, Object.keys(every.D.legacy).length);
assert.deepEqual(Array.from(mine.D.groupIds), ['psy', 'eat', 'anx', 'mood', 'sui'], 'material only: its five groups');
assert(mine.D.concepts.every(c => Object.values(mine.D.legacy).includes(c.id)), 'material only: every concept shown has questions');
assert(mine.D.concepts.every(c => mine.D.groupIds.includes(c.chapter)), 'material only: every concept is in a shown group');
assert.equal(every.D.groupIds.length, 10, 'Everything keeps all ten groups');
// Switching to "Only my Exam 5 material" after an Everything round: a sure, correct answer to a question that is no
// longer in the bank (but whose concept still is) must not break the scores, or Learn and Test render blank.
const C = require('../e5-diagnostic-core.js'), kept = { id: 'k1', concept: 'mdd', facet: 'mdd' };
const st = C.evidence([{ finishedAt: 1, items: [{ q: { id: 'gone', concept: 'mdd' }, ok: true, confidence: 'sure', at: 1 }, { q: kept, ok: true, confidence: 'sure', at: 2 }] }], [kept], {});
assert.equal(st.mdd.status, 'developing', 'scores survive a question that left the bank');
// Review must plan misses for Exam 5 topics (it once only accepted Exam 4's chapters 3/6/9/34, so it was always empty).
const R5 = require('../e5-review.js'), mq = { id: 'm1', concept: 'mdd', facet: 'mdd', chapter: 'mood', stem: 'A stem long enough here', opts: ['a', 'b', 'c', 'd'], a: 0, why: 'x' };
const planned = R5.plan([mq, Object.assign({}, mq, { id: 'm2' })], { mdd: { events: [{ id: 'm1', facet: 'mdd', ok: false, at: 1 }], seen: ['m1'], missedIds: ['m1'] } }, {}, false, 2);
assert(planned.length >= 1 && planned.every(q => q.chapter === 'mood'), 'Review plans Exam 5 misses');
for (const f of ['e4-review.js', 'e5-review.js', 'ef-review.js']) assert(!/'3','6','9','34'/.test(read(f)), f + ' has no hard-coded Exam 4 chapters');
// Review teaches before it tests: a weak topic opens on what you missed and the Learn content, then a new question.
for (const f of ['e4-diagnostic.js', 'e5-diagnostic.js', 'ef-diagnostic.js']) { const t = read(f);
  assert(/function learnFirst\(/.test(t) && /if\(lc&&!it&&!w\.selected\.length&&!w\.learned\)return learnFirst/.test(t) && /a==='review-learned'/.test(t) && /Step 2 of 2 · Test it/.test(t), f + ' Review: learn first, then test'); }
const study = read('Exam 5 Study.html');
assert(/id="e5-src"/.test(study) && /data-src="mine" aria-pressed="true"/.test(study) && /data-src="all"/.test(study), 'Exam 5 Study has the material / Everything switch');
assert(/W\.E5_SOURCE = v === 'all' \? 'all' : 'mine'/.test(study), 'material only is the default');
assert(study.indexOf("W.E5_SOURCE =") < study.indexOf('data/e5-diagnostic.js'), 'the choice is read before the concept layer');
assert(!/E5_SOURCE/.test(read('Final Study.html')), 'the Final always gets everything');
console.log(`✓ Exam 5 material only: ${mine.D.counts.mine} questions (${M.qs.length} new + ${older} older Ch 12/18), ${mine.D.concepts.length} concepts in 5 groups; Everything: ${mine.D.counts.all}`);
console.log(`✓ Exam 5 material: ${M.topics.length} note topics, ${M.qs.length} questions (psychosis ${per.psy}, eating ${per.eat}, anxiety/OCD/communication ${per.anx}, depression ${per.mood}, suicide ${per.sui}); correct longest ${Math.round(longest / single.length * 100)}%`);
