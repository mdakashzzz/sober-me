'use client';

import { useLanguage } from '../contexts/LanguageContext';
import { useApp, AppMode } from '../contexts/AppContext';

type ActiveSection = 'main' | 'encyclopedia' | 'exercise';

interface BottomNavProps {
  activeSection: ActiveSection;
  onSectionChange: (section: ActiveSection) => void;
}

export default function BottomNav({ activeSection, onSectionChange }: BottomNavProps) {
  const { t } = useLanguage();
  const { appMode, setAppMode } = useApp();

  if (appMode === 'none') {
    return null;
  }

  const navItems = [
    { 
      key: 'main', 
      label: appMode === 'recovery' ? t('nav.recovery') : t('nav.harmReduction'), 
      icon: appMode === 'recovery' ? '🌱' : '🛡️' 
    },
    { 
      key: 'encyclopedia', 
      label: t('nav.encyclopedia'), 
      icon: '📖' 
    },
    { 
      key: 'exercise', 
      label: t('nav.exercise'), 
      icon: '💪' 
    },
  ];

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => (
        <button
          key={item.key}
          onClick={() => onSectionChange(item.key as ActiveSection)}
          className={`bottom-nav-item ${activeSection === item.key ? 'active' : ''}`}
          style={{
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          <span style={{ fontSize: '1.25rem' }}>{item.icon}</span>
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}