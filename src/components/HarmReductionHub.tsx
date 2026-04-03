'use client';

import { useLanguage } from '../contexts/LanguageContext';
import { useApp } from '../contexts/AppContext';

export default function HarmReductionHub() {
  const { t } = useLanguage();
  const { countryInfo } = useApp();

  const protocols = [
    {
      icon: '💧',
      title: 'Stay Hydrated',
      description: 'Drink water regularly. Dehydration increases risks.',
    },
    {
      icon: '🍽️',
      title: 'Eat Before Using',
      description: 'Never use on an empty stomach.',
    },
    {
      icon: '👥',
      title: 'Never Use Alone',
      description: 'Always have a sober companion.',
    },
    {
      icon: '📱',
      title: 'Keep Phone Charged',
      description: 'Emergency calls can save lives.',
    },
    {
      icon: '🚫',
      title: 'Start Low, Go Slow',
      description: 'Always start with a small dose.',
    },
    {
      icon: '🩹',
      title: 'Sterile Equipment',
      description: 'Never share needles or equipment.',
    },
  ];

  const donts = [
    'Never mix substances',
    'Don\'t accept drinks from strangers',
    'Don\'t leave drinks unattended',
    'Don\'t drive after using',
    'Don\'t use in unsafe areas',
  ];

  return (
    <div>
      <div className="card" style={{ marginBottom: '24px', background: 'var(--color-warning)' }}>
        <h3 style={{ margin: '0 0 8px 0', color: 'white', fontSize: '1.25rem' }}>
          ⚠️ {t('common.warning')}
        </h3>
        <p style={{ margin: 0, color: 'white', fontSize: '0.875rem' }}>
          If someone is in danger, call {countryInfo?.emergencyNumber || '999'} immediately
        </p>
      </div>

      <div style={{ marginBottom: '24px' }}>
        <h4 style={{ fontSize: '1.125rem', marginBottom: '16px' }}>📋 {t('harmReduction.protocols')}</h4>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
          {protocols.map((protocol, index) => (
            <div key={index} className="card" style={{ marginBottom: 0 }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '4px' }}>{protocol.icon}</div>
              <h5 style={{ margin: '0 0 4px 0', fontSize: '0.875rem' }}>{protocol.title}</h5>
              <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                {protocol.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '24px' }}>
        <h4 style={{ fontSize: '1.125rem', marginBottom: '16px' }}>⛔ {t('harmReduction.dosDonts')}</h4>
        
        <div className="card" style={{ marginBottom: 0 }}>
          <ul style={{ margin: 0, paddingLeft: '16px' }}>
            {donts.map((item, index) => (
              <li key={index} style={{ marginBottom: '8px', color: 'var(--color-danger)' }}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div style={{ marginBottom: '24px' }}>
        <h4 style={{ fontSize: '1.125rem', marginBottom: '16px' }}>🚨 {t('harmReduction.emergency.title')}</h4>
        
        <div className="card" style={{ marginBottom: 0, border: '2px solid var(--color-danger)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '1.5rem' }}>📞</span>
              <div>
                <h5 style={{ margin: 0, fontSize: '1rem' }}>{t('harmReduction.emergency.call')}</h5>
                <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                  {countryInfo?.emergencyNumber || '999'}
                </p>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '1.5rem' }}>👥</span>
              <div>
                <h5 style={{ margin: 0, fontSize: '1rem' }}>{t('harmReduction.emergency.stay')}</h5>
                <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                  Monitor breathing
                </p>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '1.5rem' }}>💨</span>
              <div>
                <h5 style={{ margin: 0, fontSize: '1rem' }}>{t('harmReduction.emergency.air')}</h5>
                <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                  Keep airway clear
                </p>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '1.5rem' }}>↩️</span>
              <div>
                <h5 style={{ margin: 0, fontSize: '1rem' }}>{t('harmReduction.emergency.position')}</h5>
                <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                  If unconscious
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a
        href={`tel:${countryInfo?.emergencyNumber || '999'}`}
        className="btn btn-danger"
        style={{
          width: '100%',
          textAlign: 'center',
          textDecoration: 'none',
          padding: '16px',
          fontSize: '1.125rem',
        }}
      >
        📞 {t('harmReduction.emergency.call')} ({countryInfo?.emergencyNumber || '999'})
      </a>
    </div>
  );
}