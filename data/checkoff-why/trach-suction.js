/* Full breakdown for every tracheostomy suctioning checkpoint. See ivpush.js for the fields. */
(function (root) {
  'use strict';
  const W = root.CHECKOFF_WHY = root.CHECKOFF_WHY || {};
  Object.assign(W, {
    'trach-suction:detail-need': {
      what: 'Deciding whether the patient actually needs suction by assessing their breathing: lung sounds, cough, visible secretions, oxygen level. Identify the patient and the type of airway.',
      purpose: 'Suction is done when it is needed, not on a schedule. It is uncomfortable and has risks (low oxygen, airway trauma, slow heart rate).',
      how: ['Hand hygiene; two identifiers (without delaying an emergency).', 'Signs suction is needed: coarse crackles or gurgling over the trachea, visible secretions in the tube, ineffective cough, rising respiratory rate, falling SpO2, high ventilator pressures, restlessness.', 'Note baseline SpO2, heart rate and respiratory rate.', 'Identify the trach tube type and size.'],
      now: 'First: the assessment decides whether you suction at all, and gives the baseline you compare against.',
      skip: 'Unneeded suctioning causes hypoxia and trauma; no baseline means you cannot judge tolerance.',
      early: 'Nothing comes before deciding suction is needed.',
      traps: ['Suctioning “every 2 hours” without assessing.', 'Not recording baseline SpO2 and heart rate.']
    },
    'trach-suction:detail-gather': {
      what: 'Getting and checking everything before you start: suction machine and tubing, sterile suction catheter kit of the right size, oxygen, monitoring, PPE, sterile saline for rinsing, and emergency airway supplies.',
      purpose: 'Once the catheter is in, the patient’s airway is partly blocked and oxygen is being removed. You cannot pause to go find something.',
      how: ['Suction source and tubing working.', 'Sterile catheter kit, sized so the catheter takes up less than half the inside of the trach tube (common rule: catheter Fr ≈ trach size in mm × 2, check the table).', 'Oxygen source, pulse oximeter.', 'PPE: goggles/face shield, gown as needed, sterile gloves.', 'Sterile saline/water for rinsing.', 'At bedside: spare trach (same size and one smaller), obturator, bag-valve mask.'],
      now: 'After deciding suction is needed, before involving the patient.',
      skip: 'Leaving a hypoxic patient mid-procedure; a catheter that is too big can pull out too much air and collapse lung tissue.',
      early: 'First confirm suction is actually needed: you do not set up an invasive procedure for a patient who does not need it.',
      traps: ['Catheter too large.', 'No spare trach or obturator at the bedside.']
    },
    'trach-suction:detail-explain': {
      what: 'Telling the patient what will happen, that it may cause coughing, and how to signal if they are in distress (they cannot speak with many trachs). Provide privacy.',
      purpose: 'Reduces fear and gives them a way to tell you when they cannot tolerate it.',
      how: ['Say: “I will remove secretions briefly, restore your oxygen and pause to check how you are doing.”', 'Agree a signal (raise a hand) for “stop”.', 'Close the curtain.'],
      now: 'After you have the equipment ready, before positioning and starting.',
      skip: 'A frightened patient may fight the procedure; distress may be missed.',
      early: 'Assess and gather first so you know what you will be doing.',
      traps: ['Forgetting that the patient may not be able to talk.']
    },
    'trach-suction:detail-position': {
      what: 'Placing the patient in semi-Fowler’s (head of bed about 30–45°) if they can tolerate it, and raising the bed to a safe working height.',
      purpose: 'Upright helps breathing and lung expansion and makes coughing easier; good height protects your back and gives clear access to the trach.',
      how: ['Raise the head of bed to semi-Fowler’s as tolerated.', 'Raise the bed to working height.', 'Clear space around the trach.'],
      now: 'After explaining, before setting up the suction machine, so the patient is in the best breathing position before any oxygen is removed.',
      skip: 'Harder breathing and less effective cough; awkward access risks contaminating the catheter.',
      early: 'Explain first so the patient knows why you are moving them.',
      traps: ['Leaving the patient flat.']
    },
    'trach-suction:detail-depth': {
      what: 'Knowing how far to insert the catheter: a shallow, pre-measured depth based on the actual trach tube (usually just to the end of the tube, about its length plus a little).',
      purpose: 'Going deeper than the tube hits the lining of the trachea and the carina, causing trauma, bleeding and vagal slowing of the heart.',
      how: ['Find the trach tube length (from the package, the spare tube, or the care plan).', 'Use the approved pre-measured shallow depth.', 'Do NOT measure tip of nose to ear lobe (that is for nasal/oral suction) and do not assume 6 inches for everyone.'],
      now: 'Before turning on suction, so you know the target before the catheter is ever in your hand.',
      skip: 'Deep blind suctioning causes airway injury and bradycardia.',
      early: 'You first position the patient and confirm the tube.',
      traps: ['Using the nose-to-ear measurement from oral suctioning.', 'Pushing until the patient coughs every time.']
    },
    'trach-suction:detail-pressure': {
      what: 'Connecting the tubing and setting the suction pressure. The manual says 80–120 mm Hg for adults; use the lowest that clears secretions.',
      purpose: 'Too much pressure damages the trachea and pulls out too much air.',
      how: ['Connect the connecting tubing to the suction canister.', 'Turn on and occlude the tubing to read the pressure.', 'Adjust to 80–120 mm Hg (adult, per manual).'],
      now: 'During setup, after you know the depth and before testing, so the machine is ready before the sterile part begins.',
      skip: 'High pressure causes mucosal trauma, bleeding and atelectasis.',
      early: 'You set pressure as part of equipment setup, after positioning.',
      traps: ['Setting 150–200 mm Hg to “get it all”.']
    },
    'trach-suction:detail-test': {
      what: 'Checking the suction actually works at the set pressure, and leaving it ready.',
      purpose: 'Discovering the machine does not work while the catheter is already in the airway wastes the patient’s oxygen.',
      how: ['Occlude the tubing and check the gauge.', 'Make sure it is on and ready.'],
      now: 'Right after setting the pressure, while your hands are still non-sterile and you can adjust the machine.',
      skip: 'The machine fails or is set wrong while the catheter is in the airway, so you are partly blocking the airway and removing oxygen with no benefit.',
      early: 'Connect the tubing and set the pressure first; there is nothing to test until then.',
      traps: ['Assuming it works because the light is on.']
    },
    'trach-suction:detail-rinse-setup': {
      what: 'Pouring sterile saline or water into the sterile container from the kit, used to rinse the catheter and tubing.',
      purpose: 'To clear secretions from the catheter between passes. It is NOT for squirting into the airway.',
      how: ['Open the sterile container without touching the inside.', 'Pour sterile solution without splashing.'],
      now: 'Before putting on sterile gloves, while you can still touch non-sterile items.',
      skip: 'No sterile solution to clear a clogged catheter between passes; you either use a blocked catheter or contaminate it trying to clear it.',
      early: 'Equipment and suction should be set and tested first. Pour the rinse right before gloving so it stays sterile.',
      traps: ['Instilling saline into the trach to “loosen” secretions (not recommended routinely).']
    },
    'trach-suction:detail-oxygen': {
      what: 'Giving extra oxygen before suctioning using the patient’s prescribed method (often increasing FiO2 on the ventilator or oxygen source; the manual describes 100% bag breaths 2–3 times).',
      purpose: 'Suction removes oxygen from the lungs. Pre-oxygenating builds a reserve so the SpO2 does not drop as far.',
      how: ['Use the approved method for this patient: increased oxygen via the ventilator or trach collar, or bag breaths with 100% oxygen if that is the approved method.', 'Watch SpO2 rise.'],
      now: 'Right before putting on sterile gloves and starting.',
      skip: 'Suction pulls oxygen out of the lungs. Without a reserve, SpO2 drops fast, and low oxygen plus vagal stimulation can cause bradycardia and other dysrhythmias.',
      early: 'Set up equipment and rinse first so you suction right after pre-oxygenating.',
      traps: ['Forceful rapid bagging.', 'Pre-oxygenating, then spending a minute setting up.']
    },
    'trach-suction:detail-sterile': {
      what: 'Hand hygiene, PPE (goggles/face shield; gown if splashing), and sterile gloves for open suctioning.',
      purpose: 'The catheter goes into the lower airway, which must stay sterile. PPE protects you from coughed secretions.',
      how: ['Hand hygiene.', 'Face protection.', 'Open the kit and put on sterile gloves without contaminating them.'],
      now: 'After everything non-sterile is set up and the patient is pre-oxygenated.',
      skip: 'Pneumonia from a contaminated catheter; splash exposure to you.',
      early: 'You must finish the non-sterile setup first; touching equipment after gloving contaminates the gloves.',
      traps: ['Touching the bed rail or tubing with the sterile hand.']
    },
    'trach-suction:detail-handle': {
      what: 'Keeping your dominant hand sterile for the catheter and using your non-dominant hand for non-sterile things (the connecting tubing, the suction control).',
      purpose: 'Separating jobs between hands keeps the catheter sterile.',
      how: ['Dominant (sterile) hand picks up the catheter.', 'Non-dominant hand picks up the connecting tubing.', 'Connect catheter to tubing without touching the catheter’s tip.'],
      now: 'Right after sterile gloving, before the catheter goes near the airway.',
      skip: 'A contaminated catheter carries bacteria straight into the lower airway, causing tracheitis or pneumonia.',
      early: 'Sterile gloves must be on first; otherwise the catheter is contaminated the moment you touch it.',
      traps: ['Using the sterile hand to grab the tubing.']
    },
    'trach-suction:detail-insert': {
      what: 'Inserting the catheter gently to the pre-measured shallow depth WITHOUT applying suction (thumb off the control port).',
      purpose: 'No suction on the way in avoids pulling oxygen and grabbing the airway lining.',
      how: ['Thumb off the vent.', 'Insert gently during inspiration.', 'Stop at the pre-measured depth; do not force against resistance.'],
      now: 'After the catheter is connected to the suction tubing, with your thumb OFF the control port.',
      skip: 'Suctioning on insertion causes hypoxia and trauma; forcing causes injury.',
      early: 'The catheter must be connected to the tubing first, otherwise you have nothing to suction with once it is in place.',
      traps: ['Covering the thumb port while inserting.', 'Pushing to the carina routinely.']
    },
    'trach-suction:detail-withdraw': {
      what: 'Applying suction while withdrawing the catheter (thumb on the control port), rotating it gently. No longer than 15 seconds.',
      purpose: 'Removes secretions while limiting the time oxygen is being pulled out.',
      how: ['Cover the thumb port (intermittent or continuous per technique).', 'Withdraw while rotating between your fingers.', 'Total time in the airway: 10 seconds or less ideally, never over 15.', 'Watch SpO2 and heart rate.'],
      now: 'Right after reaching the pre-measured depth. Suction is applied only on the way out.',
      skip: 'Long passes cause hypoxemia and dysrhythmias (especially bradycardia).',
      early: 'Insert first, without suction. Applying suction on the way in strips oxygen and grabs the airway lining.',
      traps: ['Counting slowly or not counting at all.']
    },
    'trach-suction:detail-restore': {
      what: 'Putting the oxygen/ventilator back on and letting the patient recover for at least 30 seconds (longer if needed) before any other pass.',
      purpose: 'The patient needs time to recover their oxygen level and heart rate.',
      how: ['Reconnect oxygen/ventilator immediately.', 'Wait at least 30 seconds (manual), until SpO2 and heart rate return to baseline.', 'Stop and get help if the patient deteriorates.'],
      now: 'Immediately after each pass, before anything else.',
      skip: 'Back-to-back passes stack up the oxygen loss: SpO2 keeps falling, the heart rate can slow or become irregular, and the patient becomes distressed.',
      early: 'You restore support after the pass, not before.',
      traps: ['Doing passes back to back.']
    },
    'trach-suction:detail-clear': {
      what: 'Rinsing the catheter by suctioning sterile saline from the container, if the catheter will be used for another pass.',
      purpose: 'Clears secretions from inside the catheter so the next pass works, without taking the catheter out of the sterile field.',
      how: ['Dip the catheter tip into the sterile rinse and apply suction briefly.', 'Keep it sterile (do not touch anything else).'],
      now: 'Between passes, while the patient is recovering on oxygen.',
      skip: 'A catheter clogged with thick mucus does not suction, so the next pass removes oxygen without removing secretions.',
      early: 'Only after a pass: there is nothing to rinse out until the catheter has been used.',
      traps: ['Rinsing a catheter that touched something non-sterile and using it again.']
    },
    'trach-suction:detail-reassess': {
      what: 'Checking breath sounds, secretions, work of breathing, heart rate and SpO2 before deciding if another pass is needed.',
      purpose: 'Another pass is a decision, not automatic. Usually no more than 2–3 passes per session.',
      how: ['Listen to lungs/trachea.', 'Check SpO2, heart rate, respiratory rate.', 'If clear: stop. If still congested and recovered: another pass. If obstruction or deterioration: get urgent help.'],
      now: 'After the patient has recovered from a pass, before deciding on another.',
      skip: 'Over-suctioning or missing an unresolved obstruction.',
      early: 'The patient must recover to baseline oxygen and heart rate first; reassessing a patient who is still desaturated tells you about the suction, not the airway.',
      traps: ['Doing three passes because “that is the number”.']
    },
    'trach-suction:detail-end-system': {
      what: 'When finished: rinse the connecting tubing, turn off the suction, and disconnect the catheter.',
      purpose: 'Leaves the suction tubing clean and the machine off, so secretions do not dry in the tubing and the area is safe for the next use.',
      how: ['Suction rinse solution through the connecting tubing.', 'Turn off the suction.', 'Disconnect the catheter from the tubing.'],
      now: 'When reassessment shows no further passes are needed.',
      skip: 'Secretions dry in the tubing and grow bacteria; a running machine can suction bedding or create noise and confusion.',
      early: 'Only once suctioning is complete and you have decided no more passes are needed.',
      traps: ['Leaving suction running.']
    },
    'trach-suction:detail-catheter-disposal': {
      what: 'Coiling the used catheter in your gloved dominant hand and pulling the glove off over it so the catheter ends up inside the glove.',
      purpose: 'Keeps the secretions on the used catheter contained inside the glove instead of on the bed, floor or you.',
      how: ['Wrap the catheter around your gloved hand.', 'Peel the glove off inside out over it.', 'Dispose in the proper receptacle.'],
      now: 'After disconnecting the catheter and turning off suction.',
      skip: 'Secretions spread to surfaces and other people, spreading infection.',
      early: 'Disconnect the catheter and turn off the suction first.',
      traps: ['Dropping the catheter loose in the trash.']
    },
    'trach-suction:detail-canister': {
      what: 'Managing the suction canister (empty/replace if needed per policy), removing remaining PPE and hand hygiene.',
      purpose: 'The canister holds infectious secretions; managing it safely prevents overflow into the machine and exposure to staff.',
      how: ['Replace or empty the canister when full per policy, avoiding splashes.', 'Remove remaining gloves and PPE.', 'Hand hygiene.'],
      now: 'After the catheter is disposed of, before removing the rest of your PPE.',
      skip: 'An overfull canister can overflow into the suction machine (breaking it) or splash secretions on you.',
      early: 'Dispose of the used catheter first, while it is still contained in your glove.',
      traps: ['Letting the canister overflow.']
    },
    'trach-suction:detail-mouth': {
      what: 'Giving oral care after suctioning the trach: cleaning the teeth, gums and tongue and suctioning the mouth with a separate oral suction device.',
      purpose: 'Mouth secretions pool and can be aspirated; oral care reduces ventilator-associated pneumonia.',
      how: ['Use a separate oral suction (Yankauer) or swabs.', 'Clean teeth/gums, moisturize lips.'],
      now: 'After the airway suctioning is complete. Never use the same catheter for the mouth and then the trach.',
      skip: 'Mouth secretions pool and leak down around the trach; oral bacteria then reach the lungs and raise pneumonia risk.',
      early: 'The airway comes first (sterile trach suction), then mouth care (clean technique). Never go from the mouth into the trach.',
      traps: ['Using the mouth catheter in the trach.']
    },
    'trach-suction:detail-record': {
      what: 'Reassessing, leaving oxygen on and the patient safe, then documenting.',
      purpose: 'Shows whether suction worked and how the patient tolerated it.',
      how: ['Reassess lungs, SpO2, comfort.', 'Leave oxygen/ventilator on, call light in reach.', 'Document: reason, number of passes, secretions (amount, color, consistency, odor), SpO2/heart rate before and after, tolerance.'],
      now: 'Last, after reassessing and making the patient safe.',
      skip: 'No record of secretion changes (e.g. new yellow-green suggesting infection).',
      early: 'You document after the procedure is done and the patient reassessed, so you can record the actual result.',
      traps: ['Not describing the secretions.']
    },
    'trach-suction:detail-viva-1': {
      what: 'An “explain when asked” item: why and when you suction.',
      purpose: 'Shows you suction because an assessment says the airway needs clearing, not because the clock says so.',
      how: ['Indications: visible secretions, gurgling, coarse crackles over the trachea, ineffective cough, rising RR, falling SpO2, restlessness.', 'Goal: clear airway and better breathing.'],
      now: 'There is no fixed moment for this: the evaluator can ask at any point, often at the end. Answer out loud; it is graded as a printed objective on your sheet, separate from the hands-on steps.',
      skip: 'Routine suctioning without need causes hypoxia, airway trauma and infection for no benefit.',
      early: 'It is an explain-when-asked objective, not something you do with your hands, so it is never the next physical step. When the question is what comes next, pick the hands-on action.',
      traps: ['Saying “every 2 hours”.']
    },
    'trach-suction:detail-viva-2': {
      what: 'An “explain when asked” item: difference between tracheostomy suction and oral/nasal/pharyngeal suction.',
      purpose: 'The measurement and technique differ by route.',
      how: ['Trach: sterile, shallow depth based on tube length.', 'Nasopharyngeal: measured tip of nose to earlobe; sterile.', 'Oral (Yankauer): clean technique, mouth only.', 'Never reuse the oral measurement for the trach.'],
      now: 'There is no fixed moment for this: the evaluator can ask at any point, often at the end. Answer out loud; it is graded as a printed objective on your sheet, separate from the hands-on steps.',
      skip: 'Using the oral or nasal measurement on a trach sends the catheter far too deep, hitting the carina.',
      early: 'It is an explain-when-asked objective, not something you do with your hands, so it is never the next physical step. When the question is what comes next, pick the hands-on action.',
      traps: ['Mixing up the depths.']
    },
    'trach-suction:detail-viva-3': {
      what: 'An “explain when asked” item: the trach care procedure that goes with suctioning.',
      purpose: 'Suction and trach care are often done together.',
      how: ['Trach care covers stoma cleaning, inner cannula care, dressing and ties (see the trach care station).'],
      now: 'There is no fixed moment for this: the evaluator can ask at any point, often at the end. Answer out loud; it is graded as a printed objective on your sheet, separate from the hands-on steps.',
      skip: 'Missing a printed objective can cost points even if your hands do every step right.',
      early: 'It is an explain-when-asked objective, not something you do with your hands, so it is never the next physical step. When the question is what comes next, pick the hands-on action.',
      traps: ['Not knowing the trach care station counts as part of this objective.']
    },
    'trach-suction:detail-viva-4': {
      what: 'An “explain when asked” item: respiratory changes you must report.',
      purpose: 'Recognizing deterioration during or after suction.',
      how: ['Report: SpO2 dropping, heart rate slowing (vagal) or irregular, increased distress, bleeding (bright red secretions), unable to pass the catheter or ventilate.', 'Action: stop, oxygenate, call for airway help.'],
      now: 'There is no fixed moment for this: the evaluator can ask at any point, often at the end. Answer out loud; it is graded as a printed objective on your sheet, separate from the hands-on steps.',
      skip: 'A blocked or dislodged airway is an emergency.',
      early: 'It is an explain-when-asked objective, not something you do with your hands, so it is never the next physical step. When the question is what comes next, pick the hands-on action.',
      traps: ['Continuing when the heart rate drops.']
    }
  });
  if (typeof module === 'object' && module.exports) module.exports = W;
})(typeof window === 'object' ? window : globalThis);
