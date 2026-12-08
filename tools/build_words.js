// Builds data/words.js: one entry per word say.js can speak — its full name (for abbreviations), a plain-English
// meaning, and a drug-card link for drugs. Sources: tools/words-src.js, data/glossary.js, data/drugs-*.js, data/e3/drugs-*.js (the final's too) and the
// pronunciation list in say.js. Run: node tools/build_words.js
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..');
global.window = {};
require(path.join(R, 'data/glossary.js'));
require(path.join(R, 'data/e3/glossary.js'));
['cardio', 'resp', 'heme'].forEach(f => require(path.join(R, 'data/drugs-' + f + '.js')));
const E2_DRUGS = window.DRUG_DATA.drugs;
// Exam 3's drug cards load into the same global, so read them on their own.
window.DRUG_DATA = { classes: [], drugs: [] };
['gi', 'endo'].forEach(f => require(path.join(R, 'data/e3/drugs-' + f + '.js')));
const E3_DRUGS = window.DRUG_DATA.drugs.slice();
// The final's cards (chapters 50–52) are on the Exam 3 drug page too.
require(path.join(R, 'data/e3/drugs-final.js'));
const FIN_DRUGS = window.DRUG_DATA.drugs.slice(E3_DRUGS.length);
const { ABBR, DEFS, LIKE3 } = require('./words-src.js');
const sayAll = fs.readFileSync(path.join(R, 'say.js'), 'utf8');
const say = sayAll.slice(sayAll.indexOf('var WORDS = ['), sayAll.indexOf('];', sayAll.indexOf('var WORDS = [')));
const SAY = [...say.matchAll(/'([^'|]+)\|([^'|]+)(?:\|([^']+))?'/g)].map(m => ({ term: m[1], re: m[2], say: m[3] || '' }));
const have = new Set(SAY.map(s => s.term.toLowerCase()));
const def = {}, add = [];
// orig keeps each word's written form (TIPS, cART, Barrett esophagus) so it can be matched the way it is written.
const orig = {};
const put = (t, v) => { const k = t.toLowerCase(); if (!orig[k] || (!/[A-Z]/.test(orig[k]) && /[A-Z]/.test(t))) orig[k] = t; def[k] = Object.assign({}, def[k] || {}, Object.fromEntries(Object.entries(v).filter(([, x]) => x))); };

// Glossary: each name in an entry's heading ("Afterload / preload", "ANC") gets that entry's meaning.
window.GLOSSARY.forEach(([head, , meaning]) => {
  head.split(/\s*\/\s*/).forEach(part => {
    const m = part.match(/^([^(]+?)\s*(?:\(([^)]*)\))?$/); if (!m) return;
    [m[1], m[2]].filter(Boolean).forEach(name => put(name.trim(), { def: meaning }));
  });
});
// Drugs: generic and brand names → class, what it does, what it's for, and its card (drug = Exam 2's card,
// drug3 = Exam 3's; say.js opens the current exam's card when a drug has both).
const clean = s => String(s || '').replace(/\s+/g, ' ').trim();
const drugNames = (d, fn) => [d.n, d.g].concat(String(d.b || '').split(/[,;]/)).forEach((nm, i) => {
  nm = clean(String(nm || '').replace(/\(.*?\)/g, '').replace(/^with \w+:\s*/, '')); if (!nm) return;
  nm.split(/\s*\/\s*|;\s*/).forEach(x => {
    if (x.length <= 2) return;
    const full = i >= 2 ? 'Brand name of ' + d.n.replace(/\s*\(.*?\)/g, '').toLowerCase() : '';
    // Also the single word a nurse would say: "lispro" for insulin lispro, "fluorouracil" for fluorouracil with
    // leucovorin, "docusate" for docusate sodium.
    const short = [x.replace(/^insulin\s+(?=\S+$)/i, ''), x.split(/\s+(?:with|\+)\s+/)[0], x.replace(/\s+(sodium|potassium|calcium|hydrochloride)$/i, '')];
    [x].concat(short.filter(y => y !== x && y.length > 2)).forEach(y => fn(y, full));
  });
});
E2_DRUGS.forEach(d => {
  const meaning = clean(d.c) + '. ' + clean(d.plain) + ' Used for: ' + clean(d.ind);
  drugNames(d, (x, full) => put(x, { def: meaning, drug: d.id, full }));
});
E3_DRUGS.forEach(d => {
  const meaning = clean(d.c) + '. ' + clean(d.plain) + ' Used for: ' + clean(d.ind);
  drugNames(d, (x, full) => { const k = x.toLowerCase(); put(x, def[k] && def[k].drug ? { drug3: d.id } : { def: meaning, drug3: d.id, full }); });
});
// The final's cards only take names no Exam 3 card has, so propranolol stays the thyroid card, not the one for varices.
FIN_DRUGS.forEach(d => {
  const meaning = clean(d.c) + '. ' + clean(d.plain) + ' Used for: ' + clean(d.ind);
  drugNames(d, (x, full) => { const k = x.toLowerCase(); if (def[k] && def[k].drug3) return; put(x, def[k] && def[k].drug ? { drug3: d.id } : { def: meaning, drug3: d.id, full }); });
});
// Abbreviations: full name and meaning; new ones also join the pronunciation list.
ABBR.forEach(line => {
  const [t, full, meaning, re] = line.split('|');
  put(t, { full, def: meaning });
  if (!have.has(t.toLowerCase())) {
    const letters = t.replace(/₂/g, '2').replace(/₁/g, '1').replace(/₃/g, '3');
    add.push([t, re || letters.split('').filter(c => /[A-Za-z0-9]/.test(c)).join('-').toUpperCase(), (re ? re.replace(/-/g, ' ').toLowerCase() : letters.split('').filter(c => /[A-Za-z0-9]/.test(c)).join(' ').toUpperCase()) + ', ' + full]);
  }
});
// The full name already written into say.js for its abbreviations.
SAY.forEach(s => { if (s.say.indexOf(', ') > 0) put(s.term, { full: s.say.split(', ').slice(1).join(', ') }); });
Object.entries(DEFS).forEach(([t, d]) => put(t, { def: d }));
// Exam 3 drugs the notes name without a card of their own open the card of the drug they work like.
Object.entries(LIKE3).forEach(([t, id]) => put(t, { drug3: id }));
// The full-breakdown dictionary (tools/dict-src): meaning, how it shows up, what the nurse does and look-alikes.
// Its entries are written to be complete, so they replace a shorter meaning from the sources above.
const DICT = require('./dict-src/index.js').load();
const inAdd = new Set(add.map(a => a[0].toLowerCase()));
const letters = t => t.replace(/₂/g, '2').replace(/₁/g, '1').replace(/₃/g, '3').split('').filter(c => /[A-Za-z0-9]/.test(c));
DICT.entries.forEach(d => {
  const k = d.term.toLowerCase();
  put(d.term, { def: d.m, full: d.full, s: d.s, n: d.n, x: d.x });
  const abbr = /[A-Z].*[A-Z]/.test(d.term) && !/\s/.test(d.term);
  const re = d.re || (abbr ? letters(d.term).join('-').toUpperCase() : '');
  const sayIt = abbr ? (d.re ? d.re.replace(/-/g, ' ').toLowerCase() : letters(d.term).join(' ').toUpperCase()) + (d.full ? ', ' + d.full : '') : d.term.toLowerCase();
  if (!have.has(k) && !inAdd.has(k)) { add.push([d.term, re, sayIt]); inAdd.add(k); }
  d.aliases.forEach(({ name: a, full: afull }) => {
    const ak = a.toLowerCase(), aAbbr = /[A-Z].*[A-Z]/.test(a) && !/\s/.test(a);
    // The entry's meaning is written to cover every one of its names, so it replaces an older one-line meaning
    // (diaphoresis, Narcan) — but a link to a drug card is kept.
    const old = def[ak] || {};
    if (!old.s) def[ak] = Object.assign({ see: k }, afull ? { full: afull } : {}, old.drug ? { drug: old.drug } : {}, old.drug3 ? { drug3: old.drug3 } : {});
    if (!have.has(ak) && !inAdd.has(ak)) { add.push(aAbbr ? [a, letters(a).join('-').toUpperCase(), letters(a).join(' ').toUpperCase() + (afull ? ', ' + afull : '')] : [a, '', ak]); inAdd.add(ak); }
  });
  // Erb’s point / Erb's point: pages use both apostrophes, so each name gets its twin.
  [d.term].concat(d.aliases.map(x => x.name)).forEach(a => {
    if (!/['’]/.test(a)) return;
    const tw = a.indexOf('’') >= 0 ? a.replace(/’/g, "'") : a.replace(/'/g, '’'), tk = tw.toLowerCase();
    if (def[tk] || have.has(tk) || inAdd.has(tk)) return;
    const twinOf = add.find(x => x[0].toLowerCase() === a.toLowerCase());
    def[tk] = { see: k }; add.push([tw, twinOf ? twinOf[1] : '', tk]); inAdd.add(tk);
  });
});
// Every other word that has a meaning can be tapped too, except everyday words whose ordinary use would show the wrong
// meaning (tools/everyday-words.js: shift, pacing, "amyloid plaques"…) and heading fragments that never appear in a
// sentence ("airborne vs droplet precautions", "abg: pao₂"). Abbreviations are matched only in capitals.
const EVERYDAY = require('./everyday-words.js');
const tappable = new Set([...have, ...inAdd]);
Object.keys(def).sort().forEach(k => {
  const d = def[k]; if (!(d.def || d.full) || d.see || tappable.has(k)) return;
  if (k.length < 2 || !/^[a-z0-9][a-z0-9 .'’\-–]*[a-z0-9]$/.test(k) || / vs /.test(k) || /^(a|an|on|with|i) /.test(k)) return;
  // Plurals are already matched by their singular (but "hives" is not "HIV" plus -es).
  if ([k.replace(/s$/, ''), k.replace(/es$/, '')].some(x => x !== k && tappable.has(x) && !/[A-Z].*[A-Z]/.test(orig[x] || x))) return;
  const o = orig[k] || k, abbr = /[A-Z].*[A-Z]/.test(o) && !/\s/.test(o);
  if (!abbr && (EVERYDAY.has(k) || k.length <= 3)) return;
  add.push(abbr ? [o, letters(o).join('-').toUpperCase(), letters(o).join(' ').toUpperCase() + (d.full ? ', ' + d.full : '')] : [o, '', k]);
  tappable.add(k);
  // Crohn’s / Crohn's: pages use both apostrophes.
  const twin = k.indexOf('’') >= 0 ? k.replace(/’/g, "'") : k.indexOf("'") >= 0 ? k.replace(/'/g, '’') : '';
  if (twin && !def[twin] && !tappable.has(twin)) { def[twin] = { see: k }; add.push([o.replace(/[’']/g, twin.indexOf('’') >= 0 ? '’' : "'"), '', twin]); tappable.add(twin); }
});
// Every spoken word should now have a meaning.
const missing = SAY.map(s => s.term).concat(add.map(a => a[0])).filter(t => { let e = def[t.toLowerCase()] || def[t.toLowerCase().replace(/e?s$/, '')]; if (e && e.see) e = def[e.see]; return !e || !(e.def || e.full); });
const out = '// Generated by tools/build_words.js — edit tools/words-src.js or tools/dict-src/ instead.\n// add: extra words for say.js [term, respelling, what to say] · def: lowercase word → { full, def, s (how it shows up),\n// n (why it matters · what the nurse does), x (don’t confuse with), drug, drug3 } or { see: the main word } for another form\nwindow.E2_WORDS = ' + JSON.stringify({ add, def }) + ';\n';
fs.writeFileSync(path.join(R, 'data/words.js'), out);
console.log('words with meanings:', Object.keys(def).length, '| new abbreviations:', add.length, '| spoken words still without a meaning:', missing.length, missing.slice(0, 40).join(', '));
