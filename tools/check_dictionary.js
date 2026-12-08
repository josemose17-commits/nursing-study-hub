// Checks the full-breakdown dictionary (tools/dict-src) and that its words reach the pages.
// Run: node tools/check_dictionary.js
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const root = path.join(__dirname, '..'), read = p => fs.readFileSync(path.join(root, p), 'utf8');
const { load } = require('./dict-src/index.js');
const { entries, splits } = load();

// Everyday words that must never open a dictionary entry (see tools/everyday-words.js).
const COMMON = require('./everyday-words.js');

const seen = new Map(), problems = [];
const RESPELL = /^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*(?: [A-Za-z0-9]+(?:-[A-Za-z0-9]+)*)*$/;
for (const e of entries) {
  const where = e.file + ' → ' + e.key;
  const names = [{ name: e.term, full: e.full }].concat(e.aliases);
  for (const { name } of names) {
    const k = name.toLowerCase();
    if (!name || name !== name.trim()) problems.push('Empty or padded name: ' + where);
    if (COMMON.has(k) && !/[A-Z].*[A-Z]/.test(name)) problems.push('Everyday word used as a dictionary name (would mislabel ordinary sentences): "' + name + '" in ' + where);
    if (seen.has(k)) problems.push('"' + name + '" is defined twice: ' + seen.get(k) + ' and ' + where);
    seen.set(k, where);
  }
  if (e.extra.length) problems.push('Too many " | " columns (5 expected): ' + where);
  if (!e.m || e.m.length < 30) problems.push('Meaning missing or too short (30+ characters): ' + where);
  for (const [field, label] of [['s', 'how it shows up'], ['n', 'what the nurse does'], ['x', 'don’t mix it up with']])
    if (!e[field] || e[field].length < 15 || /^[—-]+$/.test(e[field])) problems.push('Breakdown part "' + label + '" missing: ' + where);
  if (e.re && !RESPELL.test(e.re)) problems.push('Respelling should be syllables joined by hyphens (CAPITALS = stress): ' + where + ' → ' + e.re);
  if (e.re && /[a-z]/.test(e.re) && !/[A-Z]{2,}|\b[A-Z]\b/.test(e.re) && e.re.split(/[- ]/).length > 1) problems.push('Respelling needs a stressed (CAPITAL) syllable: ' + where);
  for (const f of ['m', 's', 'n', 'x']) if (/<|>|\bundefined\b/.test(e[f] || '')) problems.push('Markup or "undefined" in text: ' + where);
}
assert.deepEqual(problems, [], '\n' + problems.join('\n'));

// The built files carry every entry, its breakdown, and its other forms.
const c = { window: {} };
for (const p of ['data/words.js', 'data/word-parts.js', 'word-parts.js']) vm.runInNewContext(read(p), c);
const D = c.window.E2_WORDS.def, add = new Map(c.window.E2_WORDS.add.map(a => [a[0].toLowerCase(), a])), T = c.window.WORD_PARTS_DATA.terms;
const sayList = read('say.js');
for (const e of entries) {
  const k = e.term.toLowerCase(), d = D[k];
  assert(d && d.def === e.m && d.s === e.s && d.n === e.n && d.x === e.x, 'data/words.js is out of date for "' + e.term + '" — run node tools/build_words.js');
  assert(add.has(k) || sayList.includes("'" + e.term + '|'), 'Not tappable: ' + e.term);
  for (const a of e.aliases) { const ak = a.name.toLowerCase(); assert(D[ak] && (D[ak].see === k || D[ak].def), 'Other form "' + a.name + '" does not open ' + e.term); assert(add.has(ak) || sayList.includes("'" + a.name + '|'), 'Other form not tappable: ' + a.name); }
  assert(T[k], 'data/word-parts.js is out of date for "' + e.term + '" — run node tools/build_word_parts.js');
}
for (const [term, list] of Object.entries(splits)) assert.equal(T[term] && T[term].pieces.map(p => p.text).join(''), term, 'Split not built: ' + term);

// say.js shows the whole breakdown, and the panels and the Words sheet exist.
for (const s of ['What it means', 'How it shows up', 'Why it matters · what the nurse does', 'Don’t mix it up with', 'Words on this card', 'Words explained', 'Look up any word', 'On screen now', 'Whole page', 'Highlight words to tap'])
  assert(sayList.includes(s), 'say.js is missing: ' + s);
// Every study page loads say.js.
for (const page of ['Exam 5 Study.html', 'Exam 5 Learn.html', 'Exam 5 Map.html', 'Final Study.html', 'Exam 4 Class Review.html', 'Lab Check-offs.html'])
  assert(/<script src="say\.js\?v=\d+"><\/script>/.test(read(page)), page + ' does not load say.js');

const filesN = new Set(entries.map(e => e.file)).size, aliasN = entries.reduce((n, e) => n + e.aliases.length, 0);
console.log(entries.length + ' dictionary entries in ' + filesN + ' files (+' + aliasN + ' other forms), ' + Object.keys(splits).length + ' word-part splits; every entry has a meaning, how it shows up, what the nurse does and look-alikes.');
