/* Full breakdown for every blood transfusion checkpoint. See ivpush.js for the fields. */
(function (root) {
  'use strict';
  const W = root.CHECKOFF_WHY = root.CHECKOFF_WHY || {};
  Object.assign(W, {
    'blood:detail-order': {
      what: 'Reading the transfusion order: why it is given (indication), which component (packed red cells, platelets, plasma), how many units, the rate, and any ordered premedication.',
      purpose: 'Everything about the transfusion comes from this order. You need to know exactly what product and plan is intended.',
      how: ['Check the indication (e.g. Hgb 6.8 with symptoms).', 'Check component, number of units, rate/time per unit.', 'Check if premedication (e.g. acetaminophen, diphenhydramine) is actually ordered.', 'Check special requirements (irradiated, CMV-negative, leukoreduced).'],
      now: 'First, before consent or anything else: the rest of the procedure depends on what is ordered.',
      skip: 'Hanging the wrong component, the wrong number of units, or running it at the wrong rate.',
      early: 'Nothing comes before this: it is only the answer at the very start.',
      traps: ['Assuming premedication is always given.', 'Missing a special product requirement such as irradiated blood.']
    },
    'blood:detail-consent': {
      what: 'Making sure the patient has signed informed consent for the transfusion (risks, benefits, alternatives explained).',
      purpose: 'Transfusion is a procedure with real risks; the patient has the right to agree or refuse. Without consent you cannot start.',
      how: ['Find the signed consent form in the record.', 'Check it covers this transfusion and is complete (signature, date, witness as required).', 'If missing or unclear, stop and have the provider obtain consent.', 'Respect refusal (e.g. Jehovah’s Witness) and notify the provider.'],
      now: 'Right after reading the order, before you prepare the patient or collect blood: no point collecting a unit that cannot be given.',
      skip: 'Giving a transfusion without consent is a legal and ethical violation even if the blood is correct.',
      early: 'You need to know what is ordered before checking that consent covers it.',
      traps: ['Collecting the blood first and finding no consent afterward.']
    },
    'blood:detail-patient': {
      what: 'At the bedside: hand hygiene, two identifiers, asking about previous transfusion reactions and allergies, checking the patient’s current state, and teaching what to report.',
      purpose: 'You need to know how the patient is before blood starts, so you can tell if a new symptom is a reaction. And the patient should know what to tell you.',
      how: ['Hand hygiene, two identifiers.', 'Ask about past transfusions and any reactions.', 'Note current symptoms (already itchy? short of breath? fever?).', 'Explain the procedure; check they understand.', 'Teach: “Call me immediately for chills, itching, back or chest pain, trouble breathing, or feeling suddenly unwell.”'],
      now: 'After order and consent, before premedication and baseline vitals.',
      skip: 'You might mistake a pre-existing symptom for a reaction, or miss a real reaction because the patient did not know to tell you.',
      early: 'Order and consent come first: they determine whether there will be a transfusion at all.',
      traps: ['Skipping teaching because the patient “has had blood before”.']
    },
    'blood:detail-premed': {
      what: 'Giving medication before the transfusion (often acetaminophen or diphenhydramine) ONLY if the provider ordered it.',
      purpose: 'Some patients with prior febrile or allergic reactions get premedicated to reduce symptoms.',
      how: ['Confirm there is an actual order.', 'Do the normal medication checks.', 'Give it at the right time before the transfusion (often about 30 minutes).'],
      now: 'Before the transfusion starts, timed so it is working when blood begins. Skip this step entirely if there is no order.',
      skip: 'If ordered and missed, the patient may have a preventable reaction. If not ordered, giving it is a medication error.',
      early: 'You need to have identified and assessed the patient first.',
      traps: ['Giving premeds “routinely” without an order.', 'Premeds can mask early reaction signs (fever), so watch closely anyway.']
    },
    'blood:detail-access': {
      what: 'Making sure there is a working IV suitable for blood (often 18–20 gauge for adults) and taking baseline vital signs right before starting.',
      purpose: 'Blood must start promptly once it arrives, so the IV has to be ready. Baseline vitals are what you compare against to spot a reaction.',
      how: ['Check the IV is patent and the site is healthy; size suitable per policy.', 'Assess fluid-overload risk (heart failure, kidney disease, elderly) and lung sounds.', 'Take temperature, pulse, respirations, blood pressure, oxygen saturation within the allowed time before starting (often within 30 minutes).', 'Record any symptoms already present.'],
      now: 'Before collecting the blood: once blood is picked up the clock starts, so the patient must be ready first.',
      skip: 'No baseline means you cannot prove a fever or BP drop is new. A bad IV delays starting and the unit may expire.',
      early: 'You need the patient identified and assessed first.',
      traps: ['Collecting blood, then discovering the IV does not work.', 'Taking baseline vitals hours earlier.']
    },
    'blood:detail-collect': {
      what: 'Picking up the blood unit from the blood bank only when you are ready to start.',
      purpose: 'Blood has strict time limits once out of the blood bank (commonly must start within about 30 minutes and finish within 4 hours, per policy).',
      how: ['Make sure consent, IV, baseline vitals and supplies are ready.', 'Collect following the blood bank’s identification process.', 'Bring it straight to the patient; never store it in a unit fridge.'],
      now: 'Last step of preparation: only when everything else is ready.',
      skip: 'Blood that sits out too long can grow bacteria and must be returned or discarded.',
      early: 'Collecting before the patient, consent and IV are ready wastes the time window.',
      traps: ['Picking up blood “to save time” before the IV is placed.']
    },
    'blood:detail-ppe': {
      what: 'Hand hygiene and gloves (plus other precautions if needed) before handling the blood product.',
      purpose: 'Blood is a body fluid: standard precautions protect you and the patient.',
      how: ['Hand hygiene.', 'Put on clean gloves.', 'Add eye protection if splashing is possible.'],
      now: 'Before handling the bag at the bedside for checks and spiking.',
      skip: 'Blood exposure to you; contamination of the set.',
      early: 'You first need to have the unit at the bedside ready to verify.',
      traps: ['Handling the bag with bare hands.']
    },
    'blood:detail-second-check': {
      what: 'A second qualified staff member (usually another RN) checks everything with you at the bedside: order, consent, labs, and the blood unit.',
      purpose: 'Two people checking at the bedside catches errors one person can miss. ABO mismatch can be fatal.',
      how: ['Second checker comes to the bedside (not at the desk).', 'Together recheck the order, consent, relevant labs (e.g. Hgb) and the component type.', 'Then go through each ID comparison together.'],
      now: 'Start of bedside verification, before the individual ID comparisons.',
      skip: 'Missing a wrong-patient or wrong-unit error that can cause an acute hemolytic reaction.',
      early: 'The unit has to be at the bedside first: the second check is done with the patient, the wristband and the actual bag together, not at the desk from memory.',
      traps: ['Doing the check at the nurses’ station.', 'One nurse reads while the other just listens: both must look.']
    },
    'blood:detail-stated-id': {
      what: 'Asking the patient to say their full name and date of birth and comparing with the blood bank form.',
      purpose: 'The patient’s own words are one independent source of identity.',
      how: ['Ask: “Please tell me your full name and date of birth.”', 'Compare to the blood bank form.', 'If the patient cannot answer, use the approved process (e.g. wristband and blood bank band).'],
      now: 'First of the ID comparisons, with the patient.',
      skip: 'A wrong-patient transfusion. Giving ABO-incompatible red cells can cause an acute hemolytic reaction (the patient’s antibodies destroy the donor cells) within minutes: fever, back pain, shock, kidney failure, death.',
      early: 'Second checker and PPE should be in place first.',
      traps: ['Asking “Are you Maria Lopez?” (yes/no).']
    },
    'blood:detail-band-id': {
      what: 'Reading the name and hospital ID number on the wristband and comparing with the transfusion paperwork.',
      purpose: 'A second identity source that matches the blood bank record.',
      how: ['Read name and medical record/hospital number on the wristband.', 'Compare letter by letter and number by number with the form.'],
      now: 'Right after the patient states their name and date of birth. The stated ID and the wristband are two independent sources that must both match the blood bank form.',
      skip: 'A wrong-patient transfusion. Patients with similar names, or a patient who is confused and answers to the wrong name, are caught by the wristband number.',
      early: 'Start with the patient stating their name and date of birth. The wristband check confirms that answer against the hospital ID number.',
      traps: ['Using room number or bed.']
    },
    'blood:detail-form-id': {
      what: 'Comparing the patient name and hospital ID on the form attached to the blood unit with the wristband.',
      purpose: 'Makes sure the paperwork attached to this bag belongs to this patient.',
      how: ['Look at the form attached to the actual bag.', 'Compare name and hospital ID with the wristband.'],
      now: 'After wristband ID, before unit number comparison.',
      skip: 'A bag meant for another patient, with the wrong form attached, could be hung.',
      early: 'Identify the patient first, then match the form to them.',
      traps: ['Checking a form that is lying separately rather than attached to the unit.']
    },
    'blood:detail-unit-id': {
      what: 'Comparing the unit number (donation number) on the blood bank form with the number printed on the bag.',
      purpose: 'Makes sure this bag is the exact unit that was crossmatched for this patient.',
      how: ['Read the unit number on the form.', 'Read the unit number on the bag label.', 'They must match exactly.'],
      now: 'After matching the attached form to the patient. Once you know the form belongs to this patient, you check the bag belongs to that form.',
      skip: 'Right patient, right paperwork, wrong bag: still a mismatch risk.',
      early: 'You first need to know the form attached to the bag belongs to this patient; only then does comparing the form’s unit number to the bag mean anything.',
      traps: ['Reading only the last few digits.']
    },
    'blood:detail-compatibility': {
      what: 'Checking the patient’s blood type and the unit’s blood type are compatible per the crossmatch, then checking the expiry date and the bag itself (no leaks, clots, unusual color or bubbles).',
      purpose: 'An incompatible unit can cause an acute hemolytic reaction (the body destroys the donor cells), which can be fatal.',
      how: ['Compare recipient ABO/Rh with the unit ABO/Rh and the crossmatch result.', 'Know compatible does not always mean identical (e.g. O-negative red cells can go to any type).', 'Check expiry date and time.', 'Inspect: no leaks, clots, clumps, dark or purple color, or gas bubbles.'],
      now: 'After all ID matching: once you know it is the right unit for the right patient, check it is safe to give.',
      skip: 'Hemolytic reaction or giving contaminated/expired blood.',
      early: 'You must confirm the unit belongs to this patient before checking compatibility.',
      traps: ['Thinking types must be identical.', 'Skipping the visual inspection.']
    },
    'blood:detail-mismatch': {
      what: 'The rule: if anything does not match or the bag looks wrong, do not start. Call the blood bank.',
      purpose: 'Every check must agree. A single discrepancy (even a spelling) means the unit cannot be given until resolved.',
      how: ['Stop: do not hang it.', 'Contact the blood bank right away.', 'Return the unit per blood bank instructions.', 'Never change paperwork to make it match.'],
      now: 'Applies the moment any check fails, before signing or spiking.',
      skip: 'A wrong or unsafe unit gets transfused. Most fatal transfusion reactions come from clerical and identification errors, not lab errors.',
      early: 'It only applies once the checks have been done and something does not match.',
      traps: ['“It’s just a typo, I’ll fix it.”']
    },
    'blood:detail-sign': {
      what: 'Both checkers sign the verification record once all checks match.',
      purpose: 'Documents that a full two-person bedside check was actually completed.',
      how: ['Both qualified checkers sign/complete the verification (paper or electronic).'],
      now: 'After every check is complete and matches, before setting up the tubing.',
      skip: 'No proof the check happened; legal and safety gap.',
      early: 'You sign only after the checks are complete. Signing first means signing for a check you have not done.',
      traps: ['Signing before checking, “to save time”.']
    },
    'blood:detail-label': {
      what: 'Keeping the blood bank form with the unit, opening the blood administration set cleanly, and labeling the tubing with date and time.',
      purpose: 'Traceability: anyone can see which unit is running and when the set was started.',
      how: ['Keep the form attached to or with the unit.', 'Check the set package is intact.', 'Open it without touching the spikes or connector.', 'Label the tubing with date/time.'],
      now: 'First set-up step, after verification is signed.',
      skip: 'If a reaction happens, nobody can tell which unit or set was used or when it started. A contaminated set can introduce bacteria straight into the blood.',
      early: 'Set-up starts only after verification is complete and signed.',
      traps: ['Removing the form from the bag.']
    },
    'blood:detail-clamps': {
      what: 'Using the correct blood administration set (with a filter, usually 170–260 micron) and closing all its clamps before spiking.',
      purpose: 'Closed clamps control flow so fluid does not run out while you set up.',
      how: ['Confirm it is a blood set with an in-line filter (often a Y-set with a saline side and a blood side).', 'Close all roller/slide clamps.'],
      now: 'Before spiking anything. Spiking with open clamps lets fluid pour through the set and air get in before you are ready.',
      skip: 'Fluid runs through and spills, the drip chamber does not fill properly, and air gets into the tubing.',
      early: 'You first open the set package and label it; you cannot close clamps on a set that is still in its wrapper.',
      traps: ['Using regular IV tubing without a blood filter.']
    },
    'blood:detail-uncover': {
      what: 'Taking the protective covers off the 0.9% sodium chloride (normal saline) bag port and the saline-side spike without touching either.',
      purpose: 'Keeps the saline port and the spike sterile so no bacteria enter the fluid path, and makes sure only 0.9% saline goes with blood.',
      how: ['Use only 0.9% sodium chloride (normal saline). Never dextrose (causes red cells to clump/lyse) or lactated Ringer’s (calcium causes clotting).', 'Remove the port cover and the spike cover without touching the exposed parts.'],
      now: 'After clamps are closed, right before spiking the saline.',
      skip: 'Contamination; wrong fluid can damage the red cells.',
      early: 'Close all the set clamps first, so nothing flows the moment you spike.',
      traps: ['Grabbing a dextrose or LR bag.']
    },
    'blood:detail-saline': {
      what: 'Pushing the spike into the saline bag and opening the saline clamp to prime. The blood-side spike stays covered and clamped.',
      purpose: 'Saline primes the set first. The blood branch stays protected until it is needed.',
      how: ['Insert the saline spike with a twist.', 'Hang the saline.', 'Open the saline clamp for priming.', 'Keep the blood spike capped and its clamp closed.'],
      now: 'After uncovering the saline port and the saline-side spike. Saline goes in first so the set is primed with a compatible fluid before any blood is involved.',
      skip: 'Contaminated blood branch or wrong fluid order.',
      early: 'The covers have to come off the saline port and spike first, without touching them.',
      traps: ['Spiking the blood bag first.']
    },
    'blood:detail-prime': {
      what: 'Squeezing the drip chamber so it fills (the manual says about halfway, with the filter covered) and priming the tubing with saline to remove all air.',
      purpose: 'Blood must pass through a fully wet filter; air in the line must be removed.',
      how: ['Squeeze the drip chamber until fluid covers the filter (about half full per the manual; follow the set’s instructions).', 'Open the main clamp and run saline to the end of the tubing until no air remains.', 'Close the clamp.'],
      now: 'After spiking saline, before spiking the blood.',
      skip: 'A dry filter can damage cells and slow flow; air in the line.',
      early: 'The saline has to be spiked and hanging first; you prime with saline, not blood.',
      traps: ['Filling the chamber only a little so the filter stays dry.']
    },
    'blood:detail-start': {
      what: 'Spiking the blood bag on the blood side, disinfecting the IV hub and connecting, tracing the line, and starting slowly at the ordered initial rate.',
      purpose: 'Starting slowly limits how much blood the patient gets if a severe reaction happens early.',
      how: ['Gently invert the bag; spike the blood port aseptically.', 'Manage the blood branch clamps per the set (saline closed, blood open).', 'Scrub the IV hub, let dry, connect.', 'Trace from bag to patient.', 'Start at the ordered slow initial rate (commonly about 2 mL/min for the first 15 minutes, per policy).', 'Watch the drip chamber and the patient.'],
      now: 'After priming. It is the moment the transfusion begins.',
      skip: 'Running it fast from the start means a reaction gives the patient a larger amount of incompatible blood.',
      early: 'Priming and all verification must be done first.',
      traps: ['Starting at the full rate.', 'Not tracing the line.']
    },
    'blood:detail-start-time': {
      what: 'Writing down the actual time the blood started.',
      purpose: 'The 4-hour time limit and reaction timing are measured from the start.',
      how: ['Record the start date/time on the transfusion form or electronic record.'],
      now: 'Right after the blood actually starts flowing. The 4-hour limit, the 15-minute watch and the vital-sign schedule all count from this time.',
      skip: 'Cannot tell if the unit exceeded its time limit or when symptoms began relative to the start.',
      early: 'Never record a start time before the blood actually starts.',
      traps: ['Recording the pick-up time as the start time.']
    },
    'blood:detail-early-watch': {
      what: 'Staying with the patient and watching closely during the first 15 minutes of each unit. (Your printed sheet says 5 minutes; current guidance is the first 15.)',
      purpose: 'The most dangerous reactions (acute hemolytic, anaphylaxis) usually start early.',
      how: ['Stay at the bedside.', 'Watch for fever, chills, back or flank pain, chest pain, hives, itching, shortness of breath, low BP, anxiety, dark urine.', 'Take vitals at 15 minutes.', 'If stable, increase to the ordered rate after 15 minutes.'],
      now: 'Immediately after starting. The first 15 minutes is when the most severe reactions (acute hemolytic, anaphylaxis) show up, so you stay at the bedside.',
      skip: 'A severe reaction can progress before anyone notices.',
      early: 'The transfusion has to be running first; the 15-minute clock starts when blood starts.',
      traps: ['Leaving after 5 minutes.', 'Turning up the rate before the 15-minute check.']
    },
    'blood:detail-observations': {
      what: 'Taking vital signs at set times during the transfusion and watching for reaction signs between them.',
      purpose: 'To catch later reactions such as fluid overload (TACO), lung injury (TRALI) or febrile reactions.',
      how: ['Vitals: baseline, at 15 minutes, then per policy (manual: 15 min, 30 min, then hourly), and at completion.', 'Check lung sounds and breathing in patients at risk of overload.', 'Act on symptoms immediately, not at the next scheduled check.'],
      now: 'Throughout the transfusion, after the early 15-minute watch.',
      skip: 'Missed fluid overload (TACO: shortness of breath, crackles, high BP), lung injury (TRALI: sudden breathing trouble, low oxygen), or a febrile reaction that shows up later in the unit.',
      early: 'It comes after the early close observation period.',
      traps: ['Waiting for the next scheduled vitals when the patient says they feel off.']
    },
    'blood:detail-react': {
      what: 'What you do if you suspect a reaction: STOP the blood immediately, keep the IV open with new tubing and normal saline, check ABCs, get help, and follow the reaction policy.',
      purpose: 'Every extra mL of incompatible blood makes the reaction worse. The patient matters more than finishing the unit.',
      how: ['Stop the transfusion; disconnect the blood tubing at the hub.', 'Keep the IV open with 0.9% saline using NEW tubing (so no blood in the old tubing is pushed in).', 'Check airway, breathing, circulation and vitals.', 'Call the provider and the blood bank; call a rapid response if unstable.', 'Recheck IDs; send the bag and tubing to the blood bank; collect blood/urine samples as ordered.'],
      now: 'Any time during the transfusion that a reaction is suspected.',
      skip: 'Continuing a hemolytic reaction can cause kidney failure, DIC, shock and death.',
      early: 'It applies only once the transfusion is running and symptoms appear.',
      traps: ['Slowing it down instead of stopping.', 'Flushing the old line (pushes more blood in).', 'Throwing the bag away.']
    },
    'blood:detail-finish': {
      what: 'When the unit is done: close the blood side, run saline to clear the blood left in the tubing (if the set instructions say to), take completion vitals and record the volume.',
      purpose: 'The blood in the tubing is part of the dose. Completion vitals check for reactions at the end.',
      how: ['Close the blood clamp.', 'Open the saline side to flush the line per set instructions.', 'Take and record vital signs at completion.', 'Record the volume infused.'],
      now: 'When the unit has finished infusing. Then you clear the line, take completion vitals and record the volume.',
      skip: 'Part of the unit not given; a late reaction missed.',
      early: 'The unit has to finish first. Closing the blood side and flushing early means the patient does not get the full unit.',
      traps: ['Forgetting completion vitals.']
    },
    'blood:detail-next-unit': {
      what: 'If another unit is ordered, doing the whole verification and monitoring process again for it. Changing or reusing the set only as policy allows.',
      purpose: 'A second bag is a new donor exposure; it needs every check again.',
      how: ['Pick up the next unit only when ready.', 'Repeat the two-person bedside verification.', 'Repeat the early 15-minute watch and vitals.', 'Replace the set if its time or unit limit is reached (often 4 hours or per policy).'],
      now: 'After the first unit is complete, if more are ordered.',
      skip: 'Second-unit mismatches happen when people skip checks because “we already checked”.',
      early: 'Only applies after the first unit is finished.',
      traps: ['Skipping the second check for unit two.']
    },
    'blood:detail-dispose': {
      what: 'Disposing of the empty bag and set per policy, removing gloves, hand hygiene, documenting, and leaving the patient safe with teaching about delayed reactions.',
      purpose: 'Finishes traceability and keeps the patient safe after the transfusion.',
      how: ['Dispose of bag/set in biohazard (or return to blood bank per policy). Keep them if a reaction is being investigated.', 'Remove gloves, hand hygiene.', 'Document unit number, start/end times, vitals, volume and response.', 'Call light within reach; teach to report fever, dark urine, jaundice or shortness of breath in the coming days.'],
      now: 'Last, after completion vitals: you can only record and clean up what has actually finished.',
      skip: 'Missing records; delayed reactions not reported.',
      early: 'You cannot finish up while the unit is still running.',
      traps: ['Throwing out the bag when a reaction occurred.']
    },
    'blood:detail-viva-1': {
      what: 'An “explain when asked” item: walking through the whole transfusion from setup to finish.',
      purpose: 'The evaluator wants to see you know the whole sequence.',
      how: ['Order and consent → assess and baseline → collect → two-person bedside check → set up with saline → start slow → 15-minute watch → vitals → finish → document.'],
      now: 'There is no fixed moment for this: the evaluator can ask at any point, often at the end. Answer out loud; it is graded as a printed objective on your sheet, separate from the hands-on steps.',
      skip: 'Under exam pressure, people forget whole sections (usually the second checker, the slow start or the reaction plan). Saying the sequence out loud is how you prove you know it.',
      early: 'It is an explain-when-asked objective, not something you do with your hands, so it is never the next physical step. When the question is what comes next, pick the hands-on action.',
      traps: ['Leaving out the reaction plan.']
    },
    'blood:detail-viva-2': {
      what: 'An “explain when asked” item: why each component is given.',
      purpose: 'Shows you know why the patient needs this product.',
      how: ['Packed red blood cells: increase oxygen-carrying capacity (anemia, blood loss).', 'Platelets: low platelets or platelet problems with bleeding risk.', 'Fresh frozen plasma: replaces clotting factors (bleeding with clotting problems).', 'Match the indication to the lab (Hgb, platelet count, INR).'],
      now: 'There is no fixed moment for this: the evaluator can ask at any point, often at the end. Answer out loud; it is graded as a printed objective on your sheet, separate from the hands-on steps.',
      skip: 'You cannot judge whether the transfusion worked.',
      early: 'It is an explain-when-asked objective, not something you do with your hands, so it is never the next physical step. When the question is what comes next, pick the hands-on action.',
      traps: ['Mixing up plasma and platelets.']
    },
    'blood:detail-viva-3': {
      what: 'An “explain when asked” item: stating each compatibility comparison one by one.',
      purpose: 'Shows you know exactly what is compared with what, one comparison at a time, instead of a vague “we checked the blood”.',
      how: ['Patient states name/DOB vs form.', 'Wristband name and ID vs form.', 'Form attached to the unit vs wristband.', 'Unit number on form vs bag.', 'ABO/Rh compatibility, expiry and bag inspection.', 'Compatible is not always identical (O-negative red cells are the universal donor; AB plasma is the universal plasma donor).'],
      now: 'There is no fixed moment for this: the evaluator can ask at any point, often at the end. Answer out loud; it is graded as a printed objective on your sheet, separate from the hands-on steps.',
      skip: 'Lumping checks together causes missed mismatches.',
      early: 'It is an explain-when-asked objective, not something you do with your hands, so it is never the next physical step. When the question is what comes next, pick the hands-on action.',
      traps: ['Saying types must always be identical.']
    },
    'blood:detail-viva-4': {
      what: 'An “explain when asked” item: signs of reactions, what to do, and what can happen.',
      purpose: 'Shows you can recognize and respond to a reaction.',
      how: ['Signs: fever, chills, back/flank pain, chest pain, hives, itching, wheezing, shortness of breath, low BP, fast heart rate, dark urine, sense of doom.', 'Action: stop, keep vein open with new tubing and saline, ABCs, notify provider and blood bank, follow the reaction pathway.', 'Consequences: acute hemolysis, kidney injury, shock, DIC, anaphylaxis, TACO, TRALI, death.'],
      now: 'There is no fixed moment for this: the evaluator can ask at any point, often at the end. Answer out loud; it is graded as a printed objective on your sheet, separate from the hands-on steps.',
      skip: 'A reaction recognized late is far more dangerous.',
      early: 'It is an explain-when-asked objective, not something you do with your hands, so it is never the next physical step. When the question is what comes next, pick the hands-on action.',
      traps: ['Saying you would slow the transfusion.']
    }
  });
  if (typeof module === 'object' && module.exports) module.exports = W;
})(typeof window === 'object' ? window : globalThis);
