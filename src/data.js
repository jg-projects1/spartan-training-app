export const EQUIPMENT_CONTEXT = `
Available equipment — use ONLY these:
- Barbell + bumper plates: 2×5kg, 2×10kg, 2×15kg, 2×20kg, 2×25kg. Bar = 20kg. Max load = 100kg. Common loads: 40, 50, 60, 70, 80kg.
- Adjustable dumbbells: max ~7kg each. Use for isolation/accessory only — too light for primary compound lifts.
- 18kg box with handles: kettlebell substitute — swings, goblet squats, zercher carries, farmer carry simulation.
- Resistance bands: warm-up, prehab, face pulls, band-assisted pull-ups, banded squat work.
- Pull-up bar: pull-ups, chin-ups, towel pull-ups (rope climb simulation), dead hangs.
- Platform (not a box): elevated split squats, step-ups, incline/decline push-ups, calf raises with full ROM off the edge.
- Yoga mat: all floor work, pilates, stretching, mobility.
- NO kettlebells, NO bench, NO cables, NO machines.
`.trim()

export const PHASES = [
  { name: 'Base building', weeks: 'Weeks 1–6' },
  { name: 'Build phase', weeks: 'Weeks 7–12' },
  { name: 'Peak & taper', weeks: 'Weeks 13–16' },
]

export const DAYS = [
  {
    title: 'Upper strength',
    meta: '60 min · Barbell, pull-up bar, bands, light DBs',
    tag: 'strength',
    icon: 'ti-barbell',
    color: { bg: 'var(--purple-bg)', text: 'var(--purple-text)' },
    blocks: [
      {
        name: 'Warm-up', sub: '5 min', badge: 'Warm-up',
        color: { bg: 'var(--teal-bg)', text: 'var(--teal-text)' },
        exercises: [
          ['Band pull-aparts', '3 × 15', 'Scapular retraction and posture reset'],
          ['Arm circles + thoracic CARs', '2 min', 'Full shoulder range of motion'],
          ['Barbell good morning', '2 × 10 @ 20kg', 'Hip hinge + posterior chain activation'],
        ],
      },
      {
        name: 'Main A — push', sub: 'Barbell · 20 min', badge: 'Push',
        color: { bg: 'var(--purple-bg)', text: 'var(--purple-text)' },
        exercises: [
          ['Barbell overhead press', '4 × 5–6, 2 min rest', 'Start 40–50kg · Ribs down, core braced'],
          ['Platform push-up (feet elevated)', '3 × 12', 'Decline angle — upper chest and shoulder'],
          ['Pike push-up (feet on platform)', '3 × 8', 'Shoulder stability for wall obstacles'],
        ],
      },
      {
        name: 'Main B — pull', sub: 'Pull-up bar + bands · 20 min', badge: 'Pull',
        color: { bg: 'var(--purple-bg)', text: 'var(--purple-text)' },
        exercises: [
          ['Pull-up (weighted or band-assisted)', '4 × 5–6, 2 min', 'Dead hang start, 3-sec negative'],
          ['Towel pull-up (rope climb sim)', '3 × 4–5, 90s', 'Drape towel over bar, grip both ends'],
          ['Band face pull', '3 × 15, 60s', 'Rear delt + external rotation — posture'],
        ],
      },
      {
        name: 'Accessory + back care', sub: '10 min', badge: 'Finish',
        color: { bg: 'var(--accent-bg)', text: 'var(--accent-text)' },
        exercises: [
          ['DB lateral raise', '3 × 15 @ 5–7kg', 'Controlled, no swinging — DBs shine here'],
          ['Dead bug', '3 × 10/side', 'Lower back flat on mat, exhale on extend'],
          ["Child's pose hold", '90 sec', 'Decompress spine after pressing session'],
        ],
      },
    ],
    prompt: (eq) => `You are a hybrid Spartan athlete coach. Generate a complete 60-minute upper body strength session.\n\n${eq}\n\nGoals: hypertrophy, pulling power for rope climbs, shoulder stability for obstacles, lower back health. Phase: base building (rebuilding post-race). Hard cap: 60 minutes.\n\nFormat as 4 blocks: Warm-up (5 min) → Compound push (barbell) → Compound pull (pull-up bar heavy) → Accessory + lower back care. Include sets, reps, rest periods, suggested barbell loads, one coaching cue per exercise. End with one lower back care note.`,
  },
  {
    title: 'Spartan conditioning',
    meta: '60 min · Barbell, 18kg box, pull-up bar, bands',
    tag: 'spartan',
    icon: 'ti-shield',
    color: { bg: 'var(--accent-bg)', text: 'var(--accent-text)' },
    blocks: [
      {
        name: 'Warm-up', sub: '5 min', badge: 'Warm-up',
        color: { bg: 'var(--teal-bg)', text: 'var(--teal-text)' },
        exercises: [
          ['Jumping jacks + arm swings', '2 min', 'Raise core temp before loading'],
          ['Slow burpee to Spartan standard', '5 reps', 'Chest + hips touch floor, feet together jump'],
          ['Hip circles + leg swings', '1 min/side', 'Open hips for carries and climbing'],
        ],
      },
      {
        name: 'Strength primer', sub: '10 min', badge: 'Primer',
        color: { bg: 'var(--purple-bg)', text: 'var(--purple-text)' },
        exercises: [
          ['Barbell hang power clean', '4 × 3, 90s rest', '40–50kg · Triple extension — most Spartan-relevant lift'],
          ['Platform jump (box jump sub)', '3 × 5', 'Step onto platform explosively, step down safely'],
        ],
      },
      {
        name: 'Spartan circuit — 4 rounds', sub: '32 min · 90s rest between rounds', badge: 'Spartan',
        color: { bg: 'var(--accent-bg)', text: 'var(--accent-text)' },
        exercises: [
          ['Towel pull-up (rope climb sim)', '5 reps', 'Full pull, 3-sec negative — grip is everything'],
          ['18kg box zercher carry', '40 sec', 'Cradle box in elbows, walk laps — bucket brigade sim'],
          ['Burpee to broad jump', '8 reps', 'Chest + hips to floor, explosive jump forward'],
          ['Pull-up bar dead hang', '30 sec', 'Open and close hands mid-hang for grip endurance'],
        ],
      },
      {
        name: 'Cool-down', sub: '8 min', badge: 'Recovery',
        color: { bg: 'var(--teal-bg)', text: 'var(--teal-text)' },
        exercises: [
          ['90/90 hip stretch', '90s/side', 'Priority — hips take the load in conditioning'],
          ['Thoracic rotation (seated)', '10/side', 'Decompress after carries and cleans'],
          ['Box breathing', '3 min', '4 in · 4 hold · 4 out · 4 hold'],
        ],
      },
    ],
    prompt: (eq) => `You are a Spartan race coach. Generate a 60-minute conditioning session for a 21km Spartan obstacle athlete.\n\n${eq}\n\nObstacles to train: rope climbs (towel pull-up sim), bucket brigade (18kg box zercher carry), burpee penalties, dead hang grip. Phase: base building.\n\nFormat: Warm-up 5 min → Strength primer 10 min → Spartan circuit 35 min (3–4 rounds) → Cool-down 8 min. Name the exact equipment for every carry simulation. Suggest barbell loads. Note why each movement transfers to race day.`,
  },
  {
    title: 'Lower strength',
    meta: '60 min · Barbell, 18kg box, platform, bands',
    tag: 'strength',
    icon: 'ti-barbell',
    color: { bg: 'var(--purple-bg)', text: 'var(--purple-text)' },
    blocks: [
      {
        name: 'Warm-up', sub: '5 min', badge: 'Warm-up',
        color: { bg: 'var(--teal-bg)', text: 'var(--teal-text)' },
        exercises: [
          ['Hip CARs', '10/side slow', 'Full controlled range — no compensating'],
          ['Cossack squat (bodyweight)', '2 × 8/side', 'Lateral mobility and adductor warm-up'],
          ['Glute bridge march', '2 × 10/side', 'Pelvic stability + glute activation'],
        ],
      },
      {
        name: 'Main A — squat', sub: 'Barbell + platform · 22 min', badge: 'Squat',
        color: { bg: 'var(--purple-bg)', text: 'var(--purple-text)' },
        exercises: [
          ['Barbell back squat', '4 × 5–6, 2 min', '60–80kg · Knees out, full brace, hit depth'],
          ['Platform Bulgarian split squat', '3 × 8/side, 90s', 'Rear foot on platform — best single-leg builder'],
          ['Jump squat (bodyweight)', '3 × 6', 'Explosive intent — obstacle clearance power'],
        ],
      },
      {
        name: 'Main B — hinge + carries', sub: 'Barbell + 18kg box · 20 min', badge: 'Hinge',
        color: { bg: 'var(--purple-bg)', text: 'var(--purple-text)' },
        exercises: [
          ['Barbell Romanian deadlift', '4 × 8, 90s', '60–70kg · Bar close, proud chest, hamstring pull'],
          ['18kg box swing (KB substitute)', '3 × 15, 60s', 'Hip snap drives the swing — arms are hooks'],
          ['Platform single-leg calf raise', '3 × 15/side', 'Full ROM off edge — ankle and Achilles resilience'],
        ],
      },
      {
        name: 'Lower back prehab', sub: '10 min — non-negotiable', badge: 'Prehab',
        color: { bg: 'var(--blue-bg)', text: 'var(--blue-text)' },
        exercises: [
          ['Bird-dog', '3 × 10/side, 2s hold', 'Pelvis level throughout — no rotation'],
          ['Dead bug', '3 × 10/side', 'Lumbar flat on mat the entire time'],
          ['Hip flexor lunge stretch', '60s/side', 'Running prep + lower back release'],
        ],
      },
    ],
    prompt: (eq) => `You are a hybrid Spartan athlete coach. Generate a 60-minute lower body strength session.\n\n${eq}\n\nGoals: squat strength, posterior chain power for hill running, single-leg stability for trails and obstacles, lower back prehab. Phase: base building.\n\nStructure: Warm-up 5 min → Squat block → Hinge + single-leg block → Lower back prehab 10 min. Hard cap 60 min. Note: 18kg box = KB substitute for swings and goblet squats. Platform = elevated surface for split squats and calf raises. No bench available. Suggest barbell loads throughout.`,
  },
  {
    title: 'Run day',
    meta: 'Base week 1 — easy run · 8 km',
    tag: 'run',
    icon: 'ti-run',
    color: { bg: 'var(--green-bg)', text: 'var(--green-text)' },
    blocks: [
      {
        name: 'Today\'s run — easy 8 km', sub: 'Zone 2 · conversational pace the whole way', badge: 'Zone 2',
        color: { bg: 'var(--green-bg)', text: 'var(--green-text)' },
        exercises: [
          ['Warm-up walk/jog', '5 min', 'Ease in — no rushing the first kilometre'],
          ['Easy run — 8 km', '~50–55 min', "Fully conversational. Speak full sentences. If you can't — slow down."],
          ['Cool-down walk', '3–5 min', 'Let HR drop naturally before stopping'],
        ],
      },
      {
        name: 'Post-run mobility', sub: '10 min · always after running', badge: 'Recovery',
        color: { bg: 'var(--blue-bg)', text: 'var(--blue-text)' },
        exercises: [
          ['90/90 hip stretch', '90s/side', 'Hip flexors tight after running — top priority'],
          ['Standing quad + hip flexor stretch', '60s/side', 'Anterior chain release'],
          ['Thoracic rotation (standing)', '10/side', 'Decompress spine after run impact'],
        ],
      },
    ],
    prompt: (eq) => `You are a running coach for a hybrid Spartan athlete. Current base: 5–8km comfortable. Goal: 21km Spartan obstacle race.\n\nThis is base phase week 1. Generate today's run session with: warm-up, main run with zone/effort guidance (no GPS pace — use perceived effort and HR feel), cool-down, and 3 post-run mobility exercises prioritising hip flexors and lower back.\n\nAlso briefly explain this run type's role in the 16-week Spartan training plan.`,
  },
  {
    title: 'Mobility & pilates',
    meta: '60 min · Yoga mat + bands — active recovery',
    tag: 'mobility',
    icon: 'ti-heart',
    color: { bg: 'var(--blue-bg)', text: 'var(--blue-text)' },
    blocks: [
      {
        name: 'Breath & activation', sub: '5 min', badge: 'Start',
        color: { bg: 'var(--blue-bg)', text: 'var(--blue-text)' },
        exercises: [
          ['Crocodile breathing', '5 slow breaths', 'Feel lower back and ribcage expand — not just chest'],
          ['Supine knee hugs', '10 reps', 'Gentle lumbar decompression'],
          ['Pelvic tilts', '10 reps', 'Reconnect deep core before movement'],
        ],
      },
      {
        name: 'Pilates core sequence', sub: '20 min — no painful spinal flexion', badge: 'Pilates',
        color: { bg: 'var(--blue-bg)', text: 'var(--blue-text)' },
        exercises: [
          ['Dead bug', '3 × 10/side', 'Exhale on extend, spine imprinted throughout'],
          ['Bird-dog', '3 × 10/side, 2s hold', "Imagine a glass of water on your lower back"],
          ['Glute bridge march', '3 × 10/side', 'Neutral spine — hips must not drop or rotate'],
          ['Side-lying clamshell', '3 × 15/side (band opt.)', 'Glute med — critical for running knee health'],
          ['Plank hold', '3 × 30–40s', "Hollow body: don't let hips rise or sag"],
        ],
      },
      {
        name: 'Mobility flow', sub: '25 min — running recovery', badge: 'Mobility',
        color: { bg: 'var(--teal-bg)', text: 'var(--teal-text)' },
        exercises: [
          ['90/90 hip stretch', '90s/side', 'Most important stretch in this program — do it fully'],
          ['Hip flexor lunge + thoracic rotation', '8/side', 'Open chest on top, arms reach overhead'],
          ['Thread the needle (all-fours)', '10/side', 'Follow elbow with eyes — thoracic rotation'],
          ['Supine hamstring band stretch', '60s/side', 'Gentle — also flosses the sciatic nerve'],
          ['Calf stretch against wall', '60s/side', 'Post-run Achilles care'],
        ],
      },
      {
        name: 'Lower back care', sub: '10 min', badge: 'Recovery',
        color: { bg: 'var(--green-bg)', text: 'var(--green-text)' },
        exercises: [
          ["Child's pose", '2 min', 'Arms extended or alongside body — your choice'],
          ['Supine figure-4', '60s/side', 'Piriformis and hip rotator release'],
          ['Knee-to-chest hold', '60s/side', 'Gentle lumbar traction — breathe into it'],
        ],
      },
    ],
    prompt: (eq) => `You are a pilates and mobility coach for a hybrid Spartan athlete with lower back pain history. They train 5 days/week including running.\n\nEquipment: yoga mat and resistance bands only.\n\nGenerate a 60-minute session: 5 min breathwork → 20 min pilates core (NO painful spinal flexion — dead bug, bird-dog, glute bridges, side-lying, plank) → 25 min mobility flow (hips, thoracic, hamstrings, calves) → 10 min lower back stretches.\n\nNote any movements to modify or avoid with lower back pain. Keep cueing clear and calm. This is active recovery — restorative tone throughout.`,
  },
]

export const RUN_WEEKS = [
  { w: 1, p: 'Base', t: 'Easy run', km: 8, d: 'Zone 2 only. Conversational the whole way.' },
  { w: 2, p: 'Base', t: 'Easy run', km: 9, d: 'Same easy effort. 1km added. Focus on breathing rhythm.' },
  { w: 3, p: 'Base', t: 'Tempo intervals', km: 9, d: '6km easy + 2×1km tempo + 90s walk recovery between.' },
  { w: 4, p: 'Base', t: 'Long run ↓ cutback', km: 8, d: 'Cutback week. Easy. Let the body absorb training.' },
  { w: 5, p: 'Base', t: 'Easy + trail', km: 10, d: 'Zone 2. Add trail or hilly terrain — Spartan-specific prep.' },
  { w: 6, p: 'Base', t: 'Long run', km: 12, d: 'First double-digit. Fuel as you would on race day.' },
  { w: 7, p: 'Build', t: 'Tempo run', km: 10, d: '2km easy + 6km tempo + 2km cool-down.' },
  { w: 8, p: 'Build', t: 'Long run', km: 14, d: 'Slow and steady. Hilly terrain strongly encouraged.' },
  { w: 9, p: 'Build', t: 'Interval session', km: 10, d: '5×1km at hard effort, 90s walk recovery.' },
  { w: 10, p: 'Build', t: 'Long run', km: 16, d: 'Trail if possible. Walk breaks allowed on hills.' },
  { w: 11, p: 'Build', t: 'Tempo + hills', km: 11, d: '6km tempo + 3×60s hill repeats. Race-specific.' },
  { w: 12, p: 'Build', t: 'Long run ↓ cutback', km: 13, d: 'Cutback week. Easy long run. Trust the process.' },
  { w: 13, p: 'Peak', t: 'Race simulation', km: 15, d: 'Mid-run: 50 burpees + carry something 200m.' },
  { w: 14, p: 'Peak', t: 'Longest long run', km: 18, d: 'Very easy. Walk hills. This is your peak volume week.' },
  { w: 15, p: 'Peak', t: 'Shakeout run', km: 10, d: 'Easy 10km. Legs should feel good. Trust the training.' },
  { w: 16, p: 'Peak', t: 'Race week taper', km: 5, d: 'Short easy jog mid-week. Rest. Give everything on race day.' },
]

export const EXERCISES = [
  { n: 'Barbell back squat', c: 'strength', t: ['legs', 'quad', 'barbell'], d: 'Primary lower body lift. Builds quad and glute power for hill running and obstacle clearance.', dt: 'Loads with your kit: 60kg, 70kg, 80kg. Use bumper plates — safe to bail. Knees out, brace, full depth.' },
  { n: 'Barbell Romanian deadlift', c: 'strength', t: ['hamstrings', 'hinge', 'running'], d: 'Hip-hinge essential. Builds hamstring length and posterior chain strength — the engine of uphill Spartan running.', dt: '50–70kg working range. Bar stays close to legs. Proud chest. Feel the hamstring pull at the bottom.' },
  { n: 'Barbell overhead press', c: 'strength', t: ['shoulders', 'press', 'obstacle'], d: 'Primary push. Shoulder strength for obstacle wall clearance and loaded carries.', dt: 'Start 40kg, build toward 60kg over 16 weeks. Strict press — no leg drive in base phase.' },
  { n: 'Barbell hang power clean', c: 'strength', t: ['power', 'full body', 'Spartan'], d: 'Most Spartan-relevant barbell lift. Explosive triple extension — the same pattern used scrambling over walls.', dt: '40–50kg. From mid-thigh. Ankle, knee, hip extension in sequence. Catch in quarter squat. 3 reps per set.' },
  { n: 'Weighted pull-up', c: 'strength', t: ['back', 'grip', 'obstacle'], d: 'Non-negotiable for Spartan athletes. Race obstacles require pulling bodyweight repeatedly.', dt: '4 sets × 5–6 reps. Dead hang start, 3-sec negative. Too hard: band loop. Too easy: DB between feet.' },
  { n: 'Towel pull-up (rope climb sim)', c: 'spartan', t: ['grip', 'rope climb', 'lat'], d: 'Drape a towel over the pull-up bar, grip both ends. Best rope climb simulator available without a rope.', dt: '3 sets × 4–6 reps. Slow negative — grip is built on the way down. Progress: thicker towel.' },
  { n: '18kg box zercher carry', c: 'spartan', t: ['bucket brigade', 'carry', 'core'], d: 'Cradle the box in your elbows and walk. The most accurate bucket brigade simulation you can do at home.', dt: '40–60 sec or laps. Chest tall, do not lean back. The awkward load mimics the Spartan bucket exactly.' },
  { n: '18kg box swing', c: 'spartan', t: ['posterior chain', 'conditioning', 'KB sub'], d: 'Kettlebell swing using the box handles. 18kg is a solid conditioning weight for this movement.', dt: '3 × 15 reps. Hip snap drives the swing — arms are just hooks. Do not squat the swing.' },
  { n: 'Burpee to broad jump', c: 'spartan', t: ['Spartan penalty', 'conditioning', 'power'], d: 'Spartan penalty is 30 burpees per failed obstacle. Train them to standard. Chest AND hips touch the floor.', dt: 'Practice Spartan standard: feet together, chest and hips to floor simultaneously, jump with feet together.' },
  { n: 'Platform Bulgarian split squat', c: 'strength', t: ['single leg', 'quad', 'running'], d: 'Rear foot on your platform. Best single-leg strength exercise for runners and Spartan athletes.', dt: '3 × 8–10/side. Front knee tracks over second toe. Load with DBs or barbell in front rack.' },
  { n: 'Dead bug', c: 'pilates', t: ['core', 'lumbar stability', 'lower back'], d: 'Pilates staple for lumbar stability. Trains deep core without spinal flexion — ideal for lower back pain.', dt: 'Lower back must stay imprinted the entire movement. Exhale as you extend. Do this every single session.' },
  { n: 'Bird-dog', c: 'pilates', t: ['core', 'balance', 'lower back'], d: 'Trains multifidus and transverse abdominis — the deep lumbar stabilisers. Transfers directly to running posture.', dt: '3 × 10/side. Hold 2 sec at extension. Pelvis must not rotate. Slow only — speed defeats the purpose.' },
  { n: '90/90 hip stretch', c: 'mobility', t: ['hip flexors', 'rotation', 'running'], d: 'Most important stretch in this program. Addresses hip internal and external rotation — root of most runner lower back tightness.', dt: '90 sec per side, 2–3 rounds. Both legs at 90°. Stay tall first. Non-negotiable after every run.' },
  { n: 'Jefferson curl', c: 'unconventional', t: ['spine mobility', 'hamstrings', 'resilience'], d: 'Controlled weighted spinal flexion used by gymnasts and physios to build spinal resilience.', dt: 'Use barbell, very light (20kg max). Roll down vertebra by vertebra. Not for flare-up days.' },
  { n: 'Cossack squat', c: 'unconventional', t: ['hip mobility', 'adductors', 'obstacle'], d: 'Deep lateral squat. Builds hip mobility for wall climbing and adductor strength neglected in most programs.', dt: '3 × 8/side. Use a band for counterbalance. Progress: hold 18kg box at chest.' },
  { n: 'Zone 2 easy run', c: 'running', t: ['aerobic base', 'endurance', 'fat burning'], d: 'Conversational pace. Builds the aerobic engine that powers a 21km Spartan. Most athletes run this too fast.', dt: 'Speak full sentences without pausing for breath. HR 60–70% max. If in doubt, slow down.' },
  { n: 'Hill repeats', c: 'running', t: ['Spartan hills', 'power', 'running strength'], d: 'Spartan courses are hilly. Hill repeats build specific leg power for climbing — the most race-specific run session.', dt: '8 × 60–90 sec uphill at hard effort, walk down recovery. Start with 5 in base phase, build to 10.' },
  { n: 'Single-leg calf raise (platform)', c: 'strength', t: ['calf', 'ankle', 'running'], d: 'Stand on the platform edge for full range. Best evidence-based exercise for Achilles and ankle resilience.', dt: '3 × 15–20/side, 3-sec lowering. Start bodyweight. Progress holding a DB. Do this twice a week minimum.' },
]
