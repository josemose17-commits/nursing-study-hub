#!/usr/bin/env node
// Per-option reasons (data/option-why.js): every entry belongs to a real test question, has exactly one reason per
// option, and every question in the Exam 4, Exam 5 and Final tests ends up with a specific reason for each option
// (no generic fallback). Loads each page's data scripts the way the browser does.
const assert = require('node:assert/strict'), fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
function pool(page, globalName) {
  const html = read(page), parts = [...html.matchAll(/<script(?: src="([^"?]+)(?:\?v=\d+)?")?>([\s\S]*?)<\/script>/g)].map(m => m[1] ? { src: m[1] } : { code: m[2] });
  const store = {}, ls = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; }, key: () => null, length: 0 };
  const el = () => ({ addEventListener() {}, setAttribute() {}, appendChild() {}, querySelector: () => null, querySelectorAll: () => [], classList: { add() {}, remove() {}, toggle() {} }, style: {}, dataset: {} });
  const win = { localStorage: ls, sessionStorage: ls, addEventListener() {}, location: { hash: '', pathname: '/' + page, search: '' }, navigator: {}, matchMedia: () => ({ matches: false, addEventListener() {} }) };
  win.window = win; win.document = { addEventListener() {}, querySelector: () => null, querySelectorAll: () => [], getElementById: () => null, createElement: el, documentElement: el(), body: el(), readyState: 'loading' };
  const c = vm.createContext(win);
  for (const p of parts) {
    if (p.src && !/^data\//.test(p.src) && !/diagnostic|review/.test(p.src)) continue;
    try { vm.runInContext(p.src ? read(p.src) : p.code, c, { filename: p.src || page }); } catch (e) { /* UI-only code may need a real DOM */ }
  }
  return win;
}
const OW = (() => { const c = vm.createContext({ window: {} }); vm.runInContext(read('data/option-why.js'), c); return c.window.OPTION_WHY; })();
const seen = new Set(), bad = []; let checked = 0;
for (const [page, data] of [['Exam 4 Class Review.html', 'E4DiagnosticData'], ['Exam 5 Study.html', 'E5DiagnosticData'], ['Final Study.html', 'EFDiagnosticData']]) {
  const w = pool(page), D = w[data]; assert(D, page + ': ' + data + ' loaded'); if (w.MH_Q && D.index) D.index(w.MH_Q);
  const qs = (w.MH_Q || []).filter(q => D.legacy[q.id]).concat(D.questions || []);
  assert(qs.length > 50, page + ': test pool found (' + qs.length + ')');
  for (const q of qs) {
    const r = q.opts.map((_, k) => (OW[q.id] && OW[q.id][k]) || (q.optionWhy && q.optionWhy[k]));
    if (!r.every(x => x && String(x).length > 15)) bad.push(page.split(' ')[0] + page.split(' ')[1] + ' ' + q.id + ' ' + JSON.stringify(r.map(x => x ? String(x).length : 0)));
    if (OW[q.id]) { assert.equal(OW[q.id].length, q.opts.length, q.id + ': one reason per option'); seen.add(q.id); }
    checked++;
  }
}
assert.deepEqual(bad, [], 'every option needs its own reason');
const unused = Object.keys(OW).filter(id => !seen.has(id));
assert.deepEqual(unused, [], 'reasons for questions no test uses');
for (const f of ['e4-diagnostic.js', 'e5-diagnostic.js', 'ef-diagnostic.js']) {
  const s = read(f); assert(s.includes('window.OPTION_WHY'), f + ' reads OPTION_WHY'); assert(!s.includes('<summary>Why each option'), f + ': option reasons show without a tap');
}
console.log('✓ Option reasons: ' + Object.keys(OW).length + ' questions filled in; ' + checked + ' test questions have a reason for every option, shown open.');
