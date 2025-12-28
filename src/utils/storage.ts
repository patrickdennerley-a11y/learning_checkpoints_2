import type { LearningJourney } from '../types';

const JOURNEY_HISTORY_KEY = 'learning-journey-history';
const THEME_KEY = 'learning-journey-theme';

export function getApiKey(): string | null {
  return sessionStorage.getItem('deepseek-api-key');
}

export function setApiKey(key: string): void {
  sessionStorage.setItem('deepseek-api-key', key);
}

export function clearApiKey(): void {
  sessionStorage.removeItem('deepseek-api-key');
}

export function getJourneyHistory(): LearningJourney[] {
  try {
    const data = localStorage.getItem(JOURNEY_HISTORY_KEY);
    if (!data) return [];
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveJourneyToHistory(journey: LearningJourney): void {
  const history = getJourneyHistory();
  // Add new journey at the beginning, limit to 20 entries
  const updated = [journey, ...history.filter(j => j.id !== journey.id)].slice(0, 20);
  localStorage.setItem(JOURNEY_HISTORY_KEY, JSON.stringify(updated));
}

export function updateJourneyInHistory(journey: LearningJourney): void {
  const history = getJourneyHistory();
  const index = history.findIndex(j => j.id === journey.id);
  if (index !== -1) {
    history[index] = journey;
    localStorage.setItem(JOURNEY_HISTORY_KEY, JSON.stringify(history));
  }
}

export function deleteJourneyFromHistory(journeyId: string): void {
  const history = getJourneyHistory();
  const updated = history.filter(j => j.id !== journeyId);
  localStorage.setItem(JOURNEY_HISTORY_KEY, JSON.stringify(updated));
}

export function clearJourneyHistory(): void {
  localStorage.removeItem(JOURNEY_HISTORY_KEY);
}

export function getTheme(): 'light' | 'dark' {
  const stored = localStorage.getItem(THEME_KEY);
  if (stored === 'dark' || stored === 'light') {
    return stored;
  }
  // Default to system preference
  if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export function setTheme(theme: 'light' | 'dark'): void {
  localStorage.setItem(THEME_KEY, theme);
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}

export function initializeTheme(): void {
  const theme = getTheme();
  setTheme(theme);
}
