/* Visual check-off steps: an action icon for every step, and the equipment drawing with the parts that step uses lit up.
   Icons are simple 24×24 line drawings. Step data: data/checkoff-step-visuals.js; drawings: data/checkoff-equipment.js. */
(function (root) {
  'use strict';
  const P = (d) => d; // readability only
  // id: [label, tone, svg body]. Tone "safe" marks stop rules and identity checks.
  const ICONS = {
    order: ['Check the order', '', P('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3v2h6V3M8.5 13l2.5 2.5L16 10"/>')],
    book: ['Look it up', '', P('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7M8 10h5"/>')],
    time: ['Time it', '', P('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>')],
    calc: ['Calculate', '', P('<rect x="5" y="2" width="14" height="20" rx="2"/><rect x="8" y="5" width="8" height="4"/><path d="M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01"/>')],
    med: ['Prepare the medication', '', P('<rect x="3" y="9" width="14" height="6" rx="1"/><path d="M17 12h4M3 12H1M7 9v6M11 9v6M14 9v6"/>')],
    measure: ['Measure the dose', '', P('<path d="M6 4h12l-2 16H8zM7 9h4M7.5 13h3M8 17h2"/>')],
    id: ['Identify the patient', 'safe', P('<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2.5"/><path d="M4.5 16.5c.8-1.8 2-2.5 3.5-2.5s2.7.7 3.5 2.5M14 10h5M14 14h4"/>')],
    band: ['Check allergies', 'safe', P('<path d="M3 9h18v6H3z"/><path d="M9 9v6M7 12h0M12 12h6"/><path d="M5 9V7M19 9V7"/>')],
    talk: ['Explain / ask', '', P('<path d="M4 4h16v11H9l-5 4z"/><path d="M8 8.5h8M8 11.5h5"/>')],
    hands: ['Clean hands / gloves', '', P('<path d="M7 11V5a1.5 1.5 0 0 1 3 0v5M10 10V4a1.5 1.5 0 0 1 3 0v6M13 10V5a1.5 1.5 0 0 1 3 0v6M16 11V8a1.5 1.5 0 0 1 3 0v6c0 4-3 7-7 7s-6-2-7.5-5L3 13a1.5 1.5 0 0 1 2.5-1.5L7 13"/>')],
    look: ['Look and assess', '', P('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>')],
    vitals: ['Vital signs', '', P('<path d="M20.5 5.5a5 5 0 0 0-7.6.6L12 7.3l-.9-1.2a5 5 0 0 0-7.6-.6 5 5 0 0 0 0 7L12 21l8.5-8.5a5 5 0 0 0 0-7z"/><path d="M5 12h3l2-3 3 5 2-2h4"/>')],
    clean: ['Clean / scrub', '', P('<path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8zM5 15l.6 1.4L7 17l-1.4.6L5 19l-.6-1.4L3 17l1.4-.6z"/>')],
    flush: ['Flush / prime', '', P('<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9 14a3 3 0 0 0 3 3"/>')],
    connect: ['Connect', '', P('<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/>')],
    insert: ['Insert / put in', '', P('<path d="M12 3v14M6 11l6 6 6-6M4 21h16"/>')],
    withdraw: ['Remove / withdraw', '', P('<path d="M12 21V7M6 13l6-6 6 6M4 3h16"/>')],
    clamp: ['Clamps', '', P('<path d="M12 2v20"/><rect x="6" y="8" width="12" height="8" rx="2"/><path d="M9 12h6"/>')],
    pump: ['Program the pump', '', P('<rect x="4" y="3" width="16" height="18" rx="2"/><rect x="7" y="6" width="10" height="5" rx="1"/><path d="M8 15h.01M12 15h.01M16 15h.01M8 18h.01M12 18h.01M16 18h.01"/>')],
    gauge: ['Set the suction', '', P('<path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4-5M3 17h18"/>')],
    air: ['Oxygen / breathing', '', P('<path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h8"/>')],
    stop: ['Stop rule', 'safe', P('<path d="M8 2h8l6 6v8l-6 6H8l-6-6V8z"/><path d="M12 7v6M12 16.5v.5"/>')],
    call: ['Call / notify', 'safe', P('<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>')],
    trash: ['Dispose', '', P('<path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7"/>')],
    doc: ['Document', '', P('<path d="M6 2h9l4 4v16H6zM15 2v4h4"/><path d="M9 11h7M9 14h7M9 17h4"/>')],
    sign: ['Sign / label', '', P('<path d="M3 21h18M5 17l10-10 3 3-10 10H5z"/><path d="M13 9l3 3"/>')],
    bed: ['Position the patient', '', P('<path d="M3 7v13M3 16h18v4M21 16v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="12" r="2"/>')],
    blood: ['Blood product', 'safe', P('<rect x="6" y="3" width="12" height="14" rx="3"/><path d="M12 17v4M9 7h6M12 9.5s2 2.2 2 3.5a2 2 0 0 1-4 0c0-1.3 2-3.5 2-3.5z"/>')],
    two: ['Two-person check', 'safe', P('<circle cx="8" cy="8" r="3"/><circle cx="17" cy="8" r="3"/><path d="M2 20c0-3.5 2.7-6 6-6s6 2.5 6 6M13 14.5c1-.4 2.6-.5 4-.5 3.3 0 5 2.5 5 6"/>')],
    specimen: ['Collect a specimen', '', P('<path d="M9 2h6M10 2v15a2 2 0 0 0 4 0V2M10 11h4"/>')],
    tray: ['Set up the field', '', P('<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 12h18M12 6v12"/>')],
    gather: ['Gather supplies', '', P('<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>')],
    ruler: ['Depth / marks', '', P('<rect x="2" y="8" width="20" height="8" rx="1"/><path d="M6 8v3M10 8v4M14 8v3M18 8v4"/>')],
    feed: ['Pause the feeding', '', P('<circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/>')],
    lock: ['Keep it secure', 'safe', P('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4M12 15v2"/>')],
    dress: ['Dressing', '', P('<rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-30 12 12)"/><path d="M10 11h.01M14 11h.01M10 13.5h.01M14 13.5h.01"/>')],
    step: ['Do this step', '', P('<circle cx="12" cy="12" r="9"/><path d="M10 8l4 4-4 4"/>')],
    viva: ['Explain it to the evaluator', '', P('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.5v.7M12 17h.01"/>')]
  };
  // Best-guess icon for step text that has no hand-made entry (the Daily run's shorter skill guides).
  const GUESS = [
    [/\b(stop (the|it|immediately)|mismatch|never|do not (give|start|flush|crush|use|restart|leave))\b/i, 'stop'], [/\b(notify|call|report to)\b/i, 'call'], [/\bconsent|sign\b/i, 'sign'],
    [/\b(identif|two identifiers|wristband|name and date)/i, 'id'], [/\ballerg/i, 'band'], [/\b(hand hygiene|hands?\b|wash|glove|ppe|gown|mask|soap|lather|faucet|towel|sanitiz|sleeve|jewel)/i, 'hands'],
    [/\b(order|mar\b|verify the|rights)/i, 'order'], [/\b(vital|blood pressure|pulse|temperature|spo|auscultat|heart|lung)/i, 'vitals'],
    [/\b(explain|teach|ask|tell|instruct)/i, 'talk'], [/\b(document|record|chart)/i, 'doc'], [/\b(dispose|discard|sharps|trash)/i, 'trash'],
    [/\b(position|fowler|bed|turn)/i, 'bed'], [/\b(flush|prime|rinse|saline)/i, 'flush'], [/\b(scrub|clean|alcohol|disinfect)/i, 'clean'],
    [/\b(clamp)/i, 'clamp'], [/\b(pump|program|rate)/i, 'pump'], [/\b(suction)/i, 'gauge'], [/\b(oxygen|breath|airway)/i, 'air'],
    [/\b(minutes?|seconds?|timer|wait)\b/i, 'time'], [/\binsert/i, 'insert'], [/\b(calculat|dose|draw up|mL)\b/i, 'calc'], [/\b(connect|attach|spike)/i, 'connect'],
    [/\b(remove|withdraw|take off|doff)/i, 'withdraw'], [/\b(blood|transfus)/i, 'blood'], [/\b(specimen|sample|culture)/i, 'specimen'],
    [/\b(sterile field|tray|open the)/i, 'tray'], [/\b(gather|supplies|equipment)/i, 'gather'], [/\b(assess|inspect|check|observe|monitor|look)/i, 'look'],
    [/\b(medication|drug|tablet|pill|crush|syringe|inject)/i, 'med']
  ];
  const EQ = () => root.CHECKOFF_EQUIPMENT || { diagrams: {} };
  const SV = () => root.CHECKOFF_STEP_VISUALS || {};
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const keyOf = step => String(step.id).replace(':detail-', ':');
  function entry(step) { const e = SV()[keyOf(step)]; return e ? { icon: e[0], diagram: e[1] || '', parts: e.slice(2) } : { icon: guess(step.title + ' ' + (step.action || '')), diagram: '', parts: [] }; }
  function guess(text) { const hit = GUESS.find(g => g[0].test(String(text))); return hit ? hit[1] : 'step'; }
  function iconSVG(id, cls) { const ic = ICONS[id] || ICONS.look; return '<svg class="' + (cls || 'lv-svg') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ic[2] + '</svg>'; }
  function label(id) { return (ICONS[id] || ICONS.look)[0]; }
  // Small icon for a choice button or a list row.
  function chip(id) { return '<span class="lv-chip' + ((ICONS[id] || [])[1] === 'safe' ? ' lv-safe' : '') + '" title="' + esc(label(id)) + '">' + iconSVG(id) + '</span>'; }
  function stepChip(step) { return chip(entry(step).icon); }
  function chipForText(text) { return chip(guess(text)); }
  // Light up some numbered markers on a drawing and fade the rest. mode "tap" turns every marker into a tap target.
  function drawing(key, hot, mode, wrong) {
    const d = EQ().diagrams[key]; if (!d) return '';
    hot = hot || [];
    let s = d.svg.replace(/<g class="eq-num"><circle cx="([\d.]+)" cy="([\d.]+)" r="10"\/><text([^>]*)>(\d+)<\/text><\/g>/g, (m, x, y, ta, n) => {
      n = +n;
      if (mode === 'tap') return '<g class="eq-num eq-tap" data-parts="tap" data-n="' + n + '" role="button" tabindex="0" aria-label="Marker ' + n + '"><circle class="eq-hit" cx="' + x + '" cy="' + y + '" r="22"/><circle cx="' + x + '" cy="' + y + '" r="12"/><text' + ta + '>' + n + '</text></g>';
      if (wrong === n) return '<circle class="eq-ring eq-ring-wrong" cx="' + x + '" cy="' + y + '" r="18"/><g class="eq-num eq-wrong"><circle cx="' + x + '" cy="' + y + '" r="12"/><text' + ta + '>' + n + '</text></g>';
      if (hot.includes(n)) return '<circle class="eq-ring" cx="' + x + '" cy="' + y + '" r="18"/><g class="eq-num eq-hot"><circle cx="' + x + '" cy="' + y + '" r="12"/><text' + ta + '>' + n + '</text></g>';
      return hot.length || wrong ? m.replace('class="eq-num"', 'class="eq-num eq-cold"') : m;
    });
    return s.replace('class="eq-svg"', 'class="eq-svg' + (hot.length || wrong ? ' eq-focus' : '') + (mode === 'tap' ? ' eq-tapmode' : '') + '"');
  }
  function partName(key, n) { const d = EQ().diagrams[key]; return d && d.parts[n - 1] ? d.parts[n - 1][0] : ''; }
  // The full visual for one step: big action tile, plus the drawing with this step's parts lit up and named.
  function stepVisual(step, opts) {
    const e = entry(step), small = opts && opts.small;
    const tile = '<div class="lv-tile' + ((ICONS[e.icon] || [])[1] === 'safe' ? ' lv-safe' : '') + '">' + iconSVG(e.icon, 'lv-svg lv-big') + '<span>' + esc(label(e.icon)) + '</span></div>';
    const fig = e.diagram && EQ().diagrams[e.diagram] ? '<figure class="lv-fig' + (small ? ' lv-fig-small' : '') + '">' + drawing(e.diagram, e.parts) + '<figcaption>' + e.parts.map(n => '<span class="lv-part"><b class="lv-n">' + n + '</b>' + esc(partName(e.diagram, n)) + '</span>').join('') + '</figcaption></figure>' : '';
    return '<div class="lv-step">' + tile + fig + '</div>';
  }
  // Drawing for a decision question: scenario parts before Check, answer parts after (data/checkoff-step-visuals.js).
  function questionVisual(q, checked) {
    const e = (root.CHECKOFF_QUESTION_VISUALS || {})[q.id]; if (!e || !EQ().diagrams[e[0]]) return '';
    const parts = checked ? e[2] : e[1], d = EQ().diagrams[e[0]];
    const cap = parts.length ? '<span class="lv-cap-head">' + (checked ? 'In the right answer:' : 'In this scenario:') + '</span>' + parts.map(n => '<span class="lv-part"><b class="lv-n">' + n + '</b>' + esc(partName(e[0], n)) + '</span>').join('') : '<span class="sp-dim">' + esc(d.title) + '</span>';
    return '<figure class="lv-fig lv-q-fig' + (checked ? ' lv-q-answer' : '') + '">' + drawing(e[0], parts) + '<figcaption>' + cap + '</figcaption></figure>';
  }
  root.LabVisuals = { questionVisual, ICONS, entry, guess, iconSVG, label, chip, stepChip, chipForText, drawing, partName, stepVisual, keyOf };
  if (typeof module !== 'undefined') module.exports = root.LabVisuals;
})(typeof window !== 'undefined' ? window : globalThis);
