import { Country } from '../contexts/AppContext';

export type LegalStatus = 'legal' | 'illegal' | 'prescription' | 'decriminalized';

export interface LegalInfo {
  status: LegalStatus;
  acts: string[];
  punishments: LegalPunishment[];
  casualPunishment: string;
  suggestions: string[];
}

export interface LegalPunishment {
  quantity: string;
  punishment: string;
}

export type SubstanceLegal = Partial<Record<NonNullable<Country>, LegalInfo>>;

export const legalData: Record<string, SubstanceLegal> = {
  cannabis: {
    BD: {
      status: 'illegal',
      acts: ['Narcotics Control Act 2018'],
      casualPunishment: 'Up to 100g = 6mo–2yrs imprisonment. Over 1kg = 5–10yrs. Advice: Don\'t carry it; it\'s not worth the record.',
      punishments: [
        { quantity: 'Up to 100g (Personal Use)', punishment: '6 months to 2 years imprisonment' },
        { quantity: '100g to 1kg', punishment: '2 to 5 years imprisonment' },
        { quantity: 'Over 1kg (Commercial)', punishment: '5 to 10 years or Life Imprisonment' },
      ],
      suggestions: ['Don\'t carry it in Bangladesh', 'It\'s not worth the record', 'Stay safe - avoid entirely'],
    },
    IN: {
      status: 'illegal',
      acts: ['NDPS Act 1985'],
      casualPunishment: 'Varies by state. Small quantity = 1yr + fine. Commercial quantity = 10–20yrs. Repeated offense = Death Penalty.',
      punishments: [
        { quantity: 'Small Quantity', punishment: '1 year imprisonment + Fine' },
        { quantity: 'Commercial Quantity', punishment: '10-20 years + Fine' },
        { quantity: 'Repeat Offense', punishment: 'Death Penalty possible' },
      ],
      suggestions: ['Never carry outside home', 'State laws vary - know your state', 'Seek help if struggling'],
    },
    PK: {
      status: 'illegal',
      acts: ['Control of Narcotic Substances Act'],
      casualPunishment: 'Possession = Imprisonment + Fine. Trafficking = Life Imprisonment.',
      punishments: [
        { quantity: 'Possession', punishment: 'Imprisonment + Fine' },
        { quantity: 'Trafficking', punishment: 'Life Imprisonment' },
      ],
      suggestions: ['Avoid entirely', 'Know the risks', 'Stay safe'],
    },
    UK: {
      status: 'illegal',
      acts: ['Misuse of Drugs Act 1971'],
      casualPunishment: 'Possession = Up to 5 years + Unlimited Fine. Supply = Up to 14 years.',
      punishments: [
        { quantity: 'Possession', punishment: 'Up to 5 years + Unlimited Fine' },
        { quantity: 'Supply', punishment: 'Up to 14 years + Unlimited Fine' },
      ],
      suggestions: ['Never use in public', 'Know the legal risks', 'Seek support'],
    },
    US: {
      status: 'decriminalized',
      acts: ['State-specific laws (legal in many states)'],
      casualPunishment: 'Legal for adult use in many states. Illegal states = Misdemeanor/Felony.',
      punishments: [
        { quantity: 'Legal states', punishment: 'Legal for adult use' },
        { quantity: 'Illegal states', punishment: 'Misdemeanor/Felony' },
      ],
      suggestions: ['Know your state laws', 'Never drive under influence', 'Use responsibly if legal'],
    },
  },
  methamphetamine: {
    BD: {
      status: 'illegal',
      acts: ['Narcotics Control Act 2018'],
      casualPunishment: 'EXTREMELY DANGEROUS. Small amounts = 5+ years. Large amounts = Life or Death Penalty.',
      punishments: [
        { quantity: 'Small Amount', punishment: '5+ years to Life Imprisonment' },
        { quantity: 'Large Amount', punishment: 'Life Imprisonment or DEATH PENALTY' },
      ],
      suggestions: ['AVOID COMPLETELY - extreme penalties', 'Death penalty possible for large amounts', 'Seek help immediately'],
    },
    IN: {
      status: 'illegal',
      acts: ['NDPS Act 1985'],
      casualPunishment: 'Small quantity = 1-2 years + Fine. Commercial = 10-20 years + Fine.',
      punishments: [
        { quantity: 'Small Quantity', punishment: '1-2 years + Fine' },
        { quantity: 'Commercial', punishment: '10-20 years + Fine' },
      ],
      suggestions: ['Never possess', 'Severe penalties', 'Seek treatment if addicted'],
    },
    PK: {
      status: 'illegal',
      acts: ['Control of Narcotic Substances Act'],
      casualPunishment: 'Possession = Imprisonment. Trafficking = Death Penalty possible.',
      punishments: [
        { quantity: 'Possession', punishment: 'Imprisonment' },
        { quantity: 'Trafficking', punishment: 'Death Penalty possible' },
      ],
      suggestions: ['Avoid entirely', 'Severe penalties', 'Get help'],
    },
    UK: {
      status: 'illegal',
      acts: ['Misuse of Drugs Act - Class A'],
      casualPunishment: 'Possession = Up to 7 years + Unlimited Fine. Supply = Up to Life + Unlimited Fine.',
      punishments: [
        { quantity: 'Possession', punishment: 'Up to 7 years + Unlimited Fine' },
        { quantity: 'Supply', punishment: 'Up to Life + Unlimited Fine' },
      ],
      suggestions: ['Never use', 'Very severe penalties', 'Seek help'],
    },
    US: {
      status: 'illegal',
      acts: ['Controlled Substances Act - Schedule II'],
      casualPunishment: 'Simple possession = Up to 1 year + Fine. Trafficking = Up to Life + Fine.',
      punishments: [
        { quantity: 'Simple Possession', punishment: 'Up to 1 year + Fine' },
        { quantity: 'Trafficking', punishment: 'Up to Life + Fine' },
      ],
      suggestions: ['Never possess', 'Severe federal penalties', 'Seek treatment'],
    },
  },
  alcohol: {
    BD: {
      status: 'legal',
      acts: ['Bangladesh Alcohol Act'],
      casualPunishment: 'Legal for adults. Never drink and drive.',
      punishments: [
        { quantity: 'Legal for adults', punishment: 'Regulated sale' },
      ],
      suggestions: ['Never drink and drive', 'Know your limits', 'Stay hydrated'],
    },
    IN: {
      status: 'legal',
      acts: ['State-specific liquor laws'],
      casualPunishment: 'Varies by state. Public drinking banned in many states.',
      punishments: [
        { quantity: 'Legal', punishment: 'Varies by state' },
      ],
      suggestions: ['Drink responsibly', 'Never drive after drinking', 'Know local laws'],
    },
    PK: {
      status: 'illegal',
      acts: ['Prohibition Enforced in Balochistan'],
      casualPunishment: 'Prohibited in Balochistan. Fines and imprisonment.',
      punishments: [
        { quantity: 'Prohibited', punishment: 'Fines and imprisonment' },
      ],
      suggestions: ['Avoid entirely', 'Know local regulations', 'Stay safe'],
    },
    UK: {
      status: 'legal',
      acts: ['Licensing Act 2003'],
      casualPunishment: 'Legal 18+. Public drinking restricted.',
      punishments: [
        { quantity: 'Legal 18+', punishment: 'Public drinking restricted' },
      ],
      suggestions: ['Drink responsibly', 'Know your limits', 'Plan your journey home'],
    },
    US: {
      status: 'legal',
      acts: ['State alcohol laws'],
      casualPunishment: 'Legal 21+. DUIs are serious charges.',
      punishments: [
        { quantity: 'Legal 21+', punishment: 'DUIs - serious charges' },
      ],
      suggestions: ['Drink responsibly', 'Never drink and drive', 'Know your limits'],
    },
  },
  opioids: {
    BD: {
      status: 'illegal',
      acts: ['Narcotics Control Act'],
      casualPunishment: 'Possession = Up to Life + Death Penalty possible.',
      punishments: [
        { quantity: 'Possession', punishment: 'Up to Life + Death Penalty' },
      ],
      suggestions: ['Never use alone', 'Carry naloxone if available', 'Seek treatment'],
    },
    IN: {
      status: 'illegal',
      acts: ['NDPS Act'],
      casualPunishment: 'Small = 1yr. Big quantity = 10-20 years + Death.',
      punishments: [
        { quantity: 'Small Quantity', punishment: 'Up to 1 year + Fine' },
        { quantity: 'Traffic/Big', punishment: '10-20 years + Death' },
      ],
      suggestions: ['Never use alone', 'Use harm reduction services', 'Seek treatment'],
    },
    PK: {
      status: 'illegal',
      acts: ['Control of Narcotic Substances Act'],
      casualPunishment: 'Possession = Imprisonment.',
      punishments: [
        { quantity: 'Possession', punishment: 'Imprisonment' },
      ],
      suggestions: ['Never inject alone', 'Carry naloxone', 'Access treatment programs'],
    },
    UK: {
      status: 'illegal',
      acts: ['Misuse of Drugs Act - Class A'],
      casualPunishment: 'Possession = 7 years + Unlimited Fine.',
      punishments: [
        { quantity: 'Possession', punishment: '7 years + Unlimited Fine' },
      ],
      suggestions: ['Never use alone', 'Use needle exchange', 'Seek treatment'],
    },
    US: {
      status: 'prescription',
      acts: ['Controlled Substances Act'],
      casualPunishment: 'Must have valid prescription.',
      punishments: [
        { quantity: 'Prescription', punishment: 'Must have prescription' },
      ],
      suggestions: ['Take as prescribed', 'Never share meds', 'Proper disposal'],
    },
  },
  tobacco: {
    BD: {
      status: 'legal',
      acts: ['Smoking in Public Places Prohibition Act'],
      casualPunishment: 'Banned in public places.',
      punishments: [
        { quantity: 'Public smoking', punishment: 'Banned in public places' },
      ],
      suggestions: ['Consider quitting', 'Avoid smoking in public', 'Be mindful of others'],
    },
    IN: {
      status: 'legal',
      acts: ['Cigarettes and Other Tobacco Products Act (COTPA)'],
      casualPunishment: 'Public smoking banned + penalties.',
      punishments: [
        { quantity: 'Public smoking', punishment: 'Ban + penalties' },
      ],
      suggestions: ['Consider quitting', 'Avoid smoking in public', 'Use cessation support'],
    },
    PK: {
      status: 'legal',
      acts: ['Prohibition on smoking in public places'],
      casualPunishment: 'Public smoking = Fines.',
      punishments: [
        { quantity: 'Public smoking', punishment: 'Fines' },
      ],
      suggestions: ['Consider quitting', 'Avoid smoking in public', 'Seek support'],
    },
    UK: {
      status: 'legal',
      acts: ['Health Act 2006', 'Standardized Packaging Regulations'],
      casualPunishment: 'Taxed + age restricted.',
      punishments: [
        { quantity: 'Legal', punishment: 'Taxed + age restricted' },
      ],
      suggestions: ['Use NHS quit services', 'Avoid smoking in public', 'Consider vaping'],
    },
    US: {
      status: 'legal',
      acts: ['State and federal regulations'],
      casualPunishment: 'Age 21+ restrictions apply.',
      punishments: [
        { quantity: 'Legal', punishment: 'Age 21+ restrictions' },
      ],
      suggestions: ['Use quit aids', 'Avoid smoking in public', 'Try cessation programs'],
    },
  },
  benzodiazepines: {
    BD: {
      status: 'prescription',
      acts: ['Drugs and Cosmetics Act'],
      casualPunishment: 'Prescription required.',
      punishments: [
        { quantity: 'Prescription', punishment: 'Required' },
      ],
      suggestions: ['Take as prescribed', 'Never share', 'Store safely'],
    },
    IN: {
      status: 'prescription',
      acts: ['Drugs and Cosmetics Act'],
      casualPunishment: 'Prescription required.',
      punishments: [
        { quantity: 'Prescription', punishment: 'Required' },
      ],
      suggestions: ['Follow prescription', 'Never share', 'Monitor usage'],
    },
    PK: {
      status: 'prescription',
      acts: ['Drugs Act'],
      casualPunishment: 'Prescription required.',
      punishments: [
        { quantity: 'Prescription', punishment: 'Required' },
      ],
      suggestions: ['Take as directed', 'Never share', 'Seek help if dependent'],
    },
    UK: {
      status: 'prescription',
      acts: ['Misuse of Drugs Act - Class C'],
      casualPunishment: 'Controlled - prescription only.',
      punishments: [
        { quantity: 'Prescription', punishment: 'Controlled - prescription only' },
      ],
      suggestions: ['Take as prescribed', 'Short-term use only', 'Never mix with alcohol'],
    },
    US: {
      status: 'prescription',
      acts: ['Controlled Substances Act - Schedule IV'],
      casualPunishment: 'Trackable + prescription required.',
      punishments: [
        { quantity: 'Prescription', punishment: 'Trackable + prescription' },
      ],
      suggestions: ['Take exactly as prescribed', 'Never mix with other depressants', 'Dispose properly'],
    },
  },
  cocaine: {
    BD: {
      status: 'illegal',
      acts: ['Narcotics Control Act'],
      casualPunishment: 'Possession = Up to Life.',
      punishments: [
        { quantity: 'Possession', punishment: 'Up to Life' },
      ],
      suggestions: ['Avoid entirely', 'Know the severe risks'],
    },
    IN: {
      status: 'illegal',
      acts: ['NDPS Act'],
      casualPunishment: 'Small = 1yr + Fine. Commercial = 10-20 years + Fine.',
      punishments: [
        { quantity: 'Small', punishment: '1 year + Fine' },
        { quantity: 'Commercial', punishment: '10-20 years + Fine' },
      ],
      suggestions: ['Never use', 'Seek support if struggling'],
    },
    PK: {
      status: 'illegal',
      acts: ['Control of Narcotic Substances Act'],
      casualPunishment: 'Possession = Imprisonment.',
      punishments: [
        { quantity: 'Possession', punishment: 'Imprisonment' },
      ],
      suggestions: ['Avoid entirely', 'Access harm reduction'],
    },
    UK: {
      status: 'illegal',
      acts: ['Misuse of Drugs Act - Class A'],
      casualPunishment: 'Possession = 7 years + Unlimited Fine.',
      punishments: [
        { quantity: 'Possession', punishment: '7 years + Unlimited Fine' },
      ],
      suggestions: ['Avoid entirely', 'Seek support'],
    },
    US: {
      status: 'illegal',
      acts: ['Controlled Substances Act - Schedule II'],
      casualPunishment: 'Possession = Up to Life + Fine.',
      punishments: [
        { quantity: 'Possession', punishment: 'Up to Life + Fine' },
      ],
      suggestions: ['Avoid entirely', 'Seek treatment if needed'],
    },
  },
  mdma: {
    UK: {
      status: 'illegal',
      acts: ['Misuse of Drugs Act - Class A'],
      casualPunishment: 'Possession = 7 years + Unlimited Fine.',
      punishments: [
        { quantity: 'Possession', punishment: '7 years + Unlimited Fine' },
      ],
      suggestions: ['Stay hydrated', 'Test substances', 'Never mix with antidepressants'],
    },
    US: {
      status: 'illegal',
      acts: ['Controlled Substances Act - Schedule I'],
      casualPunishment: 'First offense = Up to 1 year + Fine.',
      punishments: [
        { quantity: 'Possession', punishment: 'Up to 1 year (first) + Fine' },
      ],
      suggestions: ['Never mix with SSRIs', 'Stay hydrated', 'Seek help if struggling'],
    },
  },
};