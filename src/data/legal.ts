import { Country } from '../contexts/AppContext';

export type LegalStatus = 'legal' | 'illegal' | 'prescription' | 'decriminalized';

export interface LegalInfo {
  status: LegalStatus;
  acts: string[];
  punishments: LegalPunishment[];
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
      punishments: [
        { quantity: 'Up to 100g (Personal Use)', punishment: '6 months to 2 years imprisonment' },
        { quantity: '100g to 1kg', punishment: '2 to 5 years imprisonment' },
        { quantity: 'Over 1kg (Commercial)', punishment: '5 to 10 years or Life Imprisonment' },
      ],
      suggestions: ['Avoid entirely in Bangladesh', 'Know the severe penalties', 'Stay safe'],
    },
    IN: {
      status: 'illegal',
      acts: ['NDPS Act 1985'],
      punishments: [
        { quantity: 'Small Quantity', punishment: '1 year imprisonment + Fine' },
        { quantity: 'Commercial Quantity', punishment: '10-20 years + Fine' },
        { quantity: 'Repeat Offense', punishment: 'Death Penalty possible' },
      ],
      suggestions: ['Never carry outside home', 'Know state-specific laws vary', 'Seek help if struggling'],
    },
    PK: {
      status: 'illegal',
      acts: ['Control of Narcotic Substances Act'],
      punishments: [
        { quantity: 'Possession', punishment: 'Imprisonment + Fine' },
        { quantity: 'Trafficking', punishment: 'Life Imprisonment' },
      ],
      suggestions: ['Avoid entirely', 'Know the risks', 'Stay safe'],
    },
    UK: {
      status: 'illegal',
      acts: ['Misuse of Drugs Act 1971'],
      punishments: [
        { quantity: 'Possession', punishment: 'Up to 5 years + Unlimited Fine' },
        { quantity: 'Supply', punishment: 'Up to 14 years + Unlimited Fine' },
      ],
      suggestions: ['Never use in public', 'Know the legal risks', 'Seek support'],
    },
    US: {
      status: 'decriminalized',
      acts: ['State-specific laws (legal in many states)'],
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
      acts: ['Narcotics Control Act 2018 (Strictest)'],
      punishments: [
        { quantity: 'Small Amount', punishment: '5+ years to Life Imprisonment' },
        { quantity: 'Large Amount', punishment: 'Life Imprisonment or DEATH PENALTY' },
      ],
      suggestions: ['Avoid completely - extreme penalties', 'Death penalty possible for large amounts', 'Seek help immediately'],
    },
    IN: {
      status: 'illegal',
      acts: ['NDPS Act 1985'],
      punishments: [
        { quantity: 'Small Quantity', punishment: '1-2 years + Fine' },
        { quantity: 'Commercial', punishment: '10-20 years + Fine' },
      ],
      suggestions: ['Never possess', 'Severe penalties', 'Seek treatment if addicted'],
    },
    PK: {
      status: 'illegal',
      acts: ['Control of Narcotic Substances Act'],
      punishments: [
        { quantity: 'Possession', punishment: 'Imprisonment' },
        { quantity: 'Trafficking', punishment: 'Death Penalty possible' },
      ],
      suggestions: ['Avoid entirely', 'Severe penalties', 'Get help'],
    },
    UK: {
      status: 'illegal',
      acts: ['Misuse of Drugs Act - Class A'],
      punishments: [
        { quantity: 'Possession', punishment: 'Up to 7 years + Unlimited Fine' },
        { quantity: 'Supply', punishment: 'Up to Life + Unlimited Fine' },
      ],
      suggestions: ['Never use', 'Very severe penalties', 'Seek help'],
    },
    US: {
      status: 'illegal',
      acts: ['Controlled Substances Act - Schedule II'],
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
      punishments: [
        { quantity: 'Legal for adults', punishment: 'Regulated sale' },
      ],
      suggestions: ['Never drink and drive', 'Know your limits', 'Stay hydrated'],
    },
    IN: {
      status: 'legal',
      acts: ['State-specific liquor laws'],
      punishments: [
        { quantity: 'Legal', punishment: 'Varies by state' },
      ],
      suggestions: ['Drink responsibly', 'Never drive after drinking', 'Know local laws'],
    },
    PK: {
      status: 'illegal',
      acts: ['Prohibition Enforced in Balochistan'],
      punishments: [
        { quantity: 'Prohibited', punishment: 'Fines and imprisonment' },
      ],
      suggestions: ['Avoid entirely', 'Know local regulations', 'Stay safe'],
    },
    UK: {
      status: 'legal',
      acts: ['Licensing Act 2003'],
      punishments: [
        { quantity: 'Legal 18+', punishment: 'Public drinking restricted' },
      ],
      suggestions: ['Drink responsibly', 'Know your limits', 'Plan your journey home'],
    },
    US: {
      status: 'legal',
      acts: ['State alcohol laws'],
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
      punishments: [
        { quantity: 'Possession', punishment: 'Up to Life + Death Penalty' },
      ],
      suggestions: ['Never use alone', 'Carry naloxone if available', 'Seek treatment'],
    },
    IN: {
      status: 'illegal',
      acts: ['NDPS Act'],
      punishments: [
        { quantity: 'Small Quantity', punishment: 'Up to 1 year + Fine' },
        { quantity: 'Traffic/Big', punishment: '10-20 years + Death' },
      ],
      suggestions: ['Never use alone', 'Use harm reduction services', 'Seek treatment'],
    },
    PK: {
      status: 'illegal',
      acts: ['Control of Narcotic Substances Act'],
      punishments: [
        { quantity: 'Possession', punishment: 'Imprisonment' },
      ],
      suggestions: ['Never inject alone', 'Carry naloxone', 'Access treatment programs'],
    },
    UK: {
      status: 'illegal',
      acts: ['Misuse of Drugs Act - Class A'],
      punishments: [
        { quantity: 'Possession', punishment: '7 years + Unlimited Fine' },
      ],
      suggestions: ['Never use alone', 'Use needle exchange', 'Seek treatment'],
    },
    US: {
      status: 'prescription',
      acts: ['Controlled Substances Act'],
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
      punishments: [
        { quantity: 'Public smoking', punishment: 'Banned in public places' },
      ],
      suggestions: ['Consider quitting', 'Avoid smoking in public', 'Be mindful of others'],
    },
    IN: {
      status: 'legal',
      acts: ['Cigarettes and Other Tobacco Products Act (COTPA)'],
      punishments: [
        { quantity: 'Public smoking', punishment: 'Ban + penalties' },
      ],
      suggestions: ['Consider quitting', 'Avoid smoking in public', 'Use cessation support'],
    },
    PK: {
      status: 'legal',
      acts: ['Prohibition on smoking in public places'],
      punishments: [
        { quantity: 'Public smoking', punishment: 'Fines' },
      ],
      suggestions: ['Consider quitting', 'Avoid smoking in public', 'Seek support'],
    },
    UK: {
      status: 'legal',
      acts: ['Health Act 2006', 'Standardized Packaging Regulations'],
      punishments: [
        { quantity: 'Legal', punishment: 'Taxed + age restricted' },
      ],
      suggestions: ['Use NHS quit services', 'Avoid smoking in public', 'Consider vaping'],
    },
    US: {
      status: 'legal',
      acts: ['State and federal regulations'],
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
      punishments: [
        { quantity: 'Prescription', punishment: 'Required' },
      ],
      suggestions: ['Take as prescribed', 'Never share', 'Store safely'],
    },
    IN: {
      status: 'prescription',
      acts: ['Drugs and Cosmetics Act'],
      punishments: [
        { quantity: 'Prescription', punishment: 'Required' },
      ],
      suggestions: ['Follow prescription', 'Never share', 'Monitor usage'],
    },
    PK: {
      status: 'prescription',
      acts: ['Drugs Act'],
      punishments: [
        { quantity: 'Prescription', punishment: 'Required' },
      ],
      suggestions: ['Take as directed', 'Never share', 'Seek help if dependent'],
    },
    UK: {
      status: 'prescription',
      acts: ['Misuse of Drugs Act - Class C'],
      punishments: [
        { quantity: 'Prescription', punishment: 'Controlled - prescription only' },
      ],
      suggestions: ['Take as prescribed', 'Short-term use only', 'Never mix with alcohol'],
    },
    US: {
      status: 'prescription',
      acts: ['Controlled Substances Act - Schedule IV'],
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
      punishments: [
        { quantity: 'Possession', punishment: 'Up to Life' },
      ],
      suggestions: ['Avoid entirely', 'Know the severe risks'],
    },
    IN: {
      status: 'illegal',
      acts: ['NDPS Act'],
      punishments: [
        { quantity: 'Small', punishment: '1 year + Fine' },
        { quantity: 'Commercial', punishment: '10-20 years + Fine' },
      ],
      suggestions: ['Never use', 'Seek support if struggling'],
    },
    PK: {
      status: 'illegal',
      acts: ['Control of Narcotic Substances Act'],
      punishments: [
        { quantity: 'Possession', punishment: 'Imprisonment' },
      ],
      suggestions: ['Avoid entirely', 'Access harm reduction'],
    },
    UK: {
      status: 'illegal',
      acts: ['Misuse of Drugs Act - Class A'],
      punishments: [
        { quantity: 'Possession', punishment: '7 years + Unlimited Fine' },
      ],
      suggestions: ['Avoid entirely', 'Seek support'],
    },
    US: {
      status: 'illegal',
      acts: ['Controlled Substances Act - Schedule II'],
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
      punishments: [
        { quantity: 'Possession', punishment: '7 years + Unlimited Fine' },
      ],
      suggestions: ['Stay hydrated', 'Test substances', 'Never mix with antidepressants'],
    },
    US: {
      status: 'illegal',
      acts: ['Controlled Substances Act - Schedule I'],
      punishments: [
        { quantity: 'Possession', punishment: 'Up to 1 year (first) + Fine' },
      ],
      suggestions: ['Never mix with SSRIs', 'Stay hydrated', 'Seek help if struggling'],
    },
  },
};