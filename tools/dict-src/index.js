// The full-breakdown dictionary: every word a nursing student meets on this site, explained.
// Each file in this folder exports { entries } and optionally { parts, splits } (word parts for tools/build_word_parts.js).
//
// entries: { 'Key': 'respelling | meaning | how it shows up / example | why it matters · what the nurse does | don’t confuse with' }
//   Key grammar:  Term[=Full name][/alias/alias…]
//     Term      the word as it is written (capitals matter for abbreviations: 'ASPD', 'GABA').
//     =Full     the spelled-out name of an abbreviation.
//     /alias    other forms that open the same entry (hallucinate/hallucinating, St. John’s wort); an abbreviation
//               alias takes its own full name: 'extrapyramidal symptoms/EPS=extrapyramidal symptoms'.
//   respelling  CAPITALS = stressed syllable (skit-soe-FREE-nee-ah). Leave empty for plain English words;
//               abbreviations are spelled letter by letter when it is empty.
//   meaning     required: what the word means, in plain English.
//   the rest    optional but expected: an example of how it looks in a client or a sentence, what the nurse does
//               with it (safety, assessment, teaching), and the look-alike words it is often mixed up with.
// Run: node tools/build_words.js && node tools/build_word_parts.js && node tools/check_dictionary.js
const fs = require('fs'), path = require('path');
const FIELDS = ['re', 'm', 's', 'n', 'x'];
function load() {
  const files = fs.readdirSync(__dirname).filter(f => f.endsWith('.js') && f !== 'index.js').sort();
  const entries = [], parts = [], splits = {};
  for (const f of files) {
    const mod = require(path.join(__dirname, f));
    for (const [key, val] of Object.entries(mod.entries || {})) {
      const [head, ...aliases] = key.split('/').map(s => s.trim());
      const [term, full = ''] = head.split('=').map(s => s.trim());
      const cols = String(val).split(' | ');
      const e = { file: f, key, term, full, aliases: aliases.filter(Boolean).map(a => { const [name, afull = ''] = a.split('=').map(x => x.trim()); return { name, full: afull }; }) };
      FIELDS.forEach((k, i) => { e[k] = (cols[i] || '').trim(); });
      e.extra = cols.length > FIELDS.length ? cols.slice(FIELDS.length) : [];
      entries.push(e);
    }
    if (mod.parts) parts.push(mod.parts);
    Object.assign(splits, mod.splits || {});
  }
  return { entries, parts, splits };
}
module.exports = { load, FIELDS };
