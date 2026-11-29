export const PHASES = [
  { name: 'Marathon base', weeks: 'Weeks 1-7' },
  { name: 'Marathon build and peak', weeks: 'Weeks 8-18' },
  { name: 'Marathon taper', weeks: 'Weeks 19-21' },
  { name: 'Recovery', weeks: 'Weeks 22-23' },
  { name: 'Ultra build and peak', weeks: 'Weeks 24-39' },
  { name: 'Ultra taper and race', weeks: 'Weeks 40-43' },
]

const C = {
  teal: { bg: 'var(--teal-bg)', text: 'var(--teal-text)' },
  purple: { bg: 'var(--purple-bg)', text: 'var(--purple-text)' },
  accent: { bg: 'var(--accent-bg)', text: 'var(--accent-text)' },
  blue: { bg: 'var(--blue-bg)', text: 'var(--blue-text)' },
  green: { bg: 'var(--green-bg)', text: 'var(--green-text)' },
}

// SPARTAN (hybrid conditioning) · periodized by phase. Explosive/impact work drops out in Peak
// to protect legs for the big weekend long runs; race-specific movement patterns stay.
const SPARTAN_BASE = [
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Jumping jacks + arm swings','2 min','Raise core temp'],['Slow burpee to Spartan standard','5 reps','Chest + hips touch floor, feet together jump']]},
    { name:'Explosive primer · hay bale',sub:'Square bales · 8 min',badge:'Explosive',color:C.accent,exercises:[['Jump over hay bale','5×5 jumps, 90s rest','Fresh legs only. Check firm landing ground first']]},
    { name:'Strength primer',sub:'8 min',badge:'Primer',color:C.purple,exercises:[['Barbell hang power clean','3×3, 90s','40–50kg · Triple extension']]},
    { name:'Spartan circuit · 3 rounds',sub:'26 min · 90s rest between rounds',badge:'Spartan',color:C.accent,exercises:[['Towel pull-up (rope sim)','5 reps','Full pull, 3-sec negative'],['Tyre flip','6 flips','Hinge and drive · race-specific power'],['Burpee to broad jump','8 reps','Chest + hips floor, jump forward'],['18kg box zercher carry','40 sec','Cradle in elbows · bucket brigade']]},
    { name:'Cool-down',sub:'8 min',badge:'Recovery',color:C.teal,exercises:[['90/90 hip stretch','90s/side','Priority after conditioning'],['Box breathing','3 min','4·4·4·4']]},
  ]},
]

const SPARTAN_BUILD = [
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['High knees','1 min','Hip flexor activation'],['Burpee practice','5 reps slow','Rehearse Spartan standard']]},
    { name:'Explosive primer (reduced)',sub:'Square bales · 5 min',badge:'Explosive',color:C.accent,exercises:[['Jump over hay bale','3×4 jumps, 90s rest','Fewer reps than Base phase · legs need to be fresh for the weekend long run']]},
    { name:'Spartan circuit · 2 rounds',sub:'18 min · 90s rest between rounds',badge:'Spartan',color:C.accent,exercises:[['Towel pull-up','4 reps','Full pull'],['Tyre flip','4 flips','Race-specific power, reduced volume'],['18kg box carry','30 sec','One handle each side']]},
    { name:'Cool-down',sub:'8 min',badge:'Recovery',color:C.teal,exercises:[['90/90 hip stretch','90s/side','Hip decompression'],['Diaphragmatic breathing','3 min','Parasympathetic recovery']]},
  ]},
]

const SPARTAN_PEAK = [
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Light jog in place','2 min','Easy'],['Dynamic leg swings','8/side','Loosen without loading']]},
    { name:'Movement maintenance',sub:'10 min',badge:'Maintain',color:C.purple,exercises:[['Towel pull-up','2×4','Light · keep the pattern'],['Bodyweight squat','2×10','Technique only']]},
    { name:'Strides',sub:'6 min',badge:'Sharpen',color:C.accent,exercises:[['4×100m strides','goal race pace effort','Short, fast, controlled · primes the legs without fatigue. No jumps, no heavy carries this close to race day']]},
    { name:'Cool-down',sub:'10 min',badge:'Recovery',color:C.teal,exercises:[['90/90 hip stretch','90s/side','Always after conditioning'],['Diaphragmatic breathing','4 min','Full recovery · protect the weekend long run']]},
  ]},
]


// FULLBODY · periodized by phase, not week-rotation. Volume tapers as running load climbs.
const FULLBODY_BASE = [
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Hip CARs','8/side','Full hip range'],['Band pull-aparts','2×15','Scapular activation'],['Bodyweight squat','2×10','Pattern rehearsal']]},
    { name:'Main A · squat',sub:'Barbell · 12 min',badge:'Squat',color:C.purple,exercises:[['Barbell back squat','4×5–6, 2 min','60–80kg · Knees out, brace, depth']]},
    { name:'Main B · hinge',sub:'Barbell · 12 min',badge:'Hinge',color:C.purple,exercises:[['Barbell Romanian deadlift','3×8, 90s','60–70kg · Bar close, hamstring pull']]},
    { name:'Main C · push',sub:'Barbell · 10 min',badge:'Push',color:C.purple,exercises:[['Barbell overhead press','3×6–8, 90s','40–50kg · Ribs down, brace']]},
    { name:'Main D · pull',sub:'Pull-up bar · 10 min',badge:'Pull',color:C.purple,exercises:[['Weighted pull-up','3×5–6, 90s','Dead hang, 3-sec negative']]},
    { name:'Farm finisher',sub:'Buckets or tyre · 8 min',badge:'Finisher',color:C.accent,exercises:[['Two-bucket carry or tyre flip','4×35m or 5×6 flips','Flat back, controlled pace · Base phase has recovery capacity for this']]},
    { name:'Core reset',sub:'5 min',badge:'Finish',color:C.blue,exercises:[['Dead bug','2×10/side','Lumbar flat throughout'],["Child's pose hold",'90 sec','Decompress spine']]},
  ]},
]

const FULLBODY_BUILD = [
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Hip CARs','8/side','Full hip range'],['Band pull-aparts','2×12','Scapular activation']]},
    { name:'Main A · squat',sub:'Barbell · 12 min',badge:'Squat',color:C.purple,exercises:[['Barbell back squat','3×5, 2 min','65–75kg · Maintain load, running volume is climbing']]},
    { name:'Main B · push/pull superset',sub:'Barbell + bar · 12 min',badge:'Upper',color:C.purple,exercises:[['Overhead press','3×6, 90s','40–45kg'],['Pull-up','3×5, 90s','Dead hang']]},
    { name:'Farm finisher (short)',sub:'Buckets or tyre · 6 min',badge:'Finisher',color:C.accent,exercises:[['Two-bucket carry or tyre flip','3×30m or 4×5 flips','Shorter than Base phase · legs need to be fresh for Thursday and Saturday running']]},
    { name:'Core reset',sub:'5 min',badge:'Finish',color:C.blue,exercises:[['Dead bug','2×10/side','Every session, non-negotiable'],['90/90 hip stretch','60s/side','Running-specific mobility']]},
  ]},
]

const FULLBODY_PEAK = [
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Hip CARs','6/side','Full hip range'],['Bodyweight squat','2×8','Easy pattern rehearsal']]},
    { name:'Maintenance · squat',sub:'Barbell · 10 min',badge:'Maintain',color:C.purple,exercises:[['Barbell back squat','2×5, 60–65% effort','Technique and neuromuscular upkeep only · not building strength now']]},
    { name:'Maintenance · pull',sub:'Pull-up bar · 8 min',badge:'Maintain',color:C.purple,exercises:[['Pull-up (bodyweight)','2×6, 90s','Light · keep the pattern, no fatigue carried into running']]},
    { name:'Core',sub:'6 min',badge:'Finish',color:C.blue,exercises:[['Dead bug','2×10/side','Lumbar support for the big weekend long runs'],['Bird-dog','2×8/side, 2s','Controlled and slow']]},
  ]},
]


const FULLBODY_RECOVERY = [
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Hip CARs','6/side','Gentle, full range'],['Band pull-aparts','2×12','Posture reset']]},
    { name:'Light strength',sub:'Bodyweight · 15 min',badge:'Recovery',color:C.purple,exercises:[['Bodyweight squat','2×12','Easy · no load this week'],['Push-up','2×10','Full range, easy effort'],['Pull-up (bodyweight or band-assisted)','2×5','Light · keep the pattern']]},
    { name:'Core reset',sub:'5 min',badge:'Finish',color:C.blue,exercises:[['Dead bug','2×10/side','Lumbar flat throughout'],["Child's pose hold",'90 sec','Decompress spine']]},
  ]},
]

// Ultra block: one heavy lift a week keeps muscle on while mileage climbs, plus carries and grip for the obstacles
const FULLBODY_ULTRA = [
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['Hip CARs','8/side','Full hip range'],['Band pull-aparts','2×15','Scapular activation'],['Bodyweight squat','2×10','Pattern rehearsal']]},
    { name:'Main A · heavy lift',sub:'Barbell · 15 min',badge:'Strength',color:C.purple,exercises:[['Barbell back squat or deadlift (alternate weeks)','4×5, 2 min','75–85% effort · the one heavy lift of the week, keeps muscle on through the mileage']]},
    { name:'Main B · pull',sub:'Pull-up bar · 10 min',badge:'Pull',color:C.purple,exercises:[['Weighted pull-up','3×5, 90s','Obstacle strength · dead hang, 3-sec negative']]},
    { name:'Carries and grip',sub:'Box + bar · 10 min',badge:'Grip',color:C.accent,exercises:[['18kg box zercher carry','4×60 sec','Chest tall · bucket carry practice'],['Dead hang','3×30–45 sec','Grip endurance for ropes and monkey bars']]},
    { name:'Core and ankles',sub:'6 min',badge:'Finish',color:C.blue,exercises:[['Dead bug','2×10/side','Lumbar flat throughout'],['Single-leg calf raise','3×15/side','Slow lowering · Achilles resilience for long days']]},
  ]},
]

const SPARTAN_RECOVERY = [
  { blocks: [
    { name:'Easy movement',sub:'30 min',badge:'Recovery',color:C.teal,exercises:[['Easy walk, bike or rower','30 min','Conversational · blood flow only, not training']]},
    { name:'Light grip work',sub:'5 min',badge:'Grip',color:C.purple,exercises:[['Dead hang','3×20 sec','Relaxed · no hard pulling this week']]},
    { name:'Cool-down',sub:'8 min',badge:'Recovery',color:C.teal,exercises:[['90/90 hip stretch','90s/side','Hip decompression'],['Diaphragmatic breathing','3 min','Full recovery']]},
  ]},
]

const SPARTAN_ULTRA = [
  { blocks: [
    { name:'Warm-up',sub:'5 min',badge:'Warm-up',color:C.teal,exercises:[['High knees','1 min','Hip flexor activation'],['Burpee practice','5 reps slow','Rehearse Spartan standard']]},
    { name:'Obstacle circuit · 3 rounds',sub:'25 min · 90s rest between rounds',badge:'Spartan',color:C.accent,exercises:[['Towel pull-up','5 reps','Rope climb pattern · slow negative'],['18kg box zercher carry','60 sec','Bucket brigade · chest tall'],['Platform step-up with box at chest','10/side','Hill climbing legs'],['Burpee','8 reps','Spartan standard · penalty practice'],['Bear crawl','20 m','Crawl under wire pattern']]},
    { name:'Cool-down',sub:'8 min',badge:'Recovery',color:C.teal,exercises:[['90/90 hip stretch','90s/side','Hip priority'],['Box breathing','3 min','4·4·4·4']]},
  ]},
]

const EASY_TUE = [
  { blocks: [{ name:'Easy run · Base phase',sub:'Zone 2 · Tuesday',badge:'Zone 2',color:C.green,exercises:[['Easy run','5 km, ~35 min','6:30–6:45/km. Fully conversational.']]},{ name:'Post-run mobility',sub:'10 min',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','90s/side','Hip priority after running'],['Calf stretch','60s/side','Achilles care']]}]},
  { blocks: [{ name:'Easy run · Build phase',sub:'Zone 2 · Tuesday',badge:'Zone 2',color:C.green,exercises:[['Easy run','6–7 km, ~45 min','6:30–6:45/km. Legs should feel light, not tired.']]},{ name:'Post-run mobility',sub:'10 min',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','90s/side','Every run, no exceptions'],['Calf stretch','60s/side','Achilles care']]}]},
  { blocks: [{ name:'Easy run · Peak phase',sub:'Zone 2 · Tuesday',badge:'Zone 2',color:C.green,exercises:[['Easy run','5–6 km, ~35–40 min','6:30–6:45/km. Keep legs loose, nothing hard.']]},{ name:'Post-run mobility',sub:'10 min',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','90s/side','Hip priority'],['Calf stretch','60s/side','Achilles care']]}]},
  { blocks: [{ name:'Easy movement · Recovery weeks',sub:'Tuesday · optional',badge:'Recovery',color:C.teal,exercises:[['Walk or very easy jog','20–30 min','Fully optional. Stop if anything niggles.']]}]},
  { blocks: [{ name:'Easy run · Ultra build',sub:'Zone 2 · Tuesday',badge:'Zone 2',color:C.green,exercises:[['Easy run','6–8 km, ~45–55 min','6:35–6:50/km, fully conversational. Pressed for time? 30 min easy on the rower or bike counts instead.']]},{ name:'Post-run mobility',sub:'10 min',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','90s/side','Hip priority after running'],['Calf stretch','60s/side','Achilles care']]}]},
  { blocks: [{ name:'Easy run · Ultra taper',sub:'Zone 2 · Tuesday',badge:'Zone 2',color:C.green,exercises:[['Easy run','4–5 km, ~30 min','Relaxed. Legs should feel light.']]},{ name:'Post-run mobility',sub:'10 min',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','90s/side','Hip priority'],['Calf stretch','60s/side','Achilles care']]}]},
]

const QUALITY_THU = [
  { blocks: [{ name:'Tempo intervals · Base phase',sub:'Thursday · speed work',badge:'Tempo',color:C.accent,exercises:[['Warm-up jog','10 min easy','Zone 1'],['6 km easy + 2×1 km tempo','~50 min total','Easy 6:35/km, tempo 5:35–5:50/km, 90s walk recovery']]},{ name:'Post-run mobility',sub:'10 min',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','90s/side','Priority after hard effort'],['Hip flexor lunge','60s/side','Release after tempo pace']]}]},
  { blocks: [{ name:'Tempo run · Build phase',sub:'Thursday · sustained effort',badge:'Tempo',color:C.accent,exercises:[['Tempo session','~60–70 min','3km easy + 6km tempo (5:35–5:50/km) + 3km cool-down']]},{ name:'Post-run mobility',sub:'10 min',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','90s/side','Hip priority after tempo'],['Calf stretch','60s/side','Achilles care']]}]},
  { blocks: [{ name:'Race-pace tune-up · Peak phase',sub:'Thursday · sharpening',badge:'Race pace',color:C.accent,exercises:[['Race-pace session','~35–40 min','2km easy + 2km at marathon pace (6:10–6:20/km) + 2km easy']]},{ name:'Post-run mobility',sub:'10 min',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','90s/side','Hip priority'],['Calf stretch','60s/side','Achilles care']]}]},
  { blocks: [{ name:'Recovery · no quality this week',sub:'Thursday · optional',badge:'Recovery',color:C.teal,exercises:[['Easy jog or rest','0–5 km','Only if the legs feel fresh. No hard efforts yet.']]}]},
  { blocks: [{ name:'Hill session · Ultra build',sub:'Thursday · climbing strength',badge:'Hills',color:C.accent,exercises:[['Warm-up jog','10 min easy','Zone 1'],['Hill repeats','6–8 × 90 sec uphill','Hard but controlled. Walk or jog down to recover. Short on time? Do 4–5.'],['Cool-down jog','10 min easy','Active recovery']]},{ name:'Post-run mobility',sub:'10 min',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','90s/side','Hip priority after hard effort'],['Calf stretch','60s/side','Achilles care after climbing']]}]},
  { blocks: [{ name:'Easy run + strides · Ultra taper',sub:'Thursday · stay sharp',badge:'Sharpen',color:C.accent,exercises:[['Easy run','5 km, ~35 min','6:35–6:50/km. Relaxed.'],['Strides','4×20 sec','Quick and smooth, full recovery between']]},{ name:'Post-run mobility',sub:'10 min',badge:'Recovery',color:C.blue,exercises:[['90/90 hip stretch','90s/side','Hip priority'],['Calf stretch','60s/side','Achilles care']]}]},
]

const MOB = [
  { blocks: [
    { name:'Breath & activation',sub:'5 min',badge:'Start',color:C.blue,exercises:[['Crocodile breathing','5 slow breaths','Feel lower back + ribcage expand'],['Supine knee hugs','10 reps','Gentle lumbar decompression'],['Pelvic tilts','10 reps','Reconnect deep core']]},
    { name:'Pilates core sequence',sub:'20 min · no painful flexion',badge:'Pilates',color:C.blue,exercises:[['Dead bug','3×10/side','Exhale on extend · spine imprinted'],['Bird-dog','3×10/side, 2s hold','Imagine a glass of water on your back'],['Glute bridge march','3×10/side','Neutral spine · hips must not drop'],['Side-lying clamshell','3×15/side (band opt.)','Glute med · running knee health'],['Plank hold','3×30–40s',"Hollow body · don't let hips sag"]]},
    { name:'Mobility flow',sub:'25 min · running recovery',badge:'Mobility',color:C.teal,exercises:[['90/90 hip stretch','90s/side','Most important stretch in this program'],['Hip flexor lunge + thoracic rotation','8/side','Open chest on top'],['Thread the needle','10/side','Follow elbow with eyes'],['Supine hamstring band stretch','60s/side','Gentle sciatic nerve floss'],['Calf stretch against wall','60s/side','Post-run Achilles care']]},
    { name:'Lower back care',sub:'10 min',badge:'Recovery',color:C.green,exercises:[["Child's pose",'2 min','Arms extended or alongside body'],['Supine figure-4','60s/side','Piriformis + hip rotator'],['Knee-to-chest hold','60s/side','Gentle lumbar traction']]},
  ]},
  { blocks: [
    { name:'Breath & activation',sub:'5 min',badge:'Start',color:C.blue,exercises:[['Box breathing','5 cycles','4·4·4·4 · calm nervous system'],['Supine pelvic tilts','10 reps','Lumbar awareness'],['Diaphragmatic breathing','2 min','Breathe into belly']]},
    { name:'Pilates · hip focus',sub:'20 min',badge:'Pilates',color:C.blue,exercises:[['Dead bug','3×10/side','Foundation · always first'],['Side-lying leg raise','3×15/side','Hip abductor · glute med'],['Side-lying clamshell with band','3×15/side','Resistance · glute med emphasis'],['Bridge with band abduction','3×12','Bridge + push knees out against band'],['Prone hip extension','3×12/side','Lie face down, lift leg · glute max']]},
    { name:'Mobility · thoracic focus',sub:'25 min',badge:'Mobility',color:C.teal,exercises:[['Cat-cow','10 reps slow','Full spinal articulation'],['Thread the needle','10/side','Thoracic rotation'],['Seated thoracic rotation','10/side','Cross-legged, arm extended'],['90/90 hip stretch','90s/side','Always in this session'],['Doorway chest stretch (band)','60s/side','Open pecs and anterior shoulder']]},
    { name:'Lower back care',sub:'10 min',badge:'Recovery',color:C.green,exercises:[["Child's pose",'2 min','Full decompression'],['Knees-to-chest rock','10 reps','Gentle lumbar massage'],['Supine twist','60s/side','Gentle · do not force']]},
  ]},
  { blocks: [
    { name:'Breath & activation',sub:'5 min',badge:'Start',color:C.blue,exercises:[['4-7-8 breathing','4 cycles','In 4 · hold 7 · out 8'],['Supine knee hugs','10 reps','Lumbar decompression'],['Pelvic tilts','10 reps','Core connection']]},
    { name:'Pilates · anterior core',sub:'20 min',badge:'Pilates',color:C.blue,exercises:[['Dead bug','4×10/side','Foundation · longer set this week'],['Hollow body hold','3×20–30s','Legs + shoulders off floor'],['Plank shoulder tap','3×10/side','Anti-rotation · no swaying'],['Side plank','3×25s/side','Lateral core · hip up throughout']]},
    { name:'Mobility · hip flexor focus',sub:'25 min',badge:'Mobility',color:C.teal,exercises:[['90/90 hip stretch','2 min/side','Extended this week'],['Kneeling hip flexor lunge','90s/side','Deep psoas stretch'],['Pigeon pose (modified)','90s/side','Hip external rotator · deeper than figure-4'],['Supine hamstring stretch','60s/side','Band or towel'],['Calf + ankle circles','60s/side','Running recovery']]},
    { name:'Lower back care',sub:'10 min',badge:'Recovery',color:C.green,exercises:[["Child's pose",'2 min','Arms extended'],['Supine figure-4','60s/side','Piriformis'],['Cat-cow slow','10 reps','Finish with spinal articulation']]},
  ]},
  { blocks: [
    { name:'Breath & activation',sub:'5 min',badge:'Start',color:C.blue,exercises:[['Crocodile breathing','5 breaths','Feel 360° expansion'],['Body scan relaxation','2 min','Lie still · release tension top to toe'],['Pelvic tilts','10 reps','Core activation']]},
    { name:'Pilates · posterior chain',sub:'20 min',badge:'Pilates',color:C.blue,exercises:[['Bird-dog','4×10/side, 2s hold','Foundation · extra volume'],['Single-leg glute bridge','3×12/side','Full hip extension'],['Prone Superman','3×12','Lift arms + legs · erector strength'],['Side-lying hip abduction','3×15/side','Slow controlled · no momentum']]},
    { name:'Mobility · full body flow',sub:'25 min',badge:'Mobility',color:C.teal,exercises:[['Sun salutation flow (modified)','3 rounds','Downward dog → lunge → warrior'],['90/90 hip stretch','90s/side','Always'],['Thread the needle','10/side','Thoracic rotation'],['World greatest stretch','5/side','Lunge + rotation + hip drop'],['Supine twist','60s/side','Spinal rotation']]},
    { name:'Lower back care',sub:'10 min',badge:'Recovery',color:C.green,exercises:[["Child's pose",'2 min','Full decompression'],['Knee-to-chest hold','60s/side','Lumbar traction'],['Legs up the wall','3 min','Passive recovery · great for running legs']]},
  ]},
  { blocks: [
    { name:'Breath & activation',sub:'5 min',badge:'Start',color:C.blue,exercises:[['Box breathing','5 cycles','Nervous system reset'],['Supine knee hugs','10 reps','Lumbar care'],['Pelvic tilts','10 reps','Core connection']]},
    { name:'Pilates · balance + stability',sub:'20 min',badge:'Pilates',color:C.blue,exercises:[['Dead bug','3×10/side','Foundation'],['Single-leg balance + reach','3×10/side','Stand on one leg, reach forward'],['Side plank with clamshell','3×10/side','Hold side plank · open top knee'],['Plank with knee tuck','3×8/side','Core + hip flexor in plank']]},
    { name:'Mobility · adductor + groin',sub:'25 min',badge:'Mobility',color:C.teal,exercises:[['Cossack squat hold','60s/side','Deep adductor stretch'],['Frog stretch','2 min','Knees wide, sink hips · inner groin'],['90/90 hip stretch','90s/side','Always'],['Standing adductor stretch','60s/side','Feet wide, shift side to side'],['Supine butterfly stretch','2 min','Soles together · inner thigh']]},
    { name:'Lower back care',sub:'10 min',badge:'Recovery',color:C.green,exercises:[["Child's pose",'2 min','Full decompression'],['Supine figure-4','60s/side','Piriformis'],['Diaphragmatic breathing','3 min','End in stillness']]},
  ]},
  { blocks: [
    { name:'Breath & activation',sub:'5 min',badge:'Start',color:C.blue,exercises:[['4-7-8 breathing','4 cycles','Deep parasympathetic'],['Supine knee hugs','10 reps','Decompress lumbar'],['Cat-cow','8 reps','Spinal mobility primer']]},
    { name:'Pilates · endurance',sub:'20 min',badge:'Pilates',color:C.blue,exercises:[['Dead bug','3×12/side','Longer sets · endurance'],['Bird-dog','3×12/side','Slow throughout'],['Plank hold','4×40s','Longer holds · core endurance'],['Side plank','3×30s/side','Hip up throughout']]},
    { name:'Mobility · full lower body',sub:'25 min',badge:'Mobility',color:C.teal,exercises:[['90/90 hip stretch','2 min/side','Extended · long week recovery'],['Hip flexor lunge + rotation','8/side','Full range'],['Hamstring band stretch','90s/side','Deep · hold end range'],['Calf stretch on wall','60s/side','Achilles care'],['Ankle circles','30s/side','Foot and ankle mobility']]},
    { name:'Lower back care',sub:'10 min',badge:'Recovery',color:C.green,exercises:[["Child's pose",'3 min','Extended · deep rest'],['Supine figure-4','60s/side','Full release'],['Legs up wall','3 min','Passive recovery']]},
  ]},
  { blocks: [
    { name:'Breath & activation',sub:'5 min',badge:'Start',color:C.blue,exercises:[['Crocodile breathing','5 breaths','Lower back expansion'],['Supine knee hugs','10 reps','Lumbar care'],['Pelvic tilts','10 reps','Core activation']]},
    { name:'Pilates · full sequence',sub:'20 min',badge:'Pilates',color:C.blue,exercises:[['Dead bug','3×10/side','Foundation'],['Bird-dog','3×10/side','Pelvis level'],['Glute bridge march','3×10/side','Neutral spine'],['Side-lying clamshell','3×15/side','Glute med'],['Plank + side plank','2×30s each side','Full core sequence']]},
    { name:'Mobility · restorative flow',sub:'25 min',badge:'Mobility',color:C.teal,exercises:[['90/90 hip stretch','90s/side','Non-negotiable'],['Pigeon pose (modified)','90s/side','Deep hip external rotation'],['Thread the needle','10/side','Thoracic'],['Supine hamstring stretch','60s/side','Gentle'],['Supine twist','60s/side','Spinal rotation']]},
    { name:'Lower back care',sub:'10 min',badge:'Recovery',color:C.green,exercises:[["Child's pose",'2 min','Full decompression'],['Knee-to-chest hold','90s/side','Extended traction'],['Legs up wall','3 min','Passive recovery']]},
  ]},
  { blocks: [
    { name:'Breath & activation',sub:'5 min',badge:'Start',color:C.blue,exercises:[['Box breathing','5 cycles','4·4·4·4 · deload week'],['Supine knee hugs','10 reps','Lumbar care'],['Gentle cat-cow','8 reps','Easy spinal mobility']]},
    { name:'Pilates · deload week',sub:'20 min · lighter',badge:'Pilates',color:C.blue,exercises:[['Dead bug','2×8/side','Lighter volume'],['Bird-dog','2×8/side','Quality over quantity'],['Glute bridge hold','2×30s','Isometric only'],['Side-lying clamshell','2×12/side','Easy band or bodyweight']]},
    { name:'Mobility · restorative',sub:'25 min · hold everything longer',badge:'Mobility',color:C.teal,exercises:[['90/90 hip stretch','2 min/side','Full deload recovery'],['Legs up the wall','5 min','Passive · let gravity work'],['Supine twist','90s/side','Gentle · do not force'],['Thread the needle','8/side','Thoracic care']]},
    { name:'Lower back care',sub:'10 min',badge:'Recovery',color:C.green,exercises:[["Child's pose",'3 min','Full rest'],['Knee-to-chest hold','90s/side','Extended traction'],['Diaphragmatic breathing','3 min','End in full stillness']]},
  ]},
]


export const DAYS = [
  { title:'Full-body strength', meta:'Phase-based volume · one heavy lift a week through the ultra block', tag:'strength', icon:'ti-barbell', color:C.purple, sessions:[FULLBODY_BASE[0], FULLBODY_BUILD[0], FULLBODY_PEAK[0], FULLBODY_RECOVERY[0], FULLBODY_ULTRA[0], FULLBODY_PEAK[0]] },
  { title:'Easy run', meta:'Phase-based easy pace · pressed for time? 30 min easy on the rower or bike counts', tag:'run-easy', icon:'ti-run', color:C.green, sessions:EASY_TUE },
  { title:'Hybrid conditioning', meta:'Phase-based · obstacle skills and grip in the ultra block', tag:'spartan', icon:'ti-shield', color:C.accent, sessions:[SPARTAN_BASE[0], SPARTAN_BUILD[0], SPARTAN_PEAK[0], SPARTAN_RECOVERY[0], SPARTAN_ULTRA[0], SPARTAN_PEAK[0]] },
  { title:'Quality run', meta:'Phase-based tempo, race pace or hills', tag:'run-quality', icon:'ti-run', color:C.green, sessions:QUALITY_THU },
  { title:'Flex day · mobility & pilates', meta:'60 min · optional · also your make-up slot if a session got missed', tag:'mobility', icon:'ti-heart', color:C.blue, sessions:MOB },
  { title:'Long run', meta:"Saturday · this week's long run, see below", tag:'run-long', icon:'ti-run', color:C.green, sessions:null },
  { title:'Rest or back-to-back run', meta:'Rest day, or an easy run on tired legs in the ultra build weeks', tag:'run-b2b', icon:'ti-moon', color:C.teal, sessions:null },
]

// Plan runs Mon 30 Nov 2026 to Sat 25 Sep 2027 (Spartan Ultra 50km).
// London Marathon is Sun 25 Apr 2027 (week 21).
export const PLAN_START = new Date(2026, 10, 30) // month is 0-indexed, so 10 = November

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function weekDate(w) {
  const d = new Date(2026, 10, 30 + (w - 1) * 7)
  return `${d.getDate()} ${MONTH_NAMES[d.getMonth()]}`
}

// tier picks which phase-based session set the week uses for strength, hybrid, Tuesday and Thursday:
//   0 Base · 1 Build · 2 Marathon taper · 3 Recovery · 4 Ultra build and peak · 5 Ultra taper
// km = Saturday long run · sun = Sunday back-to-back run (0 = rest day) · total = approx weekly running km
// Optional sT / sD = Sunday title and description (used for the marathon race day)
function planWeek(w, p, tier, t, km, sun, total, d, extra = {}) {
  return { w, date: weekDate(w), p, tier, t, km, sun, wk: total, d, ...extra }
}

export const RUN_WEEKS = [
  // Marathon block: weeks 1-21
  planWeek(1, 'Base', 0, 'Long run', 12, 0, 26, 'Easy 6:35–6:50/km, ~1h20. Conversational the whole way. Start of the build.'),
  planWeek(2, 'Base', 0, 'Long run', 13, 0, 28, 'Easy 6:35–6:50/km, ~1h27. One km more than last week, no more.'),
  planWeek(3, 'Base', 0, 'Long run', 14, 0, 30, 'Easy 6:35–6:50/km, ~1h33. Hilly terrain encouraged.'),
  planWeek(4, 'Base', 0, 'Long run ↓ cutback', 11, 0, 24, 'Cutback week. Easy 6:35/km, ~1h13. Christmas week: keep it light and enjoy it.'),
  planWeek(5, 'Base', 0, 'Long run', 16, 0, 32, 'Easy 6:35–6:50/km, ~1h47. New Year week: if plans get busy, trim 2km and carry on.'),
  planWeek(6, 'Base', 0, 'Long run', 18, 0, 34, 'Easy 6:35–6:50/km, ~2h00. Practise fuelling: a gel or snack every 40 min.'),
  planWeek(7, 'Base', 0, 'Long run', 20, 0, 36, 'Easy 6:35–6:50/km, ~2h13. Last week of the base phase.'),
  planWeek(8, 'Build', 1, 'Long run ↓ cutback', 14, 0, 28, 'Cutback week. Easy 6:35/km, ~1h33.'),
  planWeek(9, 'Build', 1, 'Long run', 22, 0, 38, 'Easy 6:35–6:50/km, ~2h27. Walk the hills without guilt.'),
  planWeek(10, 'Build', 1, 'Long run', 24, 0, 40, 'Easy 6:35–6:50/km, ~2h40. Last 3km at 6:10–6:20/km goal pace if the legs feel good.'),
  planWeek(11, 'Build', 1, 'Long run', 26, 0, 42, 'Easy 6:35–6:50/km, ~2h53. Practise race-day fuelling and kit.'),
  planWeek(12, 'Build', 1, 'Long run ↓ cutback', 18, 0, 32, 'Cutback week. Easy 6:35/km, ~2h00.'),
  planWeek(13, 'Build', 1, 'Long run', 26, 0, 42, 'Easy 6:35–6:50/km, ~2h53, with the last 5km at 6:10–6:20/km goal pace.'),
  planWeek(14, 'Build', 1, 'Long run', 28, 0, 44, 'Easy 6:35–6:50/km, ~3h07, with the middle 6km at goal pace (6:10–6:20/km).'),
  planWeek(15, 'Build', 1, 'Long run ↓ cutback', 18, 0, 32, 'Cutback week. Easy 6:35/km, ~2h00. Recover before the peak.'),
  planWeek(16, 'Peak', 1, 'Longest long run', 30, 0, 48, 'Peak long run. Easy 6:35–6:50/km, ~3h20, with 8km at goal pace (6:10–6:20/km) mid-run. The biggest run before race day.'),
  planWeek(17, 'Peak', 1, 'Long run', 24, 0, 40, 'Easy 6:35–6:50/km, ~2h40, last 5km at goal pace.'),
  planWeek(18, 'Peak', 1, 'Race simulation', 20, 0, 34, 'Full race-day kit and fuelling, last 8km at goal pace. The Farm Olympics is on Saturday 3 Apr, so run this on Friday 2 or Sunday 4 Apr and keep Saturday easy.'),
  planWeek(19, 'Taper', 2, 'Taper', 14, 0, 26, 'Volume drops. Easy 6:35/km, ~1h33. Legs start to freshen.'),
  planWeek(20, 'Taper', 2, 'Taper', 10, 0, 20, 'Easy 6:35–6:50/km, ~1h07, with 3km at goal pace mixed in.'),
  planWeek(21, 'Taper', 2, 'Race week', 4, 42.2, 14, 'Short easy jog midweek, then a 4km shakeout with 4×100m strides on Saturday. Race day Sun 25 Apr: 6:10–6:20/km target for a 4:20–4:27 finish.',
    { sT: 'London Marathon race day', sD: 'London Marathon, 42.2 km. Start slower than goal pace, fuel early, walk the water stations if needed, and enjoy it.' }),

  // Recovery: weeks 22-23
  planWeek(22, 'Recovery', 3, 'Recovery week', 0, 0, 0, 'No running required. Walk, easy bike or swim if you want to move. Sleep, eat well and let the legs recover from 42.2km.'),
  planWeek(23, 'Recovery', 3, 'Easy return', 6, 0, 12, 'First runs back. Easy 6:35–6:50/km, ~40 min. No heavy lifting yet, and if anything niggles, stay off it.'),

  // Ultra build and peak: weeks 24-39 (effort-based; walk the climbs; times assume ~7:15/km on trails)
  planWeek(24, 'Ultra Build', 4, 'Trail long run', 16, 0, 32, 'Move the long run onto trails or hills. Time on feet matters more than pace. About 1h55. Walk any steep climb.'),
  planWeek(25, 'Ultra Build', 4, 'Trail long run', 18, 0, 34, 'About 2h10. Practise eating something every 40 min.'),
  planWeek(26, 'Ultra Build', 4, 'Trail long run', 20, 0, 36, 'About 2h25. Hilly route if you can.'),
  planWeek(27, 'Ultra Build', 4, 'Long run ↓ cutback', 14, 0, 28, 'Cutback week. About 1h40, easy.'),
  planWeek(28, 'Ultra Build', 4, 'Trail long run', 20, 0, 36, 'About 2h25. Test your race-day pack, fluids and shoes.'),
  planWeek(29, 'Ultra Build', 4, 'First back-to-back weekend', 22, 6, 40, 'Saturday about 2h40. Sunday: 6km easy on tired legs.'),
  planWeek(30, 'Ultra Build', 4, 'Back-to-back weekend', 24, 8, 42, 'Saturday about 2h55. Sunday: 8km easy on tired legs.'),
  planWeek(31, 'Ultra Build', 4, 'Long run ↓ cutback', 16, 0, 30, 'Cutback week. About 1h55, easy.'),
  planWeek(32, 'Ultra Build', 4, 'Back-to-back weekend', 24, 10, 44, 'Saturday about 2h55. Sunday: 10km easy.'),
  planWeek(33, 'Ultra Build', 4, 'Back-to-back weekend', 26, 12, 46, 'Saturday about 3h10. Sunday: 12km easy.'),
  planWeek(34, 'Ultra Build', 4, 'Back-to-back weekend', 28, 12, 48, 'Saturday about 3h25. Sunday: 12km easy.'),
  planWeek(35, 'Ultra Build', 4, 'Long run ↓ cutback', 18, 8, 34, 'Cutback week. Saturday about 2h10, Sunday 8km easy.'),
  planWeek(36, 'Ultra Build', 4, 'Back-to-back weekend', 30, 14, 50, 'Saturday about 3h40. Sunday: 14km easy. Wear everything you plan to race in.'),
  planWeek(37, 'Ultra Peak', 4, 'Back-to-back weekend', 32, 14, 52, 'Saturday about 3h50. Sunday: 14km easy. Rehearse fuelling and obstacle-style grip work on tired legs.'),
  planWeek(38, 'Ultra Peak', 4, 'Peak weekend', 36, 16, 56, 'The biggest weekend, 5 weeks out. Saturday about 4h20 on trail. Sunday: 16km easy. Full race kit and nutrition.'),
  planWeek(39, 'Ultra Peak', 4, 'Recovery weekend', 22, 10, 40, 'Absorb the peak weekend. Saturday about 2h40 easy, Sunday 10km easy.'),

  // Ultra taper and race: weeks 40-43
  planWeek(40, 'Ultra Taper', 5, 'Taper', 20, 8, 36, 'Volume drops. Saturday about 2h25 easy, Sunday 8km easy.'),
  planWeek(41, 'Ultra Taper', 5, 'Taper', 14, 0, 26, 'About 1h40 easy. Sleep, food and kit checks this week.'),
  planWeek(42, 'Ultra Taper', 5, 'Taper', 10, 0, 20, 'About 1h10 easy. Legs should feel fresher and fresher.'),
  planWeek(43, 'Race', 5, 'Spartan Ultra race day', 50, 0, 12, 'Race day Sat 25 Sep. Start slower than feels necessary, walk the climbs, and eat and drink on a schedule from the start. Midweek: two easy 20–30 min jogs and an optional shakeout on Friday. Sunday: rest.'),
]
