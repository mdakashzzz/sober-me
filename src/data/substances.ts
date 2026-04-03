export interface Substance {
  id: string;
  nameKey: string;
  category: string;
  description: string;
  effects: string[];
  risks: string[];
  popularIn: string[];
}

export const substances: Substance[] = [
  {
    id: 'alcohol',
    nameKey: 'substance.alcohol',
    category: 'depressant',
    description: 'Alcohol is a depressant that slows down brain function and motor skills.',
    effects: ['Relaxation', 'Reduced inhibitions', 'Impaired coordination', 'Drowsiness'],
    risks: ['Liver damage', 'Addiction', 'Accidents', 'Mental health issues'],
    popularIn: ['BD', 'IN', 'PK', 'UK', 'US'],
  },
  {
    id: 'tobacco',
    nameKey: 'substance.tobacco',
    category: 'stimulant',
    description: 'Tobacco contains nicotine, a stimulant that increases heart rate and blood pressure.',
    effects: ['Increased alertness', 'Enhanced focus', 'Elevated mood'],
    risks: ['Lung cancer', 'Heart disease', 'Respiratory issues', 'Addiction'],
    popularIn: ['BD', 'IN', 'PK', 'UK', 'US'],
  },
  {
    id: 'cannabis',
    nameKey: 'substance.cannabis',
    category: 'cannabinoid',
    description: 'Cannabis is a plant-based substance that affects the mind and body.',
    effects: ['Relaxation', 'Euphoria', 'Altered perception', 'Increased appetite'],
    risks: ['Memory issues', 'Anxiety', 'Paranoia', 'Respiratory problems'],
    popularIn: ['BD', 'IN', 'PK'],
  },
  {
    id: 'opioids',
    nameKey: 'substance.opioids',
    category: 'depressant',
    description: 'Opioids are powerful pain-relieving drugs that can cause drowsiness and euphoria.',
    effects: ['Pain relief', 'Euphoria', 'Sedation', 'Relaxation'],
    risks: ['Respiratory depression', 'Addiction', 'Overdose', 'Death'],
    popularIn: ['IN', 'PK', 'UK', 'US'],
  },
  {
    id: 'benzodiazepines',
    nameKey: 'substance.benzo',
    category: 'depressant',
    description: 'Benzodiazepines are prescription medications for anxiety and sleep.',
    effects: ['Anxiety reduction', 'Muscle relaxation', 'Sedation', 'Memory issues'],
    risks: ['Addiction', 'Respiratory depression', 'Overdose', 'Cognitive impairment'],
    popularIn: ['IN', 'UK', 'US'],
  },
  {
    id: 'cocaine',
    nameKey: 'substance.cocaine',
    category: 'stimulant',
    description: 'Cocaine is a powerful stimulant that increases energy and confidence.',
    effects: ['Increased energy', 'Euphoria', 'Enhanced focus', 'Reduced appetite'],
    risks: ['Heart problems', 'Addiction', 'Nasal damage', 'Mental health issues'],
    popularIn: ['IN', 'PK', 'UK', 'US'],
  },
  {
    id: 'amphetamines',
    nameKey: 'substance.amphetamines',
    category: 'stimulant',
    description: 'Amphetamines are stimulants used for ADHD and narcolepsy.',
    effects: ['Increased energy', 'Focus', 'Euphoria', 'Reduced appetite'],
    risks: ['Heart problems', 'Addiction', 'Psychosis', 'Seizures'],
    popularIn: ['IN', 'UK', 'US'],
  },
  {
    id: 'mdma',
    nameKey: 'substance.mdma',
    category: 'entactogen',
    description: 'MDMA is a party drug that enhances emotional connections.',
    effects: ['Emotional openness', 'Increased energy', 'Euphoria', 'Empathy'],
    risks: ['Dehydration', 'Hyperthermia', 'Depression', 'Addiction'],
    popularIn: ['UK', 'US'],
  },
  {
    id: 'lsd',
    nameKey: 'substance.lsd',
    category: 'hallucinogen',
    description: 'LSD is a powerful hallucinogen that alters perception.',
    effects: ['Altered perception', 'Visual hallucinations', 'Emotional changes', 'Spiritual experiences'],
    risks: ['Bad trips', 'Psychosis', 'Flashbacks', 'Anxiety'],
    popularIn: ['UK', 'US'],
  },
  {
    id: 'ketamine',
    nameKey: 'substance.ketamine',
    category: 'dissociative',
    description: 'Ketamine is an anesthetic that can cause dissociative effects.',
    effects: ['Dissociation', 'Hallucinations', 'Pain relief', 'Sedation'],
    risks: ['Bladder damage', 'Cognitive issues', 'Addiction', 'Injury'],
    popularIn: ['UK', 'US'],
  },
  {
    id: 'ghb',
    nameKey: 'substance.ghb',
    category: 'depressant',
    description: 'GHB is a central nervous system depressant.',
    effects: ['Euphoria', 'Relaxation', 'Sedation', 'Enhanced emotions'],
    risks: ['Respiratory depression', 'Coma', 'Addiction', 'Seizures'],
    popularIn: ['UK', 'US'],
  },
  {
    id: 'inhalants',
    nameKey: 'substance.inhalants',
    category: 'inhalant',
    description: 'Inhalants are volatile substances that produce chemical vapors.',
    effects: ['Euphoria', 'Dizziness', 'Slurred speech', 'Nausea'],
    risks: ['Brain damage', 'Organ damage', 'Sudden death', 'Addiction'],
    popularIn: ['BD', 'IN', 'PK'],
  },
];

export const drugInteractions: Record<string, Record<string, { level: string; description: string }>> = {
  alcohol: {
    benzodiazepines: { level: 'lifeThreatening', description: 'Severe respiratory depression' },
    opioids: { level: 'lifeThreatening', description: 'Severe respiratory depression' },
    ghb: { level: 'lifeThreatening', description: 'Severe sedation and respiratory depression' },
    inhalants: { level: 'danger', description: 'Increased cardiac risk' },
  },
  benzodiazepines: {
    alcohol: { level: 'lifeThreatening', description: 'Severe respiratory depression' },
    opioids: { level: 'lifeThreatening', description: 'Severe respiratory depression' },
    ghb: { level: 'danger', description: 'Increased sedation' },
  },
  opioids: {
    alcohol: { level: 'lifeThreatening', description: 'Severe respiratory depression' },
    benzodiazepines: { level: 'lifeThreatening', description: 'Severe respiratory depression' },
    cocaine: { level: 'danger', description: 'Increased cardiac stress' },
  },
  cocaine: {
    opioids: { level: 'danger', description: 'Increased cardiac stress' },
    amphetamines: { level: 'danger', description: 'Cardiac overload' },
    alcohol: { level: 'caution', description: 'Increased toxicity' },
  },
  amphetamines: {
    cocaine: { level: 'danger', description: 'Cardiac overload' },
    mdma: { level: 'danger', description: 'Serotonin syndrome risk' },
  },
  mdma: {
    amphetamines: { level: 'danger', description: 'Serotonin syndrome risk' },
    lsd: { level: 'caution', description: 'Unpredictable effects' },
    alcohol: { level: 'caution', description: 'Dehydration risk' },
  },
  lsd: {
    mdma: { level: 'caution', description: 'Unpredictable effects' },
    ketamine: { level: 'caution', description: 'Unpredictable psychological effects' },
  },
  ketamine: {
    lsd: { level: 'caution', description: 'Unpredictable psychological effects' },
    ghb: { level: 'danger', description: 'Severe sedation' },
  },
  ghb: {
    alcohol: { level: 'lifeThreatening', description: 'Severe respiratory depression' },
    benzodiazepines: { level: 'danger', description: 'Increased sedation' },
    ketamine: { level: 'danger', description: 'Severe sedation' },
  },
};