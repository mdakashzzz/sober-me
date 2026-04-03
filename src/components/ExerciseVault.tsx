'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { exercises, Exercise, ExerciseProgress, UserProgress } from '../data/exercises';

type Category = 'stretching' | 'cardio' | 'breathing' | 'meditation';

export default function ExerciseVault() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [progress, setProgress] = useState<UserProgress>({
    streak: 0,
    lastActivityDate: '',
    completedExercises: [],
  });

  useEffect(() => {
    const saved = localStorage.getItem('userProgress');
    if (saved) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProgress(JSON.parse(saved));
    }
  }, []);

  const categories: { key: Category | 'all'; labelKey: string; icon: string }[] = [
    { key: 'all', labelKey: 'All', icon: '📋' },
    { key: 'stretching', labelKey: 'exercise.stretching', icon: '🧘' },
    { key: 'cardio', labelKey: 'exercise.cardio', icon: '🏃' },
    { key: 'breathing', labelKey: 'exercise.breathing', icon: '🌬️' },
    { key: 'meditation', labelKey: 'exercise.meditation', icon: '🧘‍♂️' },
  ];

  const filteredExercises = activeCategory === 'all'
    ? exercises
    : exercises.filter(e => e.category === activeCategory);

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
        
        updatedProgress.lastActivityDate = today;
      }
      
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

  if (selectedExercise) {
    return (
      <div className="page-content">
        <div className="card" style={{ marginBottom: '16px' }}>
          <button
            onClick={() => setSelectedExercise(null)}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', marginBottom: '12px', color: 'var(--color-primary)' }}
          >
            ← {t('common.back')}
          </button>
          <h3 style={{ margin: '0 0 8px 0' }}>{selectedExercise.title}</h3>
          <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
            ⏱️ {selectedExercise.duration} {t('recovery.days')}
          </p>
        </div>

        <div className="card" style={{ marginBottom: '16px' }}>
          <h4 style={{ margin: '0 0 16px 0' }}>📝 Steps</h4>
          <ol style={{ margin: 0, paddingLeft: '20px' }}>
            {selectedExercise.steps.map((step, index) => (
              <li key={index} style={{ marginBottom: '12px', fontSize: '0.875rem' }}>
                {step}
              </li>
            ))}
          </ol>
        </div>

        <button
          onClick={() => handleComplete(selectedExercise.id)}
          disabled={isCompletedToday(selectedExercise.id)}
          className="btn"
          style={{
            width: '100%',
            background: isCompletedToday(selectedExercise.id) ? 'var(--color-success)' : 'var(--color-primary)',
            color: 'white',
            padding: '16px',
            fontSize: '1rem',
          }}
        >
          {isCompletedToday(selectedExercise.id)
            ? '✓ ' + t('exercise.completed')
            : '✓ ' + t('exercise.complete')}
        </button>
      </div>
    );
  }

  return (
    <div className="page-content">
      <h3 style={{ marginBottom: '16px' }}>💪 {t('exercise.title')}</h3>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', overflowX: 'auto', paddingBottom: '8px' }}>
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            style={{
              padding: '8px 16px',
              borderRadius: '20px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '0.875rem',
              whiteSpace: 'nowrap',
              background: activeCategory === cat.key ? 'var(--color-primary)' : 'var(--color-surface)',
              color: activeCategory === cat.key ? 'white' : 'var(--color-text-primary)',
            }}
          >
            {cat.icon} {cat.key === 'all' ? 'All' : t(cat.labelKey)}
          </button>
        ))}
      </div>

      <div className="card" style={{ marginBottom: '16px', padding: '16px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', textAlign: 'center' }}>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-primary)' }}>
              {progress.streak}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
              {t('exercise.streak')}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-primary)' }}>
              {progress.completedExercises.length}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
              {t('exercise.completed')}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filteredExercises.map((exercise) => (
          <div
            key={exercise.id}
            onClick={() => setSelectedExercise(exercise)}
            className="card"
            style={{ marginBottom: 0, cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ margin: '0 0 4px 0', fontSize: '1rem' }}>{exercise.title}</h4>
                <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                  ⏱️ {exercise.duration} min • {exercise.category}
                </p>
              </div>
              <span style={{ fontSize: '1.25rem' }}>
                {exercise.category === 'stretching' ? '🧘' :
                 exercise.category === 'cardio' ? '🏃' :
                 exercise.category === 'breathing' ? '🌬️' : '🧘‍♂️'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}