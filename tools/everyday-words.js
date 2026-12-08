// Everyday words that must never open a dictionary entry or become tappable on their own: tapping them in ordinary
// sentences would show the wrong meaning ("typical day", "lie flat", "blocking the door", "shift change"). Their clinical
// uses are covered by longer phrases. All-capital abbreviations (ACT, BED, TIPS) are exempt: say.js matches them only
// when written in capitals. Used by tools/build_words.js and tools/check_dictionary.js.
module.exports = new Set(`a about above act active add after again age all also an and any are as at away back bad base be because bed 
been before being best better between big block blocking both but by call can care case cause change check 
clear close come concrete cold could day did different do does done down drive each early end even every eye 
face fact fall far feel few find fine first fit five flat for form found free from full get give go good great 
group hand hard has have he head help her here high him his hold home how i if in into is it its just keep 
kind know large last late lead learn least leave left less let level life light like line little live long 
look low made make man many may me mean might more most move much must my name need never new next no normal 
not now number of off old on once one only open or order other our out over own part people place plan point 
present put rate read real rest right room run said same say see seem set shift short should show side small 
so some sound start state stay step still stop such sure take tell than that the their them then there these 
they thing think this those three through time to too try turn two typical atypical under up us use very want 
was water way we well were what when where which while who why will with word work would year yes yet you your 
abstract restriction restricting erosion compensation resistance controller prep pacing fits ten cat buttons 
blocked
active basal buffer button complement controller dominant gauge generic irritant plaque shunt strangulation vest versed`.split(/\s+/).filter(Boolean));
