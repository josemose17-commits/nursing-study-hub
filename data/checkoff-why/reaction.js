/* Full breakdown for every suspected transfusion reaction checkpoint. See ivpush.js for the fields. */
(function (root) {
  'use strict';
  const W = root.CHECKOFF_WHY = root.CHECKOFF_WHY || {};
  Object.assign(W, {
    'reaction:detail-stop': {
      what: 'Stopping the blood flow immediately when you suspect a reaction (fever, chills, back or flank pain, chest pain, hives, itching, wheezing, short of breath, low BP, fast heart rate, dark urine, sense of doom). Stay with the patient and call for help.',
      purpose: 'Every additional mL of the product makes the reaction worse. Stopping is the single most important action.',
      how: ['Clamp/stop the blood immediately.', 'Stay with the patient; do not leave to make calls.', 'Call for help (call light, colleague); call a rapid response/code if the patient is deteriorating.', 'Say: “I am stopping the transfusion and getting help while I check your breathing and circulation.”'],
      now: 'First, the moment you suspect a reaction. Everything else comes after the blood is stopped.',
      skip: 'Continuing a hemolytic reaction can lead to kidney failure, shock, DIC and death.',
      early: 'Nothing comes before stopping the transfusion.',
      traps: ['Slowing the rate instead of stopping.', 'Leaving the patient to call the provider.', 'Waiting to “see if it gets worse”.']
    },
    'reaction:detail-assess': {
      what: 'Checking airway, breathing, circulation, level of consciousness and vital signs, listening to heart and lungs, and giving oxygen or emergency support as the protocol allows.',
      purpose: 'Stabilizing the patient comes before paperwork or investigations.',
      how: ['Airway: open, any swelling or stridor?', 'Breathing: rate, effort, SpO2, wheezes or crackles (crackles suggest fluid overload).', 'Circulation: BP, heart rate, skin.', 'Mental status; temperature.', 'Give oxygen and raise the head of bed if short of breath, per protocol.'],
      now: 'Immediately after stopping the transfusion. Once the source is stopped, the patient’s airway, breathing and circulation come before calls, paperwork or specimens.',
      skip: 'Anaphylaxis or shock can progress quickly if not recognized and supported.',
      early: 'You stop the source first, otherwise the reaction keeps getting worse while you assess.',
      traps: ['Running to the phone before assessing.']
    },
    'reaction:detail-no-flush': {
      what: 'Not flushing the tubing that has blood in it into the patient.',
      purpose: 'The old tubing is full of the product causing the reaction. Flushing pushes more of it into the patient.',
      how: ['Do not open the saline on the old Y-set to flush.', 'Do not push a flush through the hub while the blood tubing is attached.'],
      now: 'Right away, before you do anything with the line.',
      skip: 'You give the patient another dose of the reacting product.',
      early: 'You stop the blood and assess first; this rule governs how you handle the line next.',
      traps: ['Opening the saline side of the Y-set “to keep the vein open”.']
    },
    'reaction:detail-disconnect': {
      what: 'Disconnecting the blood tubing from the IV at the hub, using gloves and aseptic technique, without losing the IV.',
      purpose: 'Separates the patient from the reacting product while keeping IV access for emergency drugs.',
      how: ['Gloves on.', 'Disconnect the blood set at the hub.', 'Cap the end of the blood tubing to keep it for the blood bank.', 'Keep the IV catheter in place.'],
      now: 'After stopping and assessing, before setting up new saline.',
      skip: 'The product stays attached; or you lose IV access you need for treatment.',
      early: 'Stop the blood and assess the patient first. Disconnecting is a line-management step that comes once the patient is being supported.',
      traps: ['Pulling out the IV catheter.', 'Throwing away the tubing.']
    },
    'reaction:detail-new-access': {
      what: 'Keeping the IV open with NEW tubing and 0.9% sodium chloride (normal saline), or using another IV.',
      purpose: 'The patient may need emergency medications (epinephrine, antihistamines, diuretics) and fluids through a working IV.',
      how: ['Spike a new bag of 0.9% saline with new tubing.', 'Prime it, scrub the hub, connect.', 'Run at the rate ordered (keep vein open unless ordered otherwise).'],
      now: 'Right after the blood set is disconnected, so the vein stays open for emergency drugs and fluids with no blood-containing tubing attached.',
      skip: 'No route for emergency drugs; losing the IV during a reaction can be life-threatening.',
      early: 'The old blood set has to be disconnected first.',
      traps: ['Reusing the old tubing.']
    },
    'reaction:detail-notify': {
      what: 'Calling the provider and the blood bank (transfusion service) and reporting what happened.',
      purpose: 'The provider orders treatment; the blood bank starts the investigation and checks other units.',
      how: ['Report: unit number, start time, how much was given, when symptoms began, symptoms, vital signs, what you have done.', 'If help is available, delegate the call so you stay with the patient.'],
      now: 'Once the patient is supported and the line is safe. Delegate earlier if someone else is there.',
      skip: 'Delayed treatment orders; other patients may get units from the same problem.',
      early: 'The patient comes first: stop, assess, secure the line.',
      traps: ['Calling only the provider and not the blood bank.']
    },
    'reaction:detail-check': {
      what: 'Re-checking the patient’s identity against the unit and paperwork, and looking at the bag again.',
      purpose: 'A clerical mismatch (wrong blood) is the most common cause of severe hemolytic reactions, and it can mean another patient got the wrong blood too.',
      how: ['Compare wristband, form and unit number again.', 'Inspect the bag: color, clots, bubbles, leaks.', 'Do this without delaying the patient’s care.'],
      now: 'After notification, in the investigation phase.',
      skip: 'A mismatch goes unrecognized and could affect another patient.',
      early: 'Patient stabilization and notification come first.',
      traps: ['Fixing the paperwork instead of reporting the mismatch.']
    },
    'reaction:detail-preserve': {
      what: 'Keeping the blood bag, tubing and forms and sending them to the blood bank in biohazard packaging.',
      purpose: 'The blood bank tests the actual product to find the cause (incompatibility, bacteria).',
      how: ['Keep bag and tubing attached and capped.', 'Include the forms.', 'Package as biohazard per blood bank procedure and send.'],
      now: 'In the investigation phase, after the patient is safe.',
      skip: 'The blood bank cannot test the product and tubing, so the cause (wrong unit, bacterial contamination, antibodies) may never be found, and other patients could receive units with the same problem.',
      early: 'The patient comes first: stop, assess, secure the line and notify before packaging the product.',
      traps: ['Throwing the bag away.']
    },
    'reaction:detail-blood-sample': {
      what: 'Drawing fresh blood samples the blood bank requests, labeled at the bedside. The manual says from the opposite arm (not the transfusion arm).',
      purpose: 'Testing the patient’s blood for hemolysis and repeating the type and crossmatch.',
      how: ['Draw from the opposite extremity or per protocol so transfused blood does not contaminate the sample.', 'Label at the bedside with two identifiers.', 'Common tests: repeat type and crossmatch, direct antiglobulin test (DAT), CBC, bilirubin, per order.'],
      now: 'In the investigation phase, once the patient is supported and the provider and blood bank are notified. The blood bank tells you which tubes to send.',
      skip: 'The blood bank cannot confirm the type of reaction.',
      early: 'Stabilize the patient and notify the provider and blood bank first; they direct which samples are needed.',
      traps: ['Drawing from the arm the blood was running into.']
    },
    'reaction:detail-urine': {
      what: 'Collecting a urine sample when ordered or required by protocol.',
      purpose: 'Checks for hemoglobin in the urine, a sign red cells are being destroyed (hemolysis).',
      how: ['Collect a urine sample.', 'Label correctly and send.', 'Watch urine color and output (dark, red or decreasing output is concerning).'],
      now: 'In the investigation phase, when the reaction protocol or provider requires it. Usually the first voided urine after the reaction.',
      skip: 'Missed hemoglobinuria (hemoglobin in the urine, from red cells being destroyed), which signals hemolysis and risk of acute kidney injury.',
      early: 'Stabilize the patient and notify first; specimens follow once the patient is safe.',
      traps: ['Ignoring dark or reduced urine.']
    },
    'reaction:detail-treat': {
      what: 'Giving the treatments the provider orders for the specific reaction. Never restart the blood on your own.',
      purpose: 'Each reaction needs different treatment: anaphylaxis (epinephrine), allergic (antihistamine), fluid overload (diuretic, sit up, oxygen), febrile (antipyretic), hemolysis (fluids, kidney protection).',
      how: ['Give ordered medications with normal checks.', 'Support breathing and circulation.', 'Do not restart the transfusion unless the provider orders it; never after a severe reaction.'],
      now: 'Once the provider gives orders for this specific reaction. Emergency protocols (e.g. anaphylaxis) may allow some treatment immediately.',
      skip: 'The reaction progresses untreated: airway swelling in anaphylaxis, pulmonary edema in fluid overload, kidney failure and shock in hemolysis.',
      early: 'You need the provider’s orders (or the emergency protocol) first, because each reaction type is treated differently.',
      traps: ['Restarting the blood once hives settle without an order.']
    },
    'reaction:detail-monitor': {
      what: 'Checking vital signs, breathing, circulation, symptoms and intake/output frequently after the reaction.',
      purpose: 'One improved set of vitals does not mean the patient is out of danger.',
      how: ['Vital signs frequently per protocol (e.g. every 15 minutes initially).', 'Watch breathing, lung sounds, urine output and color.', 'Escalate any deterioration.'],
      now: 'Continues after treatment begins and for as long as the response plan says, with frequent vital signs and assessment.',
      skip: 'Late deterioration (shock, kidney failure) missed.',
      early: 'It follows the immediate response (stop, assess, secure line, notify) and treatment orders.',
      traps: ['Stopping monitoring after the first improvement.']
    },
    'reaction:detail-record': {
      what: 'Documenting everything and handing over: when it started, unit, volume given, time stopped, assessments, treatments, who you notified, specimens, and what happened to the product. Complete an incident/event report.',
      purpose: 'A clear timeline supports ongoing care and the investigation.',
      how: ['Record onset, unit number, volume infused, time stopped.', 'Record assessments, vitals, interventions, notifications, specimens, product returned.', 'Complete the transfusion reaction/event report.', 'Hand over to the next nurse.'],
      now: 'Last, once the patient is stable and care is handed over. Document as soon as you can so the timeline is accurate.',
      skip: 'Missing information for the investigation and for future transfusions.',
      early: 'Patient care comes before documentation: never pause to chart while the patient is unstable.',
      traps: ['Not recording volume infused.']
    }
  });
  if (typeof module === 'object' && module.exports) module.exports = W;
})(typeof window === 'object' ? window : globalThis);
