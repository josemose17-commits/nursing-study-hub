/* Full breakdown for every tracheostomy care checkpoint. See ivpush.js for the fields. */
(function (root) {
  'use strict';
  const W = root.CHECKOFF_WHY = root.CHECKOFF_WHY || {};
  Object.assign(W, {
    'trach-care:detail-identify': {
      what: 'Hand hygiene, two identifiers, reading the care plan, and assessing the patient and the trach: breathing, oxygen, secretions, how secure the tube is, the stoma, and what kind of tube and inner cannula it is (disposable or reusable).',
      purpose: 'You need to know the device and whether the airway is stable before you start taking parts out. A new trach (under about 7 days) is high risk because the tract is not formed yet.',
      how: ['Hand hygiene; two identifiers.', 'Read the care plan for the tube type and care instructions.', 'Assess breathing, SpO2, secretions (suction first if needed).', 'Check the ties/holder are secure and the stoma looks okay.', 'Identify: tube brand/size, cuffed or not, disposable or reusable inner cannula, how new the trach is.'],
      now: 'First: the assessment tells you how to do the rest safely.',
      skip: 'Using the wrong cleaning method for the cannula, or starting care on an unstable airway.',
      early: 'Nothing comes before this. It is the answer only at the very start of trach care.',
      traps: ['Assuming all inner cannulas are reusable.', 'Not suctioning a patient with heavy secretions first.']
    },
    'trach-care:detail-support': {
      what: 'Explaining the procedure, privacy, positioning, and making sure emergency supplies and a helper are there. Planning how oxygen continues while the inner cannula is out, and having the correct replacement part ready.',
      purpose: 'If the tube comes out or the patient cannot breathe, you must not be searching for supplies.',
      how: ['Explain: “I will clean the area and the inner tube while keeping your breathing tube secure.”', 'Semi-Fowler’s if tolerated.', 'At the bedside: spare trach same size and one smaller, obturator, bag-valve mask, suction.', 'Get a helper for tie changes if required.', 'Plan oxygen delivery while the cannula is out; have the new or clean cannula ready.'],
      now: 'After assessment, before setting up equipment.',
      skip: 'Accidental decannulation without supplies is a life-threatening emergency.',
      early: 'You first need to know the device and airway status.',
      traps: ['No obturator at the bedside.']
    },
    'trach-care:detail-pad': {
      what: 'Placing a towel or linen-saver over the chest and setting up equipment on a cleaned over-bed table within reach.',
      purpose: 'Catches drips and keeps everything within reach so you never leave the airway unattended.',
      how: ['Towel/linen-saver over the chest.', 'Clean the over-bed table.', 'Arrange supplies within reach.'],
      now: 'During setup, after explaining and arranging emergency support, before preparing solutions and gloving.',
      skip: 'Wet linen; reaching or leaving mid-procedure.',
      early: 'Explain the procedure and make sure emergency supplies and help are in place first.',
      traps: ['Setting up on an uncleaned surface.']
    },
    'trach-care:detail-solutions': {
      what: 'Checking which cleaning solutions this device allows and loosening the caps so you can pour without contaminating your sterile gloves later. The manual names hydrogen peroxide and saline.',
      purpose: 'Some cannulas and stomas should not get peroxide. Loosening caps now means your sterile hands do not touch non-sterile bottles.',
      how: ['Check the device instructions for approved cleaning solution.', 'Loosen caps of the solutions you will pour.'],
      now: 'Before gloving: once sterile gloves are on you cannot touch the bottles’ outsides.',
      skip: 'Wrong solution can damage the device or skin; contaminated sterile gloves.',
      early: 'Set up the work area and towel first, so you have a clean surface to put the bottles on.',
      traps: ['Assuming peroxide is always correct.']
    },
    'trach-care:detail-dirty-hands': {
      what: 'Hand hygiene and clean (non-sterile) gloves for removing the old dressing.',
      purpose: 'The old dressing is contaminated; clean gloves protect you and keep the dirty phase separate from the clean one.',
      how: ['Hand hygiene.', 'Clean gloves and face protection.'],
      now: 'Start of the dirty phase, after all set-up is done, right before touching the old dressing.',
      skip: 'Contaminating the sterile supplies or yourself.',
      early: 'Set up the area and loosen the solution caps first; once your gloves touch the dirty dressing you should not be handling clean supplies.',
      traps: ['Putting on sterile gloves to remove the dirty dressing.']
    },
    'trach-care:detail-dressing-off': {
      what: 'Holding the tube steady, removing the dirty dressing, looking at the drainage, discarding it, then removing the dirty gloves and cleaning hands.',
      purpose: 'Gets the contaminated material off without dislodging the tube or carrying contamination into the clean phase.',
      how: ['Stabilize the neck plate with one hand.', 'Remove the dressing.', 'Note the drainage amount, color, odor.', 'Discard; remove gloves; hand hygiene.'],
      now: 'Right after putting on clean gloves for the dirty phase.',
      skip: 'Tube dislodged; contamination of clean supplies.',
      early: 'Clean gloves first: the old dressing has secretions on it.',
      traps: ['Keeping the dirty gloves on to start the clean phase.']
    },
    'trach-care:detail-inspect': {
      what: 'Looking at the stoma and the skin around it for breakdown, redness, swelling, drainage, bleeding or air leakage.',
      purpose: 'The dressing can hide infection or pressure injury from the neck plate.',
      how: ['Look for redness, swelling, warmth, pus or foul drainage (infection).', 'Look for skin breakdown under the plate or ties (pressure).', 'Look for bleeding or crepitus (air under the skin).', 'Report significant findings.'],
      now: 'Right after the old dressing comes off, before cleaning, so you see the site exactly as it is.',
      skip: 'Infection or pressure injury progresses unnoticed.',
      early: 'The dressing has to come off first; you cannot assess skin you cannot see.',
      traps: ['Cleaning before looking, which removes the evidence.']
    },
    'trach-care:detail-tray': {
      what: 'Opening the sterile trach care kit using sterile technique and putting on sterile gloves.',
      purpose: 'Inner cannula and stoma care uses sterile technique in acute care.',
      how: ['Open the kit away from you first, then sides, then toward you, without touching inside.', 'Put on sterile gloves.'],
      now: 'Start of the aseptic phase, after the dirty phase is finished.',
      skip: 'Contaminated applicators, gauze or a cannula go into or around the airway, causing stoma infection or tracheitis.',
      early: 'The dirty dressing has to be removed and inspected first.',
      traps: ['Reaching over the sterile field.']
    },
    'trach-care:detail-kit': {
      what: 'Laying out the kit supplies: applicators, 4×4 gauze, the pre-cut split dressing and new ties, keeping the dry items away from wet ones.',
      purpose: 'Organized supplies mean the new dressing and ties stay dry and clean.',
      how: ['Separate cotton applicators, gauze, split dressing and ties.', 'Keep the dressing and ties dry and away from solutions.'],
      now: 'Right after opening the sterile tray and gloving, before pouring solutions.',
      skip: 'The new dressing or ties get wet or contaminated by the solutions, so they cannot be used.',
      early: 'The sterile tray has to be opened first.',
      traps: ['Laying the split dressing next to the wet basins.']
    },
    'trach-care:detail-basins': {
      what: 'Pouring the approved solutions into the kit containers: per the manual, one with half peroxide and half saline (for cleaning a reusable cannula), one with saline (rinse), and moistening gauze with saline.',
      purpose: 'Sets up cleaning and rinsing for the cannula and stoma.',
      how: ['Pour solutions without touching the containers (your loosened caps help).', 'Use the device-approved chemistry: manual example is 1:1 peroxide/saline, then saline rinse.', 'Moisten gauze with saline for the stoma.'],
      now: 'After laying out the kit, before removing the inner cannula.',
      skip: 'Once the inner cannula is out there is nowhere sterile to put it, so you either contaminate it or leave the patient without a cannula longer.',
      early: 'Lay out the kit first so the containers are on the sterile field.',
      traps: ['Using peroxide on a device that prohibits it.']
    },
    'trach-care:detail-remove': {
      what: 'Holding the neck plate (outer tube) still and unlocking/removing the inner cannula. Never remove the outer tube for routine cleaning.',
      purpose: 'The inner cannula collects secretions; removing it for cleaning or replacement keeps the airway open. Stabilizing the outer tube prevents accidental decannulation.',
      how: ['Stabilize the neck plate with the non-dominant hand.', 'Unlock (twist) and remove the inner cannula, following its curve.', 'Keep oxygen going as planned.'],
      now: 'After everything is set up: once it is out, you need to move quickly.',
      skip: 'Pulling on the outer tube can dislodge the whole trach.',
      early: 'The cleaning containers (or new disposable cannula) and oxygen plan must be ready first, so the cannula is out for the shortest possible time.',
      traps: ['Not holding the neck plate.', 'Removing the outer tube.']
    },
    'trach-care:detail-pathway': {
      what: 'Deciding what happens to the inner cannula: disposable means throw it away and insert a new one; reusable means clean it by its approved procedure.',
      purpose: 'Disposable cannulas are single-use; cleaning and reusing them is unsafe.',
      how: ['Disposable: discard and insert the correct new one.', 'Reusable: put it in the cleaning solution; keep the patient’s airway supported meanwhile.'],
      now: 'Right after removing the inner cannula: the cannula is either discarded (disposable) or goes straight into the cleaning solution (reusable).',
      skip: 'A disposable cannula cleaned and reused can crack, warp or harbor bacteria it was never designed to be cleaned of.',
      early: 'You decide what happens to the cannula once it is out.',
      traps: ['Cleaning a disposable cannula.']
    },
    'trach-care:detail-brush': {
      what: 'For a reusable cannula only: removing debris inside and out with the approved brush or pipe cleaner.',
      purpose: 'Dried secretions narrow the cannula and harbor bacteria.',
      how: ['Soak in the cleaning solution.', 'Brush inside and outside with the approved brush.'],
      now: 'After the reusable cannula has soaked in the cleaning solution.',
      skip: 'A partly blocked cannula makes breathing harder.',
      early: 'It has to be removed and placed in the cleaning solution first.',
      traps: ['Using a tool the device instructions prohibit.']
    },
    'trach-care:detail-rinse': {
      what: 'For a reusable cannula: rinsing in sterile saline.',
      purpose: 'Removes peroxide and debris; peroxide left on the cannula irritates the airway.',
      how: ['Rinse thoroughly in the saline container.'],
      now: 'After brushing, before drying and reinserting.',
      skip: 'Peroxide left on the cannula irritates the tracheal lining and can cause coughing and damage.',
      early: 'Clean and brush first, then rinse off the cleaning solution.',
      traps: ['Skipping the rinse.']
    },
    'trach-care:detail-replace': {
      what: 'Drying (tap off excess) or using a new cannula, reinserting it, locking it in place, reconnecting oxygen, and checking the patient breathes well.',
      purpose: 'An unlocked cannula can fall out or block airflow.',
      how: ['Tap off excess saline (or follow drying instructions).', 'Insert following the curve while holding the neck plate.', 'Lock it (twist until it clicks).', 'Reconnect oxygen/ventilator; check breathing and SpO2.'],
      now: 'After cleaning/rinsing, before cleaning the skin, so the patient is not without their cannula longer than necessary.',
      skip: 'An unlocked cannula can be coughed out or shift and block airflow; leaving oxygen disconnected causes desaturation.',
      early: 'It must be cleaned and rinsed first (or a new one ready).',
      traps: ['Not locking it.', 'Forgetting to reconnect oxygen.']
    },
    'trach-care:detail-plate': {
      what: 'Cleaning the neck plate and the outside of the tube with applicators and the approved solution while keeping the tube steady.',
      purpose: 'Secretions on the plate irritate skin and grow bacteria.',
      how: ['Use moistened applicators.', 'Clean the plate and outer surfaces.', 'Keep the tube stable.'],
      now: 'After the cannula is back in and locked, so the patient has their full airway while you clean the outside.',
      skip: 'Dried secretions on the plate irritate the skin, cause breakdown under the plate and grow bacteria.',
      early: 'Replace and lock the inner cannula first.',
      traps: ['Pushing on the tube.']
    },
    'trach-care:detail-stoma': {
      what: 'Cleaning the stoma with saline gauze using a new piece for each stroke, moving outward. Common clock pattern: 12→3, 12→9, 3→6, 9→6.',
      purpose: 'Removes secretions without dragging dirty material back toward the opening.',
      how: ['Saline-moistened gauze or applicators.', 'One stroke per piece, from the stoma outward.', 'Cover the whole area.'],
      now: 'After the neck plate, working from the cleanest area (the stoma) outward.',
      skip: 'Secretions left on the stoma cause skin breakdown and stoma infection (redness, swelling, foul drainage).',
      early: 'Clean the neck plate first. Cleaning the plate after the stoma would drag dirty material from the plate back over the clean stoma.',
      traps: ['Wiping back and forth with the same gauze.']
    },
    'trach-care:detail-dress': {
      what: 'Patting the area dry and placing a pre-cut split (fenestrated) dressing under the neck plate.',
      purpose: 'Absorbs drainage and protects skin. Never cut regular gauze: loose fibers can be inhaled.',
      how: ['Pat dry.', 'Slide the pre-cut split dressing under the plate, touching only the edges.'],
      now: 'After the stoma is clean and patted dry; a dressing on wet skin traps moisture.',
      skip: 'Moisture breaks down skin; cut gauze fibers enter the airway.',
      early: 'Clean and dry the stoma first, so the new dressing goes onto clean skin.',
      traps: ['Cutting a 4×4.']
    },
    'trach-care:detail-holder': {
      what: 'Changing the ties/holder while keeping the tube secure the whole time, usually with a helper holding the tube, and keeping the old ties on until the new ones are secured.',
      purpose: 'A cough or movement with loose ties can expel the tube.',
      how: ['Helper holds the neck plate.', 'Secure the new ties before removing the old ones (if the holder allows).', 'Fit so one finger slides under the ties (or per device instructions).', 'Check skin and comfort.'],
      now: 'After the dressing is under the plate, as the final hands-on step.',
      skip: 'Accidental decannulation: if the tube comes out, especially in a new trach, the airway can close and the patient cannot breathe.',
      early: 'The dressing goes on first, under the plate; the ties then hold everything in place.',
      traps: ['Removing old ties before the new ones are on.', 'Ties too tight or too loose.']
    },
    'trach-care:detail-finish': {
      what: 'Discarding supplies, removing gloves, hand hygiene, reassessing, leaving the patient safe, and documenting.',
      purpose: 'The goal is a clear, secure airway and healthy skin, and a record of what you found.',
      how: ['Discard supplies; remove gloves/PPE; hand hygiene.', 'Reassess breathing, SpO2, tube security, skin, comfort.', 'Call light in reach.', 'Document: care given, disposable or reusable, solution, stoma findings, drainage, tolerance.'],
      now: 'Last, once the new ties are secure and the airway is checked.',
      skip: 'Stoma problems go unrecorded and the next nurse does not know what was found; an unchecked airway or loose ties leaves the patient unsafe.',
      early: 'Only after care is complete and the ties are secure.',
      traps: ['Not documenting stoma appearance.']
    }
  });
  if (typeof module === 'object' && module.exports) module.exports = W;
})(typeof window === 'object' ? window : globalThis);
