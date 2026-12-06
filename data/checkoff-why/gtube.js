/* Full breakdown for every gastrostomy-tube medication checkpoint. See ivpush.js for the fields. */
(function (root) {
  'use strict';
  const W = root.CHECKOFF_WHY = root.CHECKOFF_WHY || {};
  Object.assign(W, {
    'gtube:detail-order': {
      what: 'Comparing each medication with the order and MAR (the rights: patient, drug, dose, route, time, documentation), plus allergies, why it is given and any assessment needed. The route must say via G-tube (or enteral).',
      purpose: 'A G-tube is still a medication route. Every normal medication check still applies.',
      how: ['Check each drug: patient, name, dose, route (G-tube/enteral), time.', 'Check allergies and indication.', 'Note assessments needed (e.g. apical pulse before digoxin, BP before antihypertensives).', 'Do the three checks: when you pick it up, when you prepare it, and before you give it.'],
      now: 'First: everything else depends on knowing what is ordered.',
      skip: 'Wrong drug, dose or route; a drug that should be held gets given.',
      early: 'Nothing comes before this. It is the answer only at the very start.',
      traps: ['Order says “PO” but the patient is NPO with a G-tube: clarify the route.']
    },
    'gtube:detail-acid': {
      what: 'Looking at whether the patient takes acid reducers (PPIs like pantoprazole, H2 blockers) and at the feeding and suction plan, and checking which drugs must be separated from feeds.',
      purpose: 'Acid reducers raise stomach pH, which changes how you read an aspirate pH test. Some drugs (e.g. phenytoin, levothyroxine, warfarin, some antibiotics) bind to or are affected by tube feeds and need feeds held.',
      how: ['Check for acid reducers on the MAR.', 'Check each drug for feed interactions and the required feed hold.', 'Note how tube position is confirmed for this patient.'],
      now: 'After verifying the order, during preparation, so you plan feed holds before you get to the bedside.',
      skip: 'A drug that binds to feeds does not get absorbed; a misread pH.',
      early: 'You need the confirmed medication list first.',
      traps: ['Holding feeds for every drug the same 30 minutes regardless of the drug.']
    },
    'gtube:detail-form': {
      what: 'Checking whether each product can go down the tube, and whether it can be crushed, opened or dissolved. Using a liquid form if available.',
      purpose: 'Not every oral product works through a tube. Some clog it; some change how they act when crushed.',
      how: ['Check a drug reference or ask pharmacy.', 'Use a liquid form when available (some liquids need diluting because they are thick or high in sorbitol).', 'If a drug cannot be given by tube, get an alternative from the prescriber/pharmacist.'],
      now: 'During preparation, before crushing anything.',
      skip: 'Clogged tube or a drug that is ineffective or dangerous in crushed form.',
      early: 'You need the confirmed medication order first; you cannot check whether a product suits the tube until you know which product.',
      traps: ['Assuming all tablets can be crushed.']
    },
    'gtube:detail-do-not-crush': {
      what: 'Knowing which products must never be crushed: sublingual/buccal, extended or sustained release (ER, XR, SR, XL, CR, LA), and enteric-coated (EC).',
      purpose: 'Crushing an extended-release tablet dumps the whole day’s dose at once (overdose). Crushing enteric coating exposes the drug to stomach acid or the stomach to the drug. Sublingual drugs are designed to absorb under the tongue.',
      how: ['Look at the name suffix: ER, XR, SR, XL, CR, LA, EC, DR.', 'Check the “do not crush” list.', 'Ask pharmacy for an alternative (liquid or immediate-release) with a new order.'],
      now: 'Together with the formulation check, before you start preparing anything.',
      skip: 'Toxic dose (e.g. crushed extended-release metoprolol or nifedipine), or an ineffective drug.',
      early: 'Comes with the formulation check, after the order is verified.',
      traps: ['Crushing “just this once”.']
    },
    'gtube:detail-gather': {
      what: 'Getting the supplies: each medication separately, enteral (ENFit) syringes, pill crusher/cutter if needed, gloves, and water, and confirming how much water to use.',
      purpose: 'Enteral syringes only fit enteral ports (prevents giving a tube drug into an IV). The water plan matters for patients on fluid restriction.',
      how: ['Gather enteral/ENFit syringes (60 mL common), cups, crusher, gloves.', 'Check water type (tap or sterile per policy), flush volumes, and any fluid restriction.'],
      now: 'During preparation, once you know which drugs and forms you will give.',
      skip: 'Wrong-route errors; fluid overload in a restricted patient.',
      early: 'Know which drugs and which forms you are giving first, so you get the right syringes, crusher and water amounts.',
      traps: ['Using an IV (Luer) syringe for a tube.']
    },
    'gtube:detail-no-touch': {
      what: 'Clean hands, preparing one patient’s meds in a clean area, and pouring tablets from a multidose bottle into the cap and then the cup without touching them.',
      purpose: 'Your hands should not contaminate the medication.',
      how: ['Hand hygiene.', 'Pour into the bottle cap first, then into the cup.', 'Never touch tablets with fingers.'],
      now: 'When you start preparing the doses, in a clean area, one patient at a time.',
      skip: 'Bacteria from your hands get onto the tablets and into the patient; touching a tablet and returning it contaminates the whole bottle.',
      early: 'Gather supplies and finish the order and formulation checks first.',
      traps: ['Tipping tablets into your hand.']
    },
    'gtube:detail-dose': {
      what: 'Calculating and preparing the exact dose, and checking the label, expiry and condition again.',
      purpose: 'To make the amount in the cup exactly match the order. The right drug in the wrong amount is still a medication error.',
      how: ['Calculate (desired ÷ have × quantity).', 'Check the label against the MAR again.', 'Check expiry and condition.'],
      now: 'After handling setup, before splitting or crushing.',
      skip: 'Underdose (drug does not work) or overdose (toxicity), with no way to take it back once it is in the stomach.',
      early: 'You need the verified order and suitable form first.',
      traps: ['Not repeating the label check.']
    },
    'gtube:detail-split': {
      what: 'Splitting a tablet only when allowed for that product, using a pill cutter on a scored tablet.',
      purpose: 'Gives an accurate half dose when the ordered dose is half a tablet.',
      how: ['Confirm the product may be split.', 'Use a pill cutter; never split ER tablets unless the product allows it.'],
      now: 'When preparing the dose, if a split is needed.',
      skip: 'Uneven halves give an inaccurate dose; splitting an extended-release tablet destroys its release mechanism.',
      early: 'Check the dose first; you split only if the dose requires part of a tablet.',
      traps: ['Splitting with fingers or a knife.']
    },
    'gtube:detail-crush': {
      what: 'Crushing each allowed tablet separately into a fine powder and mixing each with its own water (manual: 30 mL per medication; follow the actual plan).',
      purpose: 'Fine powder fully dissolved prevents clogging; separate preparation prevents drug interactions.',
      how: ['Crush one tablet at a time to a fine powder.', 'Dissolve in its own cup with the approved water amount.', 'Label each cup.'],
      now: 'After verifying it can be crushed and preparing the dose.',
      skip: 'Coarse powder clogs the tube; crushing drugs together lets them interact and makes it impossible to give them separately.',
      early: 'Check the product can be crushed and prepare the correct dose first.',
      traps: ['Crushing all tablets together.']
    },
    'gtube:detail-separate': {
      what: 'Keeping each medication in its own labeled cup or syringe. Never mixing drugs together or into the feeding formula.',
      purpose: 'Drugs mixed together can interact, clump or clog the tube, and you lose track of what was given if one is spilled.',
      how: ['One drug per container, labeled.', 'Never add medication to the formula bag.'],
      now: 'Throughout preparation, from the first drug to the last.',
      skip: 'Clogged tube; incompatibility; unknown dose lost.',
      early: 'It applies once you start preparing doses.',
      traps: ['Mixing all meds into one syringe “to be quick”.']
    },
    'gtube:detail-liquid': {
      what: 'For liquid medications: shake if needed, pour with the label facing your palm, and wipe the bottle lip without contaminating it.',
      purpose: 'Keeps the label readable (drips can smear it) and the dose accurate.',
      how: ['Shake suspensions.', 'Palm over the label while pouring.', 'Wipe the lip with a clean tissue.'],
      now: 'When preparing any liquid medication, before measuring.',
      skip: 'Drips smear the label so the next nurse cannot read it; an unshaken suspension gives too little drug in the first doses and too much in the last.',
      early: 'Verify the product is suitable for the tube first; some liquids are too thick or need diluting.',
      traps: ['Not shaking a suspension.']
    },
    'gtube:detail-measure': {
      what: 'Measuring the liquid accurately: read a medicine cup at eye level (bottom of the meniscus), or use a calibrated enteral syringe.',
      purpose: 'Accurate dosing of liquids. Reading from above or below misreads the level.',
      how: ['Place the cup on a flat surface; read at eye level.', 'For small volumes, use an enteral syringe.'],
      now: 'When preparing a liquid, after shaking and pouring.',
      skip: 'Wrong dose: a few mL off on a concentrated liquid can be a large dosing error.',
      early: 'Shake (if a suspension) and pour the liquid first; then measure at eye level.',
      traps: ['Reading from above.']
    },
    'gtube:detail-identify': {
      what: 'At the bedside: hand hygiene, two identifiers, allergies, explaining, privacy, gloves.',
      purpose: 'The prepared medicines must reach the correct patient.',
      how: ['Hand hygiene; two identifiers vs wristband and MAR.', 'Ask about allergies.', 'Explain: “I will give each medicine separately through your feeding tube with water flushes.”', 'Privacy; clean gloves.'],
      now: 'First thing at the bedside, before touching the tube.',
      skip: 'Wrong-patient error: the medications are given to someone they were not ordered for.',
      early: 'All preparation is done first, in the medication area.',
      traps: ['Skipping ID because the patient cannot talk: use the wristband process.']
    },
    'gtube:detail-pause': {
      what: 'Pausing the tube feeding for medication administration, and holding it longer only for drugs that require it.',
      purpose: 'Feeds should not run during medication; some drugs need feeds held before and after.',
      how: ['Pause the feeding pump.', 'Apply the drug-specific hold (e.g. phenytoin often 1–2 hours before and after, per policy).'],
      now: 'After identifying the patient, before positioning and assessing.',
      skip: 'Drug binds to feed; feed keeps running into the tube during meds.',
      early: 'Identify the patient first. You do not touch their feeding pump until you know they are the right patient.',
      traps: ['Same 30-minute hold for every drug.']
    },
    'gtube:detail-position': {
      what: 'Raising the head of the bed to at least 30–45° unless contraindicated.',
      purpose: 'Prevents aspiration (stomach contents going into the lungs).',
      how: ['Raise HOB to 30–45° (or higher, per plan).'],
      now: 'Before giving anything through the tube.',
      skip: 'Aspiration: stomach contents and medication flow back up into the lungs, causing aspiration pneumonia.',
      early: 'Pause the feeding first, then raise the head of the bed for the medication pass.',
      traps: ['Giving meds with the patient flat.']
    },
    'gtube:detail-abdomen': {
      what: 'Assessing the abdomen: distention, bowel sounds as indicated, constipation, diarrhea, dehydration. Air-whoosh listening is NOT a valid way to check placement.',
      purpose: 'Checks the patient is tolerating feeds and medications.',
      how: ['Look for distention; palpate gently for firmness/tenderness.', 'Listen to bowel sounds as indicated.', 'Ask about bowel movements, nausea.'],
      now: 'After positioning, before using the tube.',
      skip: 'Giving meds into a distended, not-tolerating stomach.',
      early: 'Position the patient first; assessing a patient lying flat is less comfortable and less accurate.',
      traps: ['Injecting air and listening to “confirm placement” (unreliable).']
    },
    'gtube:detail-tube': {
      what: 'Checking the tube is in its normal position: external length/marking and securement match the documented baseline, using the approved method.',
      purpose: 'A displaced tube can deliver medication into the abdominal cavity or the wrong place.',
      how: ['Check the external mark/length at the skin against the documented value.', 'Check the bumper/securement.', 'If anything suggests displacement, do not use it; report.'],
      now: 'Before giving anything through the tube, after the abdominal assessment.',
      skip: 'Medication into the peritoneum (peritonitis).',
      early: 'Assess the abdomen first. A distended or tender abdomen can be a sign of a tube problem you then look for.',
      traps: ['Relying on air auscultation or residual volume as proof of placement.']
    },
    'gtube:detail-residual': {
      what: 'Checking the gastric residual (aspirating stomach contents) only if the tube or feeding protocol calls for it.',
      purpose: 'Residual checks tolerance of feeding, not tube position.',
      how: ['If ordered: aspirate gently with an enteral syringe, measure, look at it.', 'Return the aspirate per policy.'],
      now: 'After placement checks, only if the protocol requires it.',
      skip: 'If required and missed, intolerance can be missed.',
      early: 'Check the tube’s external position first; residual checks tolerance, not placement.',
      traps: ['Treating residual as proof of placement.']
    },
    'gtube:detail-ph': {
      what: 'Testing aspirate pH only when the protocol uses it. Manual lists pH 1–4; acid reducers can raise pH, so this is not universal.',
      purpose: 'Gastric contents are acidic; pH helps support gastric placement in some protocols.',
      how: ['Follow your protocol for aspirating and testing.', 'Interpret considering PPIs/H2 blockers and feeds.'],
      now: 'With residual and placement checks, only if your protocol uses it.',
      skip: 'Misinterpreting a high pH from acid reducers.',
      early: 'Placement checks start with the external inspection.',
      traps: ['Treating pH 1–4 as required for every G-tube.']
    },
    'gtube:detail-nausea': {
      what: 'Asking about and looking for nausea, vomiting or new abdominal discomfort.',
      purpose: 'Signs the patient is not tolerating it or is at risk of aspiration.',
      how: ['Ask: “Have you had nausea, vomiting, or new belly discomfort?”', 'Hold and report concerning symptoms.'],
      now: 'Before giving medications, as part of the bedside assessment.',
      skip: 'Vomiting and aspiration after giving medication.',
      early: 'Comes after positioning, as part of the bedside assessment.',
      traps: ['Giving meds “because it is due” when the patient is vomiting.']
    },
    'gtube:detail-stoma': {
      what: 'Looking at the G-tube site for redness, drainage, infection, pain or leaking.',
      purpose: 'A leaking or infected site, or a displaced tube, must be reported before use.',
      how: ['Inspect the stoma and skin.', 'Report infection or leaking.'],
      now: 'Before using the tube, as part of the bedside assessment.',
      skip: 'Medication leaking into tissue; infection missed.',
      early: 'Comes with the bedside assessment, after positioning.',
      traps: ['Not lifting the dressing to look.']
    },
    'gtube:detail-flush-before': {
      what: 'Flushing the tube with water before the first medication (manual example: 30 mL warm water; use the prescribed volume). Gently, by gravity or a gentle push.',
      purpose: 'Clears formula out of the tube and confirms it flows.',
      how: ['Gloves; enteral syringe in the correct medication port.', 'Flush the prescribed water gently.', 'Do not force against resistance.'],
      now: 'Right before the first medication, once the tube and patient checks are done.',
      skip: 'Formula and drug interact in the tube; a clogged tube is discovered mid-dose.',
      early: 'Assess the patient, abdomen, tube and stoma first.',
      traps: ['Forcing the plunger against resistance.']
    },
    'gtube:detail-give': {
      what: 'Giving one medication through the tube, then rinsing its cup and giving that rinse too.',
      purpose: 'Gets one medication into the stomach completely. Drug left in the cup is part of the dose.',
      how: ['Draw up or pour one medication into the syringe barrel.', 'Let it flow by gravity or push gently.', 'Rinse the cup with water and give that too.'],
      now: 'After the pre-flush has cleared formula from the tube.',
      skip: 'An incomplete dose: powder or liquid left in the cup or syringe never reaches the patient.',
      early: 'Flush the tube first to clear formula and confirm it flows.',
      traps: ['Leaving powder in the cup.']
    },
    'gtube:detail-between': {
      what: 'Flushing with water between each medication (manual: 15–30 mL; use the ordered amount). Then the next drug, one at a time.',
      purpose: 'Keeps different drugs from touching in the tube (interactions, clogging).',
      how: ['Flush after each drug.', 'Then give the next drug.', 'Repeat.'],
      now: 'After each medication, before the next one.',
      skip: 'Drugs meet in the tube and can interact, clump or form a plug that clogs the tube.',
      early: 'A medication has to have been given first.',
      traps: ['Giving two drugs back to back without a flush.']
    },
    'gtube:detail-flush-after': {
      what: 'A final water flush after the last medication, then closing or reconnecting the tube. Count all water as intake.',
      purpose: 'Clears remaining drug and keeps the tube open.',
      how: ['Flush the prescribed volume.', 'Clamp/close the port.', 'Add all water (mixing, rinsing, flushing) to I&O.'],
      now: 'After the last medication and its between-drug flush.',
      skip: 'Clogged tube; incomplete dose; inaccurate intake.',
      early: 'All medications must be given first; the final flush comes after the last one.',
      traps: ['Forgetting to record water.']
    },
    'gtube:detail-feed-restart': {
      what: 'Restarting the feeding after the correct interval for the medications given.',
      purpose: 'Too early can block absorption of some drugs; too late reduces nutrition.',
      how: ['Check each drug’s required hold.', 'Restart at the ordered rate.'],
      now: 'After the final flush and the required interval.',
      skip: 'Restarting too early can block absorption of drugs like phenytoin; waiting too long means the patient misses nutrition.',
      early: 'Finish the final flush first, then wait the drug-specific interval before restarting feeds.',
      traps: ['Always waiting 30 minutes regardless.']
    },
    'gtube:detail-position-after': {
      what: 'Keeping the head of bed raised after giving medication (manual: about 30–60 minutes after meds; about 60 minutes after feeding; continuously with continuous feeds).',
      purpose: 'Prevents aspiration while the stomach is full of fluid and medication.',
      how: ['Keep HOB elevated as ordered.', 'Teach the patient/family.'],
      now: 'After medication delivery, for the ordered time.',
      skip: 'Aspiration of stomach contents into the lungs.',
      early: 'Medications must be given first; this is about how long you keep the head up afterward.',
      traps: ['Laying the patient flat right after.']
    },
    'gtube:detail-record': {
      what: 'Reassessing, cleaning up, leaving the patient safe, and documenting each medicine, dose, time, route, water and feed changes, response, signature.',
      purpose: 'The record must show what was given and the water/feed changes.',
      how: ['Reassess tube, tolerance, effects.', 'Remove gloves, hand hygiene.', 'Document each drug, dose, time, route (G-tube), water intake, feed hold/restart, response.'],
      now: 'Last, after reassessing tube patency, tolerance and effects.',
      skip: 'Undocumented doses get repeated by the next nurse; unrecorded water makes intake and output wrong, which matters for fluid-restricted patients.',
      early: 'Document only after giving; charting first is falsification if anything changes.',
      traps: ['Leaving out flush water.']
    },
    'gtube:detail-viva-1': {
      what: 'An “explain when asked” item: how you decide whether a drug can go through the tube.',
      purpose: 'Shows you know not all oral drugs can be crushed.',
      how: ['Check the exact product and its do-not-crush status.', 'Ask pharmacy; prefer liquid forms.', 'Immediate-release does not automatically mean safe to crush.'],
      now: 'There is no fixed moment for this: the evaluator can ask at any point, often at the end. Answer out loud; it is graded as a printed objective on your sheet, separate from the hands-on steps.',
      skip: 'Crushing an unsuitable product can cause overdose (extended release) or treatment failure (enteric coated).',
      early: 'It is an explain-when-asked objective, not something you do with your hands, so it is never the next physical step. When the question is what comes next, pick the hands-on action.',
      traps: ['“If it is not ER, it is fine.”']
    },
    'gtube:detail-viva-2': {
      what: 'An “explain when asked” item: the three medication checks.',
      purpose: 'Shows you check the label against the MAR at three points.',
      how: ['1. When taking it from the drawer/dispenser.', '2. When preparing it.', '3. At the bedside right before giving it.'],
      now: 'There is no fixed moment for this: the evaluator can ask at any point, often at the end. Answer out loud; it is graded as a printed objective on your sheet, separate from the hands-on steps.',
      skip: 'Doing one check instead of three lets look-alike and sound-alike errors slip through.',
      early: 'It is an explain-when-asked objective, not something you do with your hands, so it is never the next physical step. When the question is what comes next, pick the hands-on action.',
      traps: ['Doing all three checks at once at the cart.']
    }
  });
  if (typeof module === 'object' && module.exports) module.exports = W;
})(typeof window === 'object' ? window : globalThis);
