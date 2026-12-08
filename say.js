// Every medical word, drug name and abbreviation explained — on every page.
// The 📖 "Words" button opens a sheet listing every explained word on the screen (or the whole page, or a look-up),
// each with its full breakdown: what it means, its word parts, how it shows up, why it matters to the nurse and the
// look-alike words it gets mixed up with. Study cards (Learn/Test/Review) also get a "Words on this card" panel.
// Inside the sheet, "Highlight words to tap" marks known words; tapping one speaks it (the phone's own voice, free and
// offline) and shows the same breakdown with how to say it (CAPITALS mark the stressed syllable). While highlighting
// is on, a tap on a highlighted word only explains it (it never picks a test answer); everything else works as usual.
// Meanings come from data/words.js (built by tools/build_words.js from tools/words-src.js and tools/dict-src/).
(function () {
  var SRC = (document.currentScript && document.currentScript.src) || '';
  // term | respelling | what to say aloud (when it differs from the term, e.g. an abbreviation's full name)
  var WORDS = [
    // ---- Exam 3 drugs (generic) ----
    'methimazole|meth-IM-ah-zole', 'propylthiouracil|proe-pil-thye-oh-YOOR-ah-sil', 'potassium iodide|poe-TAS-ee-um EYE-oh-dide', 'calcium gluconate|KAL-see-um GLOO-koe-nate', 'calcitriol|kal-sih-TRYE-ol', 'cinacalcet|sin-ah-KAL-set', 'liothyronine|lye-oh-THYE-roe-neen', 'cholestyramine|koe-leh-STEER-ah-meen', 'teprotumumab|teh-proe-TOO-myoo-mab', 'glipizide|GLIP-ih-zide', 'glyburide|GLYE-byoor-ide', 'glimepiride|glye-MEP-ih-ride', 'repaglinide|reh-PAG-lih-nide', 'nateglinide|nah-TEG-lih-nide', 'pioglitazone|pye-oh-GLIT-ah-zone', 'rosiglitazone|roe-sih-GLIT-ah-zone', 'sitagliptin|sit-ah-GLIP-tin', 'saxagliptin|sax-ah-GLIP-tin', 'linagliptin|lin-ah-GLIP-tin', 'alogliptin|al-oh-GLIP-tin', 'semaglutide|sem-ah-GLOO-tide', 'liraglutide|lir-ah-GLOO-tide', 'dulaglutide|doo-lah-GLOO-tide', 'exenatide|ex-EN-ah-tide', 'lixisenatide|lix-ih-SEN-ah-tide', 'empagliflozin|em-pah-glih-FLOE-zin', 'dapagliflozin|dap-ah-glih-FLOE-zin', 'canagliflozin|kan-ah-glih-FLOE-zin', 'ertugliflozin|er-too-glih-FLOE-zin', 'acarbose|AY-kar-bose', 'miglitol|MIG-lih-tol', 'pramlintide|PRAM-lin-tide', 'lispro|LIS-proe', 'aspart|AS-part', 'glulisine|gloo-LIS-een', 'glargine|GLAR-jeen', 'detemir|DEH-teh-meer', 'degludec|deh-GLOO-dek', 'famotidine|fah-MOE-tih-deen', 'nizatidine|nye-ZAT-ih-deen', 'omeprazole|oh-MEP-rah-zole', 'esomeprazole|es-oh-MEP-rah-zole', 'lansoprazole|lan-SOE-prah-zole', 'dexlansoprazole|dex-lan-SOE-prah-zole', 'pantoprazole|pan-TOE-prah-zole', 'rabeprazole|rah-BEP-rah-zole', 'sucralfate|soo-KRAL-fate', 'bismuth subsalicylate|BIZ-muth sub-sah-LIS-ih-late', 'misoprostol|mye-soe-PROS-tol', 'clarithromycin|klah-rith-roe-MYE-sin', 'amoxicillin|ah-mox-ih-SIL-in', 'metronidazole|meh-troe-NYE-dah-zole', 'tetracycline|teh-trah-SYE-kleen', 'tinidazole|tye-NID-ah-zole', 'nystatin|NYE-stat-in', 'clotrimazole|kloe-TRIM-ah-zole', 'chlorhexidine|klor-HEX-ih-deen', 'metoclopramide|meh-toe-KLOE-prah-mide', 'alvimopan|al-VIM-oh-pan', 'octreotide|ok-TREE-oh-tide', 'psyllium|SIL-ee-um', 'lubiprostone|loo-bih-PROS-tone', 'linaclotide|lin-AK-loe-tide', 'alosetron|ah-LOE-seh-tron', 'rifaximin|rih-FAX-ih-min', 'diphenoxylate|dye-fen-OX-ih-late', 'docusate|DOK-yoo-sate', 'senna|SEN-ah', 'sulfasalazine|sul-fah-SAL-ah-zeen', 'mesalamine|meh-SAL-ah-meen', 'azathioprine|ay-zah-THYE-oh-preen', 'mercaptopurine|mer-kap-toe-PYOOR-een', 'infliximab|in-FLIX-ih-mab', 'adalimumab|ay-dah-LIM-yoo-mab', 'vedolizumab|veh-doe-LIZ-yoo-mab', 'natalizumab|nah-tah-LIZ-yoo-mab', 'certolizumab|ser-toe-LIZ-yoo-mab', 'paromomycin|par-oh-moe-MYE-sin', 'fluorouracil|flure-oh-YOOR-ah-sil', 'leucovorin|loo-koe-VOR-in', 'capecitabine|kap-eh-SYE-tah-been', 'oxaliplatin|ox-AL-ih-plat-in', 'irinotecan|eye-rih-noe-TEE-kan', 'bevacizumab|beh-vah-SIZ-yoo-mab', 'cetuximab|seh-TUX-ih-mab', 'panitumumab|pan-ih-TOO-myoo-mab', 'midazolam|mih-DAZ-oh-lam', 'propofol|PROE-poe-fol', 'fentanyl|FEN-tah-nil', 'polyethylene glycol|pol-ee-ETH-ih-leen GLYE-kol', 'atenolol|ah-TEN-oh-lol', 'dextrose|DEX-trose', 'insulin|IN-suh-lin',
    // ---- Drugs (generic) ----
    'adenosine|ah-DEN-oh-seen', 'amiodarone|am-ee-OH-dah-rone', 'atropine|AT-roh-peen', 'epinephrine|ep-ih-NEF-rin', 'norepinephrine|nor-ep-ih-NEF-rin',
    'magnesium sulfate|mag-NEE-zee-um SUL-fate', 'magnesium|mag-NEE-zee-um', 'metoprolol|meh-TOE-proh-lol', 'diltiazem|dil-TYE-ah-zem', 'amlodipine|am-LOE-dih-peen',
    'digoxin|dih-JOX-in', 'lisinopril|lye-SIN-oh-pril', 'losartan|loe-SAR-tan', 'sacubitril|sah-KYOO-bih-tril', 'valsartan|val-SAR-tan',
    'furosemide|fyoor-OH-seh-mide', 'hydrochlorothiazide|hye-droe-klor-oh-THYE-ah-zide', 'spironolactone|speer-on-oh-LAK-tone', 'nitroglycerin|nye-troe-GLIS-er-in',
    'aspirin|AS-pir-in', 'acetylsalicylic acid|ah-SEE-til-sal-ih-SIL-ik AS-id', 'clopidogrel|kloe-PID-oh-grel', 'cilostazol|sil-OS-tah-zol', 'heparin|HEP-ah-rin',
    'enoxaparin|ee-nox-ah-PAIR-in', 'warfarin|WAR-far-in', 'apixaban|ah-PIX-ah-ban', 'rivaroxaban|riv-ah-ROX-ah-ban', 'dabigatran|dah-BIG-ah-tran', 'argatroban|ar-GAT-roe-ban',
    'alteplase|AL-teh-plase', 'tenecteplase|teh-NEK-teh-plase', 'protamine|PROE-tah-meen', 'phytonadione|fye-toe-nah-DYE-own', 'atorvastatin|ah-TOR-vah-stat-in',
    'simvastatin|SIM-vah-stat-in', 'dobutamine|doe-BYOO-tah-meen', 'hydralazine|hye-DRAL-ah-zeen', 'morphine|MOR-feen', 'potassium chloride|poe-TAS-ee-um KLOR-ide',
    'albuterol|al-BYOO-ter-ol', 'salbutamol|sal-BYOO-tah-mol', 'ipratropium|ih-prah-TROE-pee-um', 'tiotropium|tye-oh-TROE-pee-um', 'salmeterol|sal-MEE-ter-ol',
    'formoterol|for-MOE-ter-ol', 'fluticasone|floo-TIK-ah-sone', 'budesonide|byoo-DES-oh-nide', 'prednisone|PRED-nih-sone', 'methylprednisolone|meth-il-pred-NIS-oh-lone',
    'dexamethasone|dex-ah-METH-ah-sone', 'montelukast|mon-teh-LOO-kast', 'theophylline|thee-OFF-ih-lin', 'aminophylline|am-ih-NOFF-ih-lin', 'omalizumab|oh-mah-LIZ-oo-mab',
    'roflumilast|roe-FLOO-mih-last', 'dornase alfa|DOR-nase AL-fah', 'dornase|DOR-nase', 'ivacaftor|eye-vah-KAF-tor', 'elexacaftor|eh-lex-ah-KAF-tor', 'tezacaftor|tez-ah-KAF-tor',
    'bosentan|boe-SEN-tan', 'sildenafil|sil-DEN-ah-fil', 'epoprostenol|ee-poe-PROS-ten-ol', 'nintedanib|nin-TED-ah-nib', 'pirfenidone|pir-FEN-ih-done',
    'oxymetazoline|ox-ee-meh-TAZ-oh-leen', 'isoniazid|eye-soe-NYE-ah-zid', 'rifampin|rif-AM-pin', 'rifampicin|rif-AM-pih-sin', 'pyrazinamide|peer-ah-ZIN-ah-mide',
    'ethambutol|eh-THAM-byoo-tol', 'pyridoxine|peer-ih-DOX-een', 'oseltamivir|oh-sel-TAM-ih-veer', 'remdesivir|rem-DES-ih-veer', 'nirmatrelvir|ner-MAT-rel-veer',
    'ritonavir|rih-TOE-nah-veer', 'ceftriaxone|sef-try-AX-own', 'azithromycin|ah-zith-roe-MYE-sin', 'ciprofloxacin|sip-roe-FLOX-ah-sin', 'doxycycline|dox-ih-SYE-kleen',
    'amphotericin|am-foe-TAIR-ih-sin', 'itraconazole|it-rah-KON-ah-zole', 'ferrous sulfate|FAIR-us SUL-fate', 'iron dextran|EYE-ern DEX-tran', 'iron sucrose|EYE-ern SOO-krose',
    'deferoxamine|deh-fer-OX-ah-meen', 'cyanocobalamin|sye-an-oh-koe-BAL-ah-min', 'hydroxocobalamin|hye-drox-oh-koe-BAL-ah-min', 'folic acid|FOE-lik AS-id', 'folate|FOE-late',
    'epoetin alfa|ee-POE-eh-tin AL-fah', 'epoetin|ee-POE-eh-tin', 'darbepoetin|dar-beh-POE-eh-tin', 'filgrastim|fil-GRAS-tim', 'pegfilgrastim|peg-fil-GRAS-tim',
    'hydroxyurea|hye-drox-ee-yoo-REE-ah', 'naloxone|nah-LOX-own', 'propranolol|proe-PRAN-oh-lol', 'carvedilol|KAR-veh-dil-ol', 'verapamil|ver-AP-ah-mil',
    'nifedipine|nye-FED-ih-peen', 'idarucizumab|eye-dah-roo-SIZ-oo-mab', 'andexanet|an-DEX-ah-net', 'lidocaine|LYE-doe-kane', 'isosorbide|eye-soe-SOR-bide',
    'enalapril|eh-NAL-ah-pril', 'bumetanide|byoo-MET-ah-nide', 'metformin|met-FOR-min', 'glucagon|GLOO-kah-gon', 'flumazenil|floo-MAZ-eh-nil', 'varenicline|var-EN-ih-kleen',
    'bupropion|byoo-PROE-pee-on', 'meperidine|meh-PAIR-ih-deen', 'diphenhydramine|dye-fen-HYE-drah-meen', 'acetaminophen|ah-seet-ah-MIN-oh-fen', 'ibuprofen|eye-byoo-PROE-fen',
    'loratadine|lor-AT-ah-deen', 'loperamide|loe-PAIR-ah-mide', 'ondansetron|on-DAN-seh-tron', 'thiamine|THYE-ah-min', 'levothyroxine|lee-voe-thye-ROX-een',
    // ---- Brand names ----
    'Adenocard|AD-en-oh-kard', 'Pacerone|PAY-ser-own', 'Nexterone|NEX-ter-own', 'Cordarone|KOR-dah-rone', 'EpiPen|EP-ee-pen', 'Lopressor|loe-PRES-or', 'Toprol|TOE-prol',
    'Cardizem|KAR-dih-zem', 'Norvasc|NOR-vask', 'Lanoxin|lah-NOX-in', 'Zestril|ZES-tril', 'Cozaar|KOE-zar', 'Entresto|en-TRES-toe', 'Lasix|LAY-six', 'Microzide|MYE-kroe-zide',
    'Aldactone|al-DAK-tone', 'Nitrostat|NYE-troe-stat', 'Plavix|PLAV-ix', 'Lovenox|LOVE-eh-nox', 'Clexane|KLEX-ane', 'Coumadin|KOO-mah-din', 'Jantoven|JAN-toe-ven',
    'Eliquis|EL-ih-kwis', 'Activase|AK-tih-vase', 'Kcentra|kay-SEN-trah', 'Lipitor|LIP-ih-tor', 'ProAir|PROE-air', 'Ventolin|VEN-toe-lin', 'Atrovent|AT-roe-vent',
    'Spiriva|spih-REE-vah', 'Serevent|SAIR-eh-vent', 'Advair|AD-vair', 'Flovent|FLOE-vent', 'Flonase|FLOE-nase', 'Symbicort|SIM-bih-kort', 'Solu-Medrol|SAHL-yoo MED-rol',
    'Medrol|MED-rol', 'Decadron|DEK-ah-dron', 'Singulair|SING-yoo-lair', 'Xolair|ZOE-lair', 'Daliresp|DAL-ih-resp', 'Pulmozyme|PUL-moe-zime', 'Kalydeco|kah-LYE-deh-koe',
    'Trikafta|trye-KAF-tah', 'Tracleer|TRAK-leer', 'Revatio|reh-VAH-tee-oh', 'Viagra|vye-AG-rah', 'Flolan|FLOE-lan', 'Veletri|veh-LEH-tree', 'Ofev|OH-fev', 'Afrin|AF-rin',
    'Rifadin|RIF-ah-din', 'Tamiflu|TAM-ih-floo', 'Veklury|VEK-loo-ree', 'Paxlovid|PAX-loe-vid', 'Rocephin|roe-SEF-in', 'Zithromax|ZITH-roe-max', 'Cipro|SIP-roe',
    'Vibramycin|vye-brah-MYE-sin', 'AmBisome|AM-bih-sohm', 'Sporanox|SPOR-ah-nox', 'INFeD|IN-fed', 'Venofer|VEN-oh-fer', 'Epogen|EP-oh-jen', 'Procrit|PROE-krit',
    'Retacrit|RET-ah-krit', 'Aranesp|AIR-ah-nesp', 'Neupogen|NOO-poe-jen', 'Neulasta|noo-LAS-tah', 'Droxia|DROX-ee-ah', 'Hydrea|hye-DREE-ah', 'Narcan|NAR-kan',
    // ---- Body, cells and chemistry ----
    'acetylcholine|ah-SEE-til-KOE-leen', 'nicotinic|nik-oh-TIN-ik', 'muscarinic|mus-kah-RIN-ik', 'agonist|AG-oh-nist', 'antagonist|an-TAG-oh-nist', 'sympathetic|sim-pah-THET-ik',
    'parasympathetic|pair-ah-sim-pah-THET-ik', 'vagus|VAY-gus', 'vagal|VAY-gal', 'adenylyl cyclase|ah-DEN-ih-lil SYE-klase', 'calmodulin|kal-MOD-yoo-lin', 'myosin|MYE-oh-sin',
    'bronchoconstriction|BRONG-koe-kon-STRIK-shun', 'bronchospasm|BRONG-koe-spaz-um', 'bronchodilation|BRONG-koe-dye-LAY-shun', 'bronchodilator|BRONG-koe-DYE-lay-tor',
    'vasoconstriction|VAY-zoe-kon-STRIK-shun', 'vasodilation|VAY-zoe-dye-LAY-shun', 'arteriole|ar-TEER-ee-ole', 'afterload|AF-ter-lode', 'preload|PREE-lode',
    'contractility|kon-trak-TIL-ih-tee', 'renin|REE-nin', 'angiotensin|an-jee-oh-TEN-sin', 'aldosterone|al-DOS-ter-own', 'bradykinin|bray-dee-KYE-nin', 'natriuresis|nay-tree-yoo-REE-sis',
    'natriuretic|nay-tree-yoo-RET-ik', 'cor pulmonale|KOR pul-moe-NAL-ee', 'histamine|HIS-tah-meen', 'leukotriene|loo-koe-TRYE-een', 'prostaglandin|pros-tah-GLAN-din',
    'eosinophil|ee-oh-SIN-oh-fil', 'neutrophil|NOO-troe-fil', 'macrophage|MAK-roe-fayj', 'cytokine|SYE-toe-kyne', 'interleukin|in-ter-LOO-kin', 'cilia|SIL-ee-ah',
    'mucociliary|myoo-koe-SIL-ee-air-ee', 'epithelium|ep-ih-THEE-lee-um', 'epithelial|ep-ih-THEE-lee-al', 'elastin|ee-LAS-tin', 'protease|PROE-tee-ase', 'elastase|ee-LAS-tase',
    'antitrypsin|an-tee-TRIP-sin', 'bullae|BUL-ee', 'alveoli|al-VEE-oh-lye', 'alveolus|al-VEE-oh-lus', 'alveolar|al-VEE-oh-lar', 'carcinogen|kar-SIN-oh-jen',
    'metaplasia|met-ah-PLAY-zhah', 'dysplasia|dis-PLAY-zhah', 'carboxyhemoglobin|kar-BOX-ee-HEE-moe-gloe-bin', 'oximetry|ox-IM-eh-tree', 'surfactant|sur-FAK-tant',
    'pneumocyte|NOO-moe-site', 'exudate|EX-yoo-date', 'chemoreceptor|KEE-moe-ree-SEP-tor', 'baroreceptor|BAIR-oe-ree-SEP-tor', 'endothelin|en-doe-THEE-lin',
    'endothelium|en-doe-THEE-lee-um', 'atherosclerosis|ath-er-oe-skleh-ROE-sis', 'arteriosclerosis|ar-teer-ee-oh-skleh-ROE-sis', 'claudication|klaw-dih-KAY-shun',
    'thromboxane|throm-BOX-ane', 'coagulation|koe-ag-yoo-LAY-shun', 'thrombin|THROM-bin', 'fibrin|FYE-brin', 'fibrinogen|fye-BRIN-oh-jen', 'antithrombin|an-tee-THROM-bin',
    'D-dimer|DEE-dye-mer', 'hemoglobin|HEE-moe-gloe-bin', 'hematocrit|hee-MAT-oh-krit', 'reticulocyte|reh-TIK-yoo-loe-site', 'ferritin|FAIR-ih-tin', 'parietal|pah-RYE-eh-tal',
    'megaloblastic|meg-ah-loe-BLAS-tik', 'macrocytic|mak-roe-SIT-ik', 'microcytic|mye-kroe-SIT-ik', 'hypochromic|hye-poe-KROE-mik', 'myelin|MYE-eh-lin',
    'methylmalonic|METH-il-mah-LON-ik', 'homocysteine|hoe-moe-SIS-teen', 'erythropoietin|eh-rith-roe-POY-eh-tin', 'polycythemia|pol-ee-sye-THEE-mee-ah',
    'hemolysis|hee-MOL-ih-sis', 'hemolytic|hee-moe-LIT-ik', 'bilirubin|bil-ih-ROO-bin', 'autosomal|aw-toe-SOE-mal', 'tyrosine kinase|TYE-roe-seen KYE-nase', 'xanthine|ZAN-theen',
    'depolarize|dee-POE-lah-rize', 'repolarize|ree-POE-lah-rize', 'Purkinje|pur-KIN-jee', 'nephron|NEF-ron', 'Henle|HEN-lee', 'glucocorticoid|gloo-koe-KOR-tih-koyd',
    'corticosteroid|kor-tih-koe-STEER-oyd', 'phosphodiesterase|fos-foe-dye-ES-ter-ase', 'hematopoiesis|hee-mah-toe-poy-EE-sis', 'leukocyte|LOO-koe-site',
    'erythrocyte|eh-RITH-roe-site', 'thrombocyte|THROM-boe-site', 'myocardium|mye-oh-KAR-dee-um', 'pericardium|pair-ih-KAR-dee-um', 'mediastinum|mee-dee-ah-STYE-num',
    'pleura|PLOOR-ah', 'pleural|PLOOR-al', 'diaphragm|DYE-ah-fram', 'trachea|TRAY-kee-ah', 'larynx|LAIR-inks', 'pharynx|FAIR-inks', 'epiglottis|ep-ih-GLOT-is', 'bronchi|BRONG-kye',
    'bronchiole|BRONG-kee-ole', 'mucosa|myoo-KOE-sah',
    // ---- Signs, conditions and procedures ----
    'acidosis|as-ih-DOE-sis', 'alkalosis|al-kah-LOE-sis', 'hypercapnia|hye-per-KAP-nee-ah', 'hypoxemia|hye-pox-EE-mee-ah', 'hypoxia|hye-POX-ee-ah', 'dyspnea|DISP-nee-ah',
    'orthopnea|or-THOP-nee-ah', 'paroxysmal|pair-ok-SIZ-mal', 'tachypnea|tak-IP-nee-ah', 'bradypnea|brad-IP-nee-ah', 'tachycardia|tak-ih-KAR-dee-ah', 'bradycardia|bray-dee-KAR-dee-ah',
    'hypotension|hye-poe-TEN-shun', 'hypertension|hye-per-TEN-shun', 'cyanosis|sye-ah-NOE-sis', 'stridor|STRYE-dor', 'rhonchi|RONG-kye', 'crackles|KRAK-elz', 'sputum|SPYOO-tum',
    'edema|eh-DEE-mah', 'pneumothorax|noo-moe-THOR-ax', 'hemothorax|hee-moe-THOR-ax', 'thoracentesis|thor-ah-sen-TEE-sis', 'bronchoscopy|brong-KOS-koe-pee',
    'atelectasis|at-eh-LEK-tah-sis', 'spirometer|spih-ROM-eh-ter', 'spirometry|spih-ROM-eh-tree', 'capnography|kap-NOG-rah-fee', 'apnea|AP-nee-ah', 'tracheostomy|tray-kee-OS-toe-mee',
    'laryngectomy|lair-in-JEK-toe-mee', 'epistaxis|ep-ih-STAX-is', 'asthma|AZ-mah', 'asthmaticus|az-MAT-ih-kus', 'pneumonia|noo-MOE-nee-ah', 'sepsis|SEP-sis',
    'tuberculosis|too-ber-kyoo-LOE-sis', 'tuberculin|too-BER-kyoo-lin', 'induration|in-dyoo-RAY-shun', 'Mantoux|man-TOO', 'emphysema|em-fih-SEE-mah', 'bronchitis|brong-KYE-tis',
    'cystic fibrosis|SIS-tik fye-BROE-sis', 'fibrosis|fye-BROE-sis', 'idiopathic|id-ee-oh-PATH-ik', 'pulmonary|PUL-moe-nair-ee', 'peritonsillar|pair-ih-TON-sih-lar',
    'trismus|TRIZ-mus', 'sinusitis|sye-nyoo-SYE-tis', 'influenza|in-floo-EN-zah', 'histoplasmosis|his-toe-plaz-MOE-sis', 'coccidioidomycosis|kok-sid-ee-oy-doe-mye-KOE-sis',
    'blastomycosis|blas-toe-mye-KOE-sis', 'anthrax|AN-thrax', 'hemoptysis|hee-MOP-tih-sis', 'crepitus|KREP-ih-tus', 'fremitus|FREM-ih-tus', 'vesicular|veh-SIK-yoo-lar',
    'kyphosis|kye-FOE-sis', 'perfusion|per-FYOO-zhun', 'orthostatic|or-thoe-STAT-ik', 'diuretic|dye-yoo-RET-ik', 'diuresis|dye-yoo-REE-sis', 'hypokalemia|hye-poe-kah-LEE-mee-ah',
    'hyperkalemia|hye-per-kah-LEE-mee-ah', 'hyponatremia|hye-poe-nah-TREE-mee-ah', 'hypomagnesemia|hye-poe-mag-neh-SEE-mee-ah', 'troponin|TROE-poe-nin', 'myocardial|mye-oh-KAR-dee-al',
    'infarction|in-FARK-shun', 'angina|an-JYE-nah', 'fibrillation|fib-rih-LAY-shun', 'ventricular|ven-TRIK-yoo-lar', 'atrial|AY-tree-al', 'asystole|ay-SIS-toe-lee',
    'defibrillation|dee-fib-rih-LAY-shun', 'cardioversion|kar-dee-oh-VER-zhun', 'catheterization|kath-eh-ter-ih-ZAY-shun', 'retroperitoneal|reh-troe-pair-ih-toe-NEE-al',
    'thrombocytopenia|throm-boe-sye-toe-PEE-nee-ah', 'anemia|ah-NEE-mee-ah', 'vaso-occlusive|VAY-zoe-oh-KLOO-siv', 'leukemia|loo-KEE-mee-ah', 'lymphoma|lim-FOE-mah',
    'myeloma|mye-eh-LOE-mah', 'petechiae|peh-TEE-kee-ee', 'purpura|PUR-pyoo-rah', 'ecchymosis|ek-ih-MOE-sis', 'embolism|EM-boe-liz-um', 'embolus|EM-boe-lus',
    'thrombosis|throm-BOE-sis', 'thrombus|THROM-bus', 'hemostasis|hee-moe-STAY-sis', 'neutropenia|noo-troe-PEE-nee-ah', 'pancytopenia|pan-sye-toe-PEE-nee-ah',
    'pericarditis|pair-ih-kar-DYE-tis', 'endocarditis|en-doe-kar-DYE-tis', 'tamponade|tam-poe-NADE', 'cardiomyopathy|kar-dee-oh-mye-OP-ah-thee', 'aneurysm|AN-yoo-rizm',
    'dissection|dye-SEK-shun', 'hepatotoxicity|hep-ah-toe-tox-IS-ih-tee', 'ototoxicity|oe-toe-tox-IS-ih-tee', 'nephrotoxicity|nef-roe-tox-IS-ih-tee', 'anaphylaxis|an-ah-fih-LAX-is',
    'angioedema|an-jee-oh-eh-DEE-mah', 'rhabdomyolysis|rab-doe-mye-OL-ih-sis', 'torsades de pointes|tor-SAHD deh PWANT', 'torsades|tor-SAHD', 'Wenckebach|WENK-eh-bahk',
    'Mobitz|MOE-bits', 'syncope|SING-koe-pee', 'diaphoresis|dye-ah-for-EE-sis', 'diaphoretic|dye-ah-for-ET-ik', 'koilonychia|koy-loe-NIK-ee-ah', 'glossitis|gloss-EYE-tis',
    'pallor|PAL-or', 'jaundice|JAWN-dis', 'paresthesia|pair-es-THEE-zhah', 'pica|PYE-kah', 'pernicious|per-NISH-us', 'aplastic|ay-PLAS-tik', 'sickle|SIK-el',
    'hyperinflation|hye-per-in-FLAY-shun', 'pleuritic|ploo-RIT-ik', 'tachydysrhythmia|tak-ee-dis-RITH-mee-ah', 'dysrhythmia|dis-RITH-mee-ah', 'arrhythmia|ah-RITH-mee-ah',
    'Trendelenburg|tren-DEL-en-burg', 'Fowler|FOW-ler', 'Virchow|FEER-koe', 'Kussmaul|KOOS-mowl', 'cardiogenic|kar-dee-oh-JEN-ik', 'hypovolemia|hye-poe-voe-LEE-mee-ah',
    'hypervolemia|hye-per-voe-LEE-mee-ah', 'intrinsic factor|in-TRIN-sik FAK-ter', 'phlebotomy|fleh-BOT-oh-mee', 'transfusion|trans-FYOO-zhun', 'aspiration|as-pih-RAY-shun',
    'incentive spirometer|in-SEN-tiv spih-ROM-eh-ter', 'ischemia|is-KEE-mee-ah', 'ischemic|is-KEE-mik', 'necrosis|neh-KROE-sis', 'auscultation|aws-kul-TAY-shun',
    'percussion|per-KUSH-un', 'palpation|pal-PAY-shun', 'nebulizer|NEB-yoo-lye-zer', 'hemodynamic|hee-moe-dye-NAM-ik', 'inotrope|IN-oh-trope', 'inotropic|in-oh-TROE-pik',
    'chronotropic|kron-oh-TROE-pik', 'prophylaxis|proe-fih-LAX-is', 'teratogenic|teh-rat-oh-JEN-ik', 'neuropathy|noo-ROP-ah-thee', 'thrombolytic|throm-boe-LIT-ik',
    'fibrinolytic|fye-brin-oh-LIT-ik', 'anticoagulant|an-tee-koe-AG-yoo-lant', 'antiplatelet|an-tee-PLATE-let', 'erythropoiesis|eh-rith-roe-poy-EE-sis',
    // ---- Abbreviations (said in full) ----
    'COPD|C-O-P-D|C O P D, chronic obstructive pulmonary disease', 'BNP|B-N-P|B N P, B-type natriuretic peptide', 'JVD|J-V-D|J V D, jugular vein distension',
    'SBAR|ESS-bar|S-bar: situation, background, assessment, recommendation', 'NPO|N-P-O|N P O, nothing by mouth', 'INR|I-N-R|I N R, international normalized ratio',
    'aPTT|A-P-T-T|A P T T, activated partial thromboplastin time', 'PEA|P-E-A|P E A, pulseless electrical activity', 'SVT|S-V-T|S V T, supraventricular tachycardia',
    'HFrEF|HEF-ref|heff-ref, heart failure with reduced ejection fraction', 'HFpEF|HEF-pef|heff-pef, heart failure with preserved ejection fraction',
    'CPAP|SEE-pap|see-pap, continuous positive airway pressure', 'ABG|A-B-G|A B G, arterial blood gas', 'MCV|M-C-V|M C V, mean corpuscular volume',
    'ANC|A-N-C|A N C, absolute neutrophil count', 'PND|P-N-D|P N D, paroxysmal nocturnal dyspnea', 'SpO₂|S-P-O-2|S P O 2, oxygen saturation',
    'PaO₂|P-A-O-2|P A O 2, arterial oxygen', 'PaCO₂|P-A-C-O-2|P A C O 2, arterial carbon dioxide', 'HCO₃⁻|BYE-karb|bicarbonate', 'tPA|T-P-A|T P A, tissue plasminogen activator',
    'HIT|H-I-T|H I T, heparin-induced thrombocytopenia', 'DVT|D-V-T|D V T, deep vein thrombosis', 'VTE|V-T-E|V T E, venous thromboembolism', 'PE|P-E|P E, pulmonary embolism',
    'MI|M-I|M I, myocardial infarction', 'ACS|A-C-S|A C S, acute coronary syndrome', 'OSA|O-S-A|O S A, obstructive sleep apnea', 'PAD|P-A-D|P A D, peripheral arterial disease',
    'ABI|A-B-I|A B I, ankle-brachial index', 'PAH|P-A-H|P A H, pulmonary arterial hypertension', 'IPF|I-P-F|I P F, idiopathic pulmonary fibrosis', 'SVR|S-V-R|S V R, systemic vascular resistance',
    'ADH|A-D-H|A D H, antidiuretic hormone', 'ACE|ACE|ace, angiotensin-converting enzyme', 'ARB|A-R-B|A R B, angiotensin receptor blocker', 'ARNI|AR-nee|ar-nee, angiotensin receptor neprilysin inhibitor',
    'SABA|SAH-bah|sah-bah, short-acting beta agonist', 'LABA|LAH-bah|lah-bah, long-acting beta agonist', 'LAMA|LAH-mah|lah-mah, long-acting muscarinic antagonist',
    'SAMA|SAH-mah|sah-mah, short-acting muscarinic antagonist', 'ICS|I-C-S|I C S, inhaled corticosteroid', 'DOAC|DOE-ak|doe-ack, direct oral anticoagulant',
    'LMWH|L-M-W-H|L M W H, low molecular weight heparin', 'CHF|C-H-F|C H F, congestive heart failure', 'ECG|E-C-G|E C G, electrocardiogram', 'EKG|E-K-G|E K G, electrocardiogram',
    'QRS|Q-R-S|Q R S', 'ETCO₂|end-TY-dal C-O-2|end-tidal C O 2', 'FEV₁|F-E-V-1|F E V 1, forced expiratory volume in one second', 'CBC|C-B-C|C B C, complete blood count',
    'WBC|W-B-C|W B C, white blood cells', 'RBC|R-B-C|R B C, red blood cells', 'PRBC|P-R-B-C|P R B C, packed red blood cells', 'DIC|D-I-C|D I C, disseminated intravascular coagulation',
    'ITP|I-T-P|I T P, immune thrombocytopenia', 'TTP|T-T-P|T T P, thrombotic thrombocytopenic purpura', 'GVHD|G-V-H-D|G V H D, graft-versus-host disease', 'LVAD|EL-vad|L-vad, left ventricular assist device',
    'ICD|I-C-D|I C D, implantable cardioverter-defibrillator', 'AAA|triple-A|triple A, abdominal aortic aneurysm', 'EF|E-F|E F, ejection fraction', 'PCI|P-C-I|P C I, percutaneous coronary intervention',
    'STEMI|STEM-ee|stemmy, S T elevation myocardial infarction', 'NSTEMI|EN-stem-ee|en-stemmy, non S T elevation myocardial infarction', 'CABG|CAB-ij|cabbage, coronary artery bypass graft',
    'PAC|P-A-C|P A C, premature atrial contraction', 'PVC|P-V-C|P V C, premature ventricular contraction', 'TB|T-B|T B, tuberculosis', 'DOT|D-O-T|D O T, directly observed therapy',
    'PPE|P-P-E|P P E, personal protective equipment', 'PCA|P-C-A|P C A, patient-controlled analgesia', 'PRN|P-R-N|P R N, as needed', 'AF|A-F|A F, atrial fibrillation',
    'VF|V-F|V F, ventricular fibrillation', 'VT|V-T|V T, ventricular tachycardia', 'HF|H-F|H F, heart failure', 'HTN|H-T-N|H T N, hypertension', 'CAD|C-A-D|C A D, coronary artery disease'
  ];

  var E = {}, CI = [], CS = [], DEF = {}, RE_CI, RE_CS;
  function addWord(term, re, say) {
    var had = E[term.toLowerCase()];
    // Word parts may load first and register a word without a respelling; the dictionary's respelling then fills it in.
    if (had) { if (!had.re && re) { had.re = re; had.say = say || had.say; } if (had.term === had.term.toLowerCase() && term !== term.toLowerCase()) had.term = term; return; }
    E[term.toLowerCase()] = { term: term, re: re, say: say || term.toLowerCase().replace(/₂/g, ' 2').replace(/₃⁻/g, '3') };
    (/[A-Z].*[A-Z]|[₀-₉]/.test(term) ? CS : CI).push(term);
  }
  WORDS.forEach(function (w) { var p = w.split('|'); addWord(p[0], p[1], p[2]); });
  var esc = function (s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); };
  var alt = function (list, plural) { return list.slice().sort(function (a, b) { return b.length - a.length; }).map(function (t) { return esc(t) + (plural && /[a-z]$/.test(t) ? '(?:e?s)?' : /[A-Z0-9]$/.test(t) ? 's?' : ''); }).join('|'); };
  // A word boundary that also works on older Safari (no lookbehind): group 1 is the character before the word.
  function compile() {
    RE_CI = new RegExp('(^|[^A-Za-z])(' + alt(CI, true) + ')(?![A-Za-z])', 'gi');
    RE_CS = new RegExp('(^|[^A-Za-z])(' + alt(CS, false) + ')(?![A-Za-z])', 'g');
  }
  compile();
  // The meanings (and ~270 more abbreviations) load once, in the background.
  function loadWords() {
    if (window.E2_WORDS || document.getElementById('e2-words')) return;
    var sc = document.createElement('script'); sc.id = 'e2-words';
    sc.src = (location.pathname.indexOf('/offline/') >= 0 ? '../' : '') + 'data/words.js?v=' + (SRC.split('?v=')[1] || '1');
    sc.onload = function () {
      var W = window.E2_WORDS || {}; DEF = Object.assign({}, DEF, W.def || {});
      (W.add || []).forEach(function (a) { addWord(a[0], a[1], a[2]); });
      compile(); if (on) scan(); schedulePanels();
    };
    document.head.appendChild(sc);
  }
  function lookup(word) {
    var k = word.toLowerCase();
    if (E[k]) return E[k];
    var s = k.replace(/es$/, ''), t = k.replace(/s$/, '');
    return E[s] || E[t] || null;
  }
  function meaning(e) { var k = e.term.toLowerCase(), M = DEF[k] || DEF[k.replace(/e?s$/, '')] || {}; return M.see && DEF[M.see] ? Object.assign({ main: M.see }, DEF[M.see], M.full ? { full: M.full } : {}, M.drug ? { drug: M.drug } : {}, M.drug3 ? { drug3: M.drug3 } : {}) : M; }
  function loadWordParts() {
    if (document.getElementById('word-parts-data') || window.WordParts) return;
    var base = location.pathname.indexOf('/offline/') >= 0 ? '../' : '', version = SRC.split('?v=')[1] || '1';
    var cssParts = document.createElement('link'); cssParts.rel = 'stylesheet'; cssParts.href = base + 'word-parts.css?v=' + version; document.head.appendChild(cssParts);
    var data = document.createElement('script'); data.id = 'word-parts-data'; data.src = base + 'data/word-parts.js?v=' + version;
    data.onload = function () {
      var runtime = document.createElement('script'); runtime.src = base + 'word-parts.js?v=' + version;
      runtime.onload = function () {
        var terms = (window.WORD_PARTS_DATA || {}).terms || {};
        Object.keys(terms).forEach(function (key) {
          var t = terms[key]; if (!(t.type === 'word-parts' || t.learn) || E[key]) return;
          if (t.type === 'abbreviation' && /^[a-z0-9]+$/.test(key)) { var L = key.toUpperCase().split(''); addWord(key, L.join('-'), L.join(' ') + (t.full ? ', ' + t.full : '')); E[key].term = key.toUpperCase(); }
          else addWord(key, '', key);
          if (!DEF[key]) DEF[key] = { def: t.definition, full: t.full || '' };
        });
        compile(); if (on) scan(); schedulePanels(); window.dispatchEvent(new Event('wordparts-ready'));
      };
      document.head.appendChild(runtime);
    };
    document.head.appendChild(data);
  }
  function matches(text) {
    var out = [], m;
    [RE_CI, RE_CS].forEach(function (re) {
      re.lastIndex = 0;
      while ((m = re.exec(text))) { var st = m.index + m[1].length; out.push({ start: st, end: st + m[2].length, word: m[2] }); if (re.lastIndex === m.index) re.lastIndex++; }
    });
    return out;
  }

  // ---- Speaking ----
  var synth = window.speechSynthesis, voice = null;
  function pickVoice() {
    if (!synth) return;
    var vs = synth.getVoices() || [];
    voice = vs.filter(function (v) { return /^en[-_]US/i.test(v.lang); }).sort(function (a, b) { return (/Samantha|Google|Natural|Premium|Enhanced/.test(b.name) ? 1 : 0) - (/Samantha|Google|Natural|Premium|Enhanced/.test(a.name) ? 1 : 0); })[0] || vs.filter(function (v) { return /^en/i.test(v.lang); })[0] || null;
  }
  if (synth) { pickVoice(); if (synth.addEventListener) synth.addEventListener('voiceschanged', pickVoice); }
  function speak(text, rate) {
    if (!synth) return false;
    synth.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US'; u.rate = rate || 0.9; if (voice) u.voice = voice;
    synth.speak(u); return true;
  }
  // Slow mode reads the respelling one syllable at a time.
  function syllables(e) { return e.re.split(' ').map(function (w) { return w.split('-').map(function (s) { return s.toLowerCase(); }).join(', '); }).join('. ') + '.'; }

  // ---- The button, the sheet, the bubble and the highlight ----
  var on = false; try { on = localStorage.getItem('e2-say') === '1'; } catch (e) {}
  var css = document.createElement('style');
  css.textContent =
    '.e2say-btn{position:fixed;right:14px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:60;display:flex;align-items:center;gap:6px;padding:8px 12px;border-radius:99px;border:1px solid rgba(255,255,255,.18);background:rgba(4,22,14,.88);color:#f3efe2;font:500 13px/1 Inter,system-ui,sans-serif;cursor:pointer;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);box-shadow:0 6px 20px rgba(0,0,0,.35)}' +
    '.e2say-btn[aria-pressed="true"]{background:#f5c400;color:#04160e;border-color:#f5c400}' +
    '.e2say-btn svg{width:16px;height:16px}' +
    '::highlight(e2say){background-color:rgba(245,196,0,.22);color:inherit}' +
    '.e2say-on .e2say-uline{text-decoration:underline dotted rgba(245,196,0,.8)}' +
    '.e2say-pop{position:fixed;z-index:10020;max-width:min(340px,calc(100vw - 24px));max-height:min(70vh,calc(100dvh - 120px));overflow-y:auto;overscroll-behavior:contain;padding:12px 14px;border-radius:14px;border:1px solid rgba(245,196,0,.55);background:#0a2418;color:#f3efe2;font:14px/1.4 Inter,system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.45)}' +
    '.e2say-pop>b{display:block;font-size:17px;font-weight:600;color:#ffe27a}' +
    '.e2say-pop .r{font-size:14px;letter-spacing:.02em;margin:4px 0 0;color:#c9c2ae}' +
    '.e2say-pop .fn,.e2w-card .fn{font-size:13px;color:#ffe9a8;margin:1px 0 0}' +
    '.e2say-pop .dc,.e2w-card .dc{display:inline-block;margin-top:6px;font-size:13px;color:#ffd84d}' +
    '.e2say-pop .hint{font-size:11px;color:#9a937f;margin-top:4px}' +
    '.e2say-pop .row{display:flex;gap:6px;margin-top:8px;position:sticky;bottom:-12px;background:#0a2418;padding:6px 0 2px}' +
    '.e2say-pop button{flex:1;padding:7px 8px;border-radius:9px;border:1px solid rgba(255,255,255,.2);background:transparent;color:inherit;font:inherit;font-size:13px;cursor:pointer}' +
    '.e2w-sec{margin-top:8px}.e2w-sec h5{margin:0 0 2px;font:600 11px/1.3 Inter,system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#ffd84d}.e2w-sec p{margin:0;font-size:14px;line-height:1.45;color:#f3efe2}' +
    '.e2w-sec.def p{font-size:15px}.e2w-via{font-size:12px;color:#c9c2ae;margin:4px 0 0}.e2w-parts .wp-analysis h4{display:none}.e2w-parts .wp-note{display:none}' +
    '.e2say-tip{position:fixed;right:14px;bottom:calc(130px + env(safe-area-inset-bottom));z-index:10010;max-width:240px;padding:10px 12px;border-radius:12px;background:#0a2418;border:1px solid rgba(245,196,0,.55);color:#f3efe2;font:13px/1.4 Inter,system-ui,sans-serif}' +
    // "Words here" panel at the bottom of a study card, and the Words sheet.
    '.e2w-here{margin:16px 0 4px;border:1px solid rgba(245,196,0,.35);border-radius:12px;background:rgba(4,22,14,.35)}' +
    '.e2w-here>summary{cursor:pointer;padding:12px 14px;font:600 14px/1.3 Inter,system-ui,sans-serif;color:#ffe27a;list-style:none}.e2w-here>summary::-webkit-details-marker{display:none}' +
    '.e2w-here>summary small{display:block;font-weight:400;font-size:12px;color:#c9c2ae;margin-top:2px}' +
    '.e2w-list{list-style:none;margin:0;padding:0 8px 8px}.e2w-list>li{border-top:1px solid rgba(255,255,255,.1)}' +
    '.e2w-list details>summary{cursor:pointer;padding:10px 6px;font:14px/1.35 Inter,system-ui,sans-serif;color:#f3efe2;list-style:none}.e2w-list details>summary::-webkit-details-marker{display:none}' +
    '.e2w-list details>summary b{color:#ffe27a;font-weight:600}.e2w-list details>summary span{color:#c9c2ae}.e2w-list details[open]>summary span{display:none}' +
    '.e2w-card{padding:0 6px 12px;color:#f3efe2;font:14px/1.45 Inter,system-ui,sans-serif}.e2w-card .r{font-size:13px;color:#c9c2ae;margin:0}' +
    '.e2w-card .e2w-say{margin-top:10px;padding:7px 12px;border-radius:9px;border:1px solid rgba(255,255,255,.2);background:transparent;color:inherit;font:inherit;font-size:13px;cursor:pointer}' +
    '.e2w-card .wp-pieces{margin:4px 0}.e2w-card .wp-split{font-size:16px;margin:0}.e2w-card .wp-source{display:none}' +
    '.e2w-back{position:fixed;inset:0;z-index:10030;background:rgba(0,0,0,.45)}' +
    '.e2w-sheet{position:fixed;left:0;right:0;bottom:0;z-index:10040;max-height:82dvh;display:flex;flex-direction:column;background:#0a2418;color:#f3efe2;border-top:1px solid rgba(245,196,0,.55);border-radius:18px 18px 0 0;box-shadow:0 -10px 30px rgba(0,0,0,.45);font:14px/1.4 Inter,system-ui,sans-serif;padding-bottom:env(safe-area-inset-bottom)}' +
    '.e2w-sheet header{display:flex;align-items:center;gap:8px;padding:14px 16px 6px}.e2w-sheet header h2{flex:1;margin:0;font:600 18px/1.2 Inter,system-ui,sans-serif;color:#ffe27a}' +
    '.e2w-sheet .e2w-x{min-width:44px;min-height:44px;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:transparent;color:inherit;font-size:18px;cursor:pointer}' +
    '.e2w-tools{display:flex;flex-wrap:wrap;gap:8px;padding:4px 16px 10px}.e2w-tools button{min-height:40px;padding:8px 12px;border-radius:99px;border:1px solid rgba(255,255,255,.22);background:transparent;color:inherit;font:inherit;font-size:13px;cursor:pointer}' +
    '.e2w-tools button[aria-pressed="true"]{background:#f5c400;color:#04160e;border-color:#f5c400}' +
    '.e2w-find{margin:0 16px 8px;padding:10px 12px;min-height:44px;border-radius:10px;border:1px solid #617366;background:#04160e;color:#f3efe2;font:inherit;font-size:15px}' +
    '.e2w-body{overflow-y:auto;overscroll-behavior:contain;padding:0 8px 16px}.e2w-body>p{padding:6px 8px;color:#c9c2ae;margin:0}';
  var btn, pop, tip, sheet, back;
  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>';
  function setOn(v) {
    on = v; try { localStorage.setItem('e2-say', v ? '1' : '0'); } catch (e) {}
    btn.setAttribute('aria-pressed', v ? 'true' : 'false');
    btn.innerHTML = ICON + (v ? 'Words · tap one' : 'Words');
    document.documentElement.classList.toggle('e2say-on', v);
    if (v) { scan(); showTip(); } else { clearMarks(); hidePop(); }
    if (sheet) { var t = sheet.querySelector('[data-w="hl"]'); if (t) { t.setAttribute('aria-pressed', v ? 'true' : 'false'); t.textContent = v ? 'Highlight words to tap: on' : 'Highlight words to tap: off'; } }
  }
  function showTip() {
    var seen = false; try { seen = localStorage.getItem('e2-say-tip') === '1'; } catch (e) {}
    if (seen) return;
    try { localStorage.setItem('e2-say-tip', '1'); } catch (e) {}
    tip = document.createElement('div'); tip.className = 'e2say-tip';
    tip.textContent = 'Medical words, drug names and abbreviations are highlighted. Tap one to hear it and see its full breakdown. The Words button turns highlighting off.';
    document.body.appendChild(tip); setTimeout(function () { if (tip) { tip.remove(); tip = null; } }, 7000);
  }

  // ---- One word's full breakdown: meaning, word parts, how it shows up, what the nurse does, look-alikes ----
  function escH(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function info(e) {
    var M = meaning(e), main = M.main ? (E[M.main] || { term: M.main, re: '', say: M.main }) : e;
    return { term: main.term, re: main.re || '', say: e.say, mainSay: main.say, via: M.main ? e.term : '', full: M.full || (main.say && main.say.indexOf(',') > 0 ? main.say.split(', ').slice(1).join(', ') : ''), def: M.def || '', s: M.s || '', n: M.n || '', x: M.x || '', drug: M.drug || '', drug3: M.drug3 || '' };
  }
  function sec(title, text, cls) { return '<div class="e2w-sec' + (cls ? ' ' + cls : '') + '"><h5>' + title + '</h5><p>' + escH(text) + '</p></div>'; }
  function partsHTML(term) {
    var WP = window.WordParts; if (!WP) return '';
    var t = WP.lookup(term); if (!t || !(t.pieces.length || t.related.length || t.type === 'brand' || t.type === 'eponym')) return '';
    return '<div class="e2w-sec e2w-parts"><h5>Word parts</h5>' + WP.html(term, true) + '</div>';
  }
  function cardLink(I) {
    if (!(I.drug || I.drug3) || /Drug%20Cards|Drug Cards/.test(location.pathname)) return '';
    var ex = window.E2Hub && window.E2Hub.exam, ex3 = I.drug3 && (!I.drug || ex === '3' || ex === 'F');
    return '<a class="dc" href="' + escH((location.pathname.indexOf('/offline/') >= 0 ? '../' : '') + (ex3 ? 'Exam 3 Drug Cards.dc.html#drug-' + I.drug3 : 'Exam 2 Drug Cards.dc.html#drug-' + I.drug)) + '">Open the drug card →</a>';
  }
  function cardHTML(I) {
    var h = '';
    if (I.via) h += '<p class="e2w-via">You tapped “' + escH(I.via) + '” — it is explained under <b>' + escH(I.term) + '</b>.</p>';
    if (I.full) h += '<p class="fn">' + escH(I.full) + '</p>';
    if (I.def) h += sec('What it means', I.def, 'def');
    h += partsHTML(I.term);
    if (I.s) h += sec('How it shows up', I.s);
    if (I.n) h += sec('Why it matters · what the nurse does', I.n);
    if (I.x) h += sec('Don’t mix it up with', I.x);
    return h + cardLink(I);
  }
  // A word list: each row opens to the whole breakdown.
  function firstSentence(t) { var m = String(t || '').match(/^.*?[.!?](?=\s|$)/); return (m ? m[0] : String(t || '')).slice(0, 140); }
  function listHTML(list) {
    return '<ul class="e2w-list">' + list.map(function (I) {
      return '<li><details><summary><b>' + escH(I.term) + '</b> <span>— ' + escH(firstSentence(I.def || I.full)) + '</span></summary><div class="e2w-card">' + (I.re ? '<p class="r">🔊 ' + escH(I.re) + '</p>' : '') + cardHTML(I) + '<br><button type="button" class="e2w-say" data-say="' + escH(I.term) + '">🔊 Say it</button></div></details></li>';
    }).join('') + '</ul>';
  }
  // Every explained word in some text, in the order it first appears.
  function infosIn(text) {
    var seen = {}, out = [];
    matches(String(text || '')).sort(function (a, b) { return a.start - b.start; }).forEach(function (m) {
      var e = lookup(m.word); if (!e) return; var I = info(e); if (seen[I.term.toLowerCase()] || !(I.def || I.full)) return;
      seen[I.term.toLowerCase()] = 1; out.push(I);
    });
    return out;
  }

  function hidePop() { if (pop) { pop.remove(); pop = null; } }
  function showPop(e, x, y, said) {
    hidePop();
    var I = info(e);
    pop = document.createElement('div'); pop.className = 'e2say-pop'; pop.setAttribute('role', 'dialog');
    pop.innerHTML = '<b></b><div class="r"></div>' + cardHTML(I) + '<div class="hint"></div><div class="row"><button type="button" data-a="again">▶ Again</button><button type="button" data-a="slow">🐢 Slow, by syllable</button><button type="button" data-a="close">Close</button></div>';
    pop.querySelector('b').textContent = I.term;
    var re = e.re || (I.via ? '' : I.re);
    pop.querySelector('.r').textContent = re ? '🔊 ' + re : 'No respelling for this form — ▶ Again uses the browser voice.';
    if (!re) pop.querySelector('[data-a="slow"]').disabled = true;
    if (window.WordParts) {
      var ref = document.createElement('a'); ref.className = 'wp-reference'; ref.textContent = 'Search all words and word parts →';
      ref.href = (location.pathname.indexOf('/offline/') >= 0 ? '../' : '') + 'Word Parts.html#' + encodeURIComponent(I.term.toLowerCase()); pop.querySelector('.hint').before(ref);
    }
    pop.setAttribute('aria-label', I.term + ': full breakdown');
    pop.querySelector('.hint').textContent = said ? 'CAPITALS = the stressed syllable' : 'This browser has no voice — use the spelling above. CAPITALS = stressed.';
    pop.addEventListener('click', function (ev) {
      var a = ev.target.closest('button'); if (!a) return;
      ev.stopPropagation(); ev.preventDefault();
      if (a.dataset.a === 'close') { hidePop(); btn.focus(); }
      else if (a.dataset.a === 'again') speak(e.say); else speak(syllables(e), 0.7);
    }, true);
    document.body.appendChild(pop);
    var r = pop.getBoundingClientRect(), W = window.innerWidth, H = window.innerHeight;
    var left = Math.max(12, Math.min(W - r.width - 12, x - r.width / 2));
    var top = y + 18; if (top + r.height > H - 90) top = Math.max(12, y - r.height - 18);
    pop.style.left = left + 'px'; pop.style.top = top + 'px';
  }

  // ---- "Words here": a panel at the bottom of each study card listing every explained word on it ----
  var PANEL_SCOPES = '.ed-panel,[data-words-here]';
  function textIn(root, visibleOnly) {
    var out = [], H = window.innerHeight, w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement; if (!n.nodeValue || n.nodeValue.length < 2 || !p || p.closest(SKIP) || p.closest('.e2w-here,.e2w-sheet,.e2say-pop,.e2say-btn,.e2say-tip,nav,[data-nav]')) return NodeFilter.FILTER_REJECT;
        if (visibleOnly) { var r = p.getBoundingClientRect(); if (r.bottom < 0 || r.top > H || (!r.width && !r.height)) return NodeFilter.FILTER_REJECT; }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    while (w.nextNode()) out.push(w.currentNode.nodeValue);
    return out.join(' \n ');
  }
  var panelTimer = null;
  function panels() {
    var roots = document.querySelectorAll(PANEL_SCOPES);
    for (var i = 0; i < roots.length; i++) {
      var root = roots[i]; if (root.parentElement && root.parentElement.closest(PANEL_SCOPES)) continue;
      var list = infosIn(textIn(root)), sig = list.map(function (I) { return I.term; }).join('|');
      var old = null; for (var c = root.lastElementChild; c; c = c.previousElementSibling) if (c.classList.contains('e2w-here')) { old = c; break; }
      if (old && old.getAttribute('data-sig') === sig) continue;
      if (!list.length) { if (old) old.remove(); continue; }
      var d = document.createElement('details'); d.className = 'e2w-here'; d.setAttribute('data-sig', sig);
      if (old && old.open) d.open = true;
      d.innerHTML = '<summary>📖 Words on this card · ' + list.length + '<small>Tap for each word’s meaning, word parts, how it shows up, what the nurse does and look-alikes</small></summary>' + listHTML(list);
      if (old) old.replaceWith(d); else root.appendChild(d);
    }
  }
  function schedulePanels() { clearTimeout(panelTimer); panelTimer = setTimeout(panels, 80); }

  // ---- The Words sheet: every explained word on the screen or the page, plus look-up ----
  var sheetMode = 'screen';
  function closeSheet() { if (sheet) { sheet.remove(); sheet = null; } if (back) { back.remove(); back = null; } }
  function sheetList() {
    var body = sheet.querySelector('.e2w-body'), q = (sheet.querySelector('.e2w-find').value || '').trim().toLowerCase(), list;
    if (q) {
      var seen = {}; list = [];
      Object.keys(E).sort().forEach(function (k) { if (list.length >= 40 || k.indexOf(q) < 0) return; var I = info(E[k]); if (seen[I.term] || !(I.def || I.full)) return; seen[I.term] = 1; list.push(I); });
      list.sort(function (a, b) { return (a.term.toLowerCase().indexOf(q) === 0 ? 0 : 1) - (b.term.toLowerCase().indexOf(q) === 0 ? 0 : 1); });
      body.innerHTML = list.length ? '<p>' + list.length + (list.length === 40 ? '+' : '') + ' words match “' + escH(q) + '”.</p>' + listHTML(list) : '<p>No explained word matches “' + escH(q) + '” yet.</p>';
      return;
    }
    list = infosIn(textIn(document.body, sheetMode === 'screen'));
    body.innerHTML = list.length ? '<p>' + list.length + (sheetMode === 'screen' ? ' explained words you can see right now.' : ' explained words on this page.') + ' Tap one for its full breakdown.</p>' + listHTML(list) : '<p>' + (window.E2_WORDS ? 'No explained words ' + (sheetMode === 'screen' ? 'in view. Try “Whole page”.' : 'on this page.') : 'The word list is still loading…') + '</p>';
  }
  function openSheet() {
    closeSheet(); hidePop();
    back = document.createElement('div'); back.className = 'e2w-back'; back.addEventListener('click', closeSheet);
    sheet = document.createElement('section'); sheet.className = 'e2w-sheet'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-label', 'Words explained');
    sheet.innerHTML = '<header><h2>Words explained</h2><button type="button" class="e2w-x" data-w="close" aria-label="Close">✕</button></header>' +
      '<div class="e2w-tools"><button type="button" data-w="screen">On screen now</button><button type="button" data-w="page">Whole page</button><button type="button" data-w="hl"></button></div>' +
      '<input class="e2w-find" type="search" placeholder="Look up any word…" aria-label="Look up any word" autocomplete="off"><div class="e2w-body"></div>';
    document.body.appendChild(back); document.body.appendChild(sheet);
    function mark() { sheet.querySelector('[data-w="screen"]').setAttribute('aria-pressed', sheetMode === 'screen' ? 'true' : 'false'); sheet.querySelector('[data-w="page"]').setAttribute('aria-pressed', sheetMode === 'page' ? 'true' : 'false'); }
    sheet.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-w]'); if (!b) return;
      var w = b.getAttribute('data-w');
      if (w === 'close') { closeSheet(); btn.focus(); }
      else if (w === 'hl') setOn(!on);
      else { sheetMode = w; sheet.querySelector('.e2w-find').value = ''; mark(); sheetList(); }
    });
    sheet.querySelector('.e2w-find').addEventListener('input', sheetList);
    setOn(on); mark(); sheetList();
    sheet.querySelector('[data-w="close"]').focus();
  }

  // Highlight known words without touching the page's own markup (CSS Custom Highlight API).
  var timer = null, observer = null;
  var SKIP = 'SCRIPT,STYLE,TEXTAREA,INPUT,SELECT,OPTION,NOSCRIPT,SVG,CODE';
  var OURS = '.e2say-pop,.e2say-btn,.e2say-tip,.e2w-here,.e2w-sheet,.e2w-back';
  function textNodes() {
    var out = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || n.nodeValue.length < 2) return NodeFilter.FILTER_REJECT;
        var p = n.parentElement; if (!p || p.closest(SKIP) || p.closest(OURS + ',nav,[data-nav]')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    while (w.nextNode()) out.push(w.currentNode);
    return out;
  }
  function clearMarks() { if (window.CSS && CSS.highlights) CSS.highlights.delete('e2say'); }
  function scan() {
    if (!on || !(window.CSS && CSS.highlights && window.Highlight)) return;
    var ranges = [];
    textNodes().forEach(function (n) {
      matches(n.nodeValue).forEach(function (m) { if (!lookup(m.word)) return; var r = document.createRange(); r.setStart(n, m.start); r.setEnd(n, m.end); ranges.push(r); });
    });
    var h = new Highlight(); ranges.forEach(function (r) { h.add(r); });
    CSS.highlights.set('e2say', h);
  }
  function rescan() { if (!on) return; clearTimeout(timer); timer = setTimeout(scan, 350); }

  // The word under a tap.
  function wordAt(x, y) {
    var node, off;
    if (document.caretPositionFromPoint) { var cp = document.caretPositionFromPoint(x, y); if (cp) { node = cp.offsetNode; off = cp.offset; } }
    else if (document.caretRangeFromPoint) { var cr = document.caretRangeFromPoint(x, y); if (cr) { node = cr.startContainer; off = cr.startOffset; } }
    if (!node || node.nodeType !== 3) return null;
    var p = node.parentElement; if (p && p.closest(OURS)) return null;
    var hits = matches(node.nodeValue);
    for (var i = 0; i < hits.length; i++) { var h = hits[i]; if (off >= h.start && off <= h.end) { var e = lookup(h.word); if (e) return e; } }
    return null;
  }
  function onTap(ev) {
    var say = ev.target.closest && ev.target.closest('.e2w-say');
    if (say) { ev.preventDefault(); ev.stopPropagation(); var se = lookup(say.getAttribute('data-say')); speak(se ? info(se).mainSay || se.say : say.getAttribute('data-say')); return; }
    if (!on) return;
    if (pop && pop.contains(ev.target)) return;
    if (btn && btn.contains(ev.target)) return;
    if (sheet && sheet.contains(ev.target)) return;
    var e = wordAt(ev.clientX, ev.clientY);
    if (!e) { hidePop(); return; }
    ev.preventDefault(); ev.stopPropagation(); if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
    var said = speak(e.say);
    showPop(e, ev.clientX, ev.clientY, said);
    try { window.dispatchEvent(new CustomEvent('e2say', { detail: { term: e.term } })); } catch (er) {}
  }

  function ours(n) { return n && n.nodeType === 1 && n.matches && n.matches(OURS); }
  function init() {
    document.head.appendChild(css);
    loadWords();
    loadWordParts();
    btn = document.createElement('button'); btn.type = 'button'; btn.className = 'e2say-btn';
    btn.title = 'Every explained word on this screen, with its meaning, word parts and how to say it';
    btn.addEventListener('click', function (ev) { ev.stopPropagation(); if (sheet) closeSheet(); else openSheet(); });
    document.body.appendChild(btn);
    window.addEventListener('click', onTap, true);
    observer = new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var m = list[i], t = m.target;
        if (t && t.closest && t.closest(OURS)) continue;
        if (m.type === 'childList' && Array.prototype.every.call(m.addedNodes, ours) && Array.prototype.every.call(m.removedNodes, ours)) continue;
        rescan(); schedulePanels(); return;
      }
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    window.addEventListener('scroll', function () { hidePop(); }, { passive: true });
    window.addEventListener('keydown', function (ev) { if (ev.key !== 'Escape') return; if (pop) { hidePop(); btn.focus(); } else if (sheet) { closeSheet(); btn.focus(); } });
    setOn(on);
    schedulePanels();
  }
  function termsIn(text) {
    return infosIn(text).map(function (I) { return { term: I.term, full: I.full, def: I.def, re: I.re, s: I.s, n: I.n, x: I.x }; });
  }
  window.E2Say = { lookup: lookup, meaning: function (w) { var e = lookup(w); return e ? info(e) : null; }, termsIn: termsIn, ready: function () { return !!window.E2_WORDS; }, speak: function (w) { var e = lookup(w); return e ? speak(e.say) : speak(w); }, open: function () { openSheet(); }, panels: panels, count: WORDS.length };
  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);
})();
