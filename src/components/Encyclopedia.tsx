'use client';

import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useApp } from '../contexts/AppContext';
import { substances, drugInteractions, Substance } from '../data/substances';
import { legalData } from '../data/legal';

export default function Encyclopedia() {
  const { t, language } = useLanguage();
  const { country, countryInfo } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubstance, setSelectedSubstance] = useState<Substance | null>(null);
  const [interactionSelected, setInteractionSelected] = useState<string[]>([]);
  const [interactionResult, setInteractionResult] = useState<{ level: string; description: string } | null>(null);
  const [showLegal, setShowLegal] = useState(false);

  const filteredSubstances = substances.filter(
    s => s.nameKey.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t(s.nameKey).toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleInteractionCheck = () => {
    if (interactionSelected.length < 2) return;
    
    const first = interactionSelected[0];
    const second = interactionSelected[1];
    
    const interactions = drugInteractions[first]?.[second] || drugInteractions[second]?.[first];
    
    if (interactions) {
      setInteractionResult(interactions);
    } else {
      setInteractionResult({ level: 'safe', description: 'No known dangerous interaction' });
    }
  };

  const handleLegalView = (substance: Substance) => {
    setSelectedSubstance(substance);
    setShowLegal(true);
  };

  const getLegalStatus = (substanceId: string) => {
    if (!country || !legalData[substanceId]) return null;
    return legalData[substanceId][country];
  };

  const getStatusColor = (status: string | undefined) => {
    switch (status) {
      case 'legal':
        return 'var(--color-success)';
      case 'illegal':
        return 'var(--color-danger)';
      case 'prescription':
        return 'var(--color-warning)';
      case 'decriminalized':
        return 'var(--color-secondary)';
      default:
        return 'var(--color-text-secondary)';
    }
  };

  if (selectedSubstance && showLegal) {
    const legalInfo = getLegalStatus(selectedSubstance.id);
    return (
      <div className="page-content">
        <div className="card" style={{ marginBottom: '16px' }}>
          <button
            onClick={() => setShowLegal(false)}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', marginBottom: '12px', color: 'var(--color-primary)' }}
          >
            ← {t('common.back')}
          </button>
          <h3 style={{ margin: 0 }}>{t(selectedSubstance.nameKey)}</h3>
          <div style={{ 
            padding: '8px 16px', 
            borderRadius: '20px', 
            background: getStatusColor(legalInfo?.status), 
            color: 'white',
            display: 'inline-block',
            marginTop: '8px',
            fontSize: '0.875rem'
          }}>
            {t(`legal.${legalInfo?.status || 'illegal'}`)}
          </div>
        </div>

        {legalInfo && (
          <>
            <div className="card" style={{ marginBottom: '16px' }}>
              <h4 style={{ margin: '0 0 12px 0' }}>⚖️ {t('legal.status')}</h4>
              <p style={{ margin: '0 0 8px 0', fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                Applicable Laws:
              </p>
              <ul style={{ margin: '0 0 16px 0', paddingLeft: '16px' }}>
                {legalInfo.acts.map((act, i) => (
                  <li key={i} style={{ marginBottom: '4px' }}>{act}</li>
                ))}
              </ul>
            </div>

            {legalInfo.casualPunishment && (
              <div className="card" style={{ marginBottom: '16px', background: 'var(--color-warning)', padding: '16px' }}>
                <h4 style={{ margin: '0 0 8px 0', color: 'white' }}>⚠️ Quick Info</h4>
                <p style={{ margin: 0, color: 'white', fontSize: '0.9rem', fontWeight: 600 }}>
                  {legalInfo.casualPunishment}
                </p>
              </div>
            )}

            <div className="card" style={{ marginBottom: '16px' }}>
              <h4 style={{ margin: '0 0 12px 0' }}>⚠️ Legal Punishment Table</h4>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.75rem' }}>
                <thead>
                  <tr style={{ background: 'var(--color-primary)', color: 'white' }}>
                    <th style={{ padding: '8px', textAlign: 'left' }}>Quantity</th>
                    <th style={{ padding: '8px', textAlign: 'left' }}>Punishment</th>
                  </tr>
                </thead>
                <tbody>
                  {legalInfo.punishments.map((p, i) => (
                    <tr key={i} style={{ background: i % 2 === 0 ? 'var(--color-background)' : 'white' }}>
                      <td style={{ padding: '8px' }}>{p.quantity}</td>
                      <td style={{ padding: '8px', color: 'var(--color-danger)', fontWeight: 600 }}>{p.punishment}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="card" style={{ marginBottom: '16px', background: 'var(--color-primary)' }}>
              <h4 style={{ margin: '0 0 12px 0', color: 'white' }}>💡 Suggestions</h4>
              <ul style={{ margin: 0, paddingLeft: '16px', color: 'white' }}>
                {legalInfo.suggestions.map((suggestion, i) => (
                  <li key={i} style={{ marginBottom: '4px' }}>{suggestion}</li>
                ))}
              </ul>
            </div>
          </>
        )}

        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', textAlign: 'center' }}>
          ⚠️ {t('legal.warning')}
        </p>
      </div>
    );
  }

  return (
    <div className="page-content">
      <h3 style={{ marginBottom: '16px' }}>📖 {t('encyclopedia.title')}</h3>

      <input
        type="text"
        placeholder={t('search.placeholder')}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          width: '100%',
          padding: '12px 16px',
          borderRadius: '12px',
          border: '2px solid var(--color-primary)',
          fontSize: '1rem',
          marginBottom: '16px',
        }}
      />

      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <div style={{ flex: 1, padding: '8px', background: 'var(--color-surface)', borderRadius: '8px', textAlign: 'center', fontSize: '0.875rem' }}>
          📖 {t('encyclopedia.search')}
        </div>
        <div
          onClick={() => {
            setInteractionSelected([]);
            setInteractionResult(null);
          }}
          style={{ flex: 1, padding: '8px', background: 'var(--color-surface)', borderRadius: '8px', textAlign: 'center', fontSize: '0.875rem', cursor: 'pointer' }}
        >
          🔬 {t('encyclopedia.interaction')}
        </div>
      </div>

      {!interactionResult || interactionSelected.length === 0 ? (
        <div>
          {filteredSubstances.map((substance) => (
            <div
              key={substance.id}
              onClick={() => setSelectedSubstance(substance)}
              className="card"
              style={{ marginBottom: '12px', cursor: 'pointer' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h4 style={{ margin: '0 0 4px 0' }}>{t(substance.nameKey)}</h4>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                    {substance.category}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '4px' }}>
                  {substance.popularIn.includes(country || '') && (
                    <span style={{ fontSize: '0.75rem', padding: '2px 8px', background: 'var(--color-secondary)', color: 'white', borderRadius: '10px' }}>
                      Popular
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {selectedSubstance && !showLegal && (
        <div>
          <button
            onClick={() => setSelectedSubstance(null)}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', marginBottom: '12px', color: 'var(--color-primary)' }}
          >
            ← {t('common.back')}
          </button>
          
          <div className="card" style={{ marginBottom: '16px' }}>
            <h4 style={{ margin: '0 0 12px 0' }}>ℹ️ About</h4>
            <p style={{ margin: 0, fontSize: '0.875rem' }}>{selectedSubstance.description}</p>
          </div>

          <div className="card" style={{ marginBottom: '16px' }}>
            <h4 style={{ margin: '0 0 12px 0' }}>✨ Effects</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {selectedSubstance.effects.map((effect, i) => (
                <span key={i} style={{ padding: '4px 12px', background: 'var(--color-secondary)', color: 'white', borderRadius: '16px', fontSize: '0.75rem' }}>
                  {effect}
                </span>
              ))}
            </div>
          </div>

          <div className="card" style={{ marginBottom: '16px' }}>
            <h4 style={{ margin: '0 0 12px 0' }}>⚠️ Risks</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {selectedSubstance.risks.map((risk, i) => (
                <span key={i} style={{ padding: '4px 12px', background: 'var(--color-danger)', color: 'white', borderRadius: '16px', fontSize: '0.75rem' }}>
                  {risk}
                </span>
              ))}
            </div>
          </div>

          {selectedSubstance.harmReduction && (
            <div className="card" style={{ marginBottom: '16px', background: 'var(--color-primary)' }}>
              <h4 style={{ margin: '0 0 12px 0', color: 'white' }}>🛡️ Harm Reduction</h4>
              <ul style={{ margin: 0, paddingLeft: '16px', color: 'white' }}>
                {selectedSubstance.harmReduction.map((hr, i) => (
                  <li key={i} style={{ marginBottom: '8px', color: 'white' }}>{hr}</li>
                ))}
              </ul>
            </div>
          )}

          <button
            onClick={() => handleLegalView(selectedSubstance)}
            className="btn btn-primary"
            style={{ width: '100%' }}
          >
            ⚖️ {t('encyclopedia.legal')}
          </button>
        </div>
      )}

      {interactionSelected.length > 0 && (
        <div style={{ padding: '16px', background: 'var(--color-surface)', borderRadius: '12px', marginTop: '16px' }}>
          <h4 style={{ margin: '0 0 12px 0' }}>🔬 {t('interaction.title')}</h4>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
            {interactionSelected.map((id) => {
              const substance = substances.find(s => s.id === id);
              return (
                <button
                  key={id}
                  onClick={() => setInteractionSelected(prev => prev.filter(s => s !== id))}
                  style={{
                    padding: '8px 12px',
                    background: 'var(--color-primary)',
                    color: 'white',
                    borderRadius: '16px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '0.875rem',
                  }}
                >
                  ✕ {t(substance?.nameKey || '')}
                </button>
              );
            })}
          </div>

          {interactionSelected.length < 2 && (
            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
              Select one more substance
            </p>
          )}

          <div style={{ marginBottom: '12px' }}>
            {substances
              .filter(s => !interactionSelected.includes(s.id))
              .slice(0, 6)
              .map((substance) => (
                <button
                  key={substance.id}
                  onClick={() => setInteractionSelected(prev => [...prev, substance.id])}
                  style={{
                    padding: '8px 12px',
                    margin: '4px',
                    background: 'var(--color-background)',
                    borderRadius: '8px',
                    border: '1px solid var(--color-text-secondary)',
                    cursor: 'pointer',
                    fontSize: '0.75rem',
                  }}
                >
                  + {t(substance.nameKey)}
                </button>
              ))}
          </div>

          {interactionSelected.length >= 2 && (
            <button
              onClick={handleInteractionCheck}
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              {t('interaction.check')}
            </button>
          )}

          {interactionResult && (
            <div
              style={{
                marginTop: '16px',
                padding: '16px',
                borderRadius: '8px',
                background:
                  interactionResult.level === 'lifeThreatening' ? 'var(--color-danger)' :
                  interactionResult.level === 'danger' ? 'var(--color-warning)' :
                  interactionResult.level === 'caution' ? 'var(--color-accent)' :
                  'var(--color-success)',
                color: 'white',
              }}
            >
              <h5 style={{ margin: '0 0 8px 0' }}>
                {interactionResult.level === 'lifeThreatening' ? '☠️' :
                 interactionResult.level === 'danger' ? '⚠️' :
                 interactionResult.level === 'caution' ? '⚡' : '✓'}{' '}
                {t(`interaction.${interactionResult.level}`)}
              </h5>
              <p style={{ margin: 0, fontSize: '0.875rem' }}>{interactionResult.description}</p>
              {interactionResult.level === 'lifeThreatening' && (
                <p style={{ margin: '8px 0 0 0', fontSize: '0.75rem', fontWeight: 600 }}>
                  ⚠️ {t('interaction.warning')}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}