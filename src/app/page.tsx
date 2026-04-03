'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { useApp } from '../contexts/AppContext';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import LandingPage from '../components/LandingPage';
import RecoveryDashboard from '../components/RecoveryDashboard';
import HarmReductionHub from '../components/HarmReductionHub';

const Encyclopedia = dynamic(() => import('../components/Encyclopedia'), { ssr: false });
const ExerciseVault = dynamic(() => import('../components/ExerciseVault'), { ssr: false });

type ActiveSection = 'main' | 'encyclopedia' | 'exercise';

export default function Home() {
  const { appMode } = useApp();
  const [activeSection, setActiveSection] = useState<ActiveSection>('main');

  const renderMainContent = () => {
    if (appMode === 'none') {
      return <LandingPage />;
    }

    if (appMode === 'recovery') {
      return <RecoveryDashboard />;
    }

    if (appMode === 'harmReduction') {
      return <HarmReductionHub />;
    }

    return <RecoveryDashboard />;
  };

  return (
    <>
      <Header showBack={appMode !== 'none'} />
      <main className="page-content">
        {activeSection === 'main' && renderMainContent()}
        {activeSection === 'encyclopedia' && <Encyclopedia />}
        {activeSection === 'exercise' && <ExerciseVault />}
      </main>
      <BottomNav activeSection={activeSection} onSectionChange={setActiveSection} />
    </>
  );
}