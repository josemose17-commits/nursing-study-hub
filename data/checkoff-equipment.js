// Equipment parts guide and demonstration videos for the lab check-off stations.
// Diagrams are simple labeled drawings (not to scale): each numbered marker matches a part in the list below it.
// Videos were checked against YouTube (title and channel) on 2026-12-04. Open RN (WisTech Open) is the open textbook
// the station checklists are compared with; where it has no video, a Level Up RN or nursing-education video is used.
(function (root) {
  'use strict';
  // --- drawing helpers -------------------------------------------------------------------------------------------
  const num = (x, y, n) => '<g class="eq-num"><circle cx="' + x + '" cy="' + y + '" r="10"/><text x="' + x + '" y="' + (y + 4) + '">' + n + '</text></g>';
  const svg = (w, h, label, body) => '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '" class="eq-svg">' + body + '</svg>';
  const t = (x, y, s, cls) => '<text x="' + x + '" y="' + y + '" class="' + (cls || 'eq-small') + '">' + s + '</text>';

  const D = {};
  D.lock = {
    title: 'Saline lock and IV push supplies',
    svg: svg(360, 230, 'Forearm saline lock with extension tubing, slide clamp and needleless connector, a saline flush syringe, a labeled medication syringe and an alcohol pad',
      '<rect x="6" y="160" width="190" height="56" rx="28" class="eq-skin"/>' +
      '<rect x="92" y="164" width="62" height="40" rx="6" class="eq-dressing"/>' +
      '<path d="M100 186 L132 180" class="eq-tube-thick"/><rect x="128" y="174" width="16" height="12" rx="2" class="eq-part"/>' +
      '<path d="M144 180 C190 176 186 120 212 112" class="eq-tube"/>' +
      '<rect x="168" y="138" width="22" height="10" rx="2" transform="rotate(-62 179 143)" class="eq-clamp"/>' +
      '<rect x="210" y="104" width="22" height="16" rx="4" class="eq-part"/><rect x="232" y="107" width="8" height="10" rx="2" class="eq-cap"/>' +
      '<rect x="252" y="100" width="76" height="22" rx="3" class="eq-barrel"/><rect x="244" y="107" width="8" height="8" class="eq-part"/><rect x="328" y="106" width="26" height="10" class="eq-part"/>' + t(262, 115, 'NaCl 0.9%') +
      '<rect x="252" y="38" width="76" height="22" rx="3" class="eq-barrel"/><rect x="244" y="45" width="8" height="8" class="eq-part"/><rect x="328" y="44" width="26" height="10" class="eq-part"/>' +
      '<rect x="266" y="41" width="40" height="16" class="eq-label"/>' + t(270, 53, 'DRUG', 'eq-small eq-dark') +
      '<rect x="262" y="160" width="44" height="40" rx="4" class="eq-pad"/>' + t(270, 184, '70%') +
      num(122, 152, 1) + num(160, 112, 2) + num(204, 152, 3) + num(222, 88, 4) + num(342, 92, 5) + num(342, 30, 6) + num(318, 174, 7)),
    parts: [
      ['IV catheter under a clear dressing', 'A short plastic tube sits in the vein; the hub is under the see-through dressing.', 'Look through the dressing for redness, swelling or leaking before you use it.'],
      ['Extension tubing', 'A short, thin clear tube from the catheter hub.', 'Lets you connect syringes away from the insertion site, so you don’t tug on the catheter.'],
      ['Slide (pinch) clamp', 'A small flat plastic clip on the extension tubing.', 'Release it before you flush; close it when you are done. A closed clamp feels like “resistance.”'],
      ['Needleless connector (cap)', 'The clear or colored valve at the end of the tubing.', 'Scrub it with alcohol for 15 seconds and let it dry before every connection.'],
      ['Prefilled saline flush syringe', 'A 10 mL syringe labeled 0.9% sodium chloride.', 'Use 3–5 mL to check patency before the drug and to push the drug through after it. Never mix a drug in it.'],
      ['Labeled medication syringe', 'A new syringe with the drug name and dose on a label.', 'Label any syringe that leaves your hand, so it can’t be confused with a flush.'],
      ['Alcohol pad', 'A small foil packet with a 70% alcohol wipe.', 'Friction scrub of the connector; the drying time is part of the disinfection.'],
    ],
  };
  D.piggyback = {
    title: 'Primary and secondary (piggyback) IV on a pump',
    svg: svg(360, 340, 'IV pole with a small secondary bag hanging higher than the primary bag, which is lowered on an extension hook. Secondary tubing joins the primary line at the upper port above the pump',
      '<line x1="180" y1="8" x2="180" y2="336" class="eq-pole"/><line x1="70" y1="12" x2="290" y2="12" class="eq-pole"/>' +
      '<path d="M100 12 v10" class="eq-tube"/><rect x="80" y="22" width="44" height="58" rx="8" class="eq-bag"/>' + t(86, 52, 'Med') + t(86, 64, '100 mL') +
      '<path d="M262 12 v44" class="eq-hook"/><rect x="236" y="58" width="56" height="84" rx="9" class="eq-bag eq-fluid"/>' + t(244, 102, 'NS') + t(244, 114, '1000 mL') +
      '<path d="M102 80 v10" class="eq-tube-thick"/><rect x="94" y="90" width="16" height="30" rx="5" class="eq-chamber"/>' +
      '<path d="M264 142 v10" class="eq-tube-thick"/><rect x="256" y="152" width="16" height="30" rx="5" class="eq-chamber"/>' +
      '<path d="M102 120 C102 200 200 210 256 220" class="eq-tube"/><rect x="104" y="160" width="20" height="12" rx="2" class="eq-clamp"/>' +
      '<path d="M264 182 V330" class="eq-tube"/><rect x="258" y="196" width="12" height="10" rx="5" class="eq-valve"/>' +
      '<circle cx="264" cy="222" r="6" class="eq-port"/><rect x="226" y="244" width="76" height="52" rx="6" class="eq-pump"/>' + t(234, 266, 'SECONDARY') + t(234, 282, '200 mL/h') +
      '<circle cx="264" cy="316" r="6" class="eq-port"/>' + t(276, 334, 'to patient') +
      num(66, 42, 1) + num(310, 40, 2) + num(76, 98, 3) + num(132, 152, 4) + num(240, 196, 5) + num(292, 222, 6) + num(318, 266, 7) + num(240, 318, 8)),
    parts: [
      ['Secondary (piggyback) bag', 'A small bag, often 50–250 mL, with the medication label.', 'Hang it HIGHER than the primary. Gravity is what makes it run first.'],
      ['Extension hook', 'A metal hanger that lowers the primary bag.', 'Lowering the primary is what lets the piggyback run. Forgetting it means the primary runs instead.'],
      ['Drip chamber (with spike above it)', 'A clear chamber under each bag; the pointed spike goes into the bag port.', 'Squeeze to fill it about halfway so you can see drips. Drips in the secondary chamber prove the drug is running.'],
      ['Secondary roller clamp', 'A wheel in a plastic housing on the secondary tubing.', 'Must be OPEN once connected. Closed = the drug won’t run.'],
      ['Back-check valve', 'A small valve on the primary line above the upper port.', 'Stops the piggyback from flowing up into the primary bag. It does not keep incompatible drugs apart.'],
      ['Upper (secondary) Y-port', 'The needleless port ABOVE the pump.', 'Where the piggyback connects. Scrub 15 seconds and let dry first.'],
      ['Infusion pump on secondary mode', 'The pump channel with a screen and keypad.', 'Program the secondary rate and volume (e.g., 100 mL over 30 min = 200 mL/h) and press the secondary key.'],
      ['Lower Y-port', 'A port near the patient end of the tubing.', 'Used for IV push into a running line, not for the piggyback.'],
    ],
  };
  D.blood = {
    title: 'Y-type blood administration set',
    svg: svg(360, 320, 'Y-type blood tubing: a normal saline bag and a blood bag each spiked on one arm with its own clamp, joining above a drip chamber with a filter, then a main roller clamp to the patient',
      '<rect x="34" y="16" width="70" height="80" rx="10" class="eq-bag eq-fluid"/>' + t(48, 54, '0.9%') + t(48, 66, 'NaCl') +
      '<rect x="256" y="16" width="70" height="80" rx="10" class="eq-bag eq-blood"/>' + t(276, 54, 'RBC', 'eq-small eq-light') + '<rect x="266" y="66" width="50" height="16" class="eq-label"/>' + t(270, 78, 'Unit #', 'eq-small eq-dark') +
      '<path d="M69 96 v14" class="eq-tube-thick"/><path d="M291 96 v14" class="eq-tube-thick"/>' +
      '<path d="M69 110 C69 150 160 150 180 170" class="eq-tube"/><path d="M291 110 C291 150 200 150 180 170" class="eq-tube eq-tube-blood"/>' +
      '<rect x="64" y="124" width="20" height="12" rx="2" class="eq-clamp"/><rect x="276" y="124" width="20" height="12" rx="2" class="eq-clamp"/>' +
      '<rect x="160" y="172" width="40" height="76" rx="9" class="eq-chamber"/><rect x="161" y="204" width="38" height="43" rx="8" class="eq-fill-blood"/>' +
      '<path d="M166 180 h28 M166 188 h28 M166 196 h28 M166 204 h28 M166 212 h28 M166 220 h28 M166 228 h28" class="eq-mesh"/>' +
      '<path d="M180 248 V316" class="eq-tube eq-tube-blood"/><rect x="170" y="270" width="20" height="12" rx="2" class="eq-clamp"/>' + t(194, 314, 'to patient') +
      num(20, 30, 1) + num(340, 30, 2) + num(48, 104, 3) + num(50, 130, 4) + num(310, 130, 5) + num(180, 152, 6) + num(216, 200, 7) + num(156, 276, 8)),
    parts: [
      ['0.9% normal saline bag', 'A clear bag labeled 0.9% sodium chloride.', 'The ONLY fluid that goes in blood tubing. Primes the set and flushes it at the end.'],
      ['Blood component bag', 'A dark red bag with a unit number, blood type and expiry; the blood bank form is attached.', 'Two qualified staff check it against the patient and form at the bedside before spiking.'],
      ['Spikes', 'Two pointed plastic spikes, one on each arm of the Y, each with a cover.', 'Spike saline first; keep the blood-side spike covered and sterile until the check is done.'],
      ['Saline-side roller clamp', 'The clamp on the saline arm.', 'Open to prime; close it once the blood is running.'],
      ['Blood-side roller clamp', 'The clamp on the blood arm.', 'Open to start the blood; this is the clamp you close FIRST if a reaction starts.'],
      ['Y-junction', 'Where the two arms join above the chamber.', 'Lets you switch between saline and blood without opening the line.'],
      ['Drip chamber with in-line filter', 'A tall chamber with a mesh filter inside (about 170–260 microns).', 'Fill so the filter is fully covered and the chamber is about half full. The filter catches clots.'],
      ['Main roller clamp', 'The clamp below the chamber.', 'Sets the drip rate: slow for the first 15 minutes, then the ordered rate.'],
    ],
  };
  D.reaction = {
    title: 'Transfusion reaction kit',
    svg: svg(360, 250, 'After stopping a transfusion: a new saline bag with new tubing connected at the IV hub; the blood bag, tubing and form in a biohazard bag; blood tubes and a urine cup',
      '<rect x="20" y="16" width="62" height="74" rx="9" class="eq-bag eq-fluid"/>' + t(32, 52, 'NEW') + t(32, 64, 'NaCl') +
      '<path d="M51 90 v12" class="eq-tube-thick"/><rect x="44" y="102" width="14" height="24" rx="5" class="eq-chamber"/><path d="M51 126 C51 190 90 200 120 206" class="eq-tube"/>' +
      '<rect x="6" y="196" width="140" height="42" rx="21" class="eq-skin"/><rect x="112" y="200" width="18" height="12" rx="2" class="eq-part"/>' +
      '<path d="M188 20 h150 l-8 140 h-134 z" class="eq-biohazard"/>' + t(222, 152, 'BIOHAZARD') +
      '<rect x="210" y="34" width="56" height="64" rx="8" class="eq-bag eq-blood"/><path d="M238 98 C238 130 300 110 300 60 C300 40 316 40 318 60" class="eq-tube eq-tube-blood"/><rect x="274" y="104" width="44" height="30" class="eq-label"/>' + t(278, 122, 'form', 'eq-small eq-dark') +
      '<rect x="196" y="180" width="14" height="52" rx="7" class="eq-tube-tube"/><rect x="216" y="180" width="14" height="52" rx="7" class="eq-tube-tube eq-tube-pink"/>' +
      '<rect x="262" y="190" width="40" height="44" rx="5" class="eq-cup"/><rect x="258" y="184" width="48" height="8" rx="2" class="eq-part"/>' +
      num(100, 34, 1) + num(150, 196, 2) + num(176, 36, 3) + num(186, 196, 4) + num(320, 196, 5)),
    parts: [
      ['New 0.9% saline bag', 'A fresh bag of normal saline.', 'Keeps the vein open for emergency drugs without giving any more blood.'],
      ['New tubing at the IV hub', 'A new primed set connected right at the catheter hub.', 'Never flush the old blood tubing: that pushes more of the blood into the patient.'],
      ['Blood bag, tubing and form, bagged', 'The stopped bag and its set, with the attached form, in a biohazard bag.', 'Goes back to the blood bank so they can find the cause. Don’t throw it away.'],
      ['Blood specimen tubes', 'The tubes the blood bank asks for (often a pink-top).', 'Drawn from the OPPOSITE arm so donor blood doesn’t mix into the sample.'],
      ['Urine specimen cup', 'A clean cup with a lid.', 'Checks for hemoglobin in the urine (red cells being destroyed), per policy.'],
    ],
  };
  D.trach = {
    title: 'Tracheostomy tube',
    svg: svg(360, 270, 'Tracheostomy tube from the side: curved outer cannula with a cuff near the tip, flat flange with tie holes, 15 mm connector on top, pilot balloon on a thin line; a separate inner cannula and obturator',
      '<path d="M90 64 C90 150 120 200 176 236" class="eq-cannula"/>' +
      '<ellipse cx="160" cy="214" rx="24" ry="14" transform="rotate(40 160 214)" class="eq-cuff"/>' +
      '<rect x="34" y="52" width="112" height="14" rx="7" class="eq-flange"/><circle cx="44" cy="59" r="3.5" class="eq-hole"/><circle cx="136" cy="59" r="3.5" class="eq-hole"/>' +
      '<rect x="76" y="30" width="28" height="22" rx="3" class="eq-part"/>' +
      '<path d="M6 59 H40 M140 59 H174" class="eq-tie"/>' +
      '<path d="M110 70 C120 110 40 110 28 130" class="eq-tube"/><ellipse cx="24" cy="140" rx="10" ry="14" class="eq-cuff"/><rect x="19" y="154" width="10" height="12" class="eq-part"/>' +
      '<path d="M250 40 C250 110 268 150 300 176" class="eq-inner"/><rect x="236" y="28" width="30" height="14" rx="4" class="eq-part"/>' + t(232, 22, 'inner cannula') +
      '<path d="M300 210 C300 236 318 254 344 262" class="eq-obturator"/><rect x="284" y="198" width="32" height="12" rx="6" class="eq-part"/>' +
      num(124, 160, 1) + num(150, 82, 2) + num(116, 32, 3) + num(194, 202, 4) + num(44, 150, 5) + num(284, 110, 6) + num(330, 220, 7) + num(14, 44, 8)),
    parts: [
      ['Outer cannula', 'The curved tube that stays in the airway.', 'Never removed during routine care. If it comes out, call for help; keep the obturator ready.'],
      ['Flange (neck plate)', 'The flat plastic wings against the neck, with the tube size printed on it.', 'Hold it steady during care; clean around it with applicators.'],
      ['15 mm connector', 'The round hub on top.', 'Where the oxygen, humidity collar adapter, or resuscitation bag connects.'],
      ['Cuff', 'A soft balloon near the tip (cuffed tubes only).', 'Seals the airway around the tube. Not touched during routine trach care.'],
      ['Pilot balloon', 'A small balloon on a thin line, with a valve.', 'Shows whether the cuff is inflated. Never cut or pull on its line.'],
      ['Inner cannula', 'A thinner tube that slides inside the outer cannula and locks with a twist or clip.', 'Removed for care: throw out disposable ones, clean reusable ones. Lock it back in and check airflow.'],
      ['Obturator', 'A rounded guide that fits inside the tube.', 'Used only to reinsert the outer tube. Keep it at the bedside (usually taped to the wall), with a spare tube.'],
      ['Trach ties / holder', 'Cotton tape or a Velcro holder through the flange holes.', 'Keep the old ties on until the new ones are fastened; one finger should fit under them.'],
    ],
  };
  D.suction = {
    title: 'Open suction setup',
    svg: svg(360, 250, 'Wall suction regulator with a gauge, a collection canister, connecting tubing to a suction catheter with a thumb port, a sterile cup with saline and a resuscitation bag',
      '<rect x="18" y="12" width="76" height="76" rx="8" class="eq-box"/><circle cx="56" cy="48" r="26" class="eq-gauge"/><path d="M56 48 L70 30" class="eq-needle"/>' + t(36, 82, '80–120') +
      '<rect x="28" y="118" width="56" height="88" rx="8" class="eq-canister"/><rect x="29" y="170" width="54" height="35" rx="7" class="eq-fill-sec"/><rect x="24" y="110" width="64" height="10" rx="3" class="eq-part"/>' +
      '<path d="M56 88 v22" class="eq-tube"/><path d="M80 114 C150 90 170 170 196 160" class="eq-tube"/>' +
      '<path d="M196 154 h26 v12 h-26 z" class="eq-part"/><circle cx="209" cy="154" r="4" class="eq-hole"/>' +
      '<path d="M222 160 H348" class="eq-catheter"/>' +
      '<path d="M256 196 h52 l-6 40 h-40 z" class="eq-cup"/>' + t(262, 224, 'sterile') +
      '<ellipse cx="300" cy="58" rx="40" ry="24" class="eq-bagvalve"/><rect x="246" y="52" width="16" height="12" class="eq-part"/>' + t(282, 62, '100% O₂') +
      num(106, 30, 1) + num(102, 160, 2) + num(140, 98, 3) + num(209, 136, 4) + num(300, 144, 5) + num(244, 212, 6) + num(348, 36, 7)),
    parts: [
      ['Wall suction regulator', 'A dial gauge on the wall with an on/off switch.', 'Set and test it before you open the sterile kit. Your sheet: 80–120 mmHg for adults.'],
      ['Collection canister', 'A clear plastic container that collects the secretions.', 'Check it isn’t full; empty or change it per policy.'],
      ['Connecting tubing', 'Long non-sterile tubing from the canister to the catheter.', 'Held in your clean (non-dominant) hand; it never touches the sterile field.'],
      ['Thumb control port', 'A small hole on the catheter’s connector.', 'Uncovered = no suction (insert). Covered by your thumb = suction (withdraw, 15 seconds max).'],
      ['Sterile suction catheter', 'A thin, soft tube from the sterile kit.', 'Held in the sterile gloved hand. Size: no more than half the tube’s inner diameter.'],
      ['Sterile cup with saline', 'A small plastic cup in the kit.', 'Rinse the catheter between passes. The saline is NOT poured down the trach.'],
      ['Resuscitation bag with 100% oxygen', 'A self-inflating bag connected to oxygen.', 'Give 100% oxygen breaths before and between passes (or increase the oxygen as ordered).'],
    ],
  };
  D.gtube = {
    title: 'Gastrostomy (G) tube and ENFit syringe',
    svg: svg(360, 270, 'G-tube through the abdominal wall into the stomach: ports on top, centimeter marks on the tube, an external bolster on the skin and an internal balloon in the stomach; a separate ENFit syringe',
      '<path d="M6 120 C60 112 120 128 180 120 S300 112 354 122 V146 H6 Z" class="eq-skin"/>' +
      '<ellipse cx="200" cy="214" rx="150" ry="48" class="eq-stomach"/>' + t(250, 238, 'stomach') +
      '<path d="M170 34 V196" class="eq-tube-thick eq-gt"/>' +
      '<path d="M170 46 L148 20 M170 46 L192 20" class="eq-tube-thick eq-gt"/><rect x="138" y="10" width="20" height="14" rx="3" class="eq-part"/><rect x="182" y="10" width="20" height="14" rx="3" class="eq-part"/>' +
      '<path d="M170 64 L198 76" class="eq-tube"/><rect x="196" y="70" width="18" height="12" rx="3" class="eq-part"/>' +
      '<path d="M163 94 h14 M163 102 h14 M163 110 h14" class="eq-mesh"/>' + t(122, 104, '3 cm') +
      '<rect x="136" y="112" width="68" height="10" rx="5" class="eq-bolster"/>' +
      '<ellipse cx="170" cy="196" rx="26" ry="14" class="eq-cuff"/>' +
      '<rect x="252" y="40" width="74" height="22" rx="3" class="eq-barrel"/><rect x="236" y="45" width="16" height="12" rx="3" class="eq-enfit"/><rect x="326" y="46" width="24" height="10" class="eq-part"/>' + t(262, 55, 'ENFit') +
      num(126, 14, 1) + num(214, 14, 2) + num(228, 80, 3) + num(104, 92, 4) + num(222, 116, 5) + num(214, 200, 6) + num(300, 80, 7)),
    parts: [
      ['Feeding port', 'One of the two large ports on top (labeled on most tubes).', 'Where the feeding set connects. Stop the pump before giving meds.'],
      ['Medication port', 'The other large port, sized for an ENFit syringe.', 'Give each med separately, flushing before (30 mL), between (15–30 mL) and after (30 mL).'],
      ['Balloon port', 'A small side port, often marked “BAL.”', 'Only for checking or filling the internal balloon with water. Never give food or meds here.'],
      ['Centimeter marks', 'Numbers printed along the tube.', 'Note the mark at the skin every time. A change (e.g., 3 cm → 7 cm) can mean the tube moved: hold use and report.'],
      ['External bolster (skin disk)', 'A flat ring on the skin around the tube.', 'Keeps the tube from sliding in. Check the skin under it for redness, leaking or breakdown.'],
      ['Internal balloon or bumper', 'A water-filled balloon (or soft bumper) inside the stomach.', 'Holds the tube in. You can’t see it; the cm mark and aspirate (pH 1–4 on your sheet) help confirm it is still in place.'],
      ['ENFit syringe', 'An oral/enteral syringe with a twist-lock tip, usually purple or orange.', 'Can’t connect to an IV, so a tube med can’t go into a vein by mistake.'],
    ],
  };

  // Videos: id, title, channel, length, what to watch for.
  const V = {
    lock: ['4w9JndX9-uI', 'Administering IV Push Medication', 'Open RN (WisTech Open)', '7:30'],
    lockAlt: ['d23c3onTdk8', 'IV Push Medication – Clinical Nursing Skills', 'Level Up RN', '6:52'],
    primary: ['0uK2m0Mk0bA', 'Primary IV Solution Administration (spiking, priming, pump)', 'Open RN (WisTech Open)', '13:09'],
    secondary: ['IDxTmaaKs20', 'Secondary IV Solution Administration', 'Open RN (WisTech Open)', '7:12'],
    secondaryAlt: ['WEsGT370Iv0', 'IV Piggyback (Secondary) – Clinical Nursing Skills', 'Level Up RN', '5:35'],
    blood: ['1JzL1GTd99E', 'Administering Blood Products', 'Open RN (WisTech Open)', '14:58'],
    bloodAlt: ['Qs6P8vv0R_c', 'Blood Transfusion – Clinical Nursing Skills', 'Level Up RN', '8:35'],
    reaction: ['P6sfE4T9FvM', 'Blood Transfusions (reactions and nursing actions)', 'Level Up RN', '7:43'],
    suction: ['VJ6kSydvaog', 'Tracheostomy Suctioning', 'Open RN (WisTech Open)', '14:09'],
    trach: ['KW0eSGFfc4c', 'Tracheostomy Care and Suctioning – Clinical Nursing Skills', 'Level Up RN', '17:45'],
    cannula: ['dNpY4O_Gtfk', 'Tracheostomy Care: Replacing the Inner Cannula', 'Nursing Education', '7:36'],
    gtube: ['EsY2F2hHfdg', 'Enteral Tube Medication Administration', 'Open RN (WisTech Open)', '7:45'],
  };
  const vid = k => ({ id: V[k][0], title: V[k][1], channel: V[k][2], length: V[k][3] });

  root.CHECKOFF_EQUIPMENT = {
    diagrams: D,
    stations: {
      ivpush: { diagrams: ['lock'], videos: [vid('lock'), vid('lockAlt')] },
      ivpb: { diagrams: ['piggyback'], videos: [vid('secondary'), vid('secondaryAlt'), vid('primary')] },
      blood: { diagrams: ['blood'], videos: [vid('blood'), vid('bloodAlt')] },
      reaction: { diagrams: ['reaction', 'blood'], videos: [vid('reaction'), vid('blood')] },
      'trach-suction': { diagrams: ['suction', 'trach'], videos: [vid('suction'), vid('trach')] },
      'trach-care': { diagrams: ['trach'], videos: [vid('trach'), vid('cannula')] },
      gtube: { diagrams: ['gtube'], videos: [vid('gtube')] },
    },
  };
  if (typeof module === 'object' && module.exports) module.exports = root.CHECKOFF_EQUIPMENT;
})(typeof window !== 'undefined' ? window : globalThis);
