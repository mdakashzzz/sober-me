export interface Exercise {
  id: string;
  title: string;
  titleKey: string;
  category: 'stretching' | 'cardio' | 'breathing' | 'meditation';
  duration: number;
  steps: string[];
}

export const exercises: Exercise[] = [
  {
    id: 'morning-stretch',
    title: 'Morning Stretch Routine',
    titleKey: 'Morning Stretch',
    category: 'stretching',
    duration: 10,
    steps: [
      'Gentle neck rolls - 2 minutes',
      'Shoulder shrugs and rolls - 2 minutes',
      'Arm circles - 2 minutes',
      'Torso twists - 2 minutes',
      'Gentle leg stretches - 2 minutes',
    ],
  },
  {
    id: 'evening-stretch',
    title: 'Evening Relaxation Stretch',
    titleKey: 'Evening Relaxation',
    category: 'stretching',
    duration: 15,
    steps: [
      'Cat-cow stretches - 3 minutes',
      'Child\'s pose - 3 minutes',
      'Gentle spinal twists - 3 minutes',
      'Hip flexor stretches - 3 minutes',
      'Final relaxation - 3 minutes',
    ],
  },
  {
    id: 'walking',
    title: 'Mindful Walking',
    titleKey: 'Mindful Walking',
    category: 'cardio',
    duration: 15,
    steps: [
      'Start with deep breaths - 2 min',
      'Walk at comfortable pace - 5 min',
      'Notice your surroundings - 3 min',
      'Continue walking - 5 min',
    ],
  },
  {
    id: 'light-jogging',
    title: 'Light Jogging',
    titleKey: 'Light Jogging',
    category: 'cardio',
    duration: 20,
    steps: [
      'Warm up with walking - 5 min',
      'Jog at easy pace - 7 min',
      'Cool down walking - 5 min',
      'Stretch after - 3 min',
    ],
  },
  {
    id: 'box-breathing',
    title: 'Box Breathing',
    titleKey: 'Box Breathing',
    category: 'breathing',
    duration: 5,
    steps: [
      'Breathe in for 4 counts',
      'Hold for 4 counts',
      'Breathe out for 4 counts',
      'Hold for 4 counts',
      'Repeat 5 times',
    ],
  },
  {
    id: '4-7-8-breathing',
    title: '4-7-8 Breathing',
    titleKey: '4-7-8 Breathing',
    category: 'breathing',
    duration: 5,
    steps: [
      'Breathe in for 4 counts',
      'Hold for 7 counts',
      'Breathe out for 8 counts',
      'Repeat 5 times',
    ],
  },
  {
    id: 'body-scan',
    title: 'Body Scan Meditation',
    titleKey: 'Body Scan',
    category: 'meditation',
    duration: 10,
    steps: [
      'Find comfortable position - 1 min',
      'Focus on toes - 2 min',
      'Move attention up body - 4 min',
      'Full body awareness - 2 min',
      'Gently return - 1 min',
    ],
  },
  {
    id: 'gratitude-meditation',
    title: 'Gratitude Meditation',
    titleKey: 'Gratitude',
    category: 'meditation',
    duration: 10,
    steps: [
      'Close eyes, breathe deeply - 2 min',
      'Think of one thing you are grateful for - 2 min',
      'Think of another - 2 min',
      'Think of a third - 2 min',
      'Carry this feeling with you - 2 min',
    ],
  },
  {
    id: 'loving-kindness',
    title: 'Loving Kindness Meditation',
    titleKey: 'Loving Kindness',
    category: 'meditation',
    duration: 15,
    steps: [
      'Breathe deeply - 2 min',
      'Send love to yourself - 4 min',
      'Send love to loved ones - 4 min',
      'Send love to all beings - 4 min',
      'Rest in loving awareness - 1 min',
    ],
  },
];

export interface ExerciseProgress {
  exerciseId: string;
  completedAt: string;
}

export interface UserProgress {
  streak: number;
  lastActivityDate: string;
  completedExercises: ExerciseProgress[];
}