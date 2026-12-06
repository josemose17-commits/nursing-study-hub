/* Full breakdown for every IV push checkpoint: what it is, what it's for, how, why it comes here, what goes wrong if
 * skipped, why not too early (used when it shows up as a wrong choice), and common mistakes. Keyed by step id. */
(function (root) {
  'use strict';
  const W = root.CHECKOFF_WHY = root.CHECKOFF_WHY || {};
  Object.assign(W, {
    'ivpush:detail-order': {
      what: 'Reading the provider’s order and the MAR (medication administration record) side by side and making sure they say the same thing. The order is what the prescriber wrote; the MAR is the nursing schedule built from it.',
      purpose: 'To confirm this drug is actually ordered, for this patient, at this dose, by IV push, right now, and that nobody already gave it.',
      how: ['Match drug name, dose, formulation (e.g. mg/mL strength), route (IV push), time due and indication between the order and the MAR.', 'Read any special instructions (hold parameters, “give over 2 minutes”, “if BP < 90 hold”).', 'Check when the last dose was actually given, not just when it was scheduled.', 'If anything does not match or is unclear, stop and clarify with the prescriber or pharmacy before going further.'],
      now: 'It is the very first step: every later step (assessing, looking up the drug, calculating, drawing up) depends on knowing exactly what is ordered. Nothing gets touched until the order is confirmed.',
      skip: 'You could prepare a perfect dose of the wrong drug, a discontinued drug, a duplicate dose, or the right drug by the wrong route. A correct calculation does not make a wrong or duplicated dose safe.',
      early: 'Nothing comes before this. If you are being asked what is next, this is only the answer at the very start.',
      traps: ['Checking only the scheduled time and missing that a PRN dose was given an hour ago.', 'Trusting the MAR alone when it was transcribed wrong: compare it with the order.', 'Calculating first and checking the order after.']
    },
    'ivpush:detail-assess-drug': {
      what: 'The checks this specific drug needs before you give it: allergies, contraindications, and the vital signs or lab results the drug depends on (for example BP and heart rate before a drug that lowers them, potassium before furosemide, renal function for drugs the kidneys clear).',
      purpose: 'To decide whether this dose is still safe for this patient today. The order can be correct and the dose still unsafe because the patient changed.',
      how: ['Check allergies in the record against the drug.', 'Look up which vitals or labs matter for this drug and check the most recent values.', 'Check renal function when the drug is cleared by the kidneys.', 'If a value is abnormal or crosses a hold parameter, hold and clarify with the prescriber before preparing.'],
      now: 'Right after confirming the order and before preparing anything: there is no point drawing up a drug you will end up holding. It must come before the bedside, because a held dose should never reach the patient’s room.',
      skip: 'You can give a drug that drops an already low blood pressure, worsens low potassium, or builds up in a patient whose kidneys are failing.',
      early: 'It cannot come before you know what the order is: you would not know which vitals or labs this drug requires.',
      traps: ['Using yesterday’s labs when new results are available.', 'Noticing an abnormal value and giving the drug anyway “because it is ordered”.']
    },
    'ivpush:detail-reference': {
      what: 'Looking the drug up in an approved drug reference (or pharmacy guide) for IV push specifics: whether it can be pushed at all, the concentration, whether it must be diluted, what it is compatible with, how fast to give it, and what to monitor.',
      purpose: 'To get the exact administration rules for this drug. There is no single safe push rate or dilution for every drug.',
      how: ['Confirm the formulation you have is approved for IV push.', 'Find required dilution (if any) and with what fluid.', 'Find the exact push time (e.g. “over 2 minutes”).', 'Check compatibility with the flush and any fluid running in the line.', 'Note what to monitor and what to do if an adverse effect happens.'],
      now: 'After the order and patient checks, and before you calculate and draw up: you need the concentration and dilution rules to calculate and prepare correctly.',
      skip: 'Pushing too fast can cause cardiac problems, hearing loss (furosemide), hypotension or respiratory depression. An incompatible flush can make the drug precipitate in the line.',
      early: 'You cannot look up how to give the drug until you have confirmed which drug and formulation is ordered.',
      traps: ['Assuming every push is “over 1 minute”.', 'Diluting a drug that should not be diluted, or diluting in the wrong fluid.', 'Not checking compatibility with a running infusion.']
    },
    'ivpush:detail-explain-timing': {
      what: 'Being able to explain the manual’s two timing examples. Morphine: 1 mL over 1 minute is 1 mL per minute. Furosemide: 4 mL over 2 minutes is 2 mL per minute, so each 1 mL takes 30 seconds.',
      purpose: 'To show you can turn “give over X minutes” into a rate you can follow with a timer, and that you know the drug sitting in the tubing must also go in at that rate.',
      how: ['Rate = volume ÷ minutes (4 mL ÷ 2 min = 2 mL/min).', 'Time per mL = minutes ÷ volume (2 min ÷ 4 mL = 0.5 min = 30 seconds per mL).', 'Give small increments on the timer (e.g. 0.5 mL every 15 seconds for furosemide).', 'Explain that the flush that pushes leftover drug out of the tubing must go at the same rate.'],
      now: 'It sits with preparation because you work the rate out before you are at the bedside, so you are not doing math while pushing. You explain it when the evaluator asks.',
      skip: 'Without a worked-out rate you end up pushing by feel, which usually means too fast.',
      early: 'You cannot work out a rate until you have looked up the drug’s required push time in the reference.',
      traps: ['Treating these examples as standing doses or as rules for every drug.', 'Pushing the drug slowly, then flushing the drug left in the tubing in fast.']
    },
    'ivpush:detail-calculate': {
      what: 'Working out the volume to draw up (dose ordered ÷ concentration on hand × volume) and checking the product label against the MAR.',
      purpose: 'To make the amount in the syringe exactly match the order.',
      how: ['Use the formula: desired ÷ have × volume (e.g. 20 mg ordered, 10 mg/mL on hand = 2 mL).', 'Do any independent double-check your facility requires (high-alert drugs).', 'Compare the label with the MAR when you pick up the drug, when you prepare it, and before you give it.', 'Check the expiry date and that the vial or ampule is intact, clear and not discolored.'],
      now: 'After you know the order, the patient is safe for it, and the reference tells you the concentration. Before labeling, because you label what you have drawn up.',
      skip: 'Math errors with IV push go straight into the bloodstream with no time to catch them. Expired or damaged product may not work or may be contaminated.',
      early: 'You need the confirmed order and the reference concentration/dilution first, otherwise you are calculating from guesses.',
      traps: ['Moving a decimal (0.2 mL vs 2 mL).', 'Mixing up mg and mcg.', 'Skipping the second label check just before giving it.']
    },
    'ivpush:detail-label': {
      what: 'Preparing the dose cleanly, putting a label on the medication syringe, and gathering everything you will need at the bedside.',
      purpose: 'So the drug syringe can never be mistaken for a plain saline flush, and so you do not have to leave the patient mid-procedure to get supplies.',
      how: ['Clean hands; draw up using aseptic technique (no touching the needle, syringe tip or plunger shaft).', 'Label the medication syringe with drug name and dose (and anything else policy requires).', 'Never use a pre-filled saline flush syringe to mix or hold medication.', 'Gather: compatible saline flushes, alcohol/antiseptic pads, a timer or watch with seconds, gloves, sharps container.'],
      now: 'Right after drawing up the dose, before leaving the medication area. An unlabeled syringe should never leave your hands.',
      skip: 'An unlabeled drug syringe that looks like a flush can be pushed fast by mistake, giving an unintended bolus.',
      early: 'You cannot label a syringe before the dose has been calculated and drawn up.',
      traps: ['Drawing medication into a pre-filled flush syringe.', 'Labeling later at the bedside.', 'Forgetting the timer, then guessing the rate.']
    },
    'ivpush:detail-identify': {
      what: 'At the bedside, confirming the patient’s identity with two identifiers (usually full name and date of birth), checked against the wristband and the MAR.',
      purpose: 'The final check that this medication is for this person.',
      how: ['Ask the patient to state their full name and date of birth (open question, not “are you John?”).', 'Compare with the wristband.', 'Compare with the MAR.', 'Explain what you are giving and why; close the curtain for privacy.'],
      now: 'It is the first thing you do with the patient. Nothing medication-related happens in the room until you know you have the right person.',
      skip: 'Wrong-patient errors: the most preventable and most serious medication error.',
      early: 'It comes after preparation is done. Identifying the patient before the dose is even prepared means you would have to leave and come back, and the check would not be with the medication in hand.',
      traps: ['Using room number or bed as an identifier.', 'Asking a yes/no question (“Are you Mr. Smith?”).', 'Checking only the wristband, not the MAR.']
    },
    'ivpush:detail-allergy': {
      what: 'Checking the allergy band and record, and asking the patient what reactions they have had and how bad.',
      purpose: 'To catch an allergy before the drug goes straight into a vein, where a reaction is fast and cannot be undone.',
      how: ['Look at the allergy band and allergy record.', 'Ask: “What medication allergies do you have, and what happened?”', 'Ask how severe it was (rash vs throat swelling).', 'If there is a relevant allergy, do not give it; clarify with the prescriber.'],
      now: 'Right after identifying the patient: you need to know who they are first, and allergies must be cleared before you touch the IV.',
      skip: 'IV drugs act within seconds; anaphylaxis from an IV push can happen before you finish pushing.',
      early: 'You need to identify the patient first, otherwise you could be confirming someone else’s allergies.',
      traps: ['Accepting “no allergies” on the record without asking.', 'Not asking what the reaction was.']
    },
    'ivpush:detail-report': {
      what: 'Telling the patient what to tell you during the push: pain, burning, swelling or leaking at the IV site, or suddenly feeling unwell.',
      purpose: 'The patient often feels infiltration or a reaction before you can see it. This makes them your early warning system.',
      how: ['Say: “Tell me right away if this burns, hurts, swells, or you suddenly feel unwell.”', 'Make sure they understand and can tell you.'],
      now: 'Before you start touching the line, so they know what to watch for from the first flush.',
      skip: 'An infiltration or reaction can go on longer because the patient did not know it mattered.',
      early: 'It comes after confirming identity and allergies: you first make sure you should be giving this drug at all.',
      traps: ['Telling them after you have already started pushing.']
    },
    'ivpush:detail-hands': {
      what: 'Hand hygiene, then clean (non-sterile) gloves, plus any other protection needed. Set the bed and workspace to a safe height.',
      purpose: 'Protects the patient from your hands and you from blood exposure. Gloves do not replace hand hygiene.',
      how: ['Wash or sanitize hands.', 'Put on clean gloves.', 'Add other precautions if the patient is on isolation.', 'Raise the bed to working height and clear a work area.'],
      now: 'Right before you touch the IV line. After teaching, because you talk to the patient first; before tracing and handling the line.',
      skip: 'Germs on hands can be carried into the IV, causing a bloodstream infection.',
      early: 'Putting gloves on before identifying the patient and checking allergies means you would be handling the MAR and the room with dirty gloves.',
      traps: ['Putting gloves on without hand hygiene first.', 'Touching the chart or your pocket with gloves, then the IV.']
    },
    'ivpush:detail-trace': {
      what: 'Following the IV tubing with your hand from the connector all the way to where it enters the patient, then looking at and asking about the site.',
      purpose: 'To make sure you are connecting to the right line and that the IV is working and healthy (no redness, swelling, coolness, leaking, pain).',
      how: ['Trace the line from the port to the insertion site.', 'Inspect for redness, swelling, hardness, coolness, leaking or a loose dressing.', 'Ask about pain or burning.', 'If fluid is running, check compatibility with your drug and pause or use the correct port per protocol.'],
      now: 'After gloves, before cleaning the connector: no point scrubbing a port on the wrong line or on a failed IV.',
      skip: 'Pushing into the wrong line (e.g. an arterial or epidural line) or into an infiltrated IV can injure tissue or cause serious harm.',
      early: 'You must have clean hands and gloves on before handling the line.',
      traps: ['Assuming the closest port is the right line.', 'Ignoring mild swelling or pain.', 'Pushing an incompatible drug into a running infusion.']
    },
    'ivpush:detail-scrub': {
      what: 'Scrubbing the needleless connector (hub) with alcohol or the approved antiseptic using friction, then letting it air dry fully. The manual says 15 seconds with alcohol.',
      purpose: 'Kills organisms on the hub so they are not pushed into the bloodstream.',
      how: ['Scrub the top and sides of the hub with friction for the required time (15 seconds per the manual).', 'Let it dry completely; do not blow on or fan it.', 'Do not touch it after scrubbing.', 'Repeat the scrub every time you connect something new.'],
      now: 'Immediately before the first connection. After tracing the line, because you need to know it is the right, working line first.',
      skip: 'Connecting to a dirty or wet hub is a leading cause of central line and IV bloodstream infections.',
      early: 'You scrub right before connecting; scrubbing before tracing and checking the site risks re-contamination while you assess.',
      traps: ['A quick wipe instead of a 15-second scrub.', 'Connecting while still wet.', 'Scrubbing once and reusing it for all three connections.']
    },
    'ivpush:detail-flush-ready': {
      what: 'Getting the first saline flush ready (air removed without touching the tip) and opening the clamp on the saline lock extension.',
      purpose: 'So the flush can go in without air and the line is open for checking patency.',
      how: ['Expel air from the flush per its instructions, keeping the tip covered or untouched.', 'Release the clamp on the extension set if it has one.'],
      now: 'After the hub is scrubbed and dry, right before you connect to test patency.',
      skip: 'A closed clamp makes it feel blocked; air in the syringe can be pushed into the vein.',
      early: 'You open the line only once the hub is disinfected and you are about to connect.',
      traps: ['Touching the syringe tip while removing air.', 'Forgetting the clamp, then pushing harder.']
    },
    'ivpush:detail-patency': {
      what: 'Connecting the saline flush and gently flushing to check that the IV is open and in the vein (patent). The manual says 3–5 mL; use the actual device plan.',
      purpose: 'To prove the IV works before you push medication through it.',
      how: ['Connect the flush aseptically.', 'Flush gently; it should go in easily.', 'Watch the site and ask about pain.', 'Stop if there is resistance, swelling, pain or leaking. Do not force it.'],
      now: 'Before the medication: you never push a drug into a line you have not proven works.',
      skip: 'The drug could go into the tissue (infiltration/extravasation), causing pain, tissue damage, and the patient not getting the dose.',
      early: 'You need a disinfected hub, a ready flush and an open clamp first.',
      traps: ['Forcing past resistance (can dislodge a clot into the bloodstream or rupture the vein).', 'Not watching the site while flushing.']
    },
    'ivpush:detail-connect-drug': {
      what: 'Taking off the flush syringe and attaching the labeled medication syringe to the hub without contaminating either.',
      purpose: 'To attach the drug to a line you have just proven is open, without carrying germs from your gloves, the syringe tip or the hub into the bloodstream.',
      how: ['Remove the flush syringe.', 'Scrub the hub again if your protocol requires it between connections.', 'Attach the medication syringe (needleless) without touching its tip.'],
      now: 'Only after patency is confirmed with the saline flush. The flush proves the IV is in the vein and open; only then is it safe to attach the drug.',
      skip: 'Touching the syringe tip or hub can introduce bacteria straight into the blood.',
      early: 'Connecting the drug before checking patency means you might push it into a blocked or infiltrated IV.',
      traps: ['Setting the syringe tip down on the bed.', 'Skipping the re-scrub between syringes.']
    },
    'ivpush:detail-time-drug': {
      what: 'Pushing the medication at the exact rate from the drug reference, timed with a watch or timer, while watching the patient and the site.',
      purpose: 'Giving the drug too fast is the biggest danger of IV push. Timing it prevents an accidental bolus.',
      how: ['Use the rate you worked out (e.g. 2 mL/min = 0.5 mL every 15 seconds).', 'Follow the timer, in small even increments.', 'Watch the site and the patient’s face, breathing and response.', 'Stop if the patient reports pain, burning or feeling unwell.'],
      now: 'Right after connecting the medication syringe.',
      skip: 'Too fast can cause hypotension, arrhythmias, respiratory depression, or hearing damage (furosemide).',
      early: 'The drug syringe has to be connected to a patent, checked line first.',
      traps: ['Counting in your head instead of using a timer.', 'Using “push-pause” flushing technique for the drug itself.', 'Looking at the syringe and not the patient.']
    },
    'ivpush:detail-connect-flush': {
      what: 'Getting the final saline flush ready (no air, tip clean) and connecting it after the drug, scrubbing the hub again as required.',
      purpose: 'To push the drug still sitting in the connector and tubing into the patient.',
      how: ['Prepare the flush without air and without touching the tip.', 'Remove the medication syringe.', 'Scrub the hub per protocol.', 'Connect the flush.'],
      now: 'After all the medication has been given from the syringe.',
      skip: 'Without a final flush, part of the dose stays in the tubing and the patient does not get the full dose (and the next person flushing gives a surprise bolus).',
      early: 'You cannot connect the final flush until the medication syringe is empty and removed.',
      traps: ['Forgetting to scrub between syringes.']
    },
    'ivpush:detail-clear-dose': {
      what: 'Flushing the drug left in the tubing at the same slow rate as the drug, then finishing the flush to lock the line. The manual lists 3–5 mL.',
      purpose: 'The drug left in the tubing is part of the dose, so it must go in at the drug’s safe rate.',
      how: ['Flush the first part (the tubing volume holding drug) at the medication rate.', 'Then finish the rest of the flush per protocol.', 'Watch the site.', 'Clamp/lock the line as the device requires.'],
      now: 'Right after connecting the final flush. The first part of this flush is still medication (whatever is sitting in the connector and extension tubing), so it is timed like the drug.',
      skip: 'Fast-flushing the drug left in the tubing gives a rapid bolus of drug, the exact thing timing was preventing.',
      early: 'The final flush has to be prepared and connected first.',
      traps: ['Giving the drug slowly, then flushing it fast.']
    },
    'ivpush:detail-dispose': {
      what: 'Restarting any infusion that was paused (or locking the saline lock), putting syringes and needles in the sharps container, removing gloves and cleaning hands.',
      purpose: 'Leave the line safe and get rid of sharps safely.',
      how: ['Restart the ordered compatible infusion or lock the device.', 'Dispose of syringes and any filter needles in the puncture-proof sharps container.', 'Remove gloves, then hand hygiene.'],
      now: 'After the final flush, when the procedure at the line is finished.',
      skip: 'A paused infusion left off means missed fluids or drips; loose sharps cause needlestick injuries.',
      early: 'You cannot clean up while the drug and flush are still being given.',
      traps: ['Forgetting to restart a paused infusion.', 'Recapping a needle.']
    },
    'ivpush:detail-record': {
      what: 'Going back to check how the patient responded and how the site looks, making the patient safe and comfortable, and documenting.',
      purpose: 'IV drugs act fast, so you check whether it worked and whether there are side effects. The chart must show exactly what was given.',
      how: ['Reassess: the intended effect (pain score, urine output, BP), side effects and the IV site.', 'Bed low and locked, call light within reach.', 'Document drug, dose, route/access, time, assessments, response, and any held dose or escalation.'],
      now: 'Last: you can only record what actually happened after it happened.',
      skip: 'Missed adverse effects; another nurse may give a duplicate dose because yours was not documented.',
      early: 'Never document before giving: if something changes, the record is wrong.',
      traps: ['Charting before giving.', 'Not reassessing (e.g. pain 30 minutes after morphine).']
    },
    'ivpush:detail-viva-1': {
      what: 'An “explain when asked” item: what accuracy means for IV push.',
      purpose: 'The evaluator wants to hear that you check more than the dose.',
      how: ['Say: right patient, right drug, right dose, right formulation, right route, right time, and right documentation of the response.'],
      now: 'There is no fixed moment for this: the evaluator can ask at any point, often at the end. Answer out loud; it is graded as a printed objective on your sheet, separate from the hands-on steps.',
      skip: 'Missing a printed objective can cost points even when your hands do everything right.',
      early: 'It is an explain-when-asked objective, not something you do with your hands, so it is never the next physical step. When the question is what comes next, pick the hands-on action.',
      traps: ['Listing only “five rights” and leaving out formulation and documentation of response.']
    },
    'ivpush:detail-viva-2': {
      what: 'An “explain when asked” item: the expected effect and adverse effects of the actual drug, how you monitor, and what you do in an emergency.',
      purpose: 'Shows you know what you are pushing and what to watch for.',
      how: ['Name the expected effect (e.g. morphine: pain relief; furosemide: urine output).', 'Name key adverse effects (e.g. morphine: respiratory depression, low BP; furosemide: low K+, low BP, ototoxicity if pushed fast).', 'Say how you monitor (RR, sedation, BP, output) and what you do (stop, stay, call, reversal agent such as naloxone).'],
      now: 'There is no fixed moment for this: the evaluator can ask at any point, often at the end. Answer out loud; it is graded as a printed objective on your sheet, separate from the hands-on steps.',
      skip: 'You cannot catch a reaction you do not know to look for.',
      early: 'It is an explain-when-asked objective, not something you do with your hands, so it is never the next physical step. When the question is what comes next, pick the hands-on action.',
      traps: ['Only knowing the drug’s purpose and not its dangers.']
    },
    'ivpush:detail-viva-3': {
      what: 'An “explain when asked” item: which lab results matter for this drug and what you do when they are unsafe.',
      purpose: 'Shows you know labs can make a correct order unsafe.',
      how: ['Examples: potassium before furosemide; renal function (creatinine/BUN) for drugs cleared by the kidneys; glucose before insulin.', 'Unsafe result: hold, notify the prescriber, document.'],
      now: 'There is no fixed moment for this: the evaluator can ask at any point, often at the end. Answer out loud; it is graded as a printed objective on your sheet, separate from the hands-on steps.',
      skip: 'A drug given against an unsafe lab can cause arrhythmias or toxicity.',
      early: 'It is an explain-when-asked objective, not something you do with your hands, so it is never the next physical step. When the question is what comes next, pick the hands-on action.',
      traps: ['Knowing the lab but not saying you would hold and notify.']
    },
    'ivpush:detail-viva-4': {
      what: 'An “explain when asked” item: checking when the last dose was given, and only titrating when the order allows it.',
      purpose: 'Prevents double dosing and giving more or less than ordered.',
      how: ['Say you check the MAR for the last actual dose time.', 'Give the prescribed dose; only use “start low, titrate” language if the order or protocol actually authorizes a range/titration.'],
      now: 'There is no fixed moment for this: the evaluator can ask at any point, often at the end. Answer out loud; it is graded as a printed objective on your sheet, separate from the hands-on steps.',
      skip: 'Duplicate PRN doses, or a nurse changing a dose without authority.',
      early: 'It is an explain-when-asked objective, not something you do with your hands, so it is never the next physical step. When the question is what comes next, pick the hands-on action.',
      traps: ['Saying you would “give a smaller dose to be safe” when the order is not a range.']
    }
  });
  if (typeof module === 'object' && module.exports) module.exports = W;
})(typeof window === 'object' ? window : globalThis);
