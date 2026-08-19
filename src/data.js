export const EQUIPMENT_CONTEXT = `
Available equipment — use ONLY these:
- Barbell + bumper plates: 2×5kg, 2×10kg, 2×15kg, 2×20kg, 2×25kg. Bar = 20kg. Max load = 100kg.
- Adjustable dumbbells: max ~7kg each. Accessory/isolation only.
- 18kg box with handles: kettlebell substitute — swings, goblet squats, zercher carries.
- Resistance bands: warm-up, prehab, face pulls, band-assisted pull-ups.
- Pull-up bar: pull-ups, chin-ups, towel pull-ups (rope climb sim), dead hangs.
- Platform: elevated split squats, step-ups, incline/decline push-ups, calf raises.
- Yoga mat: all floor work.
- NO kettlebells, NO bench, NO cables, NO machines.
`.trim()

export const PHASES = [
  { name: 'Base building', weeks: 'Weeks 1–12' },
  { name: 'Marathon build', weeks: 'Weeks 13–26' },
  { name: 'Peak & taper', weeks: 'Weeks 27–36' },
]

const C = {
  teal: { bg: 'var(--teal-bg)', text: 'var(--teal-text)' },
  purple: { bg: 'var(--purple-bg)', text: 'var(--purple-text)' },
  accent: { bg: 'var(--accent-bg)', text: 'var(--accent-text)' },
  blue: { bg: 'var(--blue-bg)', text: 'var(--blue-text)' },
  green: { bg: 'var(--green-bg)', text: 'var(--green-text)' },
}

const UPPER = [
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Band pull-aparts','3×15','Scapular retraction'],['Arm circles + thoracic CARs','2 min','Full shoulder range'],['Barbell good morning','2×10 @ 20kg','Hip hinge activation']]},
    { name:'Main A — push',sub:'Barbell · 20 min',badge:'Push',color:C.purple,exercises:[['Barbell overhead press','4×5–6, 2 min','40–50kg · Ribs down, brace'],['Platform push-up (feet elevated)','3×12','Decline angle — upper chest'],['Pike push-up (feet on platform)','3×8','Shoulder stability for obstacles']]},
    { name:'Main B — pull',sub:'Pull-up bar + bands · 20 min',badge:'Pull',color:C.purple,exercises:[['Pull-up (weighted or band-assisted)','4×5–6, 2 min','Dead hang, 3-sec negative'],['Towel pull-up (rope climb sim)','3×4–5, 90s','Drape towel over bar, grip both ends'],['Band face pull','3×15, 60s','Rear delt + external rotation']]},
    { name:'Accessory + back care',sub:'10 min',badge:'Finish',color:C.accent,exercises:[['DB lateral raise','3×15 @ 5–7kg','Controlled — no swinging'],['Dead bug','3×10/side','Lower back flat, exhale on extend'],["Child's pose hold",'90 sec','Decompress spine']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Band dislocates','2×10','Full shoulder range — slow'],['Thoracic extension over rolled mat','60 sec','Open chest before pressing'],['Scapular pull-up hangs','3×8','Depress blades on the bar']]},
    { name:'Main A — push (volume)',sub:'Barbell · 20 min',badge:'Push',color:C.purple,exercises:[['Barbell overhead press','5×4, 2 min','50–55kg · Heavier than week A'],['Close-grip push-up','4×10','Elbows close to ribs — tricep focus'],['DB front raise','3×12 @ 5–7kg','Anterior delt — control the negative']]},
    { name:'Main B — pull (volume)',sub:'Pull-up bar + bands · 20 min',badge:'Pull',color:C.purple,exercises:[['Chin-up (supinated grip)','4×6, 2 min','Palms facing — more bicep involvement'],['Band pull-apart + external rotation','3×15','Posture work — two movements in one'],['Dead hang','3×30 sec','Grip endurance — relax shoulders']]},
    { name:'Accessory + back care',sub:'10 min',badge:'Finish',color:C.accent,exercises:[['DB reverse fly','3×15 @ 5kg','Bend forward, squeeze rear delts'],['Bird-dog','3×10/side','Pelvis level — 2 sec hold'],['Doorway chest stretch (band)','60s/side','Counterbalance the pressing']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Jumping jacks','1 min','Raise heart rate gently'],['Band pull-aparts','2×15','Scapular prep'],['Wall slide','2×10','Arms slide up wall — overhead mobility']]},
    { name:'Main A — push (strength)',sub:'Barbell · 20 min',badge:'Push',color:C.purple,exercises:[['Barbell overhead press','6×3, 2 min','55–60kg · Heavy triples'],['Push-up to downward dog','3×10','Push-up then pike — shoulder mobility'],['Barbell floor press','3×8 @ 40kg','Lie on mat, press from floor']]},
    { name:'Main B — pull (strength)',sub:'Pull-up bar · 20 min',badge:'Pull',color:C.purple,exercises:[['Weighted pull-up','5×3–4, 2 min','Add maximum weight possible'],['Towel pull-up','4×4, 90s','Thick grip — max effort each rep'],['Band straight-arm pulldown','3×15','Lat isolation — arms straight to hips']]},
    { name:'Accessory + back care',sub:'10 min',badge:'Finish',color:C.accent,exercises:[['DB lateral raise','4×12 @ 5–7kg','Pause 1 sec at top'],['Dead bug','3×10/side','Slow — 3 sec each direction'],['Thread the needle','10/side','Thoracic rotation']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Arm swings across body','1 min','Loosen shoulder capsule'],['Band pull-aparts','3×12','Scapular activation'],['Push-up hold (bottom position)','3×10 sec','Chest to floor, brace core']]},
    { name:'Main A — push (hypertrophy)',sub:'Barbell · 20 min',badge:'Push',color:C.purple,exercises:[['Barbell overhead press','4×8, 90s','40–45kg · Higher reps, feel the burn'],['Platform decline push-up','3×15','Feet on platform — upper chest'],['DB overhead press','3×10 @ 7kg','Wider ROM than barbell']]},
    { name:'Main B — pull (hypertrophy)',sub:'Pull-up bar + bands · 20 min',badge:'Pull',color:C.purple,exercises:[['Pull-up (band-assisted)','4×8–10, 90s','Higher reps — full range each rep'],['Band row (anchor to door)','3×15/side','Single arm — elbow to hip'],['Band face pull','4×15','External rotation — elbows high']]},
    { name:'Accessory + back care',sub:'10 min',badge:'Finish',color:C.accent,exercises:[['DB curl','3×12 @ 7kg','Bicep strength for rope climbs'],['Glute bridge','3×15','Lower back decompression'],["Child's pose to cobra flow",'90 sec','Gentle spinal decompression']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Band pull-aparts','3×15','Scapular activation'],['Overhead band stretch','60s/side','Lat and shoulder mobility'],['Scapular pull-up','2×10','Activate lats before pulling']]},
    { name:'Main A — push (wave)',sub:'Barbell · 20 min',badge:'Push',color:C.purple,exercises:[['Barbell overhead press','3×5→3×3→3×1','Wave load: increase weight each mini-set'],['Archer push-up','3×6/side','One arm wide, one bent — unilateral'],['Pike push-up + hold','3×8+5s','Hold lockout — shoulder stability']]},
    { name:'Main B — pull (wave)',sub:'Pull-up bar · 20 min',badge:'Pull',color:C.purple,exercises:[['Pull-up','3×5→3×3→3×1','Wave load: add weight each mini-set'],['L-sit hang','3×15 sec','Legs straight — core + grip'],['Band pull-apart behind neck','3×12','Rear delt + rotator cuff']]},
    { name:'Accessory + back care',sub:'10 min',badge:'Finish',color:C.accent,exercises:[['DB lateral raise','3×15 @ 5kg','Strict form — no momentum'],['Dead bug','3×10/side','Lower back stays flat'],['Supine twist stretch','60s/side','Gentle spinal rotation']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Arm circles forward + back','1 min','Full shoulder rotation'],['Band pull-aparts','2×15','Posture reset'],['Inchworm to push-up','2×6','Full body warm-up']]},
    { name:'Main A — push (endurance)',sub:'Barbell + bodyweight · 20 min',badge:'Push',color:C.purple,exercises:[['Barbell overhead press','3×10, 90s','40kg · Endurance — keep tension'],['Push-up cluster','4×5+5+5 (10s rest)','Three mini-sets — volume'],['DB Arnold press','3×10 @ 7kg','Rotate palms — full delt activation']]},
    { name:'Main B — pull (endurance)',sub:'Pull-up bar + bands · 20 min',badge:'Pull',color:C.purple,exercises:[['Pull-up cluster','4×3+3+3 (10s rest)','More volume — obstacle endurance'],['Towel pull-up','3×5, 90s','Grip endurance — slow negative'],['Band bicep curl','3×15','Stand on band, curl both arms']]},
    { name:'Accessory + back care',sub:'10 min',badge:'Finish',color:C.accent,exercises:[['DB reverse curl','3×12 @ 5kg','Pronated grip — forearm strength'],['Bird-dog','3×10/side','Lumbar stability'],["Child's pose hold",'90 sec','Decompress spine']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Band pull-aparts','3×15','Scapular activation'],['Thoracic CARs','5/side','Controlled articular rotation'],['Dead hang','2×20 sec','Decompress before loading']]},
    { name:'Main A — push (Spartan focus)',sub:'Barbell · 20 min',badge:'Push',color:C.purple,exercises:[['Barbell push press','4×5, 2 min','50–60kg · Leg drive — obstacle power'],['Handstand hold (wall)','3×15–20 sec','Invert — shoulder stability'],['Pike push-up','3×10','Overhead strength without barbell']]},
    { name:'Main B — pull (Spartan focus)',sub:'Pull-up bar · 20 min',badge:'Pull',color:C.purple,exercises:[['Muscle-up attempt / jumping muscle-up','4×3','Transition pull to dip — obstacle skill'],['Towel pull-up','4×5, 90s','Rope climb — thick grip max effort'],['Hanging knee raise','3×12','Core + grip endurance']]},
    { name:'Accessory + back care',sub:'10 min',badge:'Finish',color:C.accent,exercises:[['DB lateral raise','3×15 @ 5–7kg','Controlled — no momentum'],['Dead bug','3×10/side','Slow and deliberate'],['Doorway chest stretch','60s/side','Pec minor release']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Band pull-aparts','3×15','Open chest, retract scapulae'],['Cat-cow','10 reps','Spinal mobility before loading'],['Push-up to T-rotation','2×6/side','Thoracic rotation + push prep']]},
    { name:'Main A — push (deload)',sub:'Barbell · 20 min',badge:'Deload',color:C.purple,exercises:[['Barbell overhead press','3×6 @ 80% effort','Leave 2 reps in tank'],['Diamond push-up','3×10','Tricep emphasis — hands close'],['DB press neutral grip','3×10 @ 7kg','Palms facing — shoulder friendly']]},
    { name:'Main B — pull (deload)',sub:'Pull-up bar + bands · 20 min',badge:'Deload',color:C.purple,exercises:[['Pull-up','3×6 @ 80% effort','Comfortable — technique focus'],['Band pull-apart','4×15','High volume — shoulder health'],['Inverted row (under bar)','3×10','Lie under bar, pull chest up']]},
    { name:'Accessory + back care',sub:'10 min',badge:'Finish',color:C.accent,exercises:[['DB shrug','3×15 @ 7kg','Trap strength — Spartan carries'],['Dead bug','3×10/side','Non-negotiable — every week'],["Child's pose hold",'2 min','Full decompression']]},
  ]},
]

const SPARTAN = [
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Jumping jacks + arm swings','2 min','Raise core temp'],['Slow burpee to Spartan standard','5 reps','Chest + hips touch floor, feet together jump'],['Hip circles + leg swings','1 min/side','Open hips before jumps']]},
    { name:'Explosive primer — hay bale',sub:'Square bales · 8 min',badge:'Explosive',color:C.accent,exercises:[['Jump over hay bale','4×5 jumps, 90s rest','Fresh legs only — do this first. Check firm landing ground before starting']]},
    { name:'Spartan circuit — 4 rounds',sub:'28 min · 90s rest between rounds',badge:'Spartan',color:C.accent,exercises:[['Towel pull-up (rope sim)','5 reps','Full pull, 3-sec negative'],['Tyre flip','6 flips','Hinge and drive — race-specific power'],['Burpee to broad jump','8 reps','Chest + hips floor, jump forward'],['18kg box zercher carry','40 sec','Cradle in elbows — bucket brigade']]},
    { name:'Cool-down',sub:'8 min',badge:'Recovery',color:C.teal,exercises:[['90/90 hip stretch','90s/side','Priority after conditioning'],['Thoracic rotation','10/side','Decompress after carries'],['Box breathing','3 min','4·4·4·4']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['High knees','1 min','Hip flexor activation'],['Burpee practice','5 reps slow','Rehearse Spartan standard'],['Arm swings + shoulder rolls','1 min','Prep shoulders for carries']]},
    { name:'Strength primer',sub:'10 min',badge:'Primer',color:C.purple,exercises:[['Barbell deadlift','4×3 @ 70–80kg','Heavy pull — posterior chain power'],['Broad jump','3×4','Horizontal power — wall obstacles']]},
    { name:'Spartan AMRAP — 20 min',sub:'As many rounds as possible',badge:'AMRAP',color:C.accent,exercises:[['Burpees','10 reps','Spartan standard — chest and hips to floor'],['Log carry','30 sec','Shoulder or bear-hug carry, brace core'],['Pull-up','5 reps','Dead hang — no kipping'],['18kg box farmer carry','20 sec','One handle each side']]},
    { name:'Cool-down',sub:'8 min',badge:'Recovery',color:C.teal,exercises:[['90/90 hip stretch','90s/side','Hip decompression'],['Prone cobra','3×10s hold','Spinal extension'],['Diaphragmatic breathing','3 min','Parasympathetic recovery']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Jump rope / jumping jacks','2 min','Cardiovascular primer'],['Hip CARs','5/side','Full hip rotation'],['Dead hang','2×20s','Grip + shoulder warm-up']]},
    { name:'Strength primer',sub:'10 min',badge:'Primer',color:C.purple,exercises:[['Barbell hang clean + press','4×3 @ 40kg','Clean then press — two in one'],['Jump squat','3×6','Maximum height intent']]},
    { name:'Interval circuit — 5 rounds',sub:'26 min · 60s rest between rounds',badge:'Intervals',color:C.accent,exercises:[['Towel pull-up','4 reps','Rope climb specificity'],['Sledgehammer strikes on tyre','10 strikes/side','Hip snap — posterior chain, race-specific power'],['Burpee','6 reps','Spartan standard — no compromise'],['18kg box zercher hold','30 sec','Static carry hold']]},
    { name:'Cool-down',sub:'8 min',badge:'Recovery',color:C.teal,exercises:[['90/90 hip stretch','90s/side','Always after conditioning'],['Thread the needle','8/side','Thoracic decompression'],['Box breathing','3 min','Down-regulate']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Leg swings front/back + side/side','10/side','Hip mobility for jumps and carries'],['Inchworm','5 reps','Full body activation'],['Band pull-aparts','2×15','Shoulder prep']]},
    { name:'Explosive primer — hay bale',sub:'Square bales · 8 min',badge:'Explosive',color:C.accent,exercises:[['Jump over hay bale, both directions','5×5 jumps, 90s rest','Fresh legs, firm ground check both sides']]},
    { name:'Spartan chipper',sub:'30 min — complete all reps',badge:'Chipper',color:C.accent,exercises:[['Burpees','30 reps','One full penalty set — get comfortable with 30'],['Pull-ups','20 reps','Break into sets — don\'t go to failure'],['Tyre drag','4×25m','Rest 20s between drags'],['Dead hang','3×30s','Grip endurance to finish']]},
    { name:'Cool-down',sub:'8 min',badge:'Recovery',color:C.teal,exercises:[['90/90 hip stretch','90s/side','Hip priority after chipper'],['Supine figure-4','60s/side','Glute release'],['Diaphragmatic breathing','3 min','Full recovery']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Jumping jacks','90 sec','Cardiovascular primer'],['Slow burpees','5 reps','Movement rehearsal'],['Hip circles','10/side','Hip joint prep']]},
    { name:'Strength primer',sub:'10 min',badge:'Primer',color:C.purple,exercises:[['Barbell Romanian deadlift','4×5 @ 70kg','Fast concentric — power intent'],['Broad jump','3×5','Horizontal power']]},
    { name:'Ladder circuit',sub:'28 min · work up then down',badge:'Ladder',color:C.accent,exercises:[['Burpees','1-2-3-4-5-4-3-2-1 reps','Ladder up and down — pace yourself'],['Pull-ups','1-2-3-4-5-4-3-2-1 reps','Match burpee ladder'],['Log drag','20s between each rung','Short drag between sets, hinge throughout']]},
    { name:'Cool-down',sub:'8 min',badge:'Recovery',color:C.teal,exercises:[['90/90 hip stretch','90s/side','Non-negotiable'],['Prone cobra','3×10s','Spinal extension'],['Box breathing','3 min','4·4·4·4']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['High knees + butt kicks','90 sec','Running mechanics warm-up'],['Burpee practice','5 reps','Perfect standard before fatigue'],['Dead hang','2×20s','Grip activation']]},
    { name:'Strength primer',sub:'10 min',badge:'Primer',color:C.purple,exercises:[['Barbell hang power clean','5×2 @ 55kg','Heavier — power focus'],['Jump squat','3×5','Explosive — maximum intent']]},
    { name:'Spartan EMOM — 24 min',sub:'Every minute on the minute',badge:'EMOM',color:C.accent,exercises:[['Odd minutes: burpees','8 reps','Fast Spartan standard — rest remainder'],['Even minutes: pull-ups','5 reps','Controlled — dead hang each rep'],['Every 4th minute: tyre flip','5 flips','Replace that minute\'s exercise']]},
    { name:'Cool-down',sub:'8 min',badge:'Recovery',color:C.teal,exercises:[['90/90 hip stretch','90s/side','Hip priority'],['Thread the needle','10/side','Thoracic decompression'],['Diaphragmatic breathing','3 min','Parasympathetic mode']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Jumping jacks','90 sec','HR primer'],['Hip CARs','5/side','Full hip rotation'],['Scapular pull-ups','2×8','Lat activation']]},
    { name:'Explosive primer — hay bale',sub:'Square bales · 8 min',badge:'Explosive',color:C.accent,exercises:[['Jump over hay bale','4×6 jumps, 90s rest','Fresh legs only — before the circuit fatigues you']]},
    { name:'Race simulation circuit — 4 rounds',sub:'26 min · 2 min rest between rounds',badge:'Race sim',color:C.accent,exercises:[['Run in place hard','30 sec','Simulate running into an obstacle'],['Towel pull-up','5 reps','Rope climb — no rest after run'],['Log carry','30 sec','Bucket brigade immediately after'],['Burpees','5 reps','Failed obstacle — keep moving'],['Dead hang','20 sec','Grip wall while fatigued']]},
    { name:'Cool-down',sub:'8 min',badge:'Recovery',color:C.teal,exercises:[['90/90 hip stretch','90s/side','Always after conditioning'],['Supine figure-4','60s/side','Piriformis release'],['Box breathing','3 min','Full recovery']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Light jog in place','2 min','Easy cardiovascular warm-up'],['Burpee practice','3 reps slow','Movement quality focus'],['Band pull-aparts','2×12','Shoulder prep']]},
    { name:'Strength primer (deload)',sub:'10 min',badge:'Primer',color:C.purple,exercises:[['Barbell hang power clean','4×2 @ 40kg','Light — technique and speed'],['Broad jump','3×3','Quality over quantity']]},
    { name:'Deload circuit — 3 rounds',sub:'22 min · 2 min rest between rounds',badge:'Deload',color:C.accent,exercises:[['Burpees','6 reps','Controlled — technique maintenance'],['Pull-ups','4 reps','Leave 2–3 reps in tank'],['Two-bucket carry, light load','30 sec','Comfortable pace — deload week, no jumps or strikes'],['Dead hang','20 sec','Grip maintenance']]},
    { name:'Cool-down',sub:'10 min',badge:'Recovery',color:C.teal,exercises:[['90/90 hip stretch','90s/side','Full decompression'],['Thread the needle','10/side','Thoracic mobility'],['Diaphragmatic breathing','4 min','Extended recovery']]},
  ]},
]

const LOWER = [
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Hip CARs','10/side slow','Full controlled range'],['Cossack squat (bodyweight)','2×8/side','Lateral mobility'],['Glute bridge march','2×10/side','Pelvic stability']]},
    { name:'Main A — squat',sub:'Barbell + platform · 22 min',badge:'Squat',color:C.purple,exercises:[['Barbell back squat','4×5–6, 2 min','60–80kg · Knees out, brace, depth'],['Platform Bulgarian split squat','3×8/side, 90s','Rear foot elevated — best single-leg'],['Jump squat (bodyweight)','3×6','Explosive — obstacle power']]},
    { name:'Main B — hinge + carries',sub:'Barbell + 18kg box · 20 min',badge:'Hinge',color:C.purple,exercises:[['Barbell Romanian deadlift','4×8, 90s','60–70kg · Bar close, hamstring pull'],['18kg box swing (KB sub)','3×15, 60s','Hip snap — arms are hooks'],['Platform single-leg calf raise','3×15/side','Full ROM — Achilles resilience']]},
    { name:'Lower back prehab',sub:'10 min — non-negotiable',badge:'Prehab',color:C.blue,exercises:[['Bird-dog','3×10/side, 2s hold','Pelvis level — no rotation'],['Dead bug','3×10/side','Lumbar flat the entire time'],['Hip flexor lunge stretch','60s/side','Running prep + back release']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Leg swings front/back','10/side','Hamstring and hip flexor prep'],['Bodyweight squat','2×10','Pattern rehearsal'],['Glute bridge','2×12','Posterior chain activation']]},
    { name:'Main A — squat (volume)',sub:'Barbell · 22 min',badge:'Squat',color:C.purple,exercises:[['Barbell back squat','5×5, 2 min','65–75kg · Volume focus'],['Platform step-up','3×10/side','Controlled — knee tracks over toe'],['Barbell front squat','3×6 @ 50kg','Upright torso — quad dominant']]},
    { name:'Main B — hinge (volume)',sub:'Barbell + 18kg box · 20 min',badge:'Hinge',color:C.purple,exercises:[['Barbell conventional deadlift','4×5 @ 80–90kg','Full pull — max posterior chain'],['18kg box goblet squat','3×12','Hold at chest — upright pattern'],['Single-leg calf raise','3×15/side','3-sec lowering — Achilles']]},
    { name:'Lower back prehab',sub:'10 min',badge:'Prehab',color:C.blue,exercises:[['Dead bug','3×10/side','Lumbar flat — exhale on extend'],['Glute bridge hold','3×30s','Isometric — posterior endurance'],['Supine figure-4 stretch','60s/side','Piriformis release']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Hip CARs','8/side','Full hip rotation'],['Lateral band walk','2×10/side','Glute med activation'],['Inchworm to squat','5 reps','Full body mobility']]},
    { name:'Main A — squat (strength)',sub:'Barbell · 22 min',badge:'Squat',color:C.purple,exercises:[['Barbell back squat','6×3, 2 min','80–90kg · Heavy triples — max strength'],['Barbell pause squat','3×4 @ 60kg','2-sec pause — strength off the hole'],['Platform jump squat','3×5','Explosive contrast after heavy loading']]},
    { name:'Main B — hinge (strength)',sub:'Barbell · 20 min',badge:'Hinge',color:C.purple,exercises:[['Barbell deadlift','5×3 @ 85–95kg','Heavy pulls — posterior chain max'],['Barbell good morning','3×8 @ 40kg','Hip hinge with load — spinal erectors'],['Platform calf raise (both legs)','3×20','High reps — running endurance']]},
    { name:'Lower back prehab',sub:'10 min',badge:'Prehab',color:C.blue,exercises:[['Bird-dog','3×10/side, 2s','Extra important after heavy deadlifts'],['Dead bug','3×10/side','Lower back reset'],["Child's pose hold",'2 min','Decompress after heavy loading']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Cossack squat bodyweight','2×8/side','Lateral mobility'],['Hip flexor lunge','60s/side','Open hip flexors'],['Bodyweight squat hold','2×10s','Bottom position mobility']]},
    { name:'Main A — unilateral focus',sub:'Barbell + platform · 22 min',badge:'Unilateral',color:C.purple,exercises:[['Platform Bulgarian split squat','4×8/side, 90s','Primary — loaded with barbell'],['Platform step-up','3×10/side','Knee stability'],['Single-leg squat to platform','3×6/side','Sit back onto platform — pistol progression']]},
    { name:'Main B — posterior chain',sub:'Barbell + 18kg box · 20 min',badge:'Posterior',color:C.purple,exercises:[['Barbell Romanian deadlift','4×10 @ 55kg','Higher reps — hamstring hypertrophy'],['18kg box swing','4×12','Power endurance — hip snap'],['Nordic curl (band-assisted)','3×5','Hamstring eccentric — injury prevention']]},
    { name:'Lower back prehab',sub:'10 min',badge:'Prehab',color:C.blue,exercises:[['Dead bug','3×10/side','Lumbar stability'],['Side-lying clamshell','3×15/side','Glute med — knee health'],['Hip flexor lunge stretch','90s/side','Extended — running prep']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Hip CARs','10/side','Full hip range'],['Glute bridge march','2×10/side','Glute activation'],['Lateral leg swing','10/side','Adductor prep']]},
    { name:'Main A — squat (wave)',sub:'Barbell · 22 min',badge:'Squat',color:C.purple,exercises:[['Barbell back squat','3×5→3×3→3×1','Wave: increase weight each mini-set'],['Pause squat','3×4 @ 65kg','3-sec pause — strength from the hole'],['Jump squat','3×5','Contrast — explosive after heavy']]},
    { name:'Main B — hinge (wave)',sub:'Barbell + 18kg box · 20 min',badge:'Hinge',color:C.purple,exercises:[['Barbell deadlift','3×4→3×2→3×1','Wave load — peak at near-max single'],['18kg box swing','3×15','Power endurance — hip snap'],['Calf raise both legs (platform)','3×20','Ankle resilience']]},
    { name:'Lower back prehab',sub:'10 min',badge:'Prehab',color:C.blue,exercises:[['Bird-dog','3×10/side','Post-heavy-lift priority'],['Dead bug','3×10/side','Lumbar reset'],['Supine knee hugs','10 reps','Decompression after max effort']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Bodyweight squat','2×10','Pattern rehearsal'],['Hip flexor lunge + rotation','6/side','Full hip and thoracic prep'],['Lateral band walk','2×10/side','Glute med']]},
    { name:'Main A — squat (hypertrophy)',sub:'Barbell · 22 min',badge:'Squat',color:C.purple,exercises:[['Barbell back squat','4×10 @ 60kg','High reps — quad hypertrophy'],['Platform Bulgarian split squat','3×10/side','Bodyweight — feel the burn'],['Barbell hack squat','3×8 @ 50kg','Barbell behind legs — quad isolation']]},
    { name:'Main B — hinge (hypertrophy)',sub:'Barbell + 18kg box · 20 min',badge:'Hinge',color:C.purple,exercises:[['Barbell Romanian deadlift','4×12 @ 50kg','High reps — hamstring pump'],['18kg box goblet squat','3×15','High reps — glute and quad burn'],['Single-leg calf raise','4×15/side','Slow negative — max Achilles load']]},
    { name:'Lower back prehab',sub:'10 min',badge:'Prehab',color:C.blue,exercises:[['Dead bug','3×10/side','Lumbar flat — breathe out on extend'],['Glute bridge hold','3×30s','Isometric endurance'],['Hip flexor lunge stretch','90s/side','Extended — post high-rep session']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Hip CARs','10/side','Full rotation — control throughout'],['Cossack squat','2×6/side','Lateral mobility'],['Jump squat practice','5 reps','Prep nervous system for explosive work']]},
    { name:'Main A — Spartan lower',sub:'Barbell + platform · 22 min',badge:'Spartan',color:C.purple,exercises:[['Barbell back squat','4×5 @ 75kg','Strength base for obstacle power'],['Platform jump to step-up','3×6','Jump then step — climbing sim'],['Barbell lunge (walking)','3×8/side @ 40kg','Trail running prep']]},
    { name:'Main B — power hinge',sub:'Barbell + 18kg box · 20 min',badge:'Power',color:C.purple,exercises:[['Barbell deadlift','5×3 @ 85kg','Fast concentric — power intent'],['18kg box swing','4×10','Max hip snap — power endurance'],['Jump to platform','3×5','Plyometric — obstacle power']]},
    { name:'Lower back prehab',sub:'10 min',badge:'Prehab',color:C.blue,exercises:[['Bird-dog','3×10/side','Lumbar stability'],['Dead bug','3×10/side','Deep core reset'],["Child's pose to cobra",'90 sec','Spinal decompression flow']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Bodyweight squat','2×8','Easy movement — deload week'],['Hip CARs','5/side','Joint health focus'],['Glute bridge','2×10','Activation not intensity']]},
    { name:'Main A — squat (deload)',sub:'Barbell · 20 min',badge:'Deload',color:C.purple,exercises:[['Barbell back squat','3×5 @ 60% effort','Light — technique focus'],['Platform step-up','3×8/side','Bodyweight — joint care'],['Bodyweight lunge','3×10/side','Easy — restore pattern']]},
    { name:'Main B — hinge (deload)',sub:'Barbell + 18kg box · 18 min',badge:'Deload',color:C.purple,exercises:[['Barbell Romanian deadlift','3×8 @ 50kg','Light — movement quality'],['18kg box swing','3×10','Comfortable — not max effort'],['Single-leg calf raise','3×12/side','Slow — joint health']]},
    { name:'Lower back prehab',sub:'12 min — extended deload care',badge:'Prehab',color:C.blue,exercises:[['Bird-dog','3×10/side','Slow and controlled'],['Dead bug','3×10/side','Lower back care'],['90/90 hip stretch','90s/side','Full deload recovery'],["Child's pose hold",'2 min','Spinal decompression']]},
  ]},
]

const FULLBODY = [
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Hip CARs','8/side','Full hip range'],['Band pull-aparts','2×15','Scapular activation'],['Bodyweight squat','2×10','Pattern rehearsal']]},
    { name:'Main A — squat',sub:'Barbell · 15 min',badge:'Squat',color:C.purple,exercises:[['Barbell back squat','4×5–6, 2 min','60–80kg · Knees out, brace, depth']]},
    { name:'Main B — push',sub:'Barbell · 15 min',badge:'Push',color:C.purple,exercises:[['Barbell overhead press','4×5–6, 2 min','40–50kg · Ribs down, brace']]},
    { name:'Farm finisher — bucket carry',sub:'Buckets · 9 min',badge:'Finisher',color:C.accent,exercises:[['Two-bucket farmer carry','4×35m, 90s rest','Fill with dirt/pebbles. Flat back, controlled pace — priority on posture after squat/press']]},
    { name:'Core reset',sub:'5 min',badge:'Finish',color:C.blue,exercises:[['Dead bug','2×10/side','Lumbar flat the entire time'],["Child's pose hold",'90 sec','Decompress spine']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Leg swings front/back','10/side','Hamstring and hip flexor prep'],['Band dislocates','2×10','Shoulder prep'],['Glute bridge','2×12','Posterior chain activation']]},
    { name:'Main A — hinge',sub:'Barbell · 15 min',badge:'Hinge',color:C.purple,exercises:[['Barbell Romanian deadlift','4×8, 90s','60–70kg · Bar close, hamstring pull']]},
    { name:'Main B — pull',sub:'Pull-up bar · 15 min',badge:'Pull',color:C.purple,exercises:[['Weighted pull-up','4×5–6, 2 min','Dead hang, 3-sec negative']]},
    { name:'Farm finisher — tyre flip',sub:'Car tyre · 8 min',badge:'Finisher',color:C.accent,exercises:[['Tyre flip','5×6 flips, 90s rest','Hinge and drive through the legs — same pattern as the RDL, not a back lift']]},
    { name:'Core reset',sub:'5 min',badge:'Finish',color:C.blue,exercises:[['Glute bridge hold','2×30s','Isometric — posterior endurance'],['Supine figure-4 stretch','60s/side','Piriformis release']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Hip CARs','8/side','Full hip rotation'],['Arm circles','1 min','Shoulder prep'],['Inchworm to squat','5 reps','Full body mobility']]},
    { name:'Main A — squat (volume)',sub:'Barbell · 15 min',badge:'Squat',color:C.purple,exercises:[['Barbell back squat','5×5, 2 min','65–75kg · Volume focus']]},
    { name:'Main B — push (volume)',sub:'Barbell · 15 min',badge:'Push',color:C.purple,exercises:[['Barbell overhead press','5×4, 2 min','50–55kg · Heavier than session A']]},
    { name:'Farm finisher — log drag',sub:'Fallen log · 9 min',badge:'Finisher',color:C.accent,exercises:[['Log drag or roll','5×20m, 90s rest','Hinge at hips throughout — don\'t round the back after volume squats']]},
    { name:'Core reset',sub:'5 min',badge:'Finish',color:C.blue,exercises:[['Bird-dog','2×10/side','Slow — 3 sec each direction'],['Doorway chest stretch (band)','60s/side','Counterbalance the pressing']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Bodyweight squat','2×10','Pattern rehearsal'],['Band pull-aparts','2×15','Scapular prep'],['Glute bridge march','2×10/side','Pelvic stability']]},
    { name:'Main A — hinge (volume)',sub:'Barbell · 15 min',badge:'Hinge',color:C.purple,exercises:[['Barbell conventional deadlift','4×5 @ 80–90kg','Full pull — max posterior chain']]},
    { name:'Main B — pull (volume)',sub:'Pull-up bar · 15 min',badge:'Pull',color:C.purple,exercises:[['Chin-up (supinated grip)','4×6, 2 min','Palms facing — more bicep involvement']]},
    { name:'Farm finisher — sledgehammer',sub:'Tyre + sledgehammer · 8 min',badge:'Finisher',color:C.accent,exercises:[['Sledgehammer strikes on tyre','3×15 strikes/side, 90s rest','Controlled, full hip rotation — grip already primed from deadlift']]},
    { name:'Core reset',sub:'5 min',badge:'Finish',color:C.blue,exercises:[['Side-lying clamshell','2×15/side','Glute med — knee health'],['Doorway chest stretch','60s/side','Open the chest']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Hip CARs','8/side','Full hip range'],['Wall slide','2×10','Overhead mobility'],['Cossack squat (bodyweight)','2×8/side','Lateral mobility']]},
    { name:'Main A — squat (strength)',sub:'Barbell · 15 min',badge:'Squat',color:C.purple,exercises:[['Barbell back squat','6×3, 2 min','80–90kg · Heavy triples']]},
    { name:'Main B — push (strength)',sub:'Barbell · 15 min',badge:'Push',color:C.purple,exercises:[['Barbell overhead press','6×3, 2 min','55–60kg · Heavy triples']]},
    { name:'Farm finisher — tyre drag',sub:'Tyre + rope · 8 min',badge:'Finisher',color:C.accent,exercises:[['Tyre drag','4×25m, 90s rest','Light-moderate load — legs are already heavy from the squats, keep this controlled']]},
    { name:'Core reset',sub:'5 min',badge:'Finish',color:C.blue,exercises:[['Bird-dog','2×10/side, 2s','Extra important after heavy work'],["Child's pose hold",'2 min','Decompress after heavy loading']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Leg swings','10/side','Hip prep'],['Band dislocates','2×10','Shoulder prep'],['Bodyweight squat hold','2×10s','Bottom position mobility']]},
    { name:'Main A — hinge (strength)',sub:'Barbell · 15 min',badge:'Hinge',color:C.purple,exercises:[['Barbell deadlift','5×3 @ 85–95kg','Heavy pulls — posterior chain max']]},
    { name:'Main B — pull (strength)',sub:'Pull-up bar · 15 min',badge:'Pull',color:C.purple,exercises:[['Weighted pull-up','5×3–4, 2 min','Add maximum weight possible']]},
    { name:'Farm finisher — log carry',sub:'Fallen log · 8 min',badge:'Finisher',color:C.accent,exercises:[['Log carry (shoulder or arms)','4×20m, 90s rest','Brace core — grip and back already worked hard today, keep this short']]},
    { name:'Core reset',sub:'5 min',badge:'Finish',color:C.blue,exercises:[['Glute bridge hold','2×30s','Isometric endurance'],['Hip flexor lunge stretch','90s/side','Running prep + back release']]},
  ]},
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Hip CARs','8/side','Full hip range'],['Arm swings','1 min','Loosen shoulder capsule'],['Lateral band walk','2×10/side','Glute med activation']]},
    { name:'Main A — unilateral',sub:'Barbell + platform · 15 min',badge:'Unilateral',color:C.purple,exercises:[['Platform Bulgarian split squat','4×8/side, 90s','Loaded — best single-leg strength move']]},
    { name:'Main B — push (hypertrophy)',sub:'Barbell · 15 min',badge:'Push',color:C.purple,exercises:[['Barbell overhead press','4×8, 90s','40–45kg · Higher reps']]},
    { name:'Farm finisher — axe',sub:'5 min',badge:'Bonus',color:C.accent,exercises:[['Axe chopping','2–3 min, fresh grip','Legs are already loaded from split squats — keep this brief. Clear swing radius, stop before fatigue affects form']]},
    { name:'Core reset',sub:'5 min',badge:'Finish',color:C.blue,exercises:[['Dead bug','2×10/side','Every session, no exceptions'],['90/90 hip stretch','90s/side','Running-specific mobility']]},
  ]},
  { blocks: [
    { name:'Breath & activation',sub:'5 min',badge:'Start',color:C.blue,exercises:[['Box breathing','5 cycles','4·4·4·4 — deload week'],['Bodyweight squat','2×8','Easy — deload'],['Glute bridge','2×10','Activation not intensity']]},
    { name:'Main A — squat (deload)',sub:'Barbell · 12 min',badge:'Deload',color:C.purple,exercises:[['Barbell back squat','3×5 @ 60% effort','Light — technique focus']]},
    { name:'Main B — push (deload)',sub:'Barbell · 12 min',badge:'Deload',color:C.purple,exercises:[['Barbell overhead press','3×5 @ 60% effort','Light — technique focus']]},
    { name:'Farm finisher — light carry',sub:'Buckets · 6 min',badge:'Deload',color:C.accent,exercises:[['Two-bucket carry, light load','2×30m, 2 min rest','Technique focus only — deload week, no volume push']]},
    { name:'Extended mobility',sub:'10 min',badge:'Recovery',color:C.green,exercises:[['90/90 hip stretch','2 min/side','Full deload recovery'],["Child's pose",'2 min','Full rest']]},
  ]},
]

const EASY_TUE = [
  { blocks: [{ name:'Easy run — Base phase',sub:'Zone 2 · Tuesday',badge:'Zone 2',color:C.green,exercises:[['Easy run','5 km, ~35 min','6:45–7:15/km. Fully conversational.']]},{ name:'Post-run mobility',sub:'10 min',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','90s/side','Hip priority after running'],['Calf stretch','60s/side','Achilles care']]}]},
  { blocks: [{ name:'Easy run — Build phase',sub:'Zone 2 · Tuesday',badge:'Zone 2',color:C.green,exercises:[['Easy run','6–7 km, ~45 min','6:45–7:15/km. Legs should feel light, not tired.']]},{ name:'Post-run mobility',sub:'10 min',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','90s/side','Every run, no exceptions'],['Calf stretch','60s/side','Achilles care']]}]},
  { blocks: [{ name:'Easy run — Peak phase',sub:'Zone 2 · Tuesday',badge:'Zone 2',color:C.green,exercises:[['Easy run','5–6 km, ~35–40 min','6:45–7:15/km. Keep legs loose, nothing hard.']]},{ name:'Post-run mobility',sub:'10 min',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','90s/side','Hip priority'],['Calf stretch','60s/side','Achilles care']]}]},
]

const QUALITY_THU = [
  { blocks: [{ name:'Tempo intervals — Base phase',sub:'Thursday · speed work',badge:'Tempo',color:C.accent,exercises:[['Warm-up jog','10 min easy','Zone 1'],['6 km easy + 2×1 km tempo','~50 min total','Easy 7:00/km, tempo 5:40–6:00/km, 90s walk recovery']]},{ name:'Post-run mobility',sub:'10 min',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','90s/side','Priority after hard effort'],['Hip flexor lunge','60s/side','Release after tempo pace']]}]},
  { blocks: [{ name:'Tempo run — Build phase',sub:'Thursday · sustained effort',badge:'Tempo',color:C.accent,exercises:[['Tempo session','~60–70 min','3km easy + 6km tempo (5:40–6:00/km) + 3km cool-down']]},{ name:'Post-run mobility',sub:'10 min',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','90s/side','Hip priority after tempo'],['Calf stretch','60s/side','Achilles care']]}]},
  { blocks: [{ name:'Race-pace tune-up — Peak phase',sub:'Thursday · sharpening',badge:'Race pace',color:C.accent,exercises:[['Race-pace session','~35–40 min','2km easy + 2km at marathon pace (6:15–6:35/km) + 2km easy']]},{ name:'Post-run mobility',sub:'10 min',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','90s/side','Hip priority'],['Calf stretch','60s/side','Achilles care']]}]},
]

const EASY_SAT = [
  { blocks: [{ name:'Optional easy run — Base phase',sub:'Saturday · fully optional',badge:'Optional',color:C.teal,exercises:[['Very easy jog or rest','0–4 km','Only if legs feel fresh. Rest is equally valid here.']]}]},
  { blocks: [{ name:'Easy run — Build phase',sub:'Saturday · the 4th run',badge:'Zone 2',color:C.green,exercises:[['Easy run','5 km, ~35 min','6:45–7:15/km. This is your extra frequency session — try not to skip it.']]},{ name:'Post-run mobility',sub:'8 min',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','60s/side','Quick hip reset']]}]},
  { blocks: [{ name:'Shakeout or rest — Peak phase',sub:'Saturday · keep it light',badge:'Optional',color:C.teal,exercises:[['Very easy shakeout or rest','0–4 km','Legs should feel fresh going into Sunday.']]}]},
]

const RUN = [
  { blocks: [{ name:'Easy run — 8 km',sub:'Zone 2 · base week 1',badge:'Zone 2',color:C.green,exercises:[['Warm-up walk/jog','5 min','Ease in gently'],['Easy run 8 km','~50–55 min','Fully conversational — speak full sentences'],['Cool-down walk','3–5 min','Let HR drop naturally']]},{ name:'Post-run mobility',sub:'10 min',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','90s/side','Hip priority after running'],['Quad stretch','60s/side','Anterior chain release'],['Thoracic rotation','10/side','Decompress spine']]}]},
  { blocks: [{ name:'Easy run — 9 km',sub:'Zone 2 · base week 2',badge:'Zone 2',color:C.green,exercises:[['Warm-up walk','5 min','Start slower than you think'],['Easy run 9 km','~55–60 min','Conversational — 1km more than week 1'],['Cool-down walk','5 min','Full cool-down']]},{ name:'Post-run mobility',sub:'10 min',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','90s/side','Always after running'],['Calf stretch against wall','60s/side','Achilles care'],['Supine hamstring band stretch','60s/side','Sciatic nerve release']]}]},
  { blocks: [{ name:'Tempo intervals',sub:'Base week 3 — speed work begins',badge:'Tempo',color:C.accent,exercises:[['Warm-up jog','10 min easy','Zone 1 — very comfortable'],['6 km easy','~38 min','Conversational base'],['2×1 km tempo','Hard — short phrases only','90s walk recovery between'],['Cool-down walk','5 min','Let HR come down fully']]},{ name:'Post-run mobility',sub:'10 min',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','90s/side','Priority after hard effort'],['Hip flexor lunge','60s/side','Release after tempo pace'],['Calf stretch','60s/side','Achilles care after fast running']]}]},
  { blocks: [{ name:'Long run — 10 km (cutback)',sub:'Base week 4 — easy recovery run',badge:'Long run',color:C.green,exercises:[['Warm-up walk','5 min','Ease in — recovery week'],['Long run 10 km','~65–70 min','Slower than usual — true recovery pace'],['Cool-down walk','5–10 min','Extended cool-down']]},{ name:'Post-run mobility',sub:'15 min — extended',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','2 min/side','Extended — long run recovery'],['Supine hamstring stretch','90s/side','Full length release'],['Calf and ankle mobility','2 min','Foot and ankle care']]}]},
  { blocks: [{ name:'Easy run + trail — 10 km',sub:'Base week 5 — add terrain',badge:'Zone 2',color:C.green,exercises:[['Warm-up walk','5 min','Especially important on terrain'],['Trail or hilly run 10 km','~60–70 min','Zone 2 — terrain slows you, that is fine'],['Cool-down walk','5 min','Watch footing when tired']]},{ name:'Post-run mobility',sub:'10 min',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','90s/side','Hips work harder on trails'],['Ankle circles','30s/side','Ankle care after uneven ground'],['Calf stretch','60s/side','Achilles care']]}]},
  { blocks: [{ name:'Long run — 12 km',sub:'Base week 6 — first proper long run',badge:'Long run',color:C.green,exercises:[['Warm-up walk','5 min','Do not skip on long runs'],['Long run 12 km','~75–85 min','Easy — fuel at 6km mark'],['Cool-down walk','5–10 min','Walk more after longer runs']]},{ name:'Post-run mobility',sub:'15 min',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','2 min/side','Longer after longer run'],['Supine hamstring band stretch','90s/side','Full release'],['Glute stretch figure-4','60s/side','Piriformis care']]}]},
  { blocks: [{ name:'Tempo run — 10 km',sub:'Build week 7 — sustained tempo',badge:'Tempo',color:C.accent,exercises:[['Warm-up jog','2 km easy','Full warm-up before tempo'],['Tempo 6 km','Comfortably hard — short phrases','Nose breathing — push but sustainable'],['Cool-down jog','2 km easy','Active recovery to finish']]},{ name:'Post-run mobility',sub:'10 min',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','90s/side','Hip priority after tempo'],['Hip flexor lunge','60s/side','Release after hard pace'],['Calf stretch','60s/side','Achilles care']]}]},
  { blocks: [{ name:'Long run — 14 km',sub:'Build week 8 — serious mileage',badge:'Long run',color:C.green,exercises:[['Warm-up walk','5 min','Non-negotiable on long runs'],['Long run 14 km','~90–100 min','Easy — fuel at 7km, hydrate throughout'],['Cool-down walk','10 min','Extended — respect the distance']]},{ name:'Post-run mobility',sub:'15 min',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','2 min/side','Take your time'],['Supine hamstring stretch','90s/side','Full length'],['Calf and foot care','2 min/side','Use a ball or your hands']]}]},
]

const MOB = [
  { blocks: [
    { name:'Breath & activation',sub:'5 min',badge:'Start',color:C.blue,exercises:[['Crocodile breathing','5 slow breaths','Feel lower back + ribcage expand'],['Supine knee hugs','10 reps','Gentle lumbar decompression'],['Pelvic tilts','10 reps','Reconnect deep core']]},
    { name:'Pilates core sequence',sub:'20 min — no painful flexion',badge:'Pilates',color:C.blue,exercises:[['Dead bug','3×10/side','Exhale on extend — spine imprinted'],['Bird-dog','3×10/side, 2s hold','Imagine a glass of water on your back'],['Glute bridge march','3×10/side','Neutral spine — hips must not drop'],['Side-lying clamshell','3×15/side (band opt.)','Glute med — running knee health'],['Plank hold','3×30–40s',"Hollow body — don't let hips sag"]]},
    { name:'Mobility flow',sub:'25 min — running recovery',badge:'Mobility',color:C.teal,exercises:[['90/90 hip stretch','90s/side','Most important stretch in this program'],['Hip flexor lunge + thoracic rotation','8/side','Open chest on top'],['Thread the needle','10/side','Follow elbow with eyes'],['Supine hamstring band stretch','60s/side','Gentle sciatic nerve floss'],['Calf stretch against wall','60s/side','Post-run Achilles care']]},
    { name:'Lower back care',sub:'10 min',badge:'Recovery',color:C.green,exercises:[["Child's pose",'2 min','Arms extended or alongside body'],['Supine figure-4','60s/side','Piriformis + hip rotator'],['Knee-to-chest hold','60s/side','Gentle lumbar traction']]},
  ]},
  { blocks: [
    { name:'Breath & activation',sub:'5 min',badge:'Start',color:C.blue,exercises:[['Box breathing','5 cycles','4·4·4·4 — calm nervous system'],['Supine pelvic tilts','10 reps','Lumbar awareness'],['Diaphragmatic breathing','2 min','Breathe into belly']]},
    { name:'Pilates — hip focus',sub:'20 min',badge:'Pilates',color:C.blue,exercises:[['Dead bug','3×10/side','Foundation — always first'],['Side-lying leg raise','3×15/side','Hip abductor — glute med'],['Side-lying clamshell with band','3×15/side','Resistance — glute med emphasis'],['Bridge with band abduction','3×12','Bridge + push knees out against band'],['Prone hip extension','3×12/side','Lie face down, lift leg — glute max']]},
    { name:'Mobility — thoracic focus',sub:'25 min',badge:'Mobility',color:C.teal,exercises:[['Cat-cow','10 reps slow','Full spinal articulation'],['Thread the needle','10/side','Thoracic rotation'],['Seated thoracic rotation','10/side','Cross-legged, arm extended'],['90/90 hip stretch','90s/side','Always in this session'],['Doorway chest stretch (band)','60s/side','Open pecs and anterior shoulder']]},
    { name:'Lower back care',sub:'10 min',badge:'Recovery',color:C.green,exercises:[["Child's pose",'2 min','Full decompression'],['Knees-to-chest rock','10 reps','Gentle lumbar massage'],['Supine twist','60s/side','Gentle — do not force']]},
  ]},
  { blocks: [
    { name:'Breath & activation',sub:'5 min',badge:'Start',color:C.blue,exercises:[['4-7-8 breathing','4 cycles','In 4 · hold 7 · out 8'],['Supine knee hugs','10 reps','Lumbar decompression'],['Pelvic tilts','10 reps','Core connection']]},
    { name:'Pilates — anterior core',sub:'20 min',badge:'Pilates',color:C.blue,exercises:[['Dead bug','4×10/side','Foundation — longer set this week'],['Hollow body hold','3×20–30s','Legs + shoulders off floor'],['Plank shoulder tap','3×10/side','Anti-rotation — no swaying'],['Side plank','3×25s/side','Lateral core — hip up throughout']]},
    { name:'Mobility — hip flexor focus',sub:'25 min',badge:'Mobility',color:C.teal,exercises:[['90/90 hip stretch','2 min/side','Extended this week'],['Kneeling hip flexor lunge','90s/side','Deep psoas stretch'],['Pigeon pose (modified)','90s/side','Hip external rotator — deeper than figure-4'],['Supine hamstring stretch','60s/side','Band or towel'],['Calf + ankle circles','60s/side','Running recovery']]},
    { name:'Lower back care',sub:'10 min',badge:'Recovery',color:C.green,exercises:[["Child's pose",'2 min','Arms extended'],['Supine figure-4','60s/side','Piriformis'],['Cat-cow slow','10 reps','Finish with spinal articulation']]},
  ]},
  { blocks: [
    { name:'Breath & activation',sub:'5 min',badge:'Start',color:C.blue,exercises:[['Crocodile breathing','5 breaths','Feel 360° expansion'],['Body scan relaxation','2 min','Lie still — release tension top to toe'],['Pelvic tilts','10 reps','Core activation']]},
    { name:'Pilates — posterior chain',sub:'20 min',badge:'Pilates',color:C.blue,exercises:[['Bird-dog','4×10/side, 2s hold','Foundation — extra volume'],['Single-leg glute bridge','3×12/side','Full hip extension'],['Prone Superman','3×12','Lift arms + legs — erector strength'],['Side-lying hip abduction','3×15/side','Slow controlled — no momentum']]},
    { name:'Mobility — full body flow',sub:'25 min',badge:'Mobility',color:C.teal,exercises:[['Sun salutation flow (modified)','3 rounds','Downward dog → lunge → warrior'],['90/90 hip stretch','90s/side','Always'],['Thread the needle','10/side','Thoracic rotation'],['World greatest stretch','5/side','Lunge + rotation + hip drop'],['Supine twist','60s/side','Spinal rotation']]},
    { name:'Lower back care',sub:'10 min',badge:'Recovery',color:C.green,exercises:[["Child's pose",'2 min','Full decompression'],['Knee-to-chest hold','60s/side','Lumbar traction'],['Legs up the wall','3 min','Passive recovery — great for running legs']]},
  ]},
  { blocks: [
    { name:'Breath & activation',sub:'5 min',badge:'Start',color:C.blue,exercises:[['Box breathing','5 cycles','Nervous system reset'],['Supine knee hugs','10 reps','Lumbar care'],['Pelvic tilts','10 reps','Core connection']]},
    { name:'Pilates — balance + stability',sub:'20 min',badge:'Pilates',color:C.blue,exercises:[['Dead bug','3×10/side','Foundation'],['Single-leg balance + reach','3×10/side','Stand on one leg, reach forward'],['Side plank with clamshell','3×10/side','Hold side plank — open top knee'],['Plank with knee tuck','3×8/side','Core + hip flexor in plank']]},
    { name:'Mobility — adductor + groin',sub:'25 min',badge:'Mobility',color:C.teal,exercises:[['Cossack squat hold','60s/side','Deep adductor stretch'],['Frog stretch','2 min','Knees wide, sink hips — inner groin'],['90/90 hip stretch','90s/side','Always'],['Standing adductor stretch','60s/side','Feet wide, shift side to side'],['Supine butterfly stretch','2 min','Soles together — inner thigh']]},
    { name:'Lower back care',sub:'10 min',badge:'Recovery',color:C.green,exercises:[["Child's pose",'2 min','Full decompression'],['Supine figure-4','60s/side','Piriformis'],['Diaphragmatic breathing','3 min','End in stillness']]},
  ]},
  { blocks: [
    { name:'Breath & activation',sub:'5 min',badge:'Start',color:C.blue,exercises:[['4-7-8 breathing','4 cycles','Deep parasympathetic'],['Supine knee hugs','10 reps','Decompress lumbar'],['Cat-cow','8 reps','Spinal mobility primer']]},
    { name:'Pilates — endurance',sub:'20 min',badge:'Pilates',color:C.blue,exercises:[['Dead bug','3×12/side','Longer sets — endurance'],['Bird-dog','3×12/side','Slow throughout'],['Plank hold','4×40s','Longer holds — core endurance'],['Side plank','3×30s/side','Hip up throughout']]},
    { name:'Mobility — full lower body',sub:'25 min',badge:'Mobility',color:C.teal,exercises:[['90/90 hip stretch','2 min/side','Extended — long week recovery'],['Hip flexor lunge + rotation','8/side','Full range'],['Hamstring band stretch','90s/side','Deep — hold end range'],['Calf stretch on wall','60s/side','Achilles care'],['Ankle circles','30s/side','Foot and ankle mobility']]},
    { name:'Lower back care',sub:'10 min',badge:'Recovery',color:C.green,exercises:[["Child's pose",'3 min','Extended — deep rest'],['Supine figure-4','60s/side','Full release'],['Legs up wall','3 min','Passive recovery']]},
  ]},
  { blocks: [
    { name:'Breath & activation',sub:'5 min',badge:'Start',color:C.blue,exercises:[['Crocodile breathing','5 breaths','Lower back expansion'],['Supine knee hugs','10 reps','Lumbar care'],['Pelvic tilts','10 reps','Core activation']]},
    { name:'Pilates — full sequence',sub:'20 min',badge:'Pilates',color:C.blue,exercises:[['Dead bug','3×10/side','Foundation'],['Bird-dog','3×10/side','Pelvis level'],['Glute bridge march','3×10/side','Neutral spine'],['Side-lying clamshell','3×15/side','Glute med'],['Plank + side plank','2×30s each side','Full core sequence']]},
    { name:'Mobility — restorative flow',sub:'25 min',badge:'Mobility',color:C.teal,exercises:[['90/90 hip stretch','90s/side','Non-negotiable'],['Pigeon pose (modified)','90s/side','Deep hip external rotation'],['Thread the needle','10/side','Thoracic'],['Supine hamstring stretch','60s/side','Gentle'],['Supine twist','60s/side','Spinal rotation']]},
    { name:'Lower back care',sub:'10 min',badge:'Recovery',color:C.green,exercises:[["Child's pose",'2 min','Full decompression'],['Knee-to-chest hold','90s/side','Extended traction'],['Legs up wall','3 min','Passive recovery']]},
  ]},
  { blocks: [
    { name:'Breath & activation',sub:'5 min',badge:'Start',color:C.blue,exercises:[['Box breathing','5 cycles','4·4·4·4 — deload week'],['Supine knee hugs','10 reps','Lumbar care'],['Gentle cat-cow','8 reps','Easy spinal mobility']]},
    { name:'Pilates — deload week',sub:'20 min — lighter',badge:'Pilates',color:C.blue,exercises:[['Dead bug','2×8/side','Lighter volume'],['Bird-dog','2×8/side','Quality over quantity'],['Glute bridge hold','2×30s','Isometric only'],['Side-lying clamshell','2×12/side','Easy band or bodyweight']]},
    { name:'Mobility — restorative',sub:'25 min — hold everything longer',badge:'Mobility',color:C.teal,exercises:[['90/90 hip stretch','2 min/side','Full deload recovery'],['Legs up the wall','5 min','Passive — let gravity work'],['Supine twist','90s/side','Gentle — do not force'],['Thread the needle','8/side','Thoracic care']]},
    { name:'Lower back care',sub:'10 min',badge:'Recovery',color:C.green,exercises:[["Child's pose",'3 min','Full rest'],['Knee-to-chest hold','90s/side','Extended traction'],['Diaphragmatic breathing','3 min','End in full stillness']]},
  ]},
]


export const DAYS = [
  { title:'Full-body strength', meta:'50 min · Barbell, pull-up bar, bands, farm implements', tag:'strength', icon:'ti-barbell', color:C.purple, sessions:FULLBODY },
  { title:'Easy run', meta:'Phase-based easy pace', tag:'run-easy', icon:'ti-run', color:C.green, sessions:EASY_TUE },
  { title:'Hybrid conditioning', meta:'55 min · Barbell, 18kg box, pull-up bar, farm implements', tag:'spartan', icon:'ti-shield', color:C.accent, sessions:SPARTAN },
  { title:'Quality run', meta:'Phase-based tempo/race-pace', tag:'run-quality', icon:'ti-run', color:C.green, sessions:QUALITY_THU },
  { title:'Mobility & pilates', meta:'60 min · Yoga mat + bands — active recovery', tag:'mobility', icon:'ti-heart', color:C.blue, sessions:MOB },
  { title:'Easy run (optional)', meta:'Phase-based, skippable in Base phase', tag:'run-easy2', icon:'ti-run', color:C.green, sessions:EASY_SAT },
  { title:'Long run', meta:"Sunday — this week's long run, see below", tag:'run-long', icon:'ti-run', color:C.green, sessions:null },
]

export const RUN_WEEKS = [
  { w:1, p:'Base', t:'Easy run', km:8, d:'Zone 2, 6:45–7:15/km. Conversational throughout. ~55 min.' },
  { w:2, p:'Base', t:'Easy run', km:9, d:'Same easy effort, 6:45–7:15/km. ~60–65 min.' },
  { w:3, p:'Base', t:'Tempo intervals', km:9, d:'6km easy (7:00/km) + 2×1km tempo (5:40–6:00/km) + 90s walk recovery. ~55–60 min.' },
  { w:4, p:'Base', t:'Long run ↓ cutback', km:8, d:'Cutback week. Easy, 6:45–7:15/km. ~55 min.' },
  { w:5, p:'Base', t:'Easy + trail', km:10, d:'Zone 2, hilly terrain — pace will drift slower, that\'s fine. ~70–75 min.' },
  { w:6, p:'Base', t:'Long run', km:12, d:'First double-digit. Easy 7:00–7:15/km. ~85 min. Fuel as on race day.' },
  { w:7, p:'Base', t:'Tempo run', km:10, d:'2km easy + 6km tempo (5:40–6:00/km) + 2km cool-down. ~60 min.' },
  { w:8, p:'Base', t:'Long run ↓ cutback', km:11, d:'Cutback week. Easy 7:00/km. ~75 min.' },
  { w:9, p:'Base', t:'Interval session', km:10, d:'5×1km hard (5:10–5:30/km), 90s walk recovery. ~55–60 min.' },
  { w:10, p:'Base', t:'Long run', km:14, d:'Easy 7:00–7:15/km. ~1h40. Hilly terrain encouraged.' },
  { w:11, p:'Base', t:'Tempo + hills', km:11, d:'6km tempo (5:40–6:00/km) + 3×60s hill repeats hard. ~65–70 min.' },
  { w:12, p:'Base', t:'Long run ↓ cutback', km:12, d:'End of base phase. Easy 7:00–7:15/km. ~1h25.' },
  { w:13, p:'Build', t:'Long run', km:16, d:'First step into marathon mileage. Easy 7:00–7:15/km. ~1h55.' },
  { w:14, p:'Build', t:'Tempo run', km:12, d:'3km easy + 6km tempo (5:40–6:00/km) + 3km cool-down. ~70 min.' },
  { w:15, p:'Build', t:'Long run', km:18, d:'Easy 7:00–7:15/km, ~2h10. Practice race-day fuelling.' },
  { w:16, p:'Build', t:'Long run ↓ cutback', km:14, d:'Cutback week. Easy 7:00/km. ~1h40.' },
  { w:17, p:'Build', t:'Interval session', km:12, d:'5×1km hard (5:10–5:30/km), 90s walk recovery. ~65–70 min.' },
  { w:18, p:'Build', t:'Long run', km:20, d:'First 20km. Even, easy pace throughout. ~2h25.' },
  { w:19, p:'Build', t:'Tempo + hills', km:13, d:'6km tempo (5:40–6:00/km) + 3×90s hill repeats hard. ~75 min.' },
  { w:20, p:'Build', t:'Long run ↓ cutback', km:15, d:'Cutback week. Easy 7:00/km. ~1h45.' },
  { w:21, p:'Build', t:'Long run', km:22, d:'Easy 7:00–7:15/km, ~2h40. Practice full nutrition/hydration strategy.' },
  { w:22, p:'Build', t:'Interval session', km:13, d:'6×1km hard (5:10–5:30/km), 90s walk recovery. ~70–75 min.' },
  { w:23, p:'Build', t:'Long run', km:24, d:'Easy 7:00–7:15/km, ~2h55. This is about time on feet, not pace.' },
  { w:24, p:'Build', t:'Long run ↓ cutback', km:16, d:'Cutback week. Easy 7:00/km. ~1h55.' },
  { w:25, p:'Build', t:'Long run', km:26, d:'Longest run so far. Easy, conservative 7:00–7:15/km, ~3h10.' },
  { w:26, p:'Build', t:'Tempo run', km:14, d:'End of build phase. 4km easy + 8km tempo (5:40–6:00/km) + 2km cool-down. ~85 min.' },
  { w:27, p:'Peak', t:'Long run', km:27, d:'Easy 7:00–7:15/km, ~3h15. Walk any hills without guilt.' },
  { w:28, p:'Peak', t:'Tempo + hills', km:14, d:'6km tempo + 3×90s hill repeats — race-specific power. ~85 min.' },
  { w:29, p:'Peak', t:'Longest long run', km:29, d:'Peak week. Very easy 7:00–7:15/km, ~3h30. Biggest run you\'ll do.' },
  { w:30, p:'Peak', t:'Long run ↓ cutback', km:16, d:'Cutback week. Easy 7:00/km. ~1h55.' },
  { w:31, p:'Peak', t:'Race simulation', km:19, d:'Full race-day kit, fuelling, and marathon-pace practice (6:15–6:35/km) for last 5km.' },
  { w:32, p:'Peak', t:'Taper begins', km:16, d:'Volume drops. Easy 7:00/km. Legs start to freshen.' },
  { w:33, p:'Peak', t:'Taper', km:13, d:'Mostly easy 7:00/km, with 3km at marathon pace (6:15–6:35/km) mixed in.' },
  { w:34, p:'Peak', t:'Taper', km:10, d:'Easy 7:00–7:15/km. Legs should feel noticeably fresher.' },
  { w:35, p:'Peak', t:'Shakeout run', km:8, d:'Easy, short, relaxed pace. Confidence, not fitness, is the goal now.' },
  { w:36, p:'Peak', t:'Race week', km:5, d:'Short easy jog mid-week at 7:00/km. Rest. Race day: 6:15–6:35/km target.' },
]

export const EXERCISES = [
  { n:'Barbell back squat', c:'strength', t:['legs','quad','barbell'], d:'Primary lower body lift. Builds quad and glute power for hill running and obstacle clearance.', dt:'Loads with your kit: 60kg, 70kg, 80kg. Use bumper plates — safe to bail. Knees out, brace, full depth.' },
  { n:'Barbell Romanian deadlift', c:'strength', t:['hamstrings','hinge','running'], d:'Hip-hinge essential. Builds hamstring length and posterior chain strength — the engine of uphill Spartan running.', dt:'50–70kg working range. Bar stays close to legs. Proud chest. Feel the hamstring pull at the bottom.' },
  { n:'Barbell overhead press', c:'strength', t:['shoulders','press','obstacle'], d:'Primary push. Shoulder strength for obstacle wall clearance and loaded carries.', dt:'Start 40kg, build toward 60kg over 16 weeks. Strict press — no leg drive in base phase.' },
  { n:'Barbell hang power clean', c:'strength', t:['power','full body','Spartan'], d:'Most Spartan-relevant barbell lift. Explosive triple extension — same pattern used scrambling over walls.', dt:'40–50kg. From mid-thigh. Ankle, knee, hip extension in sequence. Catch in quarter squat. 3 reps per set.' },
  { n:'Weighted pull-up', c:'strength', t:['back','grip','obstacle'], d:'Non-negotiable for Spartan athletes. Race obstacles require pulling bodyweight repeatedly.', dt:'4 sets × 5–6 reps. Dead hang start, 3-sec negative. Too hard: band loop. Too easy: DB between feet.' },
  { n:'Towel pull-up (rope climb sim)', c:'spartan', t:['grip','rope climb','lat'], d:'Drape a towel over the pull-up bar, grip both ends. Best rope climb simulator without a rope.', dt:'3 sets × 4–6 reps. Slow negative — grip is built on the way down. Progress: thicker towel.' },
  { n:'18kg box zercher carry', c:'spartan', t:['bucket brigade','carry','core'], d:'Cradle the box in your elbows and walk. Most accurate bucket brigade simulation at home.', dt:'40–60 sec or laps. Chest tall, do not lean back. Awkward load mimics the Spartan bucket exactly.' },
  { n:'18kg box swing', c:'spartan', t:['posterior chain','conditioning','KB sub'], d:'Kettlebell swing using the box handles. 18kg is a solid conditioning weight.', dt:'3 × 15 reps. Hip snap drives the swing — arms are hooks. Do not squat the swing.' },
  { n:'Burpee to broad jump', c:'spartan', t:['Spartan penalty','conditioning','power'], d:'Spartan penalty is 30 burpees per failed obstacle. Train them to standard. Chest AND hips touch the floor.', dt:'Practice Spartan standard: feet together, chest and hips to floor simultaneously, jump with feet together.' },
  { n:'Platform Bulgarian split squat', c:'strength', t:['single leg','quad','running'], d:'Rear foot on platform. Best single-leg strength exercise for runners and Spartan athletes.', dt:'3 × 8–10/side. Front knee tracks over second toe. Load with DBs or barbell in front rack.' },
  { n:'Dead bug', c:'pilates', t:['core','lumbar stability','lower back'], d:'Pilates staple for lumbar stability. Trains deep core without spinal flexion — ideal for lower back pain.', dt:'Lower back must stay imprinted the entire movement. Exhale as you extend. Do this every single session.' },
  { n:'Bird-dog', c:'pilates', t:['core','balance','lower back'], d:'Trains multifidus and transverse abdominis — the deep lumbar stabilisers. Transfers directly to running posture.', dt:'3 × 10/side. Hold 2 sec at extension. Pelvis must not rotate. Slow only.' },
  { n:'90/90 hip stretch', c:'mobility', t:['hip flexors','rotation','running'], d:'Most important stretch in this program. Addresses hip internal and external rotation — root of most runner lower back tightness.', dt:'90 sec per side, 2–3 rounds. Both legs at 90°. Stay tall first. Non-negotiable after every run.' },
  { n:'Jefferson curl', c:'unconventional', t:['spine mobility','hamstrings','resilience'], d:'Controlled weighted spinal flexion used by gymnasts and physios to build spinal resilience.', dt:'Barbell, very light (20kg max). Roll down vertebra by vertebra. Not for flare-up days.' },
  { n:'Cossack squat', c:'unconventional', t:['hip mobility','adductors','obstacle'], d:'Deep lateral squat. Builds hip mobility for wall climbing and adductor strength neglected in most programs.', dt:'3 × 8/side. Use a band for counterbalance. Progress: hold 18kg box at chest.' },
  { n:'Zone 2 easy run', c:'running', t:['aerobic base','endurance','fat burning'], d:'Conversational pace. Builds the aerobic engine that powers a 21km Spartan. Most athletes run this too fast.', dt:'Speak full sentences without pausing for breath. HR 60–70% max. If in doubt, slow down.' },
  { n:'Hill repeats', c:'running', t:['Spartan hills','power','running strength'], d:'Spartan courses are hilly. Hill repeats build specific leg power — the most race-specific run session.', dt:'8 × 60–90 sec uphill at hard effort, walk down recovery. Start with 5 in base phase, build to 10.' },
  { n:'Single-leg calf raise (platform)', c:'strength', t:['calf','ankle','running'], d:'Stand on the platform edge for full range. Best evidence-based exercise for Achilles and ankle resilience.', dt:'3 × 15–20/side, 3-sec lowering. Start bodyweight. Progress holding a DB. Twice a week minimum.' },
]
