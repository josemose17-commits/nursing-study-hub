/* Full breakdown for every IV piggyback (secondary infusion) checkpoint. See ivpush.js for the fields. */
(function (root) {
  'use strict';
  const W = root.CHECKOFF_WHY = root.CHECKOFF_WHY || {};
  Object.assign(W, {
    'ivpb:detail-order': {
      what: 'Checking the order and MAR for the piggyback (a small bag of IV medication, such as an antibiotic, that runs into an existing IV line), plus allergies, last dose, how it is prepared, the dose and the rate.',
      purpose: 'To confirm the right drug, dose, rate and timing before you hang anything, and that the patient is safe to receive it today.',
      how: ['Match drug, dose, diluent/volume, route, rate (or “over X minutes”), and time between the order and MAR.', 'Check allergies and when the last dose was given.', 'Check the bag label against the MAR: drug, dose, patient, expiry, clear solution, no leaks.', 'Do any assessment the drug needs first (e.g. vitals, labs, a trough level for vancomycin).'],
      now: 'First, before anything is touched: every later step relies on the order being confirmed.',
      skip: 'Wrong drug, wrong dose, a duplicated dose, or a drug the patient is allergic to running straight into the vein.',
      early: 'Nothing comes before this: it is only the answer at the very start.',
      traps: ['Checking the bag label but not the order itself.', 'Missing that the last dose was given late, so the next is not due yet.']
    },
    'ivpb:detail-compatibility': {
      what: 'Checking that the piggyback drug can safely mix with the primary IV fluid and anything else running in the same line (lumen).',
      purpose: 'In a piggyback, the drug meets the primary fluid at the Y-site and travels with it into the vein. If they are incompatible they can form a precipitate (solid particles) or inactivate the drug.',
      how: ['Look up compatibility of the drug with the primary fluid and with any other infusion in that lumen.', 'If incompatible: stop and get an approved plan (separate line/lumen, or flush before and after per policy).'],
      now: 'Right after verifying the order, before going to the bedside to connect: an incompatible setup must be fixed before you plan the connection.',
      skip: 'Precipitate in the line can block the IV or travel into the bloodstream; the drug may not work.',
      early: 'You need to know exactly which drug and what is running before you can check compatibility.',
      traps: ['Assuming separate bags means the drugs never touch: they mix in the tubing below the Y-site.']
    },
    'ivpb:detail-identify': {
      what: 'At the bedside: hand hygiene, two patient identifiers, confirming allergies, explaining what you are giving and what to report, and looking at the patient and the IV site.',
      purpose: 'Final check of the right patient and a working IV before the drug starts.',
      how: ['Hand hygiene.', 'Ask name and date of birth; compare with wristband and MAR.', 'Ask about allergies and what happened.', 'Tell the patient to report pain, burning, swelling, itching or feeling unwell.', 'Inspect the IV site for redness, swelling, leaking or pain.'],
      now: 'After the order and compatibility are cleared, and before you touch the tubing or pump.',
      skip: 'Wrong patient, missed allergy, or running a drug into an infiltrated IV.',
      early: 'You first confirm the drug and that it can share the line; otherwise you are at the bedside with a plan that may change.',
      traps: ['Skipping identification because the patient “already has an IV running”.']
    },
    'ivpb:detail-setup': {
      what: 'Tracing the IV line from the pump to the patient and figuring out exactly where the secondary tubing connects: which port, which pump channel, and how the back-check valve works on this pump.',
      purpose: 'Pumps and tubing sets differ. You need to know the correct connection for this device before you prime and connect.',
      how: ['Trace the primary line from bag to pump to patient.', 'Identify the upper (secondary) port on the primary tubing above the pump, and the correct channel.', 'Check the back-check valve on the primary set (stops the primary running while the secondary infuses).', 'Read the pump/tubing instructions if unsure.'],
      now: 'After patient checks, before priming: you choose the right secondary set and method based on the setup.',
      skip: 'Connecting to the wrong port or line; the drug may not run, or may run into the wrong infusion.',
      early: 'You need to have identified the patient and assessed the site first.',
      traps: ['Connecting to the lower port near the patient (that bypasses the pump’s control).', 'Assuming every pump works the same way.']
    },
    'ivpb:detail-prime': {
      what: 'Filling the secondary tubing with fluid (priming) so there is no air, either from the medication bag or by back-priming from the primary bag if the setup allows. Label the tubing.',
      purpose: 'Removes air from the tubing and gets it ready to connect without wasting drug or contaminating the ends.',
      how: ['Spike the medication bag aseptically.', 'Prime the secondary tubing, or back-prime with compatible primary fluid if approved.', 'Keep the tubing ends capped and untouched.', 'Label the tubing with date/time per policy.'],
      now: 'After choosing the setup and before connecting: you prime the set you have chosen.',
      skip: 'Air in the line, or contaminated tubing ends.',
      early: 'You must know which set and connection you are using before you prime it.',
      traps: ['Touching the spike or tubing end.', 'Back-priming with an incompatible primary fluid.']
    },
    'ivpb:detail-connect': {
      what: 'Scrubbing the secondary port with antiseptic, letting it dry, then connecting the primed secondary tubing to it.',
      purpose: 'Prevents germs on the port being carried into the bloodstream.',
      how: ['Scrub the port with friction for the required time (alcohol 15 seconds per your manual’s standard).', 'Let it dry fully.', 'Connect the secondary tubing to the correct (upper/secondary) port without touching the tip.'],
      now: 'After priming, before arranging bag height and programming.',
      skip: 'Bloodstream infection from a contaminated connection.',
      early: 'The tubing has to be primed first, or you would be pushing air into the line.',
      traps: ['Not waiting for the antiseptic to dry.']
    },
    'ivpb:detail-height': {
      what: 'Hanging the bags at the right heights and setting clamps the way this pump and tubing need. On many gravity-based setups the secondary bag hangs higher than the primary (using the hanger/extension hook to lower the primary).',
      purpose: 'So the medication bag actually empties. If set up wrong, the primary keeps running and the drug sits in the bag.',
      how: ['Follow the pump/tubing instructions for bag height.', 'For a standard gravity secondary: secondary bag higher, primary lowered with the extension hook.', 'Open the secondary clamp; make sure the back-check valve is working.'],
      now: 'After connecting, before programming the pump.',
      skip: 'The primary runs instead of the medication: the patient misses the dose and the bag is still full later.',
      early: 'You cannot arrange flow until the secondary tubing is connected.',
      traps: ['Leaving the secondary clamp closed.', 'Applying the “higher bag” rule to a pump that does not use it.']
    },
    'ivpb:detail-program': {
      what: 'Entering the secondary infusion into the pump: drug (from the drug library), concentration, rate and volume to be infused (VTBI), on the right channel and in secondary mode.',
      purpose: 'The pump does exactly what you program. It must match the order and the bag.',
      how: ['Select secondary mode on the correct channel.', 'Choose the drug from the drug library if available (gives dose-limit safety alerts).', 'Enter rate and VTBI (usually the bag volume) per order.', 'Do an independent double-check if required, then compare the screen against the order and bag.'],
      now: 'After the bags and clamps are arranged, right before starting.',
      skip: 'Too fast, too slow, wrong drug entry, or programming the primary instead of the secondary.',
      early: 'You program once the physical setup is complete, so the pump matches what is actually hanging.',
      traps: ['Bypassing the drug library.', 'Setting the VTBI wrong so the pump stops early or runs dry.', 'Programming the primary rate by mistake.']
    },
    'ivpb:detail-observe': {
      what: 'Starting it, then watching that the secondary (medication) is the one actually running: drops in the secondary drip chamber, the primary paused, the patient and the IV site okay.',
      purpose: 'A pump showing “running” does not prove the medication bag is the one infusing.',
      how: ['Start the infusion.', 'Watch the secondary drip chamber for drips; the primary should not be running.', 'Trace the line again from bag to patient.', 'Check the site and the patient for a reaction.', 'If it alarms, find the cause (closed clamp, air, occlusion) instead of just silencing it.'],
      now: 'Right after starting. Stay to watch the first few minutes.',
      skip: 'The dose never actually gets delivered, or a reaction is missed in the first minutes.',
      early: 'The pump has to be programmed and started first. You cannot confirm delivery of an infusion that is not running yet.',
      traps: ['Walking away right after pressing start.', 'Silencing alarms without fixing the cause.']
    },
    'ivpb:detail-complete': {
      what: 'When the bag is empty: clearing the medication left in the tubing using the approved method, going back to the primary infusion, reassessing, disposing of supplies and documenting.',
      purpose: 'A bag can look empty while part of the dose is still in the tubing. This makes sure the full dose is given at the right rate.',
      how: ['Use the approved line-clearance/flush method (e.g. lower the secondary bag to backfill with compatible primary fluid, or a compatible flush) at the ordered rate.', 'Make sure the primary resumes at its ordered rate.', 'Reassess the patient and site.', 'Dispose of or label tubing for reuse per policy; document drug, dose, time, volume and response.'],
      now: 'Last, once the medication has fully infused from the bag. Clearing the line, restarting the primary and documenting all depend on the dose having run in.',
      skip: 'Underdosing (drug left in tubing), or the next fluid pushing that leftover drug in as a fast bolus.',
      early: 'You cannot complete the dose until the medication has finished infusing.',
      traps: ['Forgetting the primary did not restart.', 'Not documenting the infused volume.']
    }
  });
  if (typeof module === 'object' && module.exports) module.exports = W;
})(typeof window === 'object' ? window : globalThis);
