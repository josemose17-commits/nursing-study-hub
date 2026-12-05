// Exam 5 material (the uploaded "Exam 5 info" study sheet): Varcarolis Ch 12 (schizophrenia spectrum) and Ch 18
// (eating and feeding disorders), plus the HESI case studies on schizophrenia, psychosis, feeding and eating disorders,
// OCD, depression and major depressive disorder. Notes keep the sheet's kill-sheet points, its trap tables and its
// conflict registers (which answer to use when sources disagree). Every question has a reason for every option.
// Pages merge window.MH_E5M into MH_TOPICS / MH_Q before data/e5-diagnostic.js; each question's c5 field names its
// Exam 5 concept. Verify drug details with a current reference.
(function (root, factory) {
  var data = factory();
  if (typeof module === 'object' && module.exports) module.exports = data; else root.MH_E5M = data;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';
  var topics = [
    { id: 'e5m-schizo', week: 13, ch: 'Exam 5 material · Ch 12 + HESI', title: 'Schizophrenia and psychosis: what your Exam 5 material stresses',
      short: 'Ch 12 plus the HESI schizophrenia and psychosis cases: safety, voices, antipsychotic emergencies, traps and which answer to use when sources disagree.',
      lead: 'Your Exam 5 material is Varcarolis **Ch 12** plus the **HESI schizophrenia** and **psychosis** cases. The acute-phase goal is **“patient safety and stabilization.”** Build **trust first**, ask **“What are you hearing?”**, check for **commands**, and watch for the silent killers: **suicide** (20% or more attempt) and **drug emergencies** (NMS, anticholinergic toxicity, neutropenia, water intoxication).',
      terms: [
        { t: 'Mesolimbic vs mesocortical', see: 'Hallucinations and delusions vs flat affect and poor motivation.', why: 'The **mesolimbic** dopamine pathway is **overactive** (positive symptoms); the **mesocortical** pathway is **underactive** (negative and cognitive symptoms).', means: 'Explains why dopamine blockers quiet voices but do little for negative symptoms.' },
        { t: 'Schizoaffective disorder', see: 'Psychosis during the same weeks as a major depressive or manic episode.', why: 'Mood episode **plus** schizophrenia symptoms at the same time (lifetime prevalence about 0.3%).', means: 'Watch both the mood (suicide) and the psychosis.' },
        { t: 'Anosognosia', see: '“I’m not sick. I don’t need pills.”', why: 'The illness itself removes insight. It is **not denial**.', means: 'Build trust and tie treatment to the patient’s own goals; don’t confront.' },
        { t: 'Command hallucination', see: '“The voice says to hit that nurse.”', why: 'A voice telling the person to do something.', means: 'Can be a psychiatric emergency: assess violence and suicide risk first.' },
        { t: 'Polydipsia and water intoxication', see: 'Drinks constantly; new confusion and worse psychosis; dilute urine.', why: 'Polydipsia in about 20%; hyponatremia in up to 5%.', means: 'Check **sodium** before deciding the psychosis needs more medicine.' },
        { t: 'Associative looseness', see: 'Speech jumps between unconnected ideas.', why: 'Disorganized thinking.', means: 'Say “I’m having trouble following you,” not “You’re not making sense.”' }
      ],
      cards: [
        { h: 'Talking with someone in psychosis (HESI)', b: [
          'Suspicious or guarded: **build trust first** (calm, nonverbal, give space) before asking about voices or giving a PRN.',
          'Cues of hallucinating: head tilted as if listening, eyes tracking, lips moving, mumbling at the corner, stopping mid-sentence. **Ask about voices.**',
          'Order: acknowledge → find out **what** the client hears → check for **commands** → **then** distract (humming, music, talking with others).',
          'Delusions (FBI cameras, movie star, limo coming): respond to the **feeling** and reassure safety. Don’t argue, don’t play along, don’t ask why.',
          'Loose associations: “I’m having trouble following you.” Concrete thinking: a **structured medication group** first. Teach: identify symptoms → manage them → supports.'] },
        { h: 'Safety: suicide, violence and commitment', b: [
          'Suicide: **20% or more attempt**, 5% to 10% die. Risk peaks **within 3 years of diagnosis** and **at discharge**.',
          'Warning signs: sudden calm or brightening, giving things away, saying goodbye. Do rounds at **unpredictable** times.',
          'Violence: the best single predictor is a **history of violence**. Also paranoia, commands, and nonadherence with active psychosis.',
          'Involuntary commitment: **danger to self or others**, or **can’t meet basic needs** (for example, lost 10 lb in 2 weeks). Delusions or voices alone don’t qualify.',
          'Admission: remove dangerous items (**lighter, cigarettes**) first. Reassess suicidal and homicidal thoughts before discharge.',
          'Worsening psychosis with no clear cause: rule out **anticholinergic toxicity** and **low sodium** before asking for more antipsychotic.'] },
        { h: 'Antipsychotics: timing and side-effect order', b: [
          'They take **2 to 6 weeks** (full effect 6 weeks or more). One drug at a time; after **2 failed trials**, clozapine.',
          'EPS order: **acute dystonia** (hours to days; airway; **IM** benztropine or diphenhydramine) → **akathisia** (propranolol) → **pseudoparkinsonism** (benztropine) → **tardive dyskinesia** (late, often permanent; **AIMS every 3 months**; valbenazine).',
          'Benztropine prevents dystonia and parkinsonism, **not TD**. Report urinary retention, blurred vision or eye pain, confusion, palpitations.',
          'Typicals such as fluphenazine: **high EPS, low anticholinergic**. Fluphenazine **decanoate IM every 1 to 3 weeks** supports adherence.',
          'Atypicals: fewer EPS, help negative symptoms, but **metabolic syndrome** (worst: clozapine and olanzapine). Get a **baseline weight** before olanzapine.',
          'Acute agitation: **IM antipsychotic plus a benzodiazepine**. Dizziness on haloperidol: check **orthostatic BP** first.'] },
        { h: 'Emergencies to recognize', b: [
          '**NMS:** fever **above 103 °F** (the main feature), rigidity, unstable BP and pulse, delirium. Hold the antipsychotic, call STAT, cool, dantrolene or bromocriptine.',
          '**Anticholinergic toxicity:** hot dry skin, dilated pupils, urinary retention, absent bowel sounds, delirium. Hold medicines; physostigmine may reverse it.',
          '**Clozapine neutropenia:** ANC **weekly for 6 months, every 2 weeks for 6 months, then monthly**. Hold if the ANC is **below 1,000**; report fever or sore throat.',
          '**QT prolongation:** get an **ECG before any antipsychotic**.',
          '**Water intoxication:** psychosis that suddenly worsens with confusion → check **sodium**.'] },
        { h: 'Traps: wrong move → right move', b: [
          '“What are the voices saying?” → “What are you hearing?”',
          'Arguing with a delusion → acknowledge the feeling and reassure safety.',
          'Assessing voices first with a suspicious client → build rapport first.',
          'Treating akathisia as anxiety (more antipsychotic) → propranolol or a benzodiazepine; tell the prescriber.',
          'Checks every 15 minutes on the dot → unpredictable times.',
          'Rigidity with high fever after a new antipsychotic is **NMS**, not EPS.',
          'Oral benztropine for acute dystonia → IM (oral is too slow).',
          'Committing for delusions or voices alone → needs danger or unmet basic needs.',
          '“Taking your medicine will prevent relapse” → relapse can still happen; know your early signs.'] },
        { h: 'When sources disagree: the answer to use', b: [
          'Voice content: Ch 12 says ask **“What are you hearing?”**; HESI accepts asking what the voices say. Both aim to find **commands**. The Ch 12 wording is safe on any exam.',
          'AIMS: Ch 12 says **at least every 3 months**; HESI says after 90 days, then every 6 months. Use **every 3 months** unless your instructor says otherwise.',
          'Onset: some effect in **2 to 6 weeks**; full effect at **6 weeks or more**.',
          'Fluphenazine decanoate: HESI every 1 to 3 weeks, Ch 12 every 2 to 3 weeks. They overlap at 2 to 3.',
          'Talking back to voices: HESI says don’t encourage it; a Ch 12 teaching box lists “tell the voices to go away.” Avoid it on HESI-style questions.',
          'Tardive dyskinesia: early TD may improve if the dose is lowered; established TD is usually permanent. Screen early either way.',
          'Orthostatic hypotension: Ch 12 Table 12.6 prints that systolic pressure “rises”; standard teaching is a **drop of 20 mm Hg or more** on standing.'] }
      ],
      recall: [
        ['The 6 A’s of negative symptoms?', '**Anhedonia, avolition, asociality, affective blunting, apathy, alogia.**'],
        ['When is suicide risk highest in schizophrenia?', '**Within 3 years of diagnosis**, and **at discharge**.'],
        ['Best single predictor of violence?', 'A **history of violence**.'],
        ['The two criteria for involuntary commitment?', '**Danger** to self or others, or **can’t meet basic needs**.'],
        ['Clozapine ANC schedule?', 'Weekly for 6 months, every 2 weeks for 6 months, then monthly. **Hold below 1,000.**'],
        ['Main feature of NMS?', '**Fever above 103 °F**, with rigidity and unstable vital signs.'],
        ['Before any antipsychotic, get…', 'An **ECG** (QT risk).'],
        ['Before olanzapine, get…', 'A **baseline weight**.']
      ] },
    { id: 'e5m-eating', week: 14, ch: 'Exam 5 material · Ch 18 + HESI', title: 'Eating and feeding disorders: what your Exam 5 material stresses',
      short: 'Ch 18 plus the HESI feeding and eating disorders case: BMI severity, admission criteria, refeeding numbers, drugs, feeding disorders and traps.',
      lead: 'Your Exam 5 material is Varcarolis **Ch 18** plus the **HESI feeding and eating disorders** case. The book’s key line: **“The most important outcome is the attainment of a safe weight.”** Learn the **numbers**: BMI severity, hospital criteria, refeeding speed and weight targets.',
      terms: [
        { t: 'Ego-syntonic vs ego-dystonic', see: 'AN: “I’m fine the way I am.” BN: “I hate that I do this.”', why: 'AN fits the person’s self-image; BN causes distress.', means: 'People with BN more often want help.' },
        { t: 'Refeeding syndrome', see: 'Shallow breathing, weak heart, seizures or confusion after feeding starts.', why: 'Insulin drives **phosphate, magnesium and potassium** into cells; thiamine can run out.', means: 'Start at **25% to 50%** of needs; check phosphate and electrolytes **often**.' },
        { t: 'Prealbumin', see: 'Prealbumin 5 mg/dL with albumin 4.2 g/dL.', why: 'Prealbumin has a **2-day half-life**, so it shows malnutrition early. Normal is **15 to 36 mg/dL**.', means: 'Prealbumin 5 is the abnormal value; albumin 4.2 is normal.' },
        { t: 'Russell sign', see: 'Calluses or scars on the knuckles.', why: 'The teeth rub the hand during self-induced vomiting.', means: 'With swollen parotids, dental erosion and low potassium, it points to purging.' },
        { t: 'ARFID', see: 'Eats only a few foods because of texture or smell; losing weight.', why: 'Avoidant/restrictive food intake disorder.', means: '**No body image distortion** and no fear of fatness. That separates it from AN.' },
        { t: 'Pica and rumination', see: 'Eats paint chips or dirt; or brings food back up to rechew it.', why: 'Pica = eating nonfood. Rumination = regurgitating for at least 1 month with no GI cause.', means: 'Behavioral treatment is primary.' }
      ],
      cards: [
        { h: 'Anorexia: severity and hospital criteria', b: [
          'BMI severity: **mild 17 or above**, **moderate 16 to 17**, **severe 15 to 16**, **extreme below 15**.',
          'Hospitalize: **below 75% of IBW**, HR **below 50**, systolic BP **below 90**, temperature **below 96 °F**, arrhythmias, body fat below 10%, extreme electrolyte imbalance.',
          'Diagnoses in order of severity: **nutrition**, **cardiac output**, **electrolytes**, **fluids**; then body image, coping, self-esteem.',
          'Self-harm thoughts outrank everything (**safety first**). 1:1 means monitor and document self-harm risk.',
          'Signs: amenorrhea, lanugo, bradycardia, low BP and temperature, perfectionism, food rituals. AN is ego-syntonic.'] },
        { h: 'Refeeding and weight targets', b: [
          'Start NG feedings **slowly at 25% to 50%** of estimated needs; check **phosphate** and electrolytes often; **no exercise**.',
          'Gain: **1 to 2 lb in the first week**, then **2 to 3 lb a week**. **More than 5 lb** in a week risks **pulmonary edema**.',
          'Targets: **below 75%** = admit; **80% to 85%** restored and maintained = ready for outpatient; **90%** = full restoration goal.',
          'Weigh after voiding, before breakfast, same time, gown or underwear only; don’t negotiate or reweigh. Routine is 2 to 3 times a week (daily while acute).',
          'SSRIs don’t work in a starving patient; restore weight first (about 90%). No drug is FDA-approved for AN.'] },
        { h: 'Meals, talk and recovery', b: [
          'Observe **during meals and for at least 1 hour after**; go with the patient to the bathroom.',
          'Tell the patient meal times and length (about 30 minutes) to lower anxiety.',
          'Talk about **feelings**, not weight or calories. Report safety data to the team; don’t confront (“Why didn’t you tell us?”).',
          'Keep structure and supervision during **transitions** (transfer to the unit).',
          'Outpatient readiness: 80% to 85% weight restored, trigger-management skills, no self-harm, committed to individual and group therapy, and **family therapy continues**.',
          'Therapy: adolescent AN → **family-based treatment**; BN → **CBT** first-line; BED → CBT, DBT or IPT.'] },
        { h: 'Bulimia and binge eating', b: [
          'BN: binge plus purge, **near-normal weight**, ego-dystonic. Signs: Russell sign, swollen parotids (high amylase), dental erosion, **hypokalemia**, ECG changes.',
          'BN hospitalize: **syncope**, **K⁺ below 3.2**, **Cl⁻ below 88**, esophageal tears, arrhythmias, intractable vomiting, hematemesis, suicide risk.',
          'Drugs: **fluoxetine** (higher dose) for BN; **bupropion contraindicated** (seizures). BED: **lisdexamfetamine** (boxed warning for abuse).',
          'Fasting sets up a binge. Regular meals break the cycle.',
          'BED: the **most common** eating disorder; binges with **no purging**; outpatient care; weigh **weekly**; say “unhealthy weight,” not “heavy.”'] },
        { h: 'Feeding disorders', b: [
          '**Pica:** eating nonfood (dirt, paint chips, hair) for at least 1 month.',
          '**Rumination:** food brought back up, rechewed, reswallowed or spit out for at least 1 month, with no GI cause.',
          '**ARFID:** restricting food (often for sensory reasons) causing weight loss or deficiencies, **without body image distortion**.',
          'Behavioral treatment is primary for all three.'] },
        { h: 'Traps: wrong move → right move', b: [
          '“Patients with AN aren’t hungry” → hunger cues are altered; they feel fear after eating.',
          'Refeeding fast → refeeding syndrome or pulmonary edema; go slowly.',
          'Expecting BN to look underweight → most are normal weight; look at the parotids, teeth, knuckles and potassium.',
          'Bupropion for BN depression → seizures; fluoxetine instead.',
          'Hyperkalemia with vomiting → vomiting causes **hypo**kalemia.',
          'Albumin 4.2 as malnutrition → it’s normal; prealbumin 5 is the abnormal value.',
          'Adding exercise to the plan → conserve energy.',
          'Dropping family therapy as a sign of readiness → it prevents relapse; continue it.',
          'Mixing up ARFID and AN → the discriminator is **body image**.'] },
        { h: 'When sources disagree: the answer to use', b: [
          'First-week gain: HESI says **1 to 2 lb**; Ch 18 says **2 to 3 lb a week** later on. No contradiction: week 1 is slower.',
          'Weight goals: **below 75%** = admit; **80% to 85%** = outpatient (HESI); **90%** = restoration goal (Ch 18).',
          'Weighing: daily only while acute; routine is 2 to 3 times a week.',
          'Amenorrhea: no longer a required DSM-5 criterion, but still a common sign.',
          'Potassium: use **below 3.2** (BN admission) as the testable number.'] }
      ],
      recall: [
        ['AN with BMI 15.5 is…', '**Severe** (15 to 16).'],
        ['AN heart rate that means admit?', '**Below 50.**'],
        ['BN potassium that means admit?', '**Below 3.2.**'],
        ['Starting rate for NG refeeding?', '**25% to 50%** of estimated needs.'],
        ['Most weight to gain in the first week of refeeding?', '**1 to 2 lb.**'],
        ['Ready for outpatient care at…', '**80% to 85%** weight restored and maintained.'],
        ['Normal prealbumin?', '**15 to 36 mg/dL.**'],
        ['BN drug / BED drug / contraindicated?', '**Fluoxetine** / **lisdexamfetamine** / **bupropion**.']
      ] },
    { id: 'e5m-hesi', week: 12, ch: 'Exam 5 material · HESI cases', title: 'OCD and depression HESI cases: what your Exam 5 material stresses',
      short: 'HESI OCD, depression and major depressive disorder cases: panic and ritual care, unit safety, ECT, MAOIs, suicide assessment, defenses and termination.',
      lead: 'Your Exam 5 material includes the **HESI OCD**, **Depression** and **Major Depressive Disorder** cases. The thread through all three is **safety first**: stay with a panicking client, remove the means and stay with a suicidal one, and treat a **sudden mood lift** as a warning sign.',
      terms: [
        { t: 'Panic-level anxiety (Peplau)', see: 'Chest pain, sweating, shortness of breath; can’t follow directions.', why: 'Mild and moderate still function; **severe** narrows focus to one concern; **panic** brings physical symptoms.', means: 'Never leave the client; send someone else; teach later.' },
        { t: 'Reaction formation', see: '“Nothing you do bothers me,” said through clenched teeth.', why: 'Showing the **opposite** of the true feeling.', means: 'Not minimization, which plays a problem down.' },
        { t: 'Sublimation and compensation', see: 'Channels anger into boxing; overachieves at work to make up for feeling inadequate.', why: 'Sublimation redirects energy into an acceptable outlet; compensation overachieves in one area to cover a weakness.', means: 'Name the mechanism from the behavior.' },
        { t: 'Termination phase', see: 'The last sessions of the nurse–client relationship.', why: 'Ending the working relationship.', means: 'Summarize goals met and how to use the new coping skills. A former client who calls: find out why, then direct to a follow-up appointment.' },
        { t: 'Tyramine reaction', see: 'Explosive headache and palpitations after aged cheese on an MAOI.', why: 'Hypertensive crisis.', means: 'Avoid aged cheese and aged or smoked meats; continue the diet **10 to 14 days** after stopping the MAOI.' }
      ],
      cards: [
        { h: 'OCD and panic (HESI)', b: [
          'Panic: **never leave** the client; send a coworker for the PRN; delay teaching until the client can focus.',
          'Clients with OCD **know** their thoughts are irrational. They are not delusional.',
          'Don’t interrupt a ritual in progress; let it finish (or give earlier notice), then reduce it **gradually**. Anxiety **rises** at first when rituals are reduced.',
          'Accommodate contamination fears: wear **gloves**, or empty the pill **into the client’s hand**. Never punitive; never “childish.”',
          'Lorazepam works in **20 to 30 minutes** orally. Paroxetine (SSRI) takes **1 to 4 weeks**; give it with food for nausea.',
          'Benztropine for twitching on aripiprazole → new **urinary retention** is the effect to act on. Long QT or a new arrhythmia → notify the prescriber and review all medicines.'] },
        { h: 'Depression: safety on the unit', b: [
          'Sheet around the neck: **remove it and stay** (constant observation). Then assess.',
          'Remove cans, cords and anything usable for self-harm; pour soda into a **paper cup**.',
          'Constant observation: staff stays even while she changes; a **female UAP** is the best assignment.',
          'Looking or feeling **less depressed** can mean **higher** risk. Reassess every shift.',
          'Voices plus depression: find out how long and **what they say** (commands).',
          'Involuntary treatment: a plan to self-harm, or inability to meet basic needs.'] },
        { h: 'Depression: care, drugs and ECT', b: [
          'Maslow: **sleep** problems come before eating 50% of meals, as long as weight is stable. Weigh weekly; discourage frequent naps.',
          'Severe depression: help with daily activities, **give no choices**, use clear simple directions, sit quietly. No “everything will be fine.”',
          'SSRIs take **1 to 4 weeks**; GI upset and sexual dysfunction. TCAs are cardiotoxic in overdose. Continue antidepressants for **months**.',
          'MAOI plus tyramine → hypertensive crisis. Continue the diet **10 to 14 days** after stopping.',
          'ECT: NPO 6 to 8 hours (cardiac and BP medicines OK with sips), void, remove prostheses. After: vital signs, orientation, **gag reflex before anything by mouth**. 3 times a week, 8 to 12 treatments.',
          'Labs: **thyroid** (hypothyroidism mimics depression), **VDRL or RPR** (syphilis causes cognitive changes).'] },
        { h: 'Major depressive disorder (HESI)', b: [
          'Suicide assessment: **plan and means first**, then intent, then a safety plan, then supports. Reassess after starting or raising an antidepressant.',
          'Suicidal at the clinic or on the phone: express concern; **arrange a ride** to the hospital (they shouldn’t drive); police only if needed; **no family disclosure without consent**.',
          'Communication: **ask for an example**; explore physical complaints (don’t assume anxiety); focus on feelings before planning.',
          'Bupropion: not at bedtime (insomnia); no alcohol (seizures); contraindicated with seizures and eating disorders.',
          'Defenses: reaction formation (opposite feeling), sublimation (channels energy), compensation (overachieves), minimization (plays it down).',
          'Termination: summarize goals met and how to use new coping skills. A former client calling → find out why, direct to an appointment.',
          'Treatment is working when the **problem that brought the client in** has resolved, not just when they “get more done.”'] },
        { h: 'Traps: wrong move → right move', b: [
          'Leaving a panicking client to get the PRN → stay; ask a coworker.',
          'Interrupting hand washing for group → let it finish or give earlier notice.',
          '“The cup is germ-free” → accommodate (don’t touch the pill).',
          'Switching the SSRI after a few days → it takes 1 to 4 weeks; manage the side effects.',
          'Asking about suicide before removing the sheet → remove the means, stay, then assess.',
          'Several choices for a severely depressed client → make simple decisions for her.',
          'Acetaminophen right after ECT → check the gag reflex first.',
          'Telling the family about suicidal statements → no disclosure without consent; arrange safe transport.',
          'Bupropion at bedtime → in the morning.',
          'Chatting with a former client → find out why; direct to an appointment.'] },
        { h: 'When sources disagree: the answer to use', b: [
          'Stepping down constant observation: HESI’s answer is the client agreeing to tell staff about self-harm thoughts; many textbooks say no-suicide contracts aren’t reliable alone. Use HESI’s answer on HESI, but keep assessing risk every shift.',
          'Antidepressant onset: improvement in **1 to 4 weeks**; full effect and continuation take **months** (the MDD case says at least 12 weeks).',
          'Suicide assessment order: plan and means together; both come before everything else.',
          'No-self-harm plan: part of safety planning, **not proof** of safety.',
          'Reducing rituals: anxiety **rises during** the attempt and falls over time.'] }
      ],
      recall: [
        ['Panic-level client: leave to get the PRN?', '**No.** Stay; send a coworker.'],
        ['Client is mid-ritual when group starts?', '**Let it finish** (or give earlier notice next time).'],
        ['Lorazepam onset / paroxetine onset?', '**20 to 30 minutes** / **1 to 4 weeks**.'],
        ['Sheet around the neck: first action?', '**Remove it and stay.**'],
        ['Sleep problem vs eating 50%, weight stable: priority?', '**Sleep.**'],
        ['Tyramine diet after the MAOI stops?', 'Continue for **10 to 14 days**.'],
        ['After ECT, before anything by mouth?', 'Check the **gag reflex**.'],
        ['First thing to ask in a suicide assessment?', 'The **plan** and the **means**.'],
        ['“Nothing you do bothers me”?', '**Reaction formation.**']
      ] }
  ];

  // q(concept, id, stem, [[text, why], ...], answer (index or indexes), why)
  // Options are written correct-first and rotated per question so the answer position varies.
  var qs = [], WK = { S: 13, E: 14, H: 12 }, LINK = { S: 't-e5m-schizo', E: 't-e5m-eating', H: 't-e5m-hesi' }, part = 'S';
  function q(c5, id, stem, opts, a, why) {
    var n = opts.length, shift = id.split('').reduce(function (s, ch) { return s + ch.charCodeAt(0); }, 0) % n;
    var order = opts.map(function (_, i) { return (i + shift) % n; }), inv = [];
    order.forEach(function (from, to) { inv[from] = to; });
    var placed = []; order.forEach(function (from, to) { placed[to] = opts[from]; });
    qs.push({ id: 'q5-mat-' + id, wk: WK[part], link: LINK[part], c5: c5, stem: stem, opts: placed.map(function (o) { return o[0]; }),
      a: Array.isArray(a) ? a.map(function (i) { return inv[i]; }).sort(function (x, y) { return x - y; }) : inv[a],
      why: why, optionWhy: placed.map(function (o) { return o[1]; }) });
  }

  // ================= Ch 12 + HESI schizophrenia and psychosis =================
  part = 'S';
  q('psychosis-care', 'pc-trust', 'A newly admitted client with schizophrenia is suspicious, guarded and watching the door. What should the nurse do first?', [
    ['Sit calmly at a distance and build rapport before asking about symptoms', 'Correct. A suspicious client needs trust first: a calm manner, nonverbal warmth and personal space. Questions come after.'],
    ['Ask right away whether he hears voices telling him to hurt anyone', 'Commands matter, but pressing a guarded client first raises his suspicion and gets you less information.'],
    ['Offer the PRN antipsychotic to help him settle into the unit faster', 'He is guarded, not agitated. A PRN is not the first step; build trust first.'],
    ['Explain that the staff are here to help and he has no reason to be afraid', 'Telling him his fear is unfounded dismisses it and can feel like an argument.']], 0,
    'HESI: with a suspicious or guarded client, **build trust and rapport first** (calm, nonverbal, give space) before assessing hallucinations or giving a PRN.');
  q('psychosis-care', 'pc-hearing', 'Which question about hallucinations follows the textbook’s recommended wording?', [
    ['“What are you hearing right now?”', 'Correct. It asks about the experience without implying that the voices are real people.'],
    ['“What are the voices saying to you?”', 'This implies the voices are real. Ch 12 recommends “What are you hearing?” instead. (HESI accepts asking about content; the Ch 12 wording is safe on any exam.)'],
    ['“Why do you think the voices pick you?”', '“Why” questions put the client on the defensive and explore the belief instead of safety.'],
    ['“Can you tell the voices to leave you alone?”', 'Talking back to the voices is not encouraged on HESI-style questions, and it skips the assessment.']], 0,
    'Ch 12: ask **“What are you hearing?”**, not “What are the voices saying?”, so you don’t imply the voices are real. Then ask whether a voice is telling the client to do something.');
  q('psychosis-care', 'pc-cues', 'During a talk, a client stops mid-sentence, tilts her head as if listening and mumbles toward the corner. What should the nurse do?', [
    ['Ask her whether she is hearing voices', 'Correct. These are classic cues of hallucinating. Ask directly so you can check for commands.'],
    ['Document that she has a fixed false belief', 'A delusion is a belief. Listening, mumbling and stopping mid-sentence point to a hallucination.'],
    ['Change the subject to something more cheerful', 'Distraction comes later, after you know what she hears and whether it commands her.'],
    ['Leave and come back when she is more focused', 'Leaving misses a possible command hallucination and the chance to assess safety.']], 0,
    'Signs of hallucinating: head tilted as if listening, eyes tracking an unheard speaker, lips moving, mumbling, stopping mid-conversation. **Ask about voices** (HESI).');
  q('psychosis-care', 'pc-order', 'A client says he hears a man’s voice. Before using distraction such as music or a card game, what must the nurse find out?', [
    ['Whether the voice tells him to do something', 'Correct. Command hallucinations can be a psychiatric emergency, so check for them before distracting.'],
    ['Whether he has had this experience before', 'History helps, but the safety question is whether the voice gives commands.'],
    ['Which activity he would enjoy most right now', 'Choosing an activity is fine, but only after you know what the voice says and whether it commands him.'],
    ['Whose voice he believes it is and why it speaks', 'Exploring whose voice it is engages the hallucination without addressing safety.']], 0,
    'HESI order: **acknowledge**, find out **what** the voice says, check for **commands**, **then** distract. Distracting first may miss a command to hurt someone.');
  q('psychosis-care', 'pc-delusion', 'A client whispers, “The FBI put cameras in my room. I can’t sleep there.” Which response is best?', [
    ['“That sounds frightening. You’re safe here with me.”', 'Correct. It responds to the feeling (fear), reassures safety and neither argues with nor confirms the belief.'],
    ['“There are no cameras in your room. I checked it myself this morning.”', 'Arguing with logic tends to strengthen a delusion and damage trust.'],
    ['“What do you think the FBI wants to find out about you?”', 'This plays along with the delusion and invites more detail about it.'],
    ['“Why would the FBI be interested in watching a patient here?”', '“Why” questions challenge the client and can make him defensive or angry.']], 0,
    'Delusions: respond to the **feeling** and reassure **safety**. Don’t disprove, don’t play along and don’t ask why. Explore the underlying theme (fear).');
  q('psychosis-care', 'pc-limo', 'A client keeps packing his bag, saying, “My limo is coming to take me to my movie premiere.” Which response is most therapeutic?', [
    ['“You sound anxious to leave today.”', 'Correct. It names the feeling behind the delusion without disputing or supporting it.'],
    ['“What will you do if the limo doesn’t come?”', 'This plays along with the delusion as if the limo were real.'],
    ['“That’s unlikely. You’re in the hospital right now.”', '“That’s unlikely” rejects the client and can make him angry; it argues with the belief.'],
    ['“Which movie is premiering, and who else is in it?”', 'Asking for details reinforces the grandiose delusion.']], 0,
    'HESI: respond to the **feeling** (“You sound anxious to leave”). “That’s unlikely” argues; “What if the limo doesn’t come?” plays along.');
  q('psychosis-care', 'pc-violence', 'Which factor is the best single predictor that a client with psychosis will become violent?', [
    ['A history of violence', 'Correct. Past violence is the strongest single predictor of future violence.'],
    ['Voices that comment on what he is wearing', 'Commenting voices are not commands, and they are not the best predictor.'],
    ['A diagnosis of schizophrenia made this year', 'A diagnosis alone does not predict violence well.'],
    ['Flat affect and poverty of speech', 'Negative symptoms are not linked to violence the way a violent history is.']], 0,
    'HESI: the **best single predictor of violence is a history of violence**. Other risks: age and gender, past suicide attempts, nonadherence with active psychosis, paranoia and command hallucinations.');
  q('psychosis-care', 'pc-commit', 'Which finding best supports involuntary commitment of a client with psychosis?', [
    ['He has lost 10 lb in 2 weeks because he believes his food is poisoned', 'Correct. He cannot meet his basic needs, which is a criterion for involuntary commitment.'],
    ['He firmly believes he is a famous movie star with a film coming out soon', 'A delusion alone, without danger or unmet basic needs, is not a criterion.'],
    ['He hears voices that describe what he is doing throughout the day', 'Hallucinations alone are not a criterion unless they create danger.'],
    ['He refuses to take the antipsychotic that his provider prescribed', 'Refusing medicine is his right; on its own it does not meet commitment criteria.']], 0,
    'Involuntary commitment: **danger to self or others**, or **can’t meet basic needs** (for example, losing 10 lb in 2 weeks). Delusions, voices or refusing medicine alone are not enough.');
  q('psychosis-care', 'pc-admit', 'A client with acute psychosis is being admitted to the unit. Which action is the priority?', [
    ['Remove his lighter and cigarettes', 'Correct. Safety first: dangerous items are removed at admission.'],
    ['Inventory his valuables and lock them in the safe', 'Valuables matter, but removing dangerous items comes first.'],
    ['Introduce him to the other clients in the day room', 'Introductions can wait. Safety comes first, and a crowded room can overwhelm him.'],
    ['Give him the unit schedule and the visiting hours', 'Orientation is useful, but not before safety.']], 0,
    'HESI: safety first. **Remove dangerous items (lighter, cigarettes) at admission**, and reassess suicidal and homicidal thoughts before discharge.');
  q('psychosis-care', 'pc-suicide', 'When is a person with schizophrenia at the highest risk for suicide?', [
    ['Within 3 years of diagnosis, especially at discharge', 'Correct. Risk peaks early in the illness, and especially at discharge after the first episode.'],
    ['After 10 or more years of stable, treated illness', 'Risk is highest early in the illness, not after long stability.'],
    ['Only while command hallucinations are active', 'Commands raise risk, but suicide also happens during insight, depression and calm periods.'],
    ['During the prodromal phase, before the first episode', 'Risk peaks after diagnosis: within the first 3 years and at discharge.']], 0,
    'Ch 12: **20% or more** attempt suicide and 5% to 10% die by suicide. Risk peaks **within 3 years of diagnosis** and **especially at discharge** after the first episode.');
  q('psychosis-care', 'pc-rounds', 'A client with schizophrenia is on suicide precautions. How should the nurse schedule safety checks?', [
    ['At unpredictable intervals', 'Correct. Unpredictable timing removes the window a client could use.'],
    ['Exactly every 15 minutes, on the quarter hour', 'Predictable checks give a window of opportunity for suicide.'],
    ['Once an hour, when vital signs are taken', 'Hourly is too infrequent, and tying checks to vital signs makes them predictable.'],
    ['Only when the client is alone in his room', 'Risk doesn’t disappear in common areas; checks must be unpredictable everywhere.']], 0,
    'Ch 12: do rounds at **unpredictable intervals**. Predictable checks (every 15 minutes on the dot) give a window of opportunity.');
  q('psychosis-care', 'pc-calm', 'A client with schizophrenia who has been withdrawn and tearful is suddenly calm and gives his radio to a peer. What does the nurse do?', [
    ['Assess him for suicidal thoughts and a plan', 'Correct. Sudden calm and giving things away are suicide warning signs.'],
    ['Praise him for sharing and record his better mood', 'Treating this as improvement misses classic warning signs.'],
    ['Remind him that giving away belongings is against unit rules', 'Rules don’t address the possible risk behind the behavior.'],
    ['Ask his provider whether he can be discharged early', 'A sudden mood lift is a reason to assess risk, not to discharge.']], 0,
    'Warning signs: sudden **calm or brightening**, **giving away possessions**, saying goodbye, getting a means. Assess for suicide directly.');
  q('psychosis-care', 'pc-worse', 'A client’s psychosis suddenly gets worse with no clear reason. What should happen before anyone asks for a higher antipsychotic dose?', [
    ['Check for anticholinergic toxicity and low sodium', 'Correct. Both can mimic or worsen psychosis, so rule them out first.'],
    ['Increase his observation level and give a PRN dose', 'A PRN may be needed, but more drug can worsen anticholinergic toxicity. Find the cause first.'],
    ['Ask his family whether he has stopped his medicine', 'Nonadherence is common, but medical causes must be checked first.'],
    ['Move him to a quieter room away from the nurses’ station', 'Moving him away from staff reduces supervision.']], 0,
    'Ch 12 trap: worsening psychosis does not automatically mean more antipsychotic. **Rule out anticholinergic toxicity and hyponatremia** (polydipsia) first.');
  q('psychosis-care', 'pc-loose', 'A client’s speech jumps between unrelated ideas. Which response is best?', [
    ['“I’m having trouble following you.”', 'Correct. It places the difficulty on the nurse and invites the client to clarify.'],
    ['“You’re not making sense right now.”', 'This blames the client for a symptom.'],
    ['“I understand what you mean. Go on.”', 'Pretending to understand is dishonest and reinforces disorganized speech.'],
    ['“Please slow down and think before you speak.”', 'This blames the client; disorganized thinking is a symptom, not a choice.']], 0,
    'Ch 12: with **associative looseness**, don’t pretend to understand. Say **“I’m having trouble following you,”** not “You’re not making sense.” Speak in short, concrete sentences.');
  q('psychosis-care', 'pc-group', 'Which group should the nurse recommend first for a client with schizophrenia who thinks very concretely?', [
    ['A structured medication education group', 'Correct. Structure and concrete content fit concrete thinking.'],
    ['An open, unstructured process group', 'Unstructured talk is too abstract for concrete thinking.'],
    ['A self-esteem group built on metaphors', 'Metaphors and abstract themes are hard for concrete thinkers.'],
    ['An insight-oriented psychotherapy group', 'Insight work is abstract and comes later, if at all.']], 0,
    'HESI: a **structured medication group** comes first, because concrete thinking makes abstract or unstructured groups hard to use.');
  q('psychosis-care', 'pc-steps', 'When teaching symptom management to a client with schizophrenia, which step comes first?', [
    ['Identifying his own symptoms and triggers', 'Correct. He must recognize symptoms before he can manage them.'],
    ['Practicing ways to manage the voices', 'Management comes after he can recognize the symptoms.'],
    ['Listing community supports he can call', 'Supports come last in the sequence.'],
    ['Setting a date to taper off his medicine', 'Stopping medicine is not part of symptom management and raises relapse risk.']], 0,
    'HESI order: **identify symptoms**, then manage them, then line up supports. Triggers come before relapse, so learning them first helps prevent it.');
  q('psychosis-care', 'pc-relapse', 'A client asks, “If I take my medicine every day, will I stay out of the hospital?” Which response is accurate?', [
    ['“It helps a lot, but relapse can still happen.”', 'Correct. Honest teaching includes early warning signs: less sleep, withdrawal, poor concentration.'],
    ['“Yes. Relapse only happens when people stop their medicine.”', 'Relapse is most often medicine-related, but it can happen even with full adherence.'],
    ['“Probably not. Medicines rarely help after a first admission.”', 'Antipsychotics do help and lower the risk of relapse.'],
    ['“You can stop once the voices have been gone a few weeks.”', 'Stopping early is a major cause of relapse.']], 0,
    'HESI: relapse is **most often medication-related but can happen even with full adherence**. Early warning signs: reduced sleep, social withdrawal, worsening concentration.');
  q('schizo', 'sz-six', 'Which findings are negative symptoms of schizophrenia? Select all that apply.', [
    ['Anhedonia', 'Correct. Loss of pleasure is one of the 6 A’s.'],
    ['Avolition', 'Correct. Lack of goal-directed behavior is one of the 6 A’s.'],
    ['Alogia', 'Correct. Poverty of speech is one of the 6 A’s.'],
    ['Asociality', 'Correct. Social withdrawal is one of the 6 A’s.'],
    ['Auditory hallucinations', 'A positive symptom: something present that shouldn’t be. Starting with A doesn’t make it negative.'],
    ['Persecutory delusions', 'A positive symptom: a false belief of being harmed.']], [0, 1, 2, 3],
    'The 6 A’s: **anhedonia, avolition, asociality, affective blunting, apathy, alogia**. Hallucinations and delusions are positive symptoms.');
  q('schizo', 'sz-path', 'What explains the hallucinations and delusions of schizophrenia?', [
    ['An overactive mesolimbic dopamine pathway', 'Correct. Mesolimbic overactivity drives the positive symptoms.'],
    ['An underactive mesocortical dopamine pathway', 'That causes the negative and cognitive symptoms.'],
    ['Too little serotonin in the brainstem raphe nuclei', 'Low serotonin is linked to depression, not to positive symptoms.'],
    ['An imbalance of acetylcholine in the basal ganglia', 'The dopamine–acetylcholine balance there relates to movement side effects (EPS), not hallucinations.']], 0,
    '**Mesolimbic** pathway overactive → **positive** symptoms. **Mesocortical** pathway underactive → negative and cognitive symptoms.');
  q('schizo', 'sz-affective', 'A client has hallucinations and delusions during the same weeks that she has a major depressive episode. Which disorder fits?', [
    ['Schizoaffective disorder', 'Correct. A mood episode occurs at the same time as symptoms that meet schizophrenia criteria.'],
    ['Brief psychotic disorder', 'Lasts less than 1 month with a full return to function, and no mood episode is required.'],
    ['Delusional disorder', 'Delusions without the other schizophrenia symptoms; no mood episode is required.'],
    ['Schizophreniform disorder', 'Schizophrenia symptoms for 1 to 6 months, without a required mood episode.']], 0,
    '**Schizoaffective disorder**: a major depressive or manic episode occurs **at the same time** as symptoms that meet schizophrenia criteria (lifetime prevalence about 0.3%).');
  q('schizo', 'sz-goal', 'What is the textbook’s overall goal for the acute phase of schizophrenia?', [
    ['Patient safety and stabilization', 'Correct. These are the book’s exact words for the acute phase.'],
    ['Insight into the illness and its causes', 'Insight work comes later; anosognosia makes it hard in the acute phase.'],
    ['Return to work or school within a month', 'Recovery goals belong to the maintenance phase.'],
    ['Family reunification and early discharge', 'Family involvement matters, but the acute goal is safety and stabilization.']], 0,
    'Ch 12: the acute-phase goal is **“patient safety and stabilization.”** Command hallucinations mean assessing violence and suicide risk first.');

  q('antipsychotic-safety', 'ap-first', 'Which extrapyramidal effect is most likely to appear first after a client starts haloperidol?', [
    ['Acute dystonia', 'Correct. Dystonia appears within hours to days.'],
    ['Akathisia', 'Akathisia usually follows, within days to weeks.'],
    ['Pseudoparkinsonism', 'Parkinson-like stiffness and tremor come later, usually over weeks.'],
    ['Tardive dyskinesia', 'TD is a late effect, after months to years.']], 0,
    'EPS order: **acute dystonia** (hours to days) → **akathisia** → **pseudoparkinsonism** → **tardive dyskinesia** (late, often permanent).');
  q('antipsychotic-safety', 'ap-dystonia', 'On day 2 of haloperidol, a client’s neck twists to one side and his jaw locks. What does the nurse expect to give?', [
    ['IM benztropine or IM diphenhydramine', 'Correct. IM works within 5 to 15 minutes. Protect the airway and stay with him.'],
    ['Oral benztropine with his next meal tray', 'Oral is too slow for an acute reaction; it is used to prevent future dystonia.'],
    ['A second dose of haloperidol IM', 'More of the causing drug worsens the reaction.'],
    ['Valbenazine by mouth every day', 'Valbenazine treats tardive dyskinesia, not acute dystonia.']], 0,
    'Acute dystonia needs **immediate** action: **IM benztropine or IM diphenhydramine**, protect the airway, stay with the client. Oral benztropine prevents future dystonia; it doesn’t stop one in progress.');
  q('antipsychotic-safety', 'ap-akathisia', 'A week after starting an antipsychotic, a client paces constantly and says he feels he has to keep moving. Which response is correct?', [
    ['Report akathisia and expect propranolol', 'Correct. Akathisia is treated with propranolol (or a benzodiazepine), not more antipsychotic.'],
    ['Give the PRN antipsychotic for his anxiety', 'Treating akathisia as anxiety with more antipsychotic makes it worse.'],
    ['Encourage him to sit through group anyway', 'He can’t sit still. This is a drug effect, not defiance.'],
    ['Document it as improving energy and mood', 'Inner restlessness is a side effect, and severe akathisia can raise suicide risk.']], 0,
    '**Akathisia** = inner restlessness and pacing. It is often mistaken for anxiety, and more antipsychotic worsens it. Treat with **propranolol** (or a benzodiazepine) and tell the prescriber.');
  q('antipsychotic-safety', 'ap-benztropine', 'Which statement shows a client understands why benztropine was added to his fluphenazine?', [
    ['“It helps prevent muscle spasms and stiffness.”', 'Correct. Benztropine prevents dystonia and parkinsonism.'],
    ['“It will keep me from getting tardive dyskinesia.”', 'Benztropine does not prevent TD. This is a common HESI trap.'],
    ['“It makes the fluphenazine start working faster.”', 'Benztropine doesn’t change how fast the antipsychotic works.'],
    ['“It treats my hallucinations along with the shot.”', 'Benztropine has no antipsychotic effect.']], 0,
    'Benztropine prevents **dystonia and parkinsonism**, **not tardive dyskinesia**. Report its anticholinergic effects: urinary retention, palpitations, blurred vision or eye pain, confusion.');
  q('antipsychotic-safety', 'ap-retention', 'A client got benztropine for twitching caused by aripiprazole. Two hours later he says he can’t urinate. What is the best interpretation?', [
    ['An anticholinergic effect of benztropine', 'Correct. Urinary retention is a classic anticholinergic effect. Assess the bladder and notify the prescriber.'],
    ['Anxiety about being in the hospital', 'Blaming anxiety misses a drug effect that needs action.'],
    ['Too little fluid intake today', 'Low intake lowers output, but it doesn’t cause sudden retention after benztropine.'],
    ['A sign the aripiprazole dose is too low', 'Retention is not a sign of underdosing.']], 0,
    'HESI (OCD case): benztropine treats EPS but is **anticholinergic**. New **urinary retention** after it is the priority to assess and report.');
  q('antipsychotic-safety', 'ap-aims', 'According to the textbook, how often should a client on long-term antipsychotics be screened with the AIMS?', [
    ['At least every 3 months', 'Correct. Ch 12 says at least every 3 months, so TD is caught early.'],
    ['Once, before the first dose only', 'A baseline helps, but screening must continue because TD develops over time.'],
    ['Every 2 years at the annual physical', 'Too infrequent. TD can develop and become permanent in between.'],
    ['Only when the family reports movements', 'Waiting for others to notice misses early TD.']], 0,
    'Ch 12: **AIMS at least every 3 months** (HESI says after 90 days, then every 6 months; use 3 months unless your instructor says otherwise). TD is usually permanent, so screen early. Treatment: **valbenazine** or deutetrabenazine.');
  q('antipsychotic-safety', 'ap-nms-sign', 'Which finding best separates neuroleptic malignant syndrome from extrapyramidal side effects?', [
    ['Temperature above 103 °F', 'Correct. High fever is the main feature of NMS; EPS don’t cause fever.'],
    ['Stiff, rigid muscles', 'Both NMS and pseudoparkinsonism can cause rigidity.'],
    ['Tremor of the hands at rest', 'Resting tremor is a pseudoparkinsonism sign.'],
    ['Restlessness and constant pacing', 'That describes akathisia.']], 0,
    'Ch 12: **high fever (above 103 °F) is “the main feature”** of NMS, with rigidity, autonomic instability and delirium. Fever plus rigidity plus a new antipsychotic = NMS until proven otherwise.');
  q('antipsychotic-safety', 'ap-nms-care', 'A client on haloperidol has a temperature of 104 °F, lead-pipe rigidity and a swinging BP. Which actions are appropriate? Select all that apply.', [
    ['Hold the antipsychotic', 'Correct. The antipsychotic causes NMS.'],
    ['Call the prescriber STAT', 'Correct. NMS is an emergency that needs critical care.'],
    ['Start cooling measures', 'Correct. Cool the body and give fluids.'],
    ['Expect dantrolene or bromocriptine', 'Correct. These are the NMS drugs.'],
    ['Give IM benztropine and recheck in an hour', 'Benztropine treats EPS. NMS needs the drug stopped and emergency care now.'],
    ['Give the scheduled haloperidol dose', 'Giving more of the cause is dangerous.']], [0, 1, 2, 3],
    'NMS care: **hold all antipsychotics**, **call STAT**, transfer to critical care, **cool**, give fluids, and give **dantrolene and bromocriptine**.');
  q('antipsychotic-safety', 'ap-physo', 'Which drug may reverse anticholinergic toxicity?', [
    ['Physostigmine', 'Correct. It raises acetylcholine and may reverse the toxicity.'],
    ['Benztropine', 'Benztropine is itself anticholinergic and would make it worse.'],
    ['Dantrolene', 'Dantrolene is for NMS.'],
    ['Naloxone', 'Naloxone reverses opioids.']], 0,
    'Anticholinergic toxicity (hot dry skin, dilated pupils, retention, absent bowel sounds, delirium): **hold all medicines**, notify the prescriber, cool, catheterize as needed; **physostigmine** may reverse it.');
  q('antipsychotic-safety', 'ap-anc', 'A client is starting clozapine. Which ANC monitoring schedule should the nurse teach?', [
    ['Weekly for 6 months, every 2 weeks for 6 months, then monthly', 'Correct. This is the textbook schedule.'],
    ['Monthly for the first year, then every 3 months for as long as he takes it', 'Too infrequent early on, when the risk of neutropenia is highest.'],
    ['Once at baseline, and again only if he develops a fever', 'Ongoing monitoring is required, not just a baseline.'],
    ['Daily for 2 weeks, then every week as long as he takes it', 'This is not the schedule.']], 0,
    'Ch 12: clozapine ANC **weekly for 6 months, every 2 weeks for 6 months, then monthly**. **Hold if the ANC is below 1,000** and notify the prescriber.');
  q('antipsychotic-safety', 'ap-anc-hold', 'A client taking clozapine has an ANC of 800/µL. What should the nurse do?', [
    ['Hold the clozapine and notify the prescriber', 'Correct. An ANC below 1,000 (moderate neutropenia is 500 to 999) means hold the drug.'],
    ['Give the dose and recheck the ANC next month', 'Waiting a month risks severe neutropenia and sepsis.'],
    ['Give the dose with food to protect his stomach', 'Food has no effect on neutropenia.'],
    ['Encourage extra fluids and recheck in the morning', 'Fluids don’t treat neutropenia; the drug must be held.']], 0,
    '**Hold clozapine if the ANC is below 1,000** and notify the prescriber. Teach the client to report fever, chills or sore throat. Severe neutropenia (below 500) may need reverse isolation.');
  q('antipsychotic-safety', 'ap-clozapine', 'Which client is the best candidate for clozapine?', [
    ['A client whose voices persisted through 2 different antipsychotics', 'Correct. After 2 failed single-drug trials, try clozapine. It is also the only drug approved for suicidality in schizophrenia.'],
    ['A client with a first episode who has never taken an antipsychotic', 'Clozapine is not first-line because of neutropenia and its other risks.'],
    ['A stable client who would prefer a once-monthly injection', 'Clozapine is a daily oral drug with frequent blood tests; a long-acting injection fits this goal better.'],
    ['A client with a history of low white blood cell counts', 'Low counts make clozapine’s neutropenia more dangerous.']], 0,
    'Ch 12: one drug at a time; **after 2 failed trials, try clozapine**. It is for **treatment-resistant** illness and is the only drug FDA-approved for **suicidality** in schizophrenia.');
  q('antipsychotic-safety', 'ap-ecg', 'Because of QT risk, which baseline test does the textbook call for before a client starts any antipsychotic?', [
    ['An electrocardiogram', 'Correct. QT prolongation can cause fainting, seizures and sudden death.'],
    ['A chest x-ray', 'An x-ray doesn’t measure the QT interval.'],
    ['An electroencephalogram', 'An EEG measures brain waves, not the QT interval.'],
    ['A serum lithium level', 'Lithium levels are for clients taking lithium.']], 0,
    'Ch 12: QT prolongation can cause fainting, seizures and sudden death. **Get an ECG before starting any antipsychotic.**');
  q('antipsychotic-safety', 'ap-olanzapine', 'A client is about to start olanzapine. According to the HESI case, which baseline is the priority?', [
    ['Body weight', 'Correct. Olanzapine causes major weight gain; get a baseline weight (and glucose and lipids).'],
    ['Complete blood count', 'Reasonable, but the HESI priority for olanzapine is weight. An ANC is mandatory for clozapine.'],
    ['Liver enzymes', 'Not the HESI priority for olanzapine.'],
    ['Thyroid panel', 'Thyroid tests belong to lithium therapy and depression workups.']], 0,
    'HESI: get a **baseline weight before olanzapine**. Atypicals cause **more** weight gain, plus diabetes and high lipids. The worst are clozapine and olanzapine.');
  q('antipsychotic-safety', 'ap-metabolic', 'Which two antipsychotics carry the greatest risk of metabolic syndrome?', [
    ['Clozapine and olanzapine', 'Correct. All atypicals carry metabolic risk, and these two are the worst.'],
    ['Haloperidol and fluphenazine', 'First-generation drugs cause more EPS and less metabolic syndrome.'],
    ['Aripiprazole and ziprasidone', 'These are among the lower-risk atypicals.'],
    ['Chlorpromazine and benztropine', 'Benztropine is not an antipsychotic.']], 0,
    'All second-generation antipsychotics carry metabolic risk; **clozapine and olanzapine are the worst**. Monitor weight, waist, glucose and lipids.');
  q('antipsychotic-safety', 'ap-decanoate', 'A client often stops taking his pills after discharge. Which order best supports long-term adherence?', [
    ['Fluphenazine decanoate IM every 1 to 3 weeks', 'Correct. A long-acting injection removes the daily pill he keeps stopping.'],
    ['Haloperidol tablets twice a day with meals', 'Daily pills are exactly what he stops taking.'],
    ['Olanzapine IM only when he becomes agitated', 'A PRN injection treats agitation; it isn’t maintenance treatment.'],
    ['Benztropine by mouth every morning', 'Benztropine treats EPS, not psychosis.']], 0,
    'HESI: **fluphenazine decanoate IM every 1 to 3 weeks** (Ch 12 says every 2 to 3 weeks) supports long-term adherence.');
  q('antipsychotic-safety', 'ap-typical', 'Which statement about a high-potency first-generation antipsychotic such as fluphenazine is correct?', [
    ['High EPS risk, low anticholinergic effects', 'Correct. That is why benztropine is often added.'],
    ['Low EPS risk, high anticholinergic effects', 'This is reversed, a common HESI trap.'],
    ['It treats negative symptoms better than atypicals do', 'Typicals help positive symptoms but do little for negative ones.'],
    ['It causes more weight gain than the atypicals', 'Atypicals cause more weight gain.']], 0,
    'HESI: **fluphenazine (a high-potency typical): high EPS, low anticholinergic**; add benztropine to prevent dystonia. Typicals help positive symptoms but little for negative ones.');
  q('antipsychotic-safety', 'ap-onset', 'A client started risperidone 5 days ago and asks why the voices are still there. Which response is accurate?', [
    ['“It can take 2 to 6 weeks to work.”', 'Correct. Five days is too soon to judge.'],
    ['“It should have worked by now, so the dose is too low.”', 'Five days is too soon to call it a failure.'],
    ['“Antipsychotics work within hours if they are going to work.”', 'Calming may be quick, but the antipsychotic effect takes weeks.'],
    ['“The voices will never go away, so learn to live with them.”', 'This is false and takes away hope.']], 0,
    'Antipsychotics take **2 to 6 weeks**; full effect may take **6 weeks or more** (HESI). Use one drug at a time.');
  q('antipsychotic-safety', 'ap-agitation', 'A client with psychosis is shouting, pacing and threatening staff despite de-escalation. Which order does the nurse anticipate?', [
    ['An IM antipsychotic plus a benzodiazepine', 'Correct. This is the HESI answer for acute agitation.'],
    ['Oral benztropine and a quiet room', 'Benztropine treats EPS, not agitation.'],
    ['IM physostigmine given once', 'Physostigmine is for anticholinergic toxicity.'],
    ['Oral lithium with a full glass of water', 'Lithium treats bipolar disorder and takes days to work.']], 0,
    'HESI: acute agitation → **an antipsychotic plus a benzodiazepine (IM)**. Haloperidol blocks dopamine; it is working when hallucinations decrease.');
  q('antipsychotic-safety', 'ap-dizzy', 'A client taking haloperidol says he feels dizzy when he stands up. What should the nurse do first?', [
    ['Check his orthostatic blood pressure', 'Correct. Assess before acting: look for a systolic drop of 20 mm Hg or more on standing.'],
    ['Hold his next dose of haloperidol', 'Holding before assessing is a HESI trap. Assess first.'],
    ['Tell him dizziness means the drug is working', 'This is false and unsafe.'],
    ['Encourage him to stand up quickly to get it over with', 'Standing quickly makes orthostatic dizziness and falls more likely.']], 0,
    'HESI: dizziness → **check orthostatic BP first**. Teach him to rise slowly. (Ch 12’s table prints that systolic pressure “rises”; standard teaching is a drop.)');

  // ================= Ch 18 + HESI feeding and eating disorders =================
  part = 'E';
  q('anorexia', 'an-bmi', 'A client with anorexia nervosa has a BMI of 15.5. How does the textbook classify its severity?', [
    ['Severe', 'Correct. Severe is a BMI of 15 to 16.'],
    ['Mild', 'Mild is a BMI of 17 or above.'],
    ['Moderate', 'Moderate is 16 to 17.'],
    ['Extreme', 'Extreme is a BMI below 15.']], 0,
    'AN severity by BMI: **mild 17 or above**, **moderate 16 to 17**, **severe 15 to 16**, **extreme below 15**.');
  q('anorexia', 'an-bmi-ext', 'Which BMI indicates extreme anorexia nervosa?', [
    ['14.5', 'Correct. Below 15 is extreme.'],
    ['15.5', 'This is severe (15 to 16).'],
    ['16.5', 'This is moderate (16 to 17).'],
    ['17.5', 'This is mild (17 or above).']], 0,
    'AN severity by BMI: **mild 17 or above**, **moderate 16 to 17**, **severe 15 to 16**, **extreme below 15**.');
  q('anorexia', 'an-admit', 'Which finding in a client with anorexia nervosa meets a criterion for hospitalization?', [
    ['Heart rate 46 beats/min', 'Correct. A daytime heart rate below 50 is a hospitalization criterion.'],
    ['Blood pressure 96/60 mm Hg', 'The criterion is systolic below 90; 96 is above it.'],
    ['Temperature 97.0 °F (36.1 °C)', 'The criterion is below 96 °F.'],
    ['Weight at 82% of ideal body weight', 'The criterion is below 75% of ideal body weight.']], 0,
    'AN hospitalization: **below 75% of IBW**, extreme electrolyte imbalance, **HR below 50**, **systolic BP below 90**, **temperature below 96 °F**, arrhythmias, body fat below 10%.');
  q('anorexia', 'an-ibw', 'A 17-year-old with anorexia weighs 72% of her ideal body weight. Her vital signs are stable. What does this mean?', [
    ['She meets criteria for hospitalization', 'Correct. Below 75% of ideal body weight is a criterion even with stable vital signs.'],
    ['She is ready to move to outpatient treatment', 'Outpatient readiness is 80% to 85% restored and maintained.'],
    ['She has reached the restoration goal', 'The full restoration goal is about 90%.'],
    ['She needs a recheck in 1 month', 'Below 75% needs admission, not watchful waiting.']], 0,
    'Weight targets: **below 75% of IBW = hospitalize**; 80% to 85% = ready for outpatient care; 90% = the restoration goal.');
  q('anorexia', 'an-outcome', 'Which outcome does the textbook call the most important for a client with anorexia nervosa?', [
    ['Reaching a safe weight', 'Correct. The book: “The most important outcome is the attainment of a safe weight.”'],
    ['Accepting her body image', 'Important, but it comes after a safe weight.'],
    ['Eating without food rituals', 'Also important, but weight comes first.'],
    ['Understanding her family’s role', 'Family work matters, but it is not the most important outcome.']], 0,
    'Ch 18: **“The most important outcome is the attainment of a safe weight.”** Diagnoses go in order of severity: nutrition, cardiac output, electrolytes, fluids.');
  q('anorexia', 'an-refeed', 'A client with severe anorexia is starting NG feedings. Which plan is safest?', [
    ['Start at 25% to 50% of estimated needs and advance slowly', 'Correct. Slow refeeding prevents refeeding syndrome.'],
    ['Start at full estimated needs so she gains weight quickly', 'Fast refeeding causes refeeding syndrome.'],
    ['Start at 150% of needs to make up for the deficit', 'Overfeeding a starved body is dangerous.'],
    ['Start at half her needs and check electrolytes once a week', 'Weekly checks are too infrequent; phosphate can fall fast.']], 0,
    'HESI: start NG feedings **slowly at 25% to 50% of estimated needs**, check **phosphate and electrolytes often**, and allow no exercise.');
  q('anorexia', 'an-gain', 'What is a safe weight-gain goal for the first week of refeeding?', [
    ['1 to 2 lb', 'Correct. The first week of refeeding is slower.'],
    ['3 to 4 lb', 'Too fast for the first week.'],
    ['5 to 6 lb', 'More than 5 lb in a week risks pulmonary edema and refeeding syndrome.'],
    ['7 to 8 lb', 'Dangerously fast; it risks pulmonary edema.']], 0,
    'HESI: **no more than 1 to 2 lb in the first week**. Later, Ch 18 accepts **2 to 3 lb a week**; **more than 5 lb** in a week risks **pulmonary edema**.');
  q('anorexia', 'an-gain-fast', 'A few weeks into refeeding, a client gains 6 lb in one week. Which complication is the nurse most concerned about?', [
    ['Pulmonary edema', 'Correct. More than 5 lb in a week signals fluid overload.'],
    ['Hypokalemia from purging', 'Possible with purging, but rapid gain points to fluid overload.'],
    ['Dehydration', 'Rapid gain suggests fluid overload, not fluid loss.'],
    ['Hypercarotenemia', 'Yellow skin from carotene is a sign of AN, not of rapid gain.']], 0,
    'Ch 18: a safe gain is **2 to 3 lb a week**; **more than 5 lb in 1 week risks pulmonary edema**.');
  q('anorexia', 'an-phos', 'Which findings suggest low phosphate during refeeding? Select all that apply.', [
    ['Shallow breathing', 'Correct. Low phosphate weakens the breathing muscles.'],
    ['Weak heart contractions', 'Correct. The heart muscle needs phosphate for energy.'],
    ['Seizures', 'Correct. Low phosphate can trigger seizures.'],
    ['Confusion or hallucinations', 'Correct. The brain is affected as phosphate falls.'],
    ['Lanugo on the face and back', 'Lanugo is a sign of starvation itself, not of low phosphate.'],
    ['Swollen parotid glands', 'Parotid swelling is a sign of purging (bulimia).']], [0, 1, 2, 3],
    'HESI: low phosphate → **shallow breathing, weak heart contractions, seizures, confusion or hallucinations**. Refeeding drives phosphate, magnesium and potassium into cells.');
  q('anorexia', 'an-prealbumin', 'Which lab result best shows that a client with anorexia is malnourished?', [
    ['Prealbumin 5 mg/dL', 'Correct. Normal prealbumin is 15 to 36 mg/dL; with its 2-day half-life it shows malnutrition early.'],
    ['Albumin 4.2 g/dL', 'This is normal. Treating it as malnutrition is a HESI trap.'],
    ['Potassium 4.0 mEq/L', 'This is normal (3.5 to 5.0).'],
    ['Sodium 140 mEq/L', 'This is normal (135 to 145).']], 0,
    '**Prealbumin** is the sensitive malnutrition marker (normal **15 to 36 mg/dL**; 2-day half-life). Albumin 4.2 is normal.');
  q('anorexia', 'an-bathroom', 'A client with anorexia finishes lunch and asks to use the bathroom. What does the nurse do?', [
    ['Go with her and stay', 'Correct. Observe during meals and for at least 1 hour after, including bathroom trips.'],
    ['Let her go and check on her in 10 minutes', 'Purging can happen in minutes.'],
    ['Have her wait 15 minutes, then go alone', 'Observation lasts at least an hour after meals.'],
    ['Ask her whether she plans to vomit', 'She may not say. Supervision is the intervention.']], 0,
    'Ch 18: observe **during meals and for at least 1 hour after**; supervise the bathroom.');
  q('anorexia', 'an-weigh', 'Which weighing procedure is correct for a client with anorexia nervosa?', [
    ['After voiding, before breakfast, in a gown or underwear only', 'Correct. Same conditions every time, and no chance to hide weights.'],
    ['After breakfast, wearing her own clothes, shoes and sweater', 'Food and clothing change the weight and allow hidden weights.'],
    ['Whenever she asks, so she feels more in control', 'Weighing on request feeds the focus on weight.'],
    ['Twice in a row if she argues with the number', 'Don’t negotiate or reweigh.']], 0,
    'Ch 18: weigh **after voiding, before breakfast, at the same time, in a gown or underwear only**; **don’t negotiate** or reweigh. Routine is 2 to 3 times a week (daily while acute).');
  q('anorexia', 'an-ssri', 'A client with anorexia at 70% of ideal body weight is very depressed. Her family asks why she isn’t on an antidepressant yet. Which explanation is accurate?', [
    ['SSRIs work poorly until her weight is largely restored', 'Correct. They don’t work well until weight is about 90% of optimal, so weight comes first.'],
    ['SSRIs are FDA-approved for anorexia and should start now', 'No drug is FDA-approved for the core symptoms of AN.'],
    ['Antidepressants always cause dangerous weight gain', 'This isn’t the reason, and it isn’t true.'],
    ['Depression in anorexia always resolves without treatment', 'This is false; depression may need treatment once weight improves.']], 0,
    'Ch 18 trap: starting SSRIs to fix mood in a starving patient. They **don’t work until weight is about 90%** of optimal. No drug is FDA-approved for AN.');
  q('anorexia', 'an-exercise', 'A client with anorexia asks to add a daily walk to her plan. Which response is best?', [
    ['“Right now your body needs that energy for healing.”', 'Correct. Conserve energy during refeeding.'],
    ['“A short walk is fine as long as you eat a snack when you get back.”', 'Exercise burns needed calories and can be used to lose weight.'],
    ['“Walking is fine if a staff member goes with you.”', 'Supervision doesn’t change the calories burned.'],
    ['“Let’s add it to your contract as a reward.”', 'Exercise as a reward reinforces weight control.']], 0,
    'HESI: **no exercise** during refeeding. It burns needed calories, and the client may use it to lose weight. Conserve energy.');
  q('anorexia', 'an-outpatient', 'Which finding shows a client with anorexia is ready to move to outpatient care?', [
    ['Weight is 82% restored and stable, and she uses her trigger plan', 'Correct. This matches the HESI outpatient criteria.'],
    ['Weight is 74% of ideal, and she promises to eat at home', 'Below 75% is a hospitalization criterion.'],
    ['She wants to stop family therapy because her parents are the problem', 'Blaming parents is scapegoating, and family therapy prevents relapse.'],
    ['She gained 6 lb this week and says she feels ready to go', 'Rapid gain risks pulmonary edema, and feeling ready isn’t the criterion.']], 0,
    'HESI: outpatient readiness = **80% to 85% weight restored and maintained**, trigger-management skills, no self-harm, commitment to individual and group therapy, and **family therapy continues**.');
  q('anorexia', 'an-fbt', 'Which therapy is the textbook’s first choice for an adolescent with anorexia nervosa?', [
    ['Family-based treatment', 'Correct. Adolescent AN is treated with the family.'],
    ['Electroconvulsive therapy', 'ECT is not a treatment for AN.'],
    ['Individual psychoanalysis', 'Not first-line for adolescents with AN.'],
    ['Lisdexamfetamine', 'This drug is for binge-eating disorder and suppresses appetite.']], 0,
    'Ch 18: adolescent AN → **family-based treatment**; BN → **CBT**; BED → CBT, DBT or IPT.');
  q('anorexia', 'an-safety', 'A client with anorexia on NG feedings tells the nurse, “Everyone would be better off without me.” What is the priority?', [
    ['Assess her for thoughts of self-harm', 'Correct. Self-harm thoughts outrank everything.'],
    ['Check her most recent phosphate level', 'Important during refeeding, but safety comes first.'],
    ['Recalculate her feeding rate', 'Nutrition matters, but a suicidal statement takes priority.'],
    ['Remind her that she is making progress', 'False reassurance skips the risk assessment.']], 0,
    'HESI: in acute anorexia, malnutrition and fluid deficit are priorities, but **self-harm thoughts outrank everything**. 1:1 observation means monitoring and documenting self-harm risk.');
  q('anorexia', 'an-talk', 'A client with anorexia says, “I can’t believe how many calories were in that lunch.” Which response is best?', [
    ['“It sounds like eating that lunch was hard.”', 'Correct. It acknowledges her and shifts to feelings instead of calories.'],
    ['“It was only 500 calories, a normal lunch.”', 'Debating calories keeps the focus on numbers.'],
    ['“If you don’t eat it, we’ll have to use a tube.”', 'Threats are punitive and damage trust.'],
    ['“Why do you count every calorie you eat?”', '“Why” questions are confrontational.']], 0,
    'HESI: acknowledge, then **shift the focus to feelings** rather than weight or calories.');
  q('bulimia', 'bn-admit', 'Which findings in a client with bulimia nervosa meet criteria for hospitalization? Select all that apply.', [
    ['Potassium 3.0 mEq/L', 'Correct. Potassium below 3.2 is a criterion.'],
    ['Chloride 85 mEq/L', 'Correct. Chloride below 88 is a criterion.'],
    ['Fainted at work yesterday', 'Correct. Syncope is a criterion.'],
    ['Swollen parotid glands', 'Expected with purging, but not an admission criterion.'],
    ['Calluses on her knuckles', 'Russell sign shows purging but is not an admission criterion.'],
    ['Weight at 105% of ideal', 'Most people with BN are normal weight; this is not a criterion.']], [0, 1, 2],
    'BN hospitalization: **syncope**, **K⁺ below 3.2**, **Cl⁻ below 88**, esophageal tears, arrhythmias, intractable vomiting, hematemesis, suicide risk.');
  q('bulimia', 'bn-k', 'A client with bulimia vomits several times a day. Which lab change does the nurse expect?', [
    ['Low potassium', 'Correct. Vomiting loses potassium.'],
    ['High potassium', 'Reversed. Choosing hyperkalemia for bulimia is a HESI trap.'],
    ['High calcium', 'Not a typical finding in bulimia.'],
    ['Low amylase', 'Amylase rises with parotid swelling.']], 0,
    'Vomiting causes **hypokalemia** (also hyponatremia); amylase rises with parotid swelling. Low potassium causes ECG changes that can be fatal.');
  q('bulimia', 'bn-signs', 'Which assessment findings suggest bulimia nervosa? Select all that apply.', [
    ['Calluses on the knuckles', 'Correct. Russell sign, from inducing vomiting.'],
    ['Swollen parotid glands', 'Correct. Repeated vomiting enlarges them and raises amylase.'],
    ['Eroded tooth enamel', 'Correct. Stomach acid erodes the teeth.'],
    ['Weight in the normal range', 'Correct. Most people with BN are normal or slightly above normal weight.'],
    ['Lanugo on the face and back', 'Lanugo is a sign of starvation (anorexia).'],
    ['Weight below 75% of ideal', 'That points to anorexia; BN is usually near-normal weight.']], [0, 1, 2, 3],
    'BN: **near-normal weight**, **Russell sign** (knuckle calluses), **enlarged parotids** (high amylase), **dental erosion**, hypokalemia.');
  q('bulimia', 'bn-drug', 'Which drug is the only one FDA-approved for bulimia nervosa in adults?', [
    ['Fluoxetine', 'Correct. It is used at higher doses than for depression.'],
    ['Bupropion', 'Contraindicated in bulimia because of seizure risk.'],
    ['Lisdexamfetamine', 'This is approved for binge-eating disorder.'],
    ['Olanzapine', 'Not approved for bulimia.']], 0,
    '**Fluoxetine** (higher dose) is the only FDA-approved drug for BN. **Bupropion is contraindicated** (seizures). BED: **lisdexamfetamine**. AN: none approved.');
  q('bulimia', 'bn-cbt', 'Which therapy is first-line for bulimia nervosa?', [
    ['Cognitive behavioral therapy', 'Correct. CBT targets the binge–purge cycle and distorted beliefs.'],
    ['Family-based treatment', 'This is the first choice for adolescent anorexia.'],
    ['Electroconvulsive therapy', 'ECT is not a treatment for bulimia.'],
    ['Hospitalization with tube feeding', 'BN is usually treated as an outpatient unless medically unstable.']], 0,
    'Ch 18: BN → **CBT** first-line; adolescent AN → family-based treatment; BED → CBT, DBT or IPT.');
  q('bulimia', 'bn-fast', 'A client with bulimia says she plans to skip breakfast and lunch after last night’s binge. What should the nurse teach?', [
    ['Fasting sets up the next binge', 'Correct. Regular meals break the cycle.'],
    ['Skipping meals is a healthy way to balance a binge', 'Fasting is a compensatory behavior and keeps the cycle going.'],
    ['Fasting is fine as long as she drinks plenty of water', 'Water doesn’t stop fasting from triggering the next binge.'],
    ['Fasting is safer than vomiting, so it is acceptable', 'It is still a compensatory behavior.']], 0,
    'Ch 18: **fasting sets up a binge**. Regular meals break the cycle; CBT is first-line.');
  q('bulimia', 'bed-words', 'When discussing weight with a client who has binge-eating disorder, which phrase does the textbook recommend?', [
    ['“Unhealthy weight”', 'Correct. It is neutral and keeps the client engaged.'],
    ['“Heavy”', 'Stigmatizing; it lowers engagement.'],
    ['“Weight problem”', 'Stigmatizing; the book recommends against it.'],
    ['“Too big”', 'Stigmatizing and shaming.']], 0,
    'Ch 18: say **“unhealthy weight”** or **“unhealthy BMI,”** not “heavy” or “weight problem.” BED is about coping with emotion, not food.');
  q('bulimia', 'bed-weigh', 'In outpatient care, how often should a client with binge-eating disorder be weighed?', [
    ['Weekly', 'Correct. Daily changes are tiny and discouraging.'],
    ['Daily', 'Minimal daily change causes discouragement.'],
    ['Twice a day', 'Far too often, and discouraging.'],
    ['Never', 'Weight is still monitored.']], 0,
    'Ch 18 trap: weighing daily in outpatient BED. **Weigh weekly.**');
  q('bulimia', 'bed-admit', 'A client with binge-eating disorder and no other conditions asks whether she needs to be hospitalized. Which response is accurate?', [
    ['“Usually not; therapy is outpatient.”', 'Correct. BED is treated outpatient with CBT, DBT or IPT.'],
    ['“Yes, all eating disorders need inpatient care at first.”', 'Most BED care is outpatient.'],
    ['“Yes, until you lose enough weight to be safe.”', 'Weight loss is not a hospitalization criterion for BED.'],
    ['“Only if your BMI is above 30.”', 'BMI alone is not a criterion.']], 0,
    'Ch 18 trap: hospitalizing for BED. It is treated **outpatient with CBT, DBT or IPT**; hospitalize only for a comorbid condition.');
  q('bulimia', 'bed-common', 'Which is the most common eating disorder?', [
    ['Binge-eating disorder', 'Correct. It is the most common and occurs equally across racial and ethnic groups.'],
    ['Anorexia nervosa', 'Less common than binge-eating disorder.'],
    ['Bulimia nervosa', 'Less common than binge-eating disorder.'],
    ['Avoidant/restrictive food intake disorder', 'Less common than binge-eating disorder.']], 0,
    'Ch 18: **BED is the most common eating disorder**: binges with **no** compensatory behavior, followed by guilt, depression or disgust.');
  q('feeding-disorders', 'fd-arfid', 'A 10-year-old eats only crackers and plain pasta because other foods “feel slimy,” and she has lost weight. She says she wishes she were bigger. Which disorder fits?', [
    ['Avoidant/restrictive food intake disorder', 'Correct. Sensory restriction with weight loss and no body image distortion.'],
    ['Anorexia nervosa, restricting type', 'AN involves fear of weight gain and a distorted body image; she wants to be bigger.'],
    ['Rumination disorder of childhood', 'Rumination is bringing food back up, not restricting it.'],
    ['Pica', 'Pica is eating nonfood.']], 0,
    'ARFID: restricting food (often for **sensory** reasons) causing weight loss or deficiencies, with **no body image distortion** or fear of fatness. Body image is the key difference from AN.');
  q('feeding-disorders', 'fd-rumination', 'A child repeatedly brings food back up after meals, chews it again and swallows it. It has gone on for 6 weeks, with no GI cause. Which disorder fits?', [
    ['Rumination disorder', 'Correct. Regurgitation for at least 1 month with no GI cause.'],
    ['Pica', 'Pica is eating nonfood items.'],
    ['Bulimia nervosa', 'BN involves binges and compensatory behavior driven by body image.'],
    ['ARFID', 'ARFID is restricting intake, not regurgitating it.']], 0,
    '**Rumination disorder**: food is brought back up, rechewed, reswallowed or spit out for **at least 1 month** with no GI cause. It can cause malnutrition.');
  q('feeding-disorders', 'fd-treat', 'Which treatment is primary for feeding disorders such as pica and rumination?', [
    ['Behavioral treatment', 'Correct. Behavioral approaches are primary.'],
    ['Antipsychotic medicine', 'Not the primary treatment.'],
    ['Bariatric surgery', 'Not a treatment for feeding disorders.'],
    ['Electroconvulsive therapy', 'Not a treatment for feeding disorders.']], 0,
    'Feeding disorders (pica, rumination, ARFID): **behavioral treatment is primary**.');

  // ================= HESI OCD, depression and major depressive disorder =================
  part = 'H';
  q('anxiety-levels', 'ax-panic', 'A client in panic-level anxiety is hyperventilating and trembling. The PRN lorazepam is in the med room. What does the nurse do?', [
    ['Stay and ask a coworker to bring the PRN', 'Correct. Never leave a client in panic; send someone else.'],
    ['Leave briefly to get the PRN, then come right back', 'Never leave a client who is in panic, even briefly.'],
    ['Teach slow breathing using a handout', 'A client in panic can’t process teaching. Calm first, teach later.'],
    ['Ask the client what triggered this attack', 'The client can’t process questions in panic.']], 0,
    'HESI: panic-level anxiety → **never leave the client alone**; send someone else on errands; **delay teaching** until the client can focus.');
  q('anxiety-levels', 'ax-severe', 'A client is fixed on one concern and can’t attend to anything else, but has no chest pain, sweating or shortness of breath. Which level of anxiety is this?', [
    ['Severe', 'Correct. Severe anxiety narrows focus to one concern.'],
    ['Mild', 'At the mild level the client still functions, often with sharper focus.'],
    ['Moderate', 'At the moderate level focus narrows, but the client still functions and follows directions.'],
    ['Panic', 'Panic brings physical symptoms such as chest pain, sweating and shortness of breath.']], 0,
    'Peplau: **mild and moderate** still function; **severe** narrows focus to one concern; **panic** brings physical symptoms (chest pain, sweating, shortness of breath).');
  q('ocd', 'oc-ritual', 'A client with OCD is washing her hands when group therapy is about to start. What should the nurse do?', [
    ['Let her finish, and give earlier notice next time', 'Correct. Interrupting restarts the ritual and raises anxiety.'],
    ['Stop the ritual so she isn’t late for group', 'Interrupting a ritual restarts it and raises anxiety.'],
    ['Tell her she will lose privileges if she is late again', 'Threats are punitive and start a power struggle.'],
    ['Explain that her hands are already clean', 'She knows; it doesn’t relieve the anxiety.']], 0,
    'HESI: rituals relieve anxiety, so **don’t interrupt one in progress**. Let it finish (or give earlier notice), then reduce it gradually.');
  q('ocd', 'oc-reduce', 'A client with OCD agrees to cut hand washing from 10 times to 8 times before breakfast. What should the nurse expect at first?', [
    ['Her anxiety will increase', 'Correct. Anxiety rises during the attempt and falls over time.'],
    ['Her anxiety will disappear', 'Anxiety rises at first, not disappears.'],
    ['She will stop washing entirely', 'Reduction is gradual.'],
    ['She will become delusional', 'Clients with OCD have insight; reducing rituals doesn’t cause delusions.']], 0,
    'HESI: reducing rituals **raises anxiety at first** (it falls over time), so support the client through it.');
  q('ocd', 'oc-insight', 'Which statement best describes how a client with OCD sees her obsessions?', [
    ['She knows they are irrational but can’t stop them', 'Correct. Clients with OCD have insight.'],
    ['She believes the thoughts are true, like a delusion', 'OCD is not delusional; the client knows the thoughts are excessive.'],
    ['She does not notice the thoughts at all', 'The thoughts are intrusive and distressing.'],
    ['She enjoys the rituals and wants to keep them', 'Rituals relieve anxiety but are distressing, not enjoyable.']], 0,
    'HESI: clients with OCD **know their thoughts are irrational** (not delusional). Acknowledge the distress; don’t argue.');
  q('ocd', 'oc-pill', 'A client with OCD won’t take a pill from the nurse’s hand because of germs. Which action is best?', [
    ['Empty the pill from the cup into the client’s own hand', 'Correct. Accommodating avoids a power struggle and gets the medicine taken.'],
    ['Tell the client the cup is germ-free and perfectly safe to touch', 'Dismissive and not accurate.'],
    ['Document that the client refused the medication', 'Accommodation would have gotten the medicine taken.'],
    ['Tell the client this behavior is childish', 'Punitive and shaming.']], 0,
    'HESI: **accommodate** contamination fears to avoid power struggles: wear gloves, or empty the pill into the client’s hand. Never be punitive.');
  q('ocd', 'oc-ssri', 'A client with OCD started paroxetine 3 days ago. He asks to switch drugs because he feels no better and is nauseated. Which response is best?', [
    ['“It takes 1 to 4 weeks; take it with food.”', 'Correct. Too soon to judge, and food eases the nausea.'],
    ['“You’re right; I’ll ask the provider to switch you today.”', 'Three days is too soon to judge an SSRI.'],
    ['“Take it on an empty stomach so it absorbs faster.”', 'An empty stomach worsens nausea.'],
    ['“If you take two pills, it will work sooner.”', 'Never double a dose; it raises side effects, not speed.']], 0,
    'HESI: **paroxetine** (an SSRI approved for OCD, GAD and panic) takes **1 to 4 weeks**; give it with food for nausea. **Lorazepam** works in **20 to 30 minutes** orally for short-term relief.');
  q('ocd', 'oc-lorazepam', 'How soon after an oral dose of lorazepam should the nurse expect the client’s anxiety to ease?', [
    ['20 to 30 minutes', 'Correct. Lorazepam gives short-term relief quickly.'],
    ['Within 1 minute', 'Too fast for an oral dose.'],
    ['2 to 3 days', 'Too slow; lorazepam works within the hour.'],
    ['1 to 4 weeks of daily doses', 'That is the SSRI timeline (paroxetine).']], 0,
    'HESI: **lorazepam** works in **20 to 30 minutes** orally; **paroxetine** takes **1 to 4 weeks**.');
  q('ocd', 'oc-qt', 'A client with OCD has a new prolonged QT interval on the ECG. What should the nurse do?', [
    ['Notify the prescriber and review all of the client’s medicines', 'Correct. Many psychiatric drugs prolong the QT; a medication review is in the nurse’s scope.'],
    ['Give all doses as ordered and repeat the ECG at the next visit', 'Waiting risks a dangerous arrhythmia.'],
    ['Have the client lie flat for an hour', 'Positioning doesn’t address the cause.'],
    ['Hold all of the client’s fluids today', 'Holding fluids doesn’t address the cause.']], 0,
    'HESI: long QT or a new arrhythmia → **notify the prescriber and review all medications**. Medication reconciliation is within the nurse’s scope.');
  q('suicide', 'su-moodlift', 'A client with OCD and depression who has been withdrawn is suddenly cheerful the day before discharge. What should the nurse do first?', [
    ['Assess for suicidal thoughts and a plan', 'Correct. A sudden mood lift may mean the client has decided on a plan.'],
    ['Tell the team she is ready for discharge', 'Treating the lift as recovery misses the warning sign.'],
    ['Encourage her to share her good mood in group', 'This misses the risk.'],
    ['Start discharge teaching while she is receptive', 'Safety comes before teaching.']], 0,
    'HESI: safety first. A **sudden mood lift before discharge** means **reassess for suicidal thoughts**; ask directly about a plan.');
  q('suicide', 'su-sheet', 'The nurse finds a client with depression with a bedsheet tied loosely around her neck. What is the first action?', [
    ['Remove the sheet and stay with her', 'Correct. Remove the means and stay; then assess and notify.'],
    ['Ask her whether she was trying to kill herself', 'Asking before removing the means leaves her unsafe.'],
    ['Call the provider for a one-to-one order', 'Call after the immediate danger is removed, without leaving her alone.'],
    ['Leave to get the charge nurse', 'Never leave her alone.']], 0,
    'HESI: **remove the sheet and STAY** (constant observation); then assess and notify. Asking about suicide before removing the means leaves her unsafe.');
  q('suicide', 'su-soda', 'A client on suicide precautions asks for a can of soda. What should the nurse do?', [
    ['Pour the soda into a paper cup', 'Correct. The can could become a self-harm tool.'],
    ['Give her the can and watch her drink it', 'A can could still be used for self-harm.'],
    ['Refuse the soda because of the precautions', 'Unnecessary; it can be given safely.'],
    ['Give her the can after removing the tab', 'The rim and torn metal can still cut.']], 0,
    'HESI: remove cans, cords and anything usable for self-harm. **Pour soda into a paper cup.**');
  q('suicide', 'su-observe', 'A client on constant observation needs to change her clothes. Which plan is best?', [
    ['A female UAP stays in the room while she changes', 'Correct. Constant observation never stops, and a female UAP protects her privacy.'],
    ['She changes alone with the door left slightly open', 'Constant observation means staff stays.'],
    ['A male nurse waits outside and knocks every minute', 'That is not constant observation.'],
    ['She changes alone in the bathroom with a timer set', 'Being alone breaks constant observation.']], 0,
    'HESI: constant observation means **staff stays even while she changes**; a **female UAP** is the best assignment.');
  q('mdd', 'dp-maslow', 'A client with depression sleeps 3 hours a night and eats about 50% of her meals. Her weight is stable. Which problem is the priority?', [
    ['Disturbed sleep', 'Correct. With a stable weight, sleep comes first.'],
    ['Imbalanced nutrition', 'With a stable weight, eating 50% is a lower priority than sleep.'],
    ['Social isolation', 'Psychosocial needs come after physiological ones.'],
    ['Low self-esteem', 'Psychosocial needs come after physiological ones.']], 0,
    'HESI (Maslow): **sleep problems come before 50% meal intake** as long as weight is stable. Weigh weekly; discourage frequent naps.');
  q('mdd', 'dp-choices', 'Which approach is best for a client with severe depression who can’t decide what to wear?', [
    ['Choose her clothes and give simple directions', 'Correct. Decisions are overwhelming in severe depression.'],
    ['Lay out every outfit she brought so she can pick one', 'Many choices overwhelm a severely depressed client.'],
    ['Tell her everything will be fine soon', 'False reassurance doesn’t help her decide.'],
    ['Leave her alone in her room until she is ready to decide', 'Isolation worsens depression.']], 0,
    'HESI: severe depression → help with daily activities, **give no choices**, use clear simple directions, sit quietly. No “everything will be fine.”');
  q('mdd', 'dp-voices', 'A client with major depression says she hears a voice. What does the nurse assess next?', [
    ['What the voice says and how long she has heard it', 'Correct. Find out whether it commands her to harm herself.'],
    ['Whether anyone in her family has schizophrenia', 'Family history doesn’t address her immediate safety.'],
    ['Whether she can tell the voice to go away', 'This skips the safety assessment.'],
    ['Whether she took her antidepressant this morning', 'Adherence matters, but command content comes first.']], 0,
    'HESI: voices plus depression → find out **how long** and **what they say** (commands). Involuntary treatment requires a plan to self-harm or inability to meet basic needs.');
  q('mdd', 'dp-labs', 'Which lab tests does the nurse expect in a workup for depression? Select all that apply.', [
    ['Thyroid function tests', 'Correct. Hypothyroidism mimics depression.'],
    ['VDRL or RPR', 'Correct. Syphilis can cause cognitive and mood changes.'],
    ['Serum lithium level', 'Only for a client taking lithium.'],
    ['Absolute neutrophil count', 'An ANC is monitored for clozapine.'],
    ['Serum amylase', 'Amylase rises with parotid swelling in bulimia.']], [0, 1],
    'HESI: **thyroid** tests (hypothyroidism mimics depression) and **VDRL or RPR** (syphilis causes cognitive changes).');
  q('mdd', 'dp-outcome', 'Which finding best shows that treatment of a client’s depression is working?', [
    ['The problem that brought her to treatment has resolved', 'Correct. Look for resolution of the presenting complaint.'],
    ['She says she is getting a lot more done at work every day', 'Productivity alone doesn’t show the original problem is better.'],
    ['She has stopped coming to her therapy sessions', 'Stopping therapy is not evidence of improvement.'],
    ['She now sleeps 12 hours every night', 'Oversleeping is a symptom of depression.']], 0,
    'HESI trap: “getting more done” doesn’t mean treatment worked. Look for **resolution of the original complaint**.');
  q('depression-tx', 'dt-maoi', 'A client stopped taking phenelzine today. How long should she keep avoiding tyramine-rich foods?', [
    ['10 to 14 days', 'Correct. The drug’s effect persists after the last dose.'],
    ['Until tomorrow', 'Stopping the diet the same day is a HESI trap.'],
    ['3 months', 'Longer than needed; 10 to 14 days is enough.'],
    ['No longer needed', 'The MAOI effect lasts after the last dose.']], 0,
    'HESI: MAOI plus tyramine → **hypertensive crisis** (explosive headache, palpitations). Avoid aged cheese and aged or smoked meats; **continue the diet 10 to 14 days** after stopping.');
  q('depression-tx', 'dt-ect-prep', 'Which actions are part of preparing a client for ECT? Select all that apply.', [
    ['Keep the client NPO for 6 to 8 hours', 'Correct. Anesthesia is used.'],
    ['Have the client void', 'Correct. An empty bladder prevents incontinence during the seizure.'],
    ['Remove dentures and other prostheses', 'Correct. They could injure the mouth or block the airway.'],
    ['Give cardiac and BP medicines with a sip of water as ordered', 'Correct. HESI allows these with sips.'],
    ['Serve a full breakfast an hour before', 'The client must be NPO.'],
    ['Hold every medicine for 24 hours', 'Cardiac and BP medicines can be given with sips.']], [0, 1, 2, 3],
    'HESI: ECT prep → **NPO 6 to 8 hours** (cardiac and BP medicines OK with sips), **void**, **remove prostheses**. Usually 3 times a week for 8 to 12 treatments.');
  q('depression-tx', 'dt-ect-after', 'A client is awake after ECT and asks for acetaminophen for a headache. What does the nurse check first?', [
    ['Gag reflex', 'Correct. Check it before anything by mouth.'],
    ['Pupil size', 'Not the priority before giving an oral drug.'],
    ['Blood glucose', 'Not the priority before giving an oral drug.'],
    ['Hand grip', 'Not the priority before giving an oral drug.']], 0,
    'HESI: after ECT, check **vital signs, orientation and gag reflex before anything by mouth**; keep stimulation low.');
  q('depression-tx', 'dt-bupropion', 'Which instruction is correct for a client starting bupropion?', [
    ['Take it in the morning, not at bedtime', 'Correct. It can cause insomnia.'],
    ['Take it at bedtime to help with sleep', 'Bupropion causes insomnia, so bedtime is wrong.'],
    ['A glass of wine with dinner is safe', 'Alcohol raises seizure risk with bupropion.'],
    ['It is a good choice if you have bulimia', 'It is contraindicated with eating disorders.']], 0,
    'HESI: bupropion can cause **insomnia** and anxiety (**not at bedtime**); **no alcohol** (seizures); contraindicated with **seizures and anorexia or bulimia**.');
  q('depression-tx', 'dt-continue', 'A client feels better after 3 months on an antidepressant and wants to stop. Which response is accurate?', [
    ['“Keep taking it; stopping early raises the risk of relapse.”', 'Correct. Continue for months; how long depends on prior episodes.'],
    ['“You can stop now, because your symptoms have resolved.”', 'Stopping early raises relapse risk.'],
    ['“Everyone must take antidepressants for the rest of their life.”', 'Whether it is lifelong depends on the number of prior episodes.'],
    ['“Stop for a week and restart if you feel down again.”', 'Stopping and restarting is unsafe and raises relapse risk.']], 0,
    'HESI: continue antidepressants **for months**; whether they’re lifelong depends on the **number of prior episodes**. Improvement starts in 1 to 4 weeks; full effect can take 12 weeks.');
  q('suicide', 'su-plan', 'A client says, “I’ve thought about ending it all.” What does the nurse ask first?', [
    ['“Do you have a plan, and what would you use?”', 'Correct. Plan and means come first.'],
    ['“Have you told anyone in your family how you’ve been feeling?”', 'Supports come later; plan and means come first.'],
    ['“What made you start feeling this way?”', 'Causes come later; the plan and means come first.'],
    ['“Will you agree to a no-self-harm contract?”', 'A contract is not proof of safety.']], 0,
    'HESI: ask about a **plan and the means first**, then intent, then a safety plan, then supports. Reassess after starting or raising an antidepressant.');
  q('suicide', 'su-clinic', 'At a clinic visit, a client says he plans to overdose tonight. He drove himself. What should the nurse do?', [
    ['Arrange a ride to the hospital for evaluation', 'Correct. He needs evaluation, and he shouldn’t drive.'],
    ['Let him drive to the ER if he promises to go', 'He shouldn’t drive, and a promise isn’t safety.'],
    ['Call his wife and tell her about the plan', 'No family disclosure without consent.'],
    ['Tell him to flush his pills when he gets home', 'This doesn’t remove the risk.']], 0,
    'HESI: express concern and **arrange safe transport** to the hospital (he shouldn’t drive); police only if needed; **no family disclosure without consent**.');
  q('relationship', 're-feelings', 'Which nurse response to an anxious client is therapeutic?', [
    ['“You seem worried. Tell me about it.”', 'Correct. It acknowledges the feeling and invites the client to talk.'],
    ['“Why are you so worried about this?”', '“Why” questions make clients defensive.'],
    ['“Don’t worry; everything will be fine.”', 'False reassurance shuts down the conversation.'],
    ['“Let’s talk about something else.”', 'Changing the subject dismisses the feeling.']], 0,
    'HESI: acknowledge the feeling. No “why” questions, no “don’t worry,” no false reassurance and no changing the subject.');
  q('relationship', 're-example', 'A client says, “I just feel off.” Which response is best?', [
    ['“Can you give me an example of how it feels?”', 'Correct. Asking for an example clarifies vague statements.'],
    ['“What is causing you to feel that way?”', 'Clients often can’t name the cause.'],
    ['“That is probably just your anxiety.”', 'This assumes the cause without data.'],
    ['“Let’s make a plan for what you will do this weekend instead.”', 'Focus on feelings before planning.']], 0,
    'HESI: **ask for an example** to clarify; focus on feelings before planning.');
  q('relationship', 're-chest', 'A client with depression reports chest pain. Which response is best?', [
    ['“Describe the pain for me.”', 'Correct. Explore physical complaints instead of assuming.'],
    ['“That’s probably your anxiety.”', 'Assuming anxiety without data is a HESI trap.'],
    ['“Try to relax, and it will pass.”', 'This dismisses a symptom that needs assessment.'],
    ['“Your heart tests were normal last month.”', 'Past results don’t rule out a new problem.']], 0,
    'HESI: **explore physical complaints**; don’t assume anxiety. Have the client describe the symptom.');
  q('relationship', 're-reaction', 'A client glares at the nurse and says through clenched teeth, “Nothing you do bothers me.” Which defense mechanism is this?', [
    ['Reaction formation', 'Correct. Showing the opposite of the true feeling.'],
    ['Minimization', 'Minimization plays a problem down.'],
    ['Sublimation', 'Sublimation channels energy into an acceptable outlet.'],
    ['Compensation', 'Compensation overachieves in one area to cover a weakness.']], 0,
    'HESI: **reaction formation** is the opposite feeling (“nothing you do bothers me”); sublimation channels energy; compensation overachieves; minimization plays it down.');
  q('relationship', 're-sublimation', 'A client who is angry about his divorce starts training hard for a boxing match. Which defense mechanism is he using?', [
    ['Sublimation', 'Correct. He channels anger into an acceptable activity.'],
    ['Reaction formation', 'That would be acting the opposite of the true feeling.'],
    ['Compensation', 'Compensation makes up for a weakness by overachieving elsewhere.'],
    ['Minimization', 'Minimization plays a problem down.']], 0,
    'HESI: **sublimation** channels energy into an acceptable outlet; compensation overachieves to cover a weakness; reaction formation shows the opposite feeling.');
  q('relationship', 're-termination', 'During the termination phase of the nurse–client relationship, what does the nurse do?', [
    ['Summarize the goals met and how to use the new coping skills', 'Correct. Termination reviews progress and plans for using new skills.'],
    ['Start exploring new problems the client has not raised before', 'New problems belong to the working phase.'],
    ['Give the client a personal phone number for support', 'This breaks professional boundaries.'],
    ['Avoid mentioning the ending so the client isn’t upset', 'The ending should be discussed openly.']], 0,
    'HESI: termination phase → **summarize goals met and how to use the new coping strategies**.');
  q('relationship', 're-former', 'A former client calls the nurse a month after discharge “just to chat.” What should the nurse do?', [
    ['Find out why she called and direct her to a follow-up appointment', 'Correct. Find the reason, then redirect to professional care.'],
    ['Chat for a few minutes, since the relationship went so well before', 'Chatting reopens a relationship that has ended.'],
    ['Hang up, because contact is not allowed', 'Abrupt; she may need help.'],
    ['Set up a weekly time for her to call the nurse', 'This breaks professional boundaries.']], 0,
    'HESI: calls after termination → **find out why**, then **direct to a follow-up appointment**. Don’t chat socially.');

  return { topics: topics, qs: qs };
});
