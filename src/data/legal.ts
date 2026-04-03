import { Country } from '../contexts/AppContext';

export type LegalStatus = 'legal' | 'illegal' | 'prescription' | 'decriminalized';

export interface LegalInfo {
  status: LegalStatus;
  acts: string[];
  penalties: string[];
  suggestions: string[];
}

export type SubstanceLegal = Partial<Record<NonNullable<Country>, LegalInfo>>;

export const legalData: Record<string, SubstanceLegal> = {
  alcohol: {
    BD: {
      status: 'legal',
      acts: ['Bangladesh Alcohol Act (to be repealed)'],
      penalties: ['Production/distribution is regulated', 'Sale to minors prohibited'],
      suggestions: ['Never drink and drive', 'Know your limits', 'Stay hydrated'],
    },
    IN: {
      status: 'legal',
      acts: ['State-specific liquor laws'],
      penalties: ['Varies by state', 'Public drinking banned in many states'],
      suggestions: ['Drink responsibly', 'Never drive after drinking', 'Know local laws'],
    },
    PK: {
      status: 'illegal',
      acts: ['Prohibition Enforced in Balochistan', 'Provincial regulations vary'],
      penalties: ['Fines and imprisonment', 'Whipping in some areas'],
      suggestions: ['Avoid entirely', 'Know local regulations', 'Stay safe'],
    },
    UK: {
      status: 'legal',
      acts: ['Licensing Act 2003'],
      penalties: ['Public drinking prohibited in some areas', 'Drunk and disorderly conduct'],
      suggestions: ['Drink responsibly', 'Know your limits', 'Plan your journey home'],
    },
    US: {
      status: 'legal',
      acts: ['State alcohol laws'],
      penalties: ['DUIs', 'Public drinking violations'],
      suggestions: ['Drink responsibly', 'Never drink and drive', 'Know your limits'],
    },
  },
  tobacco: {
    BD: {
      status: 'legal',
      acts: ['Smoking in Public Places Prohibition Act'],
      penalties: ['Public smoking ban', ' Advertisement restrictions'],
      suggestions: ['Consider quitting', 'Avoid smoking in public', 'Be mindful of others'],
    },
    IN: {
      status: 'legal',
      acts: ['Cigarettes and Other Tobacco Products Act (COTPA)'],
      penalties: ['Public smoking banned', 'Sale to minors prohibited'],
      suggestions: ['Consider quitting', 'Avoid smoking in public', 'Use cessation support'],
    },
    PK: {
      status: 'legal',
      acts: ['Prohibition on smoking in public places'],
      penalties: ['Public smoking fines', 'Sale restrictions'],
      suggestions: ['Consider quitting', 'Avoid smoking in public', 'Seek support'],
    },
    UK: {
      status: 'legal',
      acts: ['Health Act 2006', 'Standardized Packaging Regulations'],
      penalties: ['Public smoking bans', 'Taxation'],
      suggestions: ['Use NHS quit services', 'Avoid smoking in public', 'Consider vaping'],
    },
    US: {
      status: 'legal',
      acts: ['State and federal regulations'],
      penalties: ['Public smoking bans', 'Age restrictions (21+)'],
      suggestions: ['Use quit aids', 'Avoid smoking in public', 'Try cessation programs'],
    },
  },
  cannabis: {
    BD: {
      status: 'illegal',
      acts: ['Narcotics Control Act'],
      penalties: ['Up to life imprisonment', 'Fines'],
      suggestions: ['Avoid entirely', 'Know the risks', 'Stay safe'],
    },
    IN: {
      status: 'illegal',
      acts: ['NDPS Act'],
      penalties: ['Up to 20 years imprisonment', 'Fines'],
      suggestions: ['Avoid entirely', 'Know the laws', 'Seek support if needed'],
    },
    PK: {
      status: 'illegal',
      acts: ['Control of Narcotic Substances Act'],
      penalties: ['Imprisonment', 'Fines'],
      suggestions: ['Avoid entirely', 'Stay informed', 'Seek help if struggling'],
    },
    UK: {
      status: 'illegal',
      acts: ['Misuse of Drugs Act'],
      penalties: ['Up to 5 years imprisonment', 'Unlimited fine'],
      suggestions: ['Avoid entirely', 'Know the legal risks', 'Seek support'],
    },
    US: {
      status: 'decriminalized',
      acts: ['State-specific laws'],
      penalties: ['Varies by state - legal in many, illegal in some'],
      suggestions: ['Know your state laws', 'Never drive under influence', 'Use responsibly if legal'],
    },
  },
  opioids: {
    BD: {
      status: 'illegal',
      acts: ['Narcotics Control Act'],
      penalties: ['Up to life imprisonment', 'Death penalty possible'],
      suggestions: ['Never use alone', 'Carry naloxone if available', 'Seek treatment'],
    },
    IN: {
      status: 'illegal',
      acts: ['NDPS Act'],
      penalties: ['Up to life imprisonment', 'Death penalty for trafficking'],
      suggestions: ['Never share needles', 'Use harm reduction services', 'Seek treatment'],
    },
    PK: {
      status: 'illegal',
      acts: ['Control of Narcotic Substances Act'],
      penalties: ['Imprisonment', 'Fines'],
      suggestions: ['Never inject alone', 'Carry naloxone', 'Access treatment programs'],
    },
    UK: {
      status: 'illegal',
      acts: ['Misuse of Drugs Act'],
      penalties: ['Up to life imprisonment', 'Unlimited fine'],
      suggestions: ['Never use alone', 'Use needle exchange', 'Seek treatment'],
    },
    US: {
      status: 'prescription',
      acts: ['Controlled Substances Act'],
      penalties: ['Prescription required', 'Illegal possession'],
      suggestions: ['Take as prescribed', 'Never share meds', 'Proper disposal'],
    },
  },
  benzodiazepines: {
    BD: {
      status: 'prescription',
      acts: ['Drugs and Cosmetics Act'],
      penalties: ['Prescription required'],
      suggestions: ['Take as prescribed', 'Never share', 'Store safely'],
    },
    IN: {
      status: 'prescription',
      acts: ['Drugs and Cosmetics Act'],
      penalties: ['Prescription required'],
      suggestions: ['Follow prescription', 'Never share', 'Monitor usage'],
    },
    PK: {
      status: 'prescription',
      acts: ['Drugs Act'],
      penalties: ['Prescription required'],
      suggestions: ['Take as directed', 'Never share', 'Seek help if dependent'],
    },
    UK: {
      status: 'prescription',
      acts: ['Misuse of Drugs Act'],
      penalties: ['Class C controlled substance', 'Prescription required'],
      suggestions: ['Take as prescribed', 'Short-term use only', 'Never mix with alcohol'],
    },
    US: {
      status: 'prescription',
      acts: ['Controlled Substances Act - Schedule IV'],
      penalties: ['Prescription required', 'Trackable'],
      suggestions: ['Take exactly as prescribed', 'Never mix with other depressants', 'Dispose properly'],
    },
  },
  cocaine: {
    BD: {
      status: 'illegal',
      acts: ['Narcotics Control Act'],
      penalties: ['Up to life imprisonment'],
      suggestions: ['Avoid entirely', 'Know the severe risks'],
    },
    IN: {
      status: 'illegal',
      acts: ['NDPS Act'],
      penalties: ['Up to life imprisonment'],
      suggestions: ['Never use', 'Seek support if struggling'],
    },
    PK: {
      status: 'illegal',
      acts: ['Control of Narcotic Substances Act'],
      penalties: ['Imprisonment'],
      suggestions: ['Avoid entirely', 'Access harm reduction'],
    },
    UK: {
      status: 'illegal',
      acts: ['Misuse of Drugs Act - Class A'],
      penalties: ['Up to life imprisonment', 'Unlimited fine'],
      suggestions: ['Avoid entirely', 'Seek support'],
    },
    US: {
      status: 'illegal',
      acts: ['Controlled Substances Act - Schedule II'],
      penalties: ['Up to life imprisonment', 'Fines'],
      suggestions: ['Avoid entirely', 'Seek treatment if needed'],
    },
  },
};