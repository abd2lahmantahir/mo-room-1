window.CASES=[
{id:"dm",cat:"NCD clinic",name:"Encik Salleh",age:"52, male",triage:"Follow-up",cc:"Diabetes, 3-month review",open:"Just here for my medicine, doctor. I feel fine.",
look:{skin:"#b07c55",shirt:"#5b7f95",pants:"#3a3d49",hair:"#2b2725",style:"short",signs:["obese"]},
book:{t:"Diabetes green book",cols:["Mar","Jun","Sep"],rows:[["HbA1c","7.6%","8.4%","8.8%"],["BP","138/84","144/86","146/88"],["Urine ACR","2.1","9.8","Not done"],["Weight","81 kg","83 kg","84 kg"]],meds:"Metformin 1 g twice daily, gliclazide 80 mg twice daily, amlodipine 5 mg daily. Eye check last done 2 years ago."},
h:[["How often do you miss your medicine?","Rarely. My wife puts it in a box for me.",1],["Any low sugar, shaking or cold sweats?","No, never.",1],["What do you usually eat and drink?","Rice three times a day, and teh tarik with every meal.",1],["Any numbness or wounds on your feet?","My toes feel like cotton. No wounds.",1],["Any chest pain or breathlessness?","No.",1],["Any urine or genital infection before?","No."],["Do you smoke?","I stopped ten years ago."]],
v:["148/86","82","16","36.7","98%","13.4"],m:[["Weight","85 kg"],["BMI","31.2 kg/m²"],["Waist","104 cm"]],
e:{legs:["Skin is intact and pulses are present. He can't feel the monofilament on four toes.",1],eyes:["Hard to judge without a proper fundus photo. No cataract seen."],heart:["Normal heart sounds, no murmur.",1],neck:["Dark, velvety skin at the back of the neck."]},
t:{"HbA1c":["9.1%.","need"],"Renal profile with eGFR":["Creatinine 92, eGFR 80, potassium 4.4.","need"],"Urine ACR":["11.6 mg/mmol. It was also raised in June.","need"],"Fasting lipid profile":["LDL-C 3.4, triglycerides 2.3, HDL-C 0.9.","need"],"Fundus photo":["Mild non-proliferative retinopathy in both eyes.","need"],"ECG":["Normal sinus rhythm.","ok"],"LFT":["Normal.","ok"]},
d:[["Diabetes above target, with early kidney disease",1],["Diabetes above target, with no organ damage found yet"],["Poor diabetes control caused only by missed tablets"],["Well-controlled diabetes, continue the same"],["Type 1 diabetes that was missed"]],
x:[["Add an SGLT2 inhibitor, with sick-day advice","must","It lowers glucose and slows diabetic kidney disease. He must pause it when he is vomiting or fasting for surgery."],["Start an ACE inhibitor, and recheck renal profile","must","Raised ACR twice plus high BP calls for an ACE inhibitor or ARB. Recheck creatinine and potassium in 1 to 2 weeks."],["Start a statin","must","He is 52 with diabetes and kidney disease, so his heart risk is high."],["Dietitian, foot care and yearly eye check","must","He has lost protective feeling in his toes, and has early retinopathy."],["Give an ACE inhibitor and an ARB together","harm","The pair raises the risk of high potassium and kidney injury."],["Repeat the same prescription for 6 months","harm","Three rising HbA1c results. Waiting again means more damage."],["Stop metformin because of the urine protein","no","His eGFR is 80. Metformin is still right for him."]],
learn:"\"I feel fine\" is not a result. At every diabetes review, look at HbA1c, BP, LDL, urine ACR, eyes and feet, then change something if the trend is rising."},
 {
  "id": "stemi",
  "cat": "Medicine",
  "name": "Encik Rajan",
  "age": "54, male",
  "ecg": "stemi",
  "triage": "Red",
  "limit": 26,
  "cc": "Chest pain for 1 hour",
  "open": "It feels like something heavy on my chest, doctor.",
  "look": {
   "skin": "#8a5a3b",
   "shirt": "#54789a",
   "pants": "#3a3f4a",
   "hair": "#2a2624",
   "style": "short",
   "pose": "chest",
   "mood": "pain",
   "signs": [
    "sweat",
    "pale"
   ],
   "lean": 0.1
  },
  "h": [
   [
    "When did the pain start?",
    "One hour ago, while I was watching TV.",
    1
   ],
   [
    "Does it go anywhere?",
    "To my left arm and jaw.",
    1
   ],
   [
    "Any past stroke, bleeding or recent surgery?",
    "No, none.",
    1
   ],
   [
    "What medicines have you taken?",
    "Amlodipine. And... sildenafil, last night.",
    1
   ],
   [
    "Do you smoke?",
    "A pack a day for 30 years."
   ],
   [
    "Is it worse when you breathe in?",
    "No, it's constant."
   ],
   [
    "Any family history?",
    "My father died of a heart attack at 58."
   ]
  ],
  "v": [
   "136/84",
   "98",
   "20",
   "36.7",
   "96%",
   "9.8"
  ],
  "e": {
   "heart": [
    "Normal heart sounds, no murmur.",
    1
   ],
   "lungs": [
    "Clear, no crackles.",
    1
   ],
   "hands": [
    "Cold and sweaty. Pulses are equal in both arms.",
    1
   ],
   "legs": [
    "No swelling."
   ]
  },
  "t": {
   "ECG": [
    "ST elevation of 2 to 4 mm in V1 to V4, with ST depression in the inferior leads.",
    "need"
   ],
   "Troponin": [
    "Sent. The result takes 1 hour. Do not wait for it.",
    "ok"
   ],
   "Chest X-ray": [
    "Normal mediastinum. It cost you time.",
    "ok"
   ]
  },
  "d": [
   [
    "Anterior STEMI",
    1
   ],
   [
    "Aortic dissection"
   ],
   [
    "Pulmonary embolism"
   ],
   [
    "Acute pericarditis"
   ],
   [
    "Gastro-oesophageal reflux"
   ]
  ],
  "x": [
   [
    "Aspirin 300 mg, chewed",
    "must",
    "Give it at once."
   ],
   [
    "Clopidogrel 300 mg",
    "must",
    "The second antiplatelet with fibrinolysis for patients aged 75 or under."
   ],
   [
    "Fibrinolysis (nearest PCI centre is 3 hours away)",
    "must",
    "Primary PCI cannot happen within 120 minutes, and he has no contraindication."
   ],
   [
    "Urgent transfer to a PCI centre",
    "must",
    "He needs angiography after fibrinolysis, or rescue PCI if it fails."
   ],
   [
    "Sublingual GTN",
    "harm",
    "He took sildenafil last night. A nitrate could crash his blood pressure."
   ],
   [
    "Wait for the troponin before treating",
    "harm",
    "The ECG has already made the diagnosis. Time is muscle."
   ],
   [
    "Antacid and review in an hour",
    "harm",
    "This would miss a heart attack."
   ]
  ],
  "learn": "In a STEMI, the ECG decides. If PCI is more than 120 minutes away, give fibrinolysis. Always ask about sildenafil before GTN."
 },
 {
  "id": "praevia",
  "cat": "O&G",
  "name": "Anna",
  "age": "33, female, 32 weeks pregnant",
  "triage": "Yellow",
  "cc": "Vaginal bleeding this morning",
  "open": "I woke up and there was blood on the bed. But there's no pain at all.",
  "look": {
   "skin": "#bd8a63",
   "shirt": "#3f8f8a",
   "pants": "#4c4a5e",
   "hair": "#1a1411",
   "style": "long",
   "sex": "f",
   "signs": [
    "belly"
   ]
  },
  "h": [
   [
    "Is there any pain?",
    "None at all.",
    1
   ],
   [
    "How much blood?",
    "It soaked one pad. It's bright red."
   ],
   [
    "Is the baby moving?",
    "Yes, a lot.",
    1
   ],
   [
    "Any past caesarean or surgery?",
    "Two caesareans.",
    1
   ],
   [
    "What did your earlier scans show?",
    "At 20 weeks they said the placenta was low. I missed the repeat scan.",
    1
   ],
   [
    "Any injury or sex before this?",
    "No injury. We had sex last night."
   ],
   [
    "Any leaking of water?",
    "No."
   ]
  ],
  "v": [
   "112/70",
   "96",
   "18",
   "36.8",
   "99%",
   "5.1"
  ],
  "e": {
   "abdomen": [
    "Soft, non-tender uterus at 32 weeks. The head is high and not engaged. Fetal heart 144.",
    1
   ],
   "eyes": [
    "No pallor.",
    1
   ],
   "spec": [
    "A gentle look shows blood from the cervix, which looks closed. It's safer after the scan."
   ],
   "dve": [
    "You touch the placenta. Heavy bright bleeding starts at once.",
    0,
    "A digital examination can tear a low placenta. Never do one until praevia is excluded."
   ]
  },
  "t": {
   "Obstetric ultrasound": [
    "The placenta covers the internal os completely. Growth is normal.",
    "need"
   ],
   "FBC": [
    "Hb 10.6, platelets 220.",
    "need"
   ],
   "Group and cross-match": [
    "Blood group B, RhD positive. Two units held.",
    "need"
   ],
   "CTG": [
    "Reactive, no contractions.",
    "ok"
   ]
  },
  "d": [
   [
    "Placenta praevia",
    1
   ],
   [
    "Placental abruption"
   ],
   [
    "Bloody show in labour"
   ],
   [
    "Cervical ectropion"
   ],
   [
    "Vasa praevia"
   ]
  ],
  "x": [
   [
    "Admit to a hospital with obstetrics and a blood bank",
    "must",
    "The next bleed can be sudden and heavy."
   ],
   [
    "IV access and cross-matched blood ready",
    "must",
    "Prepare before she needs it."
   ],
   [
    "Antenatal corticosteroids",
    "must",
    "She is 32 weeks and may need early delivery."
   ],
   [
    "Plan a caesarean, with senior review for accreta",
    "must",
    "Two caesarean scars plus praevia raises the risk of placenta accreta."
   ],
   [
    "Induce labour",
    "harm",
    "The placenta blocks the way out. Labour would cause severe bleeding."
   ],
   [
    "Home on bed rest, review next week",
    "harm",
    "She has just bled from a major praevia."
   ],
   [
    "Anti-D immunoglobulin",
    "no",
    "She is RhD positive."
   ]
  ],
  "learn": "Painless bright bleeding in the third trimester is praevia until a scan says otherwise. Keep your fingers out."
 },
 {
  "id": "epi",
  "cat": "Paeds",
  "name": "Adik Danish",
  "age": "4, male",
  "triage": "Red",
  "limit": 13,
  "cc": "Fever and drooling",
  "open": "Doctor, he won't swallow, and his voice sounds strange!",
  "speaker": "Mother",
  "look": {
   "skin": "#c99a70",
   "shirt": "#d9b23f",
   "pants": "#3f5a86",
   "hair": "#17120f",
   "style": "short",
   "child": 1,
   "mood": "pain",
   "signs": [
    "drool",
    "flush",
    "blue"
   ],
   "lean": 0.3
  },
  "mum": {
   "skin": "#c99a70",
   "shirt": "#7d8f5b",
   "pants": "#4b4a55",
   "style": "tudung",
   "tudung": "#a7b58a",
   "sex": "f"
  },
  "h": [
   [
    "How fast did this start?",
    "He was fine last night. The fever came this morning, and now this.",
    1
   ],
   [
    "Is he drinking or swallowing?",
    "No, he just drools. He says it hurts.",
    1
   ],
   [
    "Is he fully vaccinated?",
    "No... we missed most of his injections.",
    1
   ],
   [
    "Does he have a barking cough?",
    "No cough at all.",
    1
   ],
   [
    "Could he have choked on something?",
    "No, I was with him the whole time."
   ],
   [
    "Any asthma?",
    "No."
   ]
  ],
  "v": [
   "96/58",
   "152",
   "38",
   "39.7",
   "93%",
   "6.0"
  ],
  "e": {
   "lungs": [
    "Soft stridor when he breathes in, with chest recession. You listen without moving him.",
    1
   ],
   "skin": [
    "Flushed and hot. He sits leaning forward with his chin out.",
    1
   ],
   "mouth": [
    "He gags, panics, and turns blue. The airway is closing.",
    0,
    "Looking in the throat can cause complete airway obstruction in epiglottitis."
   ],
   "neck": [
    "No swelling seen. You do not press."
   ]
  },
  "t": {
   "Neck X-ray": [
    "He has to lie down for it, and he starts to go blue.",
    "harm",
    "Lying him flat for an X-ray can block the airway."
   ],
   "FBC": [
    "He screams at the needle and the stridor gets worse.",
    "harm",
    "Upsetting him before the airway is safe can block it."
   ],
   "Blood culture": [
    "He screams at the needle and the stridor gets worse.",
    "harm",
    "Take cultures only after the airway is secured."
   ]
  },
  "d": [
   [
    "Acute epiglottitis",
    1
   ],
   [
    "Viral croup"
   ],
   [
    "Inhaled foreign body"
   ],
   [
    "Acute tonsillitis"
   ],
   [
    "Bronchiolitis"
   ]
  ],
  "x": [
   [
    "Call anaesthesia and ENT to secure the airway first",
    "must",
    "It should be done by the most experienced person, ideally in theatre."
   ],
   [
    "Keep him upright on his mother's lap, with oxygen held near",
    "must",
    "Keep him calm. Do not force a mask."
   ],
   [
    "IV ceftriaxone once the airway is safe",
    "must",
    "Treats Haemophilus influenzae type b and other likely bacteria."
   ],
   [
    "Lay him flat for a cannula",
    "harm",
    "He could lose his airway."
   ],
   [
    "Nebulised salbutamol",
    "no",
    "This is upper airway obstruction, not bronchospasm."
   ],
   [
    "Oral amoxicillin and home",
    "harm",
    "He cannot swallow, and he could obstruct at any time."
   ]
  ],
  "learn": "A toxic child who drools, sits forward and has soft stridor without a cough: don't touch the throat. Croup has a barking cough and less toxicity."
 }
];
