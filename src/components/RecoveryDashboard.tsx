'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { exercises, ExerciseProgress, UserProgress } from '../data/exercises';

const defaultProgress: UserProgress = {
  streak: 0,
  lastActivityDate: '',
  completedExercises: [],
};

export default function RecoveryDashboard() {
  const { t } = useLanguage();
  const [progress, setProgress] = useState<UserProgress>(defaultProgress);
  const [todayExercises, setTodayExercises] = useState(exercises.slice(0, 4));

  useEffect(() => {
    const saved = localStorage.getItem('userProgress');
    if (saved) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProgress(JSON.parse(saved));
    }
  }, []);

  const handleComplete = (exerciseId: string) => {
    const today = new Date().toISOString().split('T')[0];
    const updatedProgress = { ...progress };
    
    const existingIndex = updatedProgress.completedExercises.findIndex(
      e => e.exerciseId === exerciseId && e.completedAt.split('T')[0] === today
    );

    if (existingIndex === -1) {
      updatedProgress.completedExercises.push({
        exerciseId,
        completedAt: new Date().toISOString(),
      });

      if (updatedProgress.lastActivityDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];
        
        if (updatedProgress.lastActivityDate === yesterdayStr) {
          updatedProgress.streak += 1;
        } else {
          updatedProgress.streak = 1;
        }
      }
      
      updatedProgress.lastActivityDate = today;
      
      localStorage.setItem('userProgress', JSON.stringify(updatedProgress));
      setProgress(updatedProgress);
    }
  };

  const isCompletedToday = (exerciseId: string) => {
    const today = new Date().toISOString().split('T')[0];
    return progress.completedExercises.some(
      e => e.exerciseId === exerciseId && e.completedAt.split('T')[0] === today
    );
  };

  return (
    <div>
      <div className="card" style={{ marginBottom: '24px', background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)' }}>
        <h3 style={{ margin: '0 0 8px 0', color: 'white', fontSize: '1.25rem' }}>
          {t('recovery.today')}
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ fontSize: '3rem', fontWeight: 700, color: 'white' }}>
            {progress.streak}
          </div>
          <div>
            <div style={{ color: 'white', fontSize: '0.875rem' }}>{t('recovery.streak')}</div>
            <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.75rem' }}>{t('recovery.days')}</div>
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <span style={{ fontSize: '1.5rem' }}>🌅</span>
          <h4 style={{ margin: 0, fontSize: '1.125rem' }}>{t('recovery.morning')}</h4>
        </div>
        
        {todayExercises.slice(0, 2).map((exercise) => (
          <div key={exercise.id} className="card" style={{ marginBottom: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h5 style={{ margin: '0 0 4px 0', fontSize: '1rem' }}>{exercise.title}</h5>
                <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                  {exercise.duration} min
                </p>
              </div>
              <button
                onClick={() => handleComplete(exercise.id)}
                disabled={isCompletedToday(exercise.id)}
                className="btn"
                style={{
                  padding: '8px 16px',
                  borderRadius: '20px',
                  fontSize: '0.875rem',
                  background: isCompletedToday(exercise.id) ? 'var(--color-success)' : 'var(--color-primary)',
                  color: 'white',
                  border: 'none',
                }}
              >
                {isCompletedToday(exercise.id) ? '✓ ' + t('exercise.completed') : t('exercise.complete')}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <span style={{ fontSize: '1.5rem' }}>🌙</span>
          <h4 style={{ margin: 0, fontSize: '1.125rem' }}>{t('recovery.evening')}</h4>
        </div>
        
        {todayExercises.slice(2, 4).map((exercise) => (
          <div key={exercise.id} className="card" style={{ marginBottom: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h5 style={{ margin: '0 0 4px 0', fontSize: '1rem' }}>{exercise.title}</h5>
                <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                  {exercise.duration} min
                </p>
              </div>
              <button
                onClick={() => handleComplete(exercise.id)}
                disabled={isCompletedToday(exercise.id)}
                className="btn"
                style={{
                  padding: '8px 16px',
                  borderRadius: '20px',
                  fontSize: '0.875rem',
                  background: isCompletedToday(exercise.id) ? 'var(--color-success)' : 'var(--color-primary)',
                  color: 'white',
                  border: 'none',
                }}
              >
                {isCompletedToday(exercise.id) ? '✓ ' + t('exercise.completed') : t('exercise.complete')}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <h4 style={{ margin: '0 0 12px 0', fontSize: '1.125rem' }}>📊 {t('exercise.progress')}</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
          <div style={{ textAlign: 'center', padding: '16px', background: 'var(--color-background)', borderRadius: '8px' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-primary)' }}>
              {progress.streak}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>{t('exercise.streak')}</div>
          </div>
          <div style={{ textAlign: 'center', padding: '16px', background: 'var(--color-background)', borderRadius: '8px' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-primary)' }}>
              {progress.completedExercises.length}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>{t('exercise.completed')}</div>
          </div>
        </div>
      </div>
    </div>
  );
}