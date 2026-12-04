#!/usr/bin/env node
// Equipment parts guide and demonstration videos: every check-off station has both, every diagram's numbered
// markers match its parts list one-to-one, and video ids are well-formed YouTube ids.
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const ROOT = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const EQ = require('../data/checkoff-equipment.js'), D = require('../data/nrs114-skills.js');
let diagrams = 0, videos = 0, parts = 0;
for (const st of D.stations) {
  const e = EQ.stations[st.id]; assert(e, st.id + ' has no equipment/video entry');
  assert(e.diagrams.length, st.id + ' needs at least one equipment diagram');
  assert(e.videos.length, st.id + ' needs at least one demonstration video');
  for (const v of e.videos) { assert(/^[A-Za-z0-9_-]{11}$/.test(v.id), 'Bad video id ' + v.id); assert(v.title && v.channel && /^\d+:\d\d$/.test(v.length), 'Video ' + v.id + ' needs title, channel and length'); videos++; }
  for (const k of e.diagrams) assert(EQ.diagrams[k], st.id + ' uses unknown diagram ' + k);
}
for (const [k, d] of Object.entries(EQ.diagrams)) {
  diagrams++;
  const nums = [...d.svg.matchAll(/class="eq-num">.*?<text[^>]*>(\d+)<\/text>/g)].map(m => +m[1]).sort((a, b) => a - b);
  assert.deepEqual(nums, d.parts.map((_, i) => i + 1), k + ': numbered markers must be 1..' + d.parts.length + ' to match the parts list');
  assert(/aria-label="[^"]{30,}"/.test(d.svg), k + ' needs a descriptive aria-label');
  for (const p of d.parts) { assert(p.length === 3 && p.every(x => x && x.length > 3), k + ': each part needs name, look and purpose'); parts++; }
}
const page = read('Lab Check-offs.html');
assert(page.includes('data/checkoff-equipment.js') && page.indexOf('data/checkoff-equipment.js') < page.indexOf('lab-practice.js'), 'Lab Check-offs loads the equipment data before lab-practice.js');
assert(read('lab-practice.js').includes('youtube-nocookie.com/embed/'), 'Videos play through the privacy-enhanced embed');
console.log('✓ Check-off equipment: ' + diagrams + ' diagrams / ' + parts + ' labeled parts, ' + videos + ' station videos; markers match lists.');
