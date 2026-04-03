'use client';

import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

export default function SignInPage({ onBack }: { onBack: () => void }) {
  const { signIn, isLoading } = useAuth();
  const { t } = useLanguage();
  const [selectedProvider, setSelectedProvider] = useState<'gmail' | 'facebook' | null>(null);

  const handleSignIn = async (provider: 'gmail' | 'facebook') => {
    setSelectedProvider(provider);
    await signIn(provider);
  };

  if (isLoading && selectedProvider) {
    return (
      <div className="page-content" style={{ textAlign: 'center', paddingTop: '48px' }}>
        <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🔄</div>
        <p>Signing in...</p>
      </div>
    );
  }

  return (
    <div className="page-content">
      <button
        onClick={onBack}
        style={{
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          marginBottom: '16px',
          color: 'var(--color-primary)',
          fontSize: '1rem',
        }}
      >
        ← {t('common.back')}
      </button>

      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🌱</div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '8px' }}>
          {t('app.name')}
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>{t('app.tagline')}</p>
      </div>

      <div className="card" style={{ marginBottom: '24px' }}>
        <h3 style={{ textAlign: 'center', marginBottom: '24px' }}>Sign In</h3>
        
        <button
          onClick={() => handleSignIn('gmail')}
          disabled={isLoading}
          style={{
            width: '100%',
            padding: '16px',
            marginBottom: '12px',
            borderRadius: '12px',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: 600,
            background: '#EA4335',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
          }}
        >
          <span style={{ fontSize: '1.25rem' }}>G</span>
          Continue with Gmail
        </button>

        <button
          onClick={() => handleSignIn('facebook')}
          disabled={isLoading}
          style={{
            width: '100%',
            padding: '16px',
            borderRadius: '12px',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: 600,
            background: '#1877F2',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
          }}
        >
          <span style={{ fontSize: '1.25rem' }}>f</span>
          Continue with Facebook
        </button>
      </div>

      <div style={{ textAlign: 'center', padding: '16px', background: 'var(--color-surface)', borderRadius: '12px' }}>
        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', margin: 0 }}>
          🔒 Your data syncs to cloud AND stays on device
        </p>
      </div>
    </div>
  );
}