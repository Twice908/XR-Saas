/** Everything the page says about VORA LABS, in one place so the pitch can be edited without touching layout. */

export type Subject = 'Physics' | 'Chemistry' | 'Biology'

export interface Lab {
  title: string
  subject: Subject
  minutes: number
  summary: string
  /** A model in /public/models, or a procedural shape when the lab has none. */
  model: string
  status?: 'live' | 'soon'
}

export const LABS: Lab[] = [
  { title: 'Light: Reflection & Spherical Mirrors', subject: 'Physics', minutes: 30, model: 'proc:mirror', summary: 'Fire a laser at smooth and crumpled surfaces, test the laws of reflection, then predict the image a concave or convex mirror makes.' },
  { title: 'Sound & Waves', subject: 'Physics', minutes: 30, model: 'oscilloscope', summary: 'A ripple tank wired to an oscilloscope, an echoing room and a ship’s sonar. Predict, listen, measure.' },
  { title: 'Motion, Forces & Gravitation', subject: 'Physics', minutes: 40, model: 'newtons-cradle', summary: 'Drive a car around a loop, test Newton’s three laws with crates and balls, drop things in air and in vacuum.' },
  { title: 'Fundamental Physics & Mechanics', subject: 'Physics', minutes: 100, model: 'compass', summary: 'Scalars and vectors, displacement, velocity, momentum, impulse, work and energy, one big idea at a time.' },
  { title: 'Electricity & Circuits', subject: 'Physics', minutes: 30, model: 'tesla-coil', summary: 'Build circuits on a breadboard: series and parallel bulbs, current, voltage and resistance you can see.' },
  { title: 'Magnetism & Electromagnetism', subject: 'Physics', minutes: 35, model: 'horseshoe-magnet', summary: 'Trace field lines through bar and horseshoe magnets, build an electromagnet and watch motion make current.' },
  { title: 'Simple Machines', subject: 'Physics', minutes: 50, model: 'proc:lever', summary: 'Levers, pulleys, wheel and axle, inclined plane. Move the fulcrum, read the force meter, find what you gain.' },
  { title: 'Measurement & Units', subject: 'Physics', minutes: 40, model: 'proc:lever', summary: 'Take the instrument maker’s bench: read scales, choose units and find how precise a measurement really is.' },
  { title: 'Young’s Double Slit Experiment', subject: 'Physics', minutes: 40, model: 'oscilloscope', summary: 'Send light through two slits, predict the fringe pattern, then change the setup and see what moves.' },
  { title: 'Matter Waves: de Broglie', subject: 'Physics', minutes: 40, model: 'proc:atom', summary: 'Meet the idea that particles behave like waves, and test how wavelength changes with momentum.' },
  { title: 'Bromination of Benzene', subject: 'Chemistry', minutes: 12, model: 'erlenmeyer_flask', summary: 'Walk through a named reaction step by step, watching each bond break and form.' },
  { title: 'Acids, Bases & Natural Indicators', subject: 'Chemistry', minutes: 25, model: 'erlenmeyer_flask', summary: 'Five unknown solutions, three indicators. Predict every colour before pH paper gives the game away.' },
  { title: 'Metals & Non-Metals', subject: 'Chemistry', minutes: 25, model: 'bunsen-burner', summary: 'Five unknown samples, seven tests and a limited budget. Hunt the exceptions before the reveal.' },
  { title: 'Matter & Its Properties', subject: 'Chemistry', minutes: 35, model: 'test_tube_rack', summary: 'Heat ice into steam and watch the mass hold, tell physical from chemical change, pour by density.' },
  { title: 'Atom Builder', subject: 'Chemistry', minutes: 8, model: 'proc:atom', summary: 'Build atoms and ions particle by particle on the bench, then check your own model.' },
  { title: 'Ionic Bonding', subject: 'Chemistry', minutes: 6, model: 'proc:ionic', summary: 'Move an electron from sodium to chlorine, then join the ions into sodium chloride.' },
  { title: 'Plant vs Animal Cell', subject: 'Biology', minutes: 20, model: 'dna', summary: 'Fly inside a plant cell and an animal cell and find out exactly what makes them different.' },
  { title: 'The Human Skeleton', subject: 'Biology', minutes: 18, model: 'human-skull', summary: 'Skull, spine, rib cage, hand, knee and foot, bone by bone. Then diagnose two patients in the trauma bay.' },
  { title: 'The Digestive System', subject: 'Biology', minutes: 35, model: 'digestive-system', summary: 'Follow a meal through nine stops. Predict the gland, juice, enzyme and nutrient at each one.' },
  { title: 'The Respiratory System', subject: 'Biology', minutes: 35, model: 'human-lungs', summary: 'Follow one breath from the nose to the alveoli and into your cells, explaining every stop.' },
  { title: 'Bohr Model Spectral Lab', subject: 'Physics', minutes: 20, model: 'proc:atom', status: 'soon', summary: 'Fire photons at hydrogen, predict each spectral line and catch the trial where nature disagrees.' },
]

/** The lesson pattern every lab follows. */
export const FLOW = [
  { step: 'Predict', detail: 'A prediction gate: the student commits to an answer and a confidence before touching anything.' },
  { step: 'Act', detail: 'They run the experiment with their own hands, in VR or in the browser.' },
  { step: 'Observe', detail: 'The lab shows what really happened, next to what they predicted.' },
  { step: 'Anomaly', detail: 'One trial is quietly changed. Do they notice that nature disagrees?' },
  { step: 'Revise', detail: 'They get one chance to change their mind, and say why.' },
  { step: 'Explain', detail: 'A spoken explain-back, in their own words, recorded as evidence.' },
  { step: 'Transfer', detail: 'A brand-new variant with no reference sheet: did the idea stick?' },
]

export const DIMENSIONS = [
  { key: 'Prediction discipline', short: 'Predict', detail: 'Commits to a prediction before acting, instead of guessing after the fact.' },
  { key: 'Retrieval effort', short: 'Retrieve', detail: 'Thinks before answering: time on task, not copy-paste or rapid clicking.' },
  { key: 'Revision quality', short: 'Revise', detail: 'Changes a wrong answer for the right reason, and keeps a right one.' },
  { key: 'Causal coherence', short: 'Explain', detail: 'The explain-back names the real cause, in their own words.' },
  { key: 'Metacognitive calibration', short: 'Calibrate', detail: 'Confidence matches correctness: knows what they know.' },
  { key: 'Transfer', short: 'Transfer', detail: 'Solves a new variant with no reference sheet.' },
]

export const BANDS = [
  { score: 3, from: 90, label: 'Secure' },
  { score: 2, from: 65, label: 'Developing' },
  { score: 1, from: 35, label: 'Emerging' },
  { score: 0, from: 0, label: 'Not yet' },
]

export const MASTERY = [
  { level: 1, from: 0 },
  { level: 2, from: 50 },
  { level: 3, from: 70 },
  { level: 4, from: 85 },
  { level: 5, from: 95 },
]

/** What VORA LABS is, in numbers the rest of the page backs up. */
export const FACTS = [
  { n: '20+', label: 'immersive labs', note: 'Physics, Chemistry and Biology' },
  { n: '7', label: 'step lesson loop', note: 'Predict to Transfer, in every lab' },
  { n: '6', label: 'thinking skills scored', note: 'Not just right and wrong answers' },
  { n: '2', label: 'ways to run it', note: 'VR headset or any web browser' },
]

/** The problems VORA LABS exists to solve. */
export const PROBLEMS = [
  {
    title: 'Hands-on science is out of reach',
    text: 'Real labs need equipment, space, safety and budget. Many learners never touch the apparatus, and some experiments are unsafe, too small, too fast or simply impossible to stage.',
  },
  {
    title: 'Learners memorise, they don’t understand',
    text: 'Reading about a mirror or an atom is not the same as testing one. Without a chance to predict and be surprised, misconceptions survive and facts fade after the exam.',
  },
  {
    title: 'Assessment only sees the final answer',
    text: 'Marks show what a learner wrote, not how they reasoned. With chatbots one tap away, a correct answer says even less about whether the idea was understood.',
  },
  {
    title: 'Teachers have no window into thinking',
    text: 'One teacher, a full class and little time. It is hard to know who guessed, who rushed and who is quietly stuck until the result is already in.',
  },
]

/** How VORA LABS answers each problem, in the same order. */
export const SOLUTIONS = [
  {
    title: 'A full lab, anywhere',
    text: 'Every experiment runs in a VR headset or a plain web browser. Equipment is virtual, safe and unlimited, so even the impossible experiment is one click away.',
  },
  {
    title: 'Learn by predicting and testing',
    text: 'A seven-step loop makes learners commit to a prediction, run the experiment, meet a surprise and explain it aloud. Understanding is built, not recited.',
  },
  {
    title: 'Assess the thinking, not just the answer',
    text: 'A fixed rubric engine scores six thinking skills from real behaviour, with evidence behind every mark. No AI decides a grade, so every score can be checked.',
  },
  {
    title: 'Evidence for every learner',
    text: 'Each prediction, revision and spoken explanation lands in one record. Teachers see who needs help and why, and an AI coach that asks instead of answers keeps effort honest.',
  },
]

/** What the labs cover, by subject. Concepts are taken from the lab library above. */
export const CURRICULUM: { subject: Subject; blurb: string; concepts: string[] }[] = [
  {
    subject: 'Physics',
    blurb: 'Forces, energy, light, sound and electricity, tested by hand.',
    concepts: ['Measurement and units', 'Young’s double slit and matter waves', 'Reflection and spherical mirrors', 'Sound and waves', 'Motion, forces and gravitation', 'Circuits: current, voltage, resistance', 'Magnetism and electromagnets', 'Simple machines', 'Vectors, momentum and energy'],
  },
  {
    subject: 'Chemistry',
    blurb: 'Matter, reactions and the atom, from bench to particle.',
    concepts: ['Acids, bases and indicators', 'Metals and non-metals', 'States and changes of matter', 'Building atoms and ions', 'Ionic bonding', 'Bromination of benzene'],
  },
  {
    subject: 'Biology',
    blurb: 'Cells, bodies and systems you can step inside.',
    concepts: ['Plant and animal cells', 'The human skeleton', 'The digestive system', 'The respiratory system'],
  },
]

/**
 * Real screenshots in /public/snapshots. List a path here once the file is added; until then the page shows only
 * the 3D model in that spot.
 */
export const SNAPSHOTS_READY = new Set<string>(['/snapshots/student-lab.png', '/snapshots/student-universe.png', '/snapshots/teacher-dashboard.png', '/snapshots/teacher-session.png', '/snapshots/school-admin.png'])

/** Set to true once /public/video/lab-walkthrough.mp4 is added; the walkthrough section appears with it. */
export const VIDEO_READY = false
