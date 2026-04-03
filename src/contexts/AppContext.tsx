'use client';

import React, { createContext, useContext, useState, useMemo, useCallback, ReactNode, useEffect } from 'react';

export type Country = 'BD' | 'IN' | 'PK' | 'UK' | 'US' | null;

export type AppMode = 'none' | 'recovery' | 'harmReduction';

interface CountryInfo {
  code: Country;
  name: string;
  emergencyNumber: string;
  flag: string;
}

const countriesInfo: Record<NonNullable<Country>, CountryInfo> = {
  BD: { code: 'BD', name: 'Bangladesh', emergencyNumber: '999', flag: '🇧🇩' },
  IN: { code: 'IN', name: 'India', emergencyNumber: '112', flag: '🇮🇳' },
  PK: { code: 'PK', name: 'Pakistan', emergencyNumber: '1122', flag: '🇵🇰' },
  UK: { code: 'UK', name: 'United Kingdom', emergencyNumber: '999', flag: '🇬🇧' },
  US: { code: 'US', name: 'United States', emergencyNumber: '911', flag: '🇺🇸' },
};

interface AppContextType {
  country: Country;
  setCountry: (country: Country) => void;
  countryInfo: CountryInfo | null;
  appMode: AppMode;
  setAppMode: (mode: AppMode) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initCountry = (): Country => {
  if (typeof window === 'undefined') return null;
  const saved = localStorage.getItem('country') as Country;
  return saved && countriesInfo[saved] ? saved : null;
};

const initMode = (): AppMode => {
  if (typeof window === 'undefined') return 'none';
  const saved = localStorage.getItem('appMode') as AppMode;
  return saved || 'none';
};

const detectGeo = async (setCountryState: (c: Country) => void) => {
  try {
    const response = await fetch('https://ipapi.co/json/');
    const data = await response.json();
    const countryCode = data.country_code as Country;
    if (countryCode && countriesInfo[countryCode]) {
      setCountryState(countryCode);
      localStorage.setItem('country', countryCode);
    }
  } catch {
    // Silently fail
  }
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [country, setCountryState] = useState<Country>(initCountry);
  const [appMode, setAppModeState] = useState<AppMode>(initMode);

  useEffect(() => {
    if (!country) {
      detectGeo(setCountryState);
    }
  }, []);

  const setCountry = useCallback((newCountry: Country) => {
    setCountryState(newCountry);
    if (newCountry) {
      localStorage.setItem('country', newCountry);
    }
  }, []);

  const setAppMode = useCallback((mode: AppMode) => {
    setAppModeState(mode);
    localStorage.setItem('appMode', mode);
  }, []);

  const countryInfo = country ? countriesInfo[country] : null;

  const value = useMemo(() => ({
    country,
    setCountry,
    countryInfo,
    appMode,
    setAppMode,
  }), [country, countryInfo, appMode, setAppMode, setCountry]);

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}