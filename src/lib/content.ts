/** Everything the page says about VORA LABS, in one place so the pitch can be edited without touching layout. */

export type Subject = 'Physics' | 'Chemistry' | 'Biology'

export interface Lab {
  title: string
  subject: Subject
  minutes: number
  grades: string
  summary: string
  /** A model in /public/models, or a procedural shape when the lab has none. */
  model: string
  status?: 'live' | 'soon'
}

export const LABS: Lab[] = [
  { title: 'Light: Reflection & Spherical Mirrors', subject: 'Physics', minutes: 30, grades: 'Class 7 · 10', model: 'proc:mirror', summary: 'Fire a laser at smooth and crumpled surfaces, test the laws of reflection, then predict the image a concave or convex mirror makes.' },
  { title: 'Sound & Waves', subject: 'Physics', minutes: 30, grades: 'Class 8 · 9', model: 'oscilloscope', summary: 'A ripple tank wired to an oscilloscope, an echoing room and a ship’s sonar. Predict, listen, measure.' },
  { title: 'Motion, Forces & Gravitation', subject: 'Physics', minutes: 40, grades: 'Class 9', model: 'newtons-cradle', summary: 'Drive a car around a loop, test Newton’s three laws with crates and balls, drop things in air and in vacuum.' },
  { title: 'Fundamental Physics & Mechanics', subject: 'Physics', minutes: 100, grades: 'Class 9 – 11', model: 'compass', summary: 'Scalars and vectors, displacement, velocity, momentum, impulse, work and energy, one big idea at a time.' },
  { title: 'Electricity & Circuits', subject: 'Physics', minutes: 30, grades: 'Class 8 · 10', model: 'tesla-coil', summary: 'Build circuits on a breadboard: series and parallel bulbs, current, voltage and resistance you can see.' },
  { title: 'Magnetism & Electromagnetism', subject: 'Physics', minutes: 35, grades: 'Class 6 · 10', model: 'horseshoe-magnet', summary: 'Trace field lines through bar and horseshoe magnets, build an electromagnet and watch motion make current.' },
  { title: 'Simple Machines', subject: 'Physics', minutes: 50, grades: 'Class 6 – 8', model: 'proc:lever', summary: 'Levers, pulleys, wheel and axle, inclined plane. Move the fulcrum, read the force meter, find what you gain.' },
  { title: 'Acids, Bases & Natural Indicators', subject: 'Chemistry', minutes: 25, grades: 'Class 7 · 10', model: 'erlenmeyer_flask', summary: 'Five unknown solutions, three indicators. Predict every colour before pH paper gives the game away.' },
  { title: 'Metals & Non-Metals', subject: 'Chemistry', minutes: 25, grades: 'Class 8 · 10', model: 'bunsen-burner', summary: 'Five unknown samples, seven tests and a limited budget. Hunt the exceptions before the reveal.' },
  { title: 'Matter & Its Properties', subject: 'Chemistry', minutes: 35, grades: 'Class 6 – 9', model: 'test_tube_rack', summary: 'Heat ice into steam and watch the mass hold, tell physical from chemical change, pour by density.' },
  { title: 'Atom Builder', subject: 'Chemistry', minutes: 8, grades: 'Class 9', model: 'proc:atom', summary: 'Build atoms and ions particle by particle on the bench, then check your own model.' },
  { title: 'Ionic Bonding', subject: 'Chemistry', minutes: 6, grades: 'Class 10', model: 'proc:ionic', summary: 'Move an electron from sodium to chlorine, then join the ions into sodium chloride.' },
  { title: 'Plant vs Animal Cell', subject: 'Biology', minutes: 20, grades: 'Class 6 – 8', model: 'dna', summary: 'Fly inside a plant cell and an animal cell and find out exactly what makes them different.' },
  { title: 'The Human Skeleton', subject: 'Biology', minutes: 18, grades: 'Class 6 · 7', model: 'human-skull', summary: 'Skull, spine, rib cage, hand, knee and foot, bone by bone. Then diagnose two patients in the trauma bay.' },
  { title: 'The Digestive System', subject: 'Biology', minutes: 35, grades: 'Class 7 · 10', model: 'digestive-system', summary: 'Follow a meal through nine stops. Predict the gland, juice, enzyme and nutrient at each one.' },
  { title: 'The Respiratory System', subject: 'Biology', minutes: 35, grades: 'Class 7 · 10', model: 'human-lungs', summary: 'Follow one breath from the nose to the alveoli and into your cells, explaining every stop.' },
  { title: 'Bohr Model Spectral Lab', subject: 'Physics', minutes: 20, grades: 'Class 11 · 12', model: 'proc:atom', status: 'soon', summary: 'Fire photons at hydrogen, predict each spectral line and catch the trial where nature disagrees.' },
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

export const RARITY = [
  { name: 'Common', odds: 70, color: '#9aa6bd', shards: 1 },
  { name: 'Rare', odds: 22, color: '#4ea1ff', shards: 2 },
  { name: 'Epic', odds: 7, color: '#b06cff', shards: 5 },
  { name: 'Legendary', odds: 1, color: '#ffc44d', shards: 10 },
]

/** Indicative pilot pricing in INR. Edit freely before the meeting. */
export const PLANS = [
  {
    name: 'Pilot',
    tag: 'Start here',
    price: '₹0',
    unit: 'for 30 days',
    audience: 'One class, to see it work',
    features: ['1 class, up to 40 students', '4 labs of your choice', 'Browser on any laptop or Chromebook', 'Rubric report for every student', 'Onboarding call with your teachers'],
    cta: 'Book a pilot',
  },
  {
    name: 'Academy',
    tag: 'For tuition academies',
    price: '₹149',
    unit: 'per student / month',
    audience: 'Coaching and tuition centres',
    features: ['Every live lab, Class 6 – 12', 'Teacher dashboard with evidence', 'Rings, mastery and card packs', 'Join a batch from a QR code', 'Parent-ready progress reports', 'Bring 2 VR headsets: we set them up'],
    cta: 'Talk to us',
    featured: true,
  },
  {
    name: 'School',
    tag: 'Whole school',
    price: '₹999',
    unit: 'per student / year',
    audience: 'Schools, Class 6 and above',
    features: ['Everything in Academy', 'School admin console, many teachers', 'VR lab kit option (Meta Quest)', 'Teacher training, two sessions a term', 'Curriculum mapping to your syllabus', 'Priority support and new labs first'],
    cta: 'Plan a rollout',
  },
]

/**
 * Snapshots of the real lab in /public/snapshots. List a file here once it is added; until then the hero window
 * shows a live mock of that screen.
 */
export const SNAPSHOTS_READY = new Set<string>([])
