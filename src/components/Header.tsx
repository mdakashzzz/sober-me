'use client';

import { useLanguage } from '../contexts/LanguageContext';
import { useApp } from '../contexts/AppContext';
import Link from 'next/link';

type Language = 'en' | 'bn' | 'hi' | 'ur';

const languages: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'bn', label: 'বা' },
  { code: 'hi', label: 'हि' },
  { code: 'ur', label: 'اردو' },
];

interface HeaderProps {
  showBack: boolean;
}

export default function Header({ showBack }: HeaderProps) {
  const { t, language, setLanguage } = useLanguage();
  const { countryInfo, setAppMode } = useApp();

  return (
    <header className="sticky top-0 z-50 bg-surface" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
      <div className="flex items-center justify-between px-4 py-3" style={{ maxWidth: '640px', margin: '0 auto' }}>
        <div className="flex items-center gap-3">
          {showBack && (
            <button
              onClick={() => setAppMode('none')}
              className="btn-secondary"
              style={{ padding: '8px 12px', borderRadius: '8px', fontSize: '0.875rem' }}
            >
              ← {t('common.back')}
            </button>
          )}
          <h1 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-primary)', margin: 0 }}>
            {t('app.name')}
          </h1>
          {countryInfo && (
            <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
              {countryInfo.flag} {countryInfo.name}
            </span>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                style={{
                  padding: '4px 8px',
                  borderRadius: '4px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '0.75rem',
                  fontWeight: language === lang.code ? 600 : 400,
                  background: language === lang.code ? 'var(--color-primary)' : 'transparent',
                  color: language === lang.code ? 'white' : 'var(--color-text-secondary)',
                }}
              >
                {lang.label}
              </button>
            ))}
          </div>
          
          <a
            href={`tel:${countryInfo?.emergencyNumber || '999'}`}
            className="emergency-pulse"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'var(--color-danger)',
              color: 'white',
              textDecoration: 'none',
              fontSize: '0.75rem',
              fontWeight: 600,
            }}
            title={t('emergency.help')}
          >
            SOS
          </a>
        </div>
      </div>
      
      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', padding: '0 16px 8px', textAlign: 'center' }}>
        {t('privacy.notice')}
      </div>
    </header>
  );
}