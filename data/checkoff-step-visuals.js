// What each check-off step looks like: an action icon, plus the equipment parts the step uses.
// Format: 'station:step-key': ['icon', 'diagram', partNumber, ...]. Diagrams and part numbers are the ones in
// data/checkoff-equipment.js (the numbered markers). A step with no equipment shows its action icon only.
// tools/check_checkoff_visuals.js checks that every checkpoint has an entry and every part exists.
(function (root) {
  'use strict';
  const V = {
    // IV push through a saline lock
    'ivpush:order': ['order'], 'ivpush:assess-drug': ['vitals'], 'ivpush:reference': ['book'], 'ivpush:explain-timing': ['time'],
    'ivpush:calculate': ['calc', 'lock', 6], 'ivpush:label': ['med', 'lock', 5, 6, 7], 'ivpush:identify': ['id'], 'ivpush:allergy': ['band'],
    'ivpush:report': ['talk', 'lock', 1], 'ivpush:hands': ['hands'], 'ivpush:trace': ['look', 'lock', 1, 2], 'ivpush:scrub': ['clean', 'lock', 4, 7],
    'ivpush:flush-ready': ['flush', 'lock', 5, 3], 'ivpush:patency': ['flush', 'lock', 5, 4], 'ivpush:connect-drug': ['connect', 'lock', 6, 4],
    'ivpush:time-drug': ['time', 'lock', 6], 'ivpush:connect-flush': ['connect', 'lock', 5, 4], 'ivpush:clear-dose': ['flush', 'lock', 5],
    'ivpush:dispose': ['trash', 'lock', 5, 6], 'ivpush:record': ['doc'],
    'ivpush:viva-1': ['viva'], 'ivpush:viva-2': ['viva'], 'ivpush:viva-3': ['viva'], 'ivpush:viva-4': ['viva'],
    // Secondary IV medication / piggyback
    'ivpb:order': ['order'], 'ivpb:compatibility': ['book', 'piggyback', 1, 6], 'ivpb:identify': ['id'], 'ivpb:setup': ['look', 'piggyback', 6, 5, 7],
    'ivpb:prime': ['flush', 'piggyback', 1, 3, 4], 'ivpb:connect': ['connect', 'piggyback', 6], 'ivpb:height': ['clamp', 'piggyback', 1, 2, 4],
    'ivpb:program': ['pump', 'piggyback', 7], 'ivpb:observe': ['look', 'piggyback', 3, 7], 'ivpb:complete': ['flush', 'piggyback', 1, 7],
    // Blood transfusion
    'blood:order': ['order'], 'blood:consent': ['sign'], 'blood:patient': ['id'], 'blood:premed': ['med'], 'blood:access': ['vitals'],
    'blood:collect': ['blood', 'blood', 2], 'blood:ppe': ['hands'], 'blood:second-check': ['two', 'blood', 2], 'blood:stated-id': ['id'],
    'blood:band-id': ['id'], 'blood:form-id': ['id'], 'blood:unit-id': ['look', 'blood', 2], 'blood:compatibility': ['look', 'blood', 2],
    'blood:mismatch': ['stop'], 'blood:sign': ['sign'], 'blood:label': ['sign'], 'blood:clamps': ['clamp', 'blood', 4, 5, 8],
    'blood:uncover': ['connect', 'blood', 1, 3], 'blood:saline': ['connect', 'blood', 1, 3, 4], 'blood:prime': ['flush', 'blood', 7, 8],
    'blood:start': ['connect', 'blood', 2, 5, 8], 'blood:start-time': ['time'], 'blood:early-watch': ['look'], 'blood:observations': ['vitals'],
    'blood:react': ['stop', 'blood', 5, 8], 'blood:finish': ['clamp', 'blood', 5, 4, 1], 'blood:next-unit': ['blood', 'blood', 2],
    'blood:dispose': ['trash', 'blood', 2], 'blood:viva-1': ['viva'], 'blood:viva-2': ['viva'], 'blood:viva-3': ['viva'], 'blood:viva-4': ['viva'],
    // Suspected transfusion reaction
    'reaction:stop': ['stop', 'blood', 5, 8], 'reaction:assess': ['vitals'], 'reaction:no-flush': ['stop', 'blood', 1, 4],
    'reaction:disconnect': ['withdraw', 'reaction', 3], 'reaction:new-access': ['connect', 'reaction', 1, 2], 'reaction:notify': ['call'],
    'reaction:check': ['id', 'reaction', 3], 'reaction:preserve': ['blood', 'reaction', 3], 'reaction:blood-sample': ['specimen', 'reaction', 4],
    'reaction:urine': ['specimen', 'reaction', 5], 'reaction:treat': ['med'], 'reaction:monitor': ['vitals'], 'reaction:record': ['doc'],
    // Tracheostomy suctioning
    'trach-suction:need': ['look'], 'trach-suction:gather': ['gather', 'suction', 1, 2, 3, 5, 7], 'trach-suction:explain': ['talk'],
    'trach-suction:position': ['bed'], 'trach-suction:depth': ['ruler', 'suction', 5], 'trach-suction:pressure': ['gauge', 'suction', 1, 3],
    'trach-suction:test': ['gauge', 'suction', 1, 2], 'trach-suction:rinse-setup': ['flush', 'suction', 6], 'trach-suction:oxygen': ['air', 'suction', 7],
    'trach-suction:sterile': ['hands'], 'trach-suction:handle': ['connect', 'suction', 5, 3, 4], 'trach-suction:insert': ['insert', 'suction', 5],
    'trach-suction:withdraw': ['withdraw', 'suction', 4, 5], 'trach-suction:restore': ['air', 'suction', 7], 'trach-suction:clear': ['flush', 'suction', 6, 5],
    'trach-suction:reassess': ['look'], 'trach-suction:end-system': ['gauge', 'suction', 1, 3], 'trach-suction:catheter-disposal': ['trash', 'suction', 5],
    'trach-suction:canister': ['trash', 'suction', 2], 'trach-suction:mouth': ['clean'], 'trach-suction:record': ['doc'],
    'trach-suction:viva-1': ['viva'], 'trach-suction:viva-2': ['viva'], 'trach-suction:viva-3': ['viva'], 'trach-suction:viva-4': ['viva'],
    // Tracheostomy site and inner-cannula care
    'trach-care:identify': ['id', 'trach', 1, 6], 'trach-care:support': ['talk'], 'trach-care:pad': ['tray'], 'trach-care:solutions': ['book'],
    'trach-care:dirty-hands': ['hands'], 'trach-care:dressing-off': ['trash', 'trach', 2], 'trach-care:inspect': ['look', 'trach', 2],
    'trach-care:tray': ['tray'], 'trach-care:kit': ['gather', 'trach', 8], 'trach-care:basins': ['flush'], 'trach-care:remove': ['withdraw', 'trach', 6, 2],
    'trach-care:pathway': ['trash', 'trach', 6], 'trach-care:brush': ['clean', 'trach', 6], 'trach-care:rinse': ['flush', 'trach', 6],
    'trach-care:replace': ['insert', 'trach', 6], 'trach-care:plate': ['clean', 'trach', 2], 'trach-care:stoma': ['clean', 'trach', 1, 2],
    'trach-care:dress': ['dress', 'trach', 2], 'trach-care:holder': ['lock', 'trach', 8, 2], 'trach-care:finish': ['doc'],
    // Medication through a G-tube
    'gtube:order': ['order'], 'gtube:acid': ['book'], 'gtube:form': ['book'], 'gtube:do-not-crush': ['stop'], 'gtube:gather': ['gather', 'gtube', 7],
    'gtube:no-touch': ['hands'], 'gtube:dose': ['calc'], 'gtube:split': ['med'], 'gtube:crush': ['med'], 'gtube:separate': ['med'], 'gtube:liquid': ['med'],
    'gtube:measure': ['measure', 'gtube', 7], 'gtube:identify': ['id'], 'gtube:pause': ['feed', 'gtube', 1], 'gtube:position': ['bed'],
    'gtube:abdomen': ['look'], 'gtube:tube': ['ruler', 'gtube', 4, 5], 'gtube:residual': ['flush', 'gtube', 7, 2], 'gtube:ph': ['specimen'],
    'gtube:nausea': ['talk'], 'gtube:stoma': ['look', 'gtube', 5], 'gtube:flush-before': ['flush', 'gtube', 2, 7], 'gtube:give': ['connect', 'gtube', 2, 7],
    'gtube:between': ['flush', 'gtube', 2, 7], 'gtube:flush-after': ['flush', 'gtube', 2], 'gtube:feed-restart': ['time', 'gtube', 1],
    'gtube:position-after': ['bed'], 'gtube:record': ['doc'], 'gtube:viva-1': ['viva'], 'gtube:viva-2': ['viva']
  };
  root.CHECKOFF_STEP_VISUALS = V;
  if (typeof module !== 'undefined') module.exports = V;
})(typeof window !== 'undefined' ? window : globalThis);
