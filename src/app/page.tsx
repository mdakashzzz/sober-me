'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { useApp } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import LandingPage from '../components/LandingPage';
import SignInPage from '../components/SignInPage';
import RecoveryDashboard from '../components/RecoveryDashboard';
import HarmReductionHub from '../components/HarmReductionHub';

const Encyclopedia = dynamic(() => import('../components/Encyclopedia'), { ssr: false });
const ExerciseVault = dynamic(() => import('../components/ExerciseVault'), { ssr: false });

type ActiveSection = 'main' | 'encyclopedia' | 'exercise';

export default function Home() {
  const { appMode } = useApp();
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState<ActiveSection>('main');
  const [showSignIn, setShowSignIn] = useState(false);

  const handleSignInSuccess = () => {
    setShowSignIn(false);
  };

  const renderMainContent = () => {
    if (showSignIn) {
      return <SignInPage onBack={() => setShowSignIn(false)} />;
    }

    if (appMode === 'none') {
      return <LandingPage onSignIn={() => setShowSignIn(true)} />;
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
      {appMode !== 'none' && !showSignIn && (
        <BottomNav activeSection={activeSection} onSectionChange={setActiveSection} />
      )}
    </>
  );
}