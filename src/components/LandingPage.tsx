'use client';

import { useLanguage } from '../contexts/LanguageContext';
import { useApp, Country } from '../contexts/AppContext';

const countries: { code: Country; name: string; flag: string }[] = [
  { code: 'BD', name: 'Bangladesh', flag: '🇧🇩' },
  { code: 'IN', name: 'India', flag: '🇮🇳' },
  { code: 'PK', name: 'Pakistan', flag: '🇵🇰' },
  { code: 'UK', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'US', name: 'United States', flag: '🇺🇸' },
];

interface LandingPageProps {
  onSignIn: () => void;
}

export default function LandingPage({ onSignIn }: LandingPageProps) {
  const { t } = useLanguage();
  const { country, setCountry, countryInfo, setAppMode } = useApp();

  return (
    <main className="page-content">
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🌱</div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '8px' }}>
          {t('app.name')}
        </h2>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.125rem' }}>
          {t('app.tagline')}
        </p>
      </div>

      {!country ? (
        <div className="card" style={{ marginBottom: '24px' }}>
          <h3 style={{ marginTop: 0, marginBottom: '16px' }}>{t('country.select')}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
            {countries.map((c) => (
              <button
                key={c.code}
                onClick={() => setCountry(c.code)}
                style={{
                  padding: '16px',
                  borderRadius: '12px',
                  border: '2px solid var(--color-primary)',
                  background: 'transparent',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: 'var(--color-primary)',
                }}
              >
                {c.flag} {c.name}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ marginBottom: '24px', padding: '8px 16px', background: 'var(--color-surface)', borderRadius: '8px', display: 'inline-block' }}>
          <span style={{ marginRight: '8px' }}>{countryInfo?.flag}</span>
          <span>{countryInfo?.name}</span>
          <button
            onClick={() => setCountry(null)}
            style={{ marginLeft: '12px', padding: '4px 8px', background: 'transparent', border: '1px solid var(--color-text-secondary)', borderRadius: '4px', cursor: 'pointer', fontSize: '0.75rem' }}
          >
            {t('common.close')}
          </button>
        </div>
      )}

      <div style={{ marginBottom: '24px' }}>
        <h3 style={{ textAlign: 'center', marginBottom: '24px', color: 'var(--color-text-secondary)' }}>
          {t('mode.selection')}
        </h3>
        
        <button
          onClick={() => setAppMode('recovery')}
          disabled={!country}
          className="card"
          style={{
            width: '100%',
            textAlign: 'left',
            cursor: country ? 'pointer' : 'not-allowed',
            opacity: country ? 1 : 0.5,
            marginBottom: '16px',
            border: 'none',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ fontSize: '2.5rem' }}>🌱</div>
            <div>
              <h4 style={{ margin: '0 0 4px 0', fontSize: '1.25rem', color: 'var(--color-text-primary)' }}>
                {t('mode.recovery')}
              </h4>
              <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                {t('mode.recovery.desc')}
              </p>
            </div>
          </div>
        </button>

        <button
          onClick={() => setAppMode('harmReduction')}
          disabled={!country}
          className="card"
          style={{
            width: '100%',
            textAlign: 'left',
            cursor: country ? 'pointer' : 'not-allowed',
            opacity: country ? 1 : 0.5,
            border: 'none',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ fontSize: '2.5rem' }}>🛡️</div>
            <div>
              <h4 style={{ margin: '0 0 4px 0', fontSize: '1.25rem', color: 'var(--color-text-primary)' }}>
                {t('mode.harmReduction')}
              </h4>
              <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                {t('mode.harmReduction.desc')}
              </p>
            </div>
          </div>
        </button>
      </div>

      <div style={{ textAlign: 'center', padding: '16px', background: 'var(--color-surface)', borderRadius: '12px', marginBottom: '16px' }}>
        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', margin: 0 }}>
          🔒 {t('privacy.notice')}
        </p>
      </div>

      <button
        onClick={onSignIn}
        style={{
          width: '100%',
          padding: '16px',
          borderRadius: '12px',
          border: '2px solid var(--color-primary)',
          background: 'var(--color-primary)',
          color: 'white',
          cursor: 'pointer',
          fontSize: '1rem',
          fontWeight: 600,
        }}
      >
        Sign In (Gmail / Facebook)
      </button>
    </main>
  );
}