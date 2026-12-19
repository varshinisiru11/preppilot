export const DIFFICULTIES = ['easy', 'medium', 'hard'];

export const DIFFICULTY_STYLES = {
  easy: {
    text: 'var(--success)',
    bg: 'color-mix(in srgb, var(--success) 12%, transparent)',
  },
  medium: {
    text: 'var(--warning)',
    bg: 'color-mix(in srgb, var(--warning) 14%, transparent)',
  },
  hard: {
    text: 'var(--danger)',
    bg: 'color-mix(in srgb, var(--danger) 12%, transparent)',
  },
};

export const SELF_RATINGS = [
  { value: 'nailed', label: 'Nailed it' },
  { value: 'partial', label: 'Got part of it' },
  { value: 'missed', label: 'Need more practice' },
];

export const MOCK_COUNTS = [3, 5, 8, 10, 15];
export const MOCK_SECONDS = [
  { value: 60, label: '1 minute' },
  { value: 120, label: '2 minutes' },
  { value: 180, label: '3 minutes' },
  { value: 300, label: '5 minutes' },
];

export const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/journey', label: 'Journey' },
  { to: '/companies', label: 'Companies' },
  { to: '/practice', label: 'Practice' },
  { to: '/mock', label: 'Mock interview' },
  { to: '/library', label: 'Library' },
  { to: '/settings', label: 'Settings' },
];
