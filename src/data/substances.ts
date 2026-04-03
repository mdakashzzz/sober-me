export interface Substance {
  id: string;
  nameKey: string;
  category: string;
  description: string;
  effects: string[];
  risks: string[];
  harmReduction: string[];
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
    harmReduction: ['Never drink and drive', 'Know your limits', 'Stay hydrated', 'Never mix with other substances'],
    popularIn: ['BD', 'IN', 'PK', 'UK', 'US'],
  },
  {
    id: 'tobacco',
    nameKey: 'substance.tobacco',
    category: 'stimulant',
    description: 'Tobacco contains nicotine, a stimulant that increases heart rate and blood pressure.',
    effects: ['Increased alertness', 'Enhanced focus', 'Elevated mood'],
    risks: ['Lung cancer', 'Heart disease', 'Respiratory issues', 'Addiction'],
    harmReduction: ['Consider quitting', 'Avoid smoking in public', 'Use cessation support'],
    popularIn: ['BD', 'IN', 'PK', 'UK', 'US'],
  },
  {
    id: 'cannabis',
    nameKey: 'substance.cannabis',
    category: 'cannabinoid',
    description: 'Cannabis (Weed/Ganja/Weed) - A psychoactive drug from the Cannabis plant. Used for relaxation but can cause memory issues, anxiety, and paranoia. Popular in South Asia and some legal in Western countries.',
    effects: ['Relaxation', 'Euphoria', 'Altered perception', 'Increased appetite'],
    risks: ['Memory issues', 'Anxiety', 'Paranoia', 'Respiratory problems'],
    harmReduction: ['Avoid mixing with alcohol', 'Stay hydrated', 'Use in a safe environment', 'Know your limits'],
    popularIn: ['BD', 'IN', 'PK'],
  },
  {
    id: 'methamphetamine',
    nameKey: 'substance.meth',
    category: 'stimulant',
    description: 'Methamphetamine (Yaba/Ice) - A potent central nervous system stimulant. Highly addictive with severe health consequences. Can cause heart problems, psychosis, and brain damage. EXTREMELY DANGEROUS.',
    effects: ['Increased energy', 'Euphoria', 'Enhanced focus', 'Reduced appetite'],
    risks: ['Heart problems', 'Psychosis', 'Addiction', 'Brain damage', 'Overheating', 'Death'],
    harmReduction: ['HIGH RISK OF OVERHEATING - stay hydrated', 'Dangerous with antidepressants', 'Never mix with other stimulants', 'Seek help immediately if overheating'],
    popularIn: ['BD', 'IN', 'PK'],
  },
  {
    id: 'opioids',
    nameKey: 'substance.opioids',
    category: 'depressant',
    description: 'Opioids are powerful pain-relieving drugs (Heroin, Morphine) that can cause drowsiness and euphoria.',
    effects: ['Pain relief', 'Euphoria', 'Sedation', 'Relaxation'],
    risks: ['Respiratory depression', 'Addiction', 'Overdose', 'Death'],
    harmReduction: ['Never use alone', 'Carry naloxone if available', 'Use sterile equipment', 'Never mix with alcohol or benzos'],
    popularIn: ['IN', 'PK', 'UK', 'US'],
  },
  {
    id: 'benzodiazepines',
    nameKey: 'substance.benzo',
    category: 'depressant',
    description: 'Benzodiazepines are prescription medications for anxiety and sleep (Valium, Xanax).',
    effects: ['Anxiety reduction', 'Muscle relaxation', 'Sedation', 'Memory issues'],
    risks: ['Addiction', 'Respiratory depression', 'Overdose', 'Cognitive impairment'],
    harmReduction: ['Take as prescribed', 'Never mix with alcohol', 'Short-term use only', 'Never share medications'],
    popularIn: ['IN', 'UK', 'US'],
  },
  {
    id: 'cocaine',
    nameKey: 'substance.cocaine',
    category: 'stimulant',
    description: 'Cocaine is a powerful stimulant that increases energy and confidence.',
    effects: ['Increased energy', 'Euphoria', 'Enhanced focus', 'Reduced appetite'],
    risks: ['Heart problems', 'Addiction', 'Nasal damage', 'Mental health issues'],
    harmReduction: ['Avoid binges', 'Stay hydrated', 'Never mix with other stimulants', 'Know your limits'],
    popularIn: ['IN', 'PK', 'UK', 'US'],
  },
  {
    id: 'amphetamines',
    nameKey: 'substance.amphetamines',
    category: 'stimulant',
    description: 'Amphetamines are stimulants used for ADHD and narcolepsy.',
    effects: ['Increased energy', 'Focus', 'Euphoria', 'Reduced appetite'],
    risks: ['Heart problems', 'Addiction', 'Psychosis', 'Seizures'],
    harmReduction: ['Stay hydrated', 'Eat regular meals', 'Never mix with other stimulants', 'Get adequate sleep'],
    popularIn: ['IN', 'UK', 'US'],
  },
  {
    id: 'mdma',
    nameKey: 'substance.mdma',
    category: 'entactogen',
    description: 'MDMA is a party drug that enhances emotional connections (Ecstasy).',
    effects: ['Emotional openness', 'Increased energy', 'Euphoria', 'Empathy'],
    risks: ['Dehydration', 'Hyperthermia', 'Depression', 'Addiction'],
    harmReduction: ['Stay hydrated - not too much', 'Take breaks in cool places', 'Never mix with antidepressants', 'Test your substances'],
    popularIn: ['UK', 'US'],
  },
  {
    id: 'lsd',
    nameKey: 'substance.lsd',
    category: 'hallucinogen',
    description: 'LSD is a powerful hallucinogen that alters perception.',
    effects: ['Altered perception', 'Visual hallucinations', 'Emotional changes', 'Spiritual experiences'],
    risks: ['Bad trips', 'Psychosis', 'Flashbacks', 'Anxiety'],
    harmReduction: ['Start with small dose', 'Have a tripsitter', 'Never use alone', 'Stay in safe environment'],
    popularIn: ['UK', 'US'],
  },
  {
    id: 'ketamine',
    nameKey: 'substance.ketamine',
    category: 'dissociative',
    description: 'Ketamine is an anesthetic that can cause dissociative effects.',
    effects: ['Dissociation', 'Hallucinations', 'Pain relief', 'Sedation'],
    risks: ['Bladder damage', 'Cognitive issues', 'Addiction', 'Injury'],
    harmReduction: ['Never do alone', 'Keep k-hole falls', 'Stay hydrated', 'Use nasal spray for harm reduction'],
    popularIn: ['UK', 'US'],
  },
  {
    id: 'ghb',
    nameKey: 'substance.ghb',
    category: 'depressant',
    description: 'GHB is a central nervous system depressant.',
    effects: ['Euphoria', 'Relaxation', 'Sedation', 'Enhanced emotions'],
    risks: ['Respiratory depression', 'Coma', 'Addiction', 'Seizures'],
    harmReduction: ['Know your dose precisely', 'Never mix with alcohol', 'Never leave drinks unattended', 'Start with small dose'],
    popularIn: ['UK', 'US'],
  },
  {
    id: 'inhalants',
    nameKey: 'substance.inhalants',
    category: 'inhalant',
    description: 'Inhalants are volatile substances that produce chemical vapors.',
    effects: ['Euphoria', 'Dizziness', 'Slurred speech', 'Nausea'],
    risks: ['Brain damage', 'Organ damage', 'Sudden death', 'Addiction'],
    harmReduction: ['Use in well-ventilated areas', 'Never use from bags', 'Never use alone', 'Seek help for addiction'],
    popularIn: ['BD', 'IN', 'PK'],
  },
];

export const drugInteractions: Record<string, Record<string, { level: string; description: string }>> = {
  alcohol: {
    benzodiazepines: { level: 'lifeThreatening', description: 'High risk of respiratory failure - can cause death' },
    opioids: { level: 'lifeThreatening', description: 'High risk of respiratory failure - can cause death' },
    ghb: { level: 'lifeThreatening', description: 'Severe sedation and respiratory depression - CAN KILL' },
    inhalants: { level: 'danger', description: 'Increased cardiac risk' },
    cannabis: { level: 'caution', description: 'Increases impairment and anxiety' },
  },
  benzodiazepines: {
    alcohol: { level: 'lifeThreatening', description: 'High risk of respiratory failure - can cause death' },
    opioids: { level: 'lifeThreatening', description: 'High risk of respiratory failure - can cause death' },
    ghb: { level: 'danger', description: 'Increased sedation' },
  },
  opioids: {
    alcohol: { level: 'lifeThreatening', description: 'HIGH RISK OF RESPIRATORY FAILURE - CAN KILL' },
    benzodiazepines: { level: 'lifeThreatening', description: 'HIGH RISK OF RESPIRATORY FAILURE - CAN KILL' },
    cocaine: { level: 'danger', description: 'Increased cardiac stress' },
  },
  cocaine: {
    opioids: { level: 'danger', description: 'INCREASED CARDIAC STRESS - Heart attack risk' },
    amphetamines: { level: 'danger', description: 'CARDIAc OVERLOAD - Heart attack risk' },
    alcohol: { level: 'caution', description: 'Increased toxicity' },
  },
  amphetamines: {
    cocaine: { level: 'danger', description: 'CARDIAc OVERLOAD - Heart attack risk' },
    mdma: { level: 'danger', description: 'SEROTONIN SYNDROME - CAN KILL' },
  },
  mdma: {
    amphetamines: { level: 'danger', description: 'SEROTONIN SYNDROME - CAN KILL' },
    antidepressants: { level: 'danger', description: 'SEROTONIN SYNDROME - CAN KILL' },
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
    alcohol: { level: 'lifeThreatening', description: 'Severe respiratory depression - CAN KILL' },
    benzodiazepines: { level: 'danger', description: 'Increased sedation' },
    ketamine: { level: 'danger', description: 'Severe sedation' },
  },
  methamphetamine: {
    alcohol: { level: 'danger', description: 'Unpredictable effects and cardiac stress' },
    antidepressants: { level: 'danger', description: 'SEROTONIN SYNDROME - CAN KILL' },
    cocaine: { level: 'danger', description: 'Extreme heart strain' },
  },
};