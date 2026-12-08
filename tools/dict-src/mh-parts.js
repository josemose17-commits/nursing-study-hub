// Word parts for mental-health words. Only real, documented Greek/Latin parts; whole words with no useful split are
// left alone. Format: parts as 'id=meaning' or 'id:surface=meaning' (when the id is already used with another
// meaning); splits as 'part+part+part' and must spell the word exactly (checked by tools/build_word_parts.js).
module.exports.parts = {
  prefix: 'echo=repeating or echoing|cata=down|en=in or into|pro-for:pro=for or promoting|ec=out|epi-upon:epi=upon or after',
  root: 'schiz=split|phren=mind|thym-mood:thym=mind, mood or emotion|phor=bearing or carrying (here: a state of feeling)|hedon=pleasure|' +
    'erg=work or energy|log-word:log=word or speech|lal=speech or babbling|prax=action or doing|kines=movement|kathis=sitting|' +
    'nos=disease|gnos=knowing or recognizing|volit=will or choosing|social=companionship or society|path-feel:path=feeling or suffering|' +
    'mut=silent|erot=sexual love|man-frenzy:man=madness or frenzy|nihil=nothing|drom=running or a course|affect=emotion or mood|' +
    'form=shape or likeness|tort=twisted|coll=neck|gyr=turning in a circle|lept=seizing or taking hold|pyramid=pyramid (the pyramidal motor tracts)|' +
    'granul=little grain|galact=milk|men=month or menstruation|limb=border (the limbic edge of the brain)|nigr=black|striat=striped|' +
    'tuber=swelling|infundibul=funnel (the stalk of the pituitary)|mitt=send|prolactin=prolactin, the milk hormone|noia=mind or thinking|somat=body',
  inflection: 'e-end:e=word ending; no separate meaning',
  suffix: 'ive=pertaining to or tending to|ist=one who or a believer in|er-agent:er=one that does|y-state:y=state or condition|ar-adj:ar=pertaining to'
};
module.exports.splits = {
  schizophrenia: 'schiz+o+phren+ia',
  schizoaffective: 'schiz+o+affect+ive',
  schizophreniform: 'schiz+o+phren+i+form',
  prodrome: 'pro+drom+e-end',
  prodromal: 'pro+drom+al',
  euphoria: 'eu+phor+ia',
  dysphoria: 'dys+phor+ia',
  euthymia: 'eu+thym-mood+ia',
  euthymic: 'eu+thym-mood+ic',
  anhedonia: 'an+hedon+ia',
  anergia: 'an+erg+ia',
  alogia: 'a+log-word+ia',
  neologism: 'neo+log-word+ism',
  echolalia: 'echo+lal+ia',
  echopraxia: 'echo+prax+ia',
  avolition: 'a+volit+ion',
  asociality: 'a+social+ity',
  apathy: 'a+path-feel+y-state',
  catatonia: 'cata+ton+ia',
  catatonic: 'cata+ton+ic',
  mutism: 'mut+ism',
  anosognosia: 'a+nos+o+gnos+ia',
  akathisia: 'a+kathis+ia',
  bradykinesia: 'brady+kines+ia',
  dyskinesia: 'dys+kines+ia',
  dystonia: 'dys+ton+ia',
  torticollis: 'tort+i+coll+is',
  oculogyric: 'ocul+o+gyr+ic',
  extrapyramidal: 'extra+pyramid+al',
  neuroleptic: 'neur+o+lept+ic',
  prolactin: 'pro-for+lact+substance-in',
  hyperprolactinemia: 'hyper+prolactin+emia',
  galactorrhea: 'galact+o+rrhea',
  gynecomastia: 'gynec+o+mast+ia',
  amenorrhea: 'a+men+o+rrhea',
  agranulocytosis: 'a+granul+o+cyt+osis',
  myocarditis: 'my+o+card+itis',
  sialorrhea: 'sial+o+rrhea',
  erotomanic: 'erot+o+man-frenzy+ic',
  nihilistic: 'nihil+ist+ic',
  paranoia: 'para+noia',
  somatic: 'somat+ic',
  mesolimbic: 'mes+o+limb+ic',
  mesocortical: 'mes+o+cortic+al',
  nigrostriatal: 'nigr+o+striat+al',
  tuberoinfundibular: 'tuber+o+infundibul+ar-adj',
  neurotransmitter: 'neur+o+trans+mitt+er-agent'
};
