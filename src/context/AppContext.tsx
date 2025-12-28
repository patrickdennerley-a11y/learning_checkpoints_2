import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { LearningJourney, ApiKeyStatus, GenerationStatus, DifficultyLevel } from '../types';
import { getApiKey, setApiKey as storeApiKey, clearApiKey, getJourneyHistory, saveJourneyToHistory, updateJourneyInHistory, deleteJourneyFromHistory, getTheme, setTheme as storeTheme, initializeTheme } from '../utils/storage';
import { testApiConnection, generateLearningJourney, regenerateCheckpoint } from '../utils/deepseekApi';

interface AppContextType {
  // API Key
  apiKey: string;
  apiKeyStatus: ApiKeyStatus;
  setApiKeyValue: (key: string) => void;
  testConnection: () => Promise<void>;
  disconnectApiKey: () => void;

  // Journey Generation
  currentJourney: LearningJourney | null;
  generationStatus: GenerationStatus;
  generateJourney: (topic: string, difficulty: DifficultyLevel) => Promise<void>;
  regenerateEntireJourney: () => Promise<void>;
  regenerateSingleCheckpoint: (checkpointIndex: number) => Promise<void>;
  setCurrentJourney: (journey: LearningJourney | null) => void;

  // Journey History
  journeyHistory: LearningJourney[];
  loadJourneyFromHistory: (journeyId: string) => void;
  removeJourneyFromHistory: (journeyId: string) => void;

  // Theme
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  // API Key State
  const [apiKey, setApiKey] = useState<string>('');
  const [apiKeyStatus, setApiKeyStatus] = useState<ApiKeyStatus>({
    isConnected: false,
    isLoading: false,
    error: null,
  });

  // Journey State
  const [currentJourney, setCurrentJourney] = useState<LearningJourney | null>(null);
  const [generationStatus, setGenerationStatus] = useState<GenerationStatus>({
    isLoading: false,
    progress: 0,
    message: '',
    error: null,
  });
  const [lastTopic, setLastTopic] = useState<string>('');
  const [lastDifficulty, setLastDifficulty] = useState<DifficultyLevel>('beginner');

  // History State
  const [journeyHistory, setJourneyHistory] = useState<LearningJourney[]>([]);

  // Theme State
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // Initialize on mount
  useEffect(() => {
    initializeTheme();
    setTheme(getTheme());
    setJourneyHistory(getJourneyHistory());

    const storedKey = getApiKey();
    if (storedKey) {
      setApiKey(storedKey);
    }
  }, []);

  // API Key Functions
  const setApiKeyValue = useCallback((key: string) => {
    setApiKey(key);
    setApiKeyStatus(prev => ({ ...prev, error: null }));
  }, []);

  const testConnection = useCallback(async () => {
    if (!apiKey.trim()) {
      setApiKeyStatus(prev => ({ ...prev, error: 'Please enter an API key' }));
      return;
    }

    setApiKeyStatus(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      await testApiConnection(apiKey);
      storeApiKey(apiKey);
      setApiKeyStatus({
        isConnected: true,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      setApiKeyStatus({
        isConnected: false,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Connection failed',
      });
    }
  }, [apiKey]);

  const disconnectApiKey = useCallback(() => {
    clearApiKey();
    setApiKey('');
    setApiKeyStatus({
      isConnected: false,
      isLoading: false,
      error: null,
    });
  }, []);

  // Journey Generation Functions
  const generateJourney = useCallback(async (topic: string, difficulty: DifficultyLevel) => {
    if (!apiKeyStatus.isConnected) {
      setGenerationStatus(prev => ({ ...prev, error: 'Please connect your API key first' }));
      return;
    }

    setLastTopic(topic);
    setLastDifficulty(difficulty);
    setGenerationStatus({
      isLoading: true,
      progress: 0,
      message: 'Starting generation...',
      error: null,
    });

    try {
      const journey = await generateLearningJourney(
        apiKey,
        topic,
        difficulty,
        (message, progress) => {
          setGenerationStatus(prev => ({
            ...prev,
            message,
            progress,
          }));
        }
      );

      setCurrentJourney(journey);
      saveJourneyToHistory(journey);
      setJourneyHistory(getJourneyHistory());
      setGenerationStatus({
        isLoading: false,
        progress: 100,
        message: 'Complete!',
        error: null,
      });
    } catch (error) {
      setGenerationStatus({
        isLoading: false,
        progress: 0,
        message: '',
        error: error instanceof Error ? error.message : 'Failed to generate journey',
      });
    }
  }, [apiKey, apiKeyStatus.isConnected]);

  const regenerateEntireJourney = useCallback(async () => {
    if (lastTopic && apiKeyStatus.isConnected) {
      await generateJourney(lastTopic, lastDifficulty);
    }
  }, [lastTopic, lastDifficulty, apiKeyStatus.isConnected, generateJourney]);

  const regenerateSingleCheckpoint = useCallback(async (checkpointIndex: number) => {
    if (!currentJourney || !apiKeyStatus.isConnected) return;

    try {
      setGenerationStatus(prev => ({
        ...prev,
        isLoading: true,
        message: `Regenerating checkpoint ${checkpointIndex + 1}...`,
      }));

      const newCheckpoint = await regenerateCheckpoint(apiKey, currentJourney, checkpointIndex);

      const updatedCheckpoints = [...currentJourney.checkpoints];
      updatedCheckpoints[checkpointIndex] = newCheckpoint;

      const updatedJourney: LearningJourney = {
        ...currentJourney,
        checkpoints: updatedCheckpoints,
      };

      setCurrentJourney(updatedJourney);
      updateJourneyInHistory(updatedJourney);
      setJourneyHistory(getJourneyHistory());

      setGenerationStatus(prev => ({
        ...prev,
        isLoading: false,
        message: '',
      }));
    } catch (error) {
      setGenerationStatus(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Failed to regenerate checkpoint',
      }));
    }
  }, [apiKey, currentJourney, apiKeyStatus.isConnected]);

  // History Functions
  const loadJourneyFromHistory = useCallback((journeyId: string) => {
    const journey = journeyHistory.find(j => j.id === journeyId);
    if (journey) {
      setCurrentJourney(journey);
      setLastTopic(journey.topic);
      setLastDifficulty(journey.baseDifficulty);
    }
  }, [journeyHistory]);

  const removeJourneyFromHistory = useCallback((journeyId: string) => {
    deleteJourneyFromHistory(journeyId);
    setJourneyHistory(getJourneyHistory());
    if (currentJourney?.id === journeyId) {
      setCurrentJourney(null);
    }
  }, [currentJourney]);

  // Theme Functions
  const toggleTheme = useCallback(() => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    storeTheme(newTheme);
  }, [theme]);

  const value: AppContextType = {
    apiKey,
    apiKeyStatus,
    setApiKeyValue,
    testConnection,
    disconnectApiKey,
    currentJourney,
    generationStatus,
    generateJourney,
    regenerateEntireJourney,
    regenerateSingleCheckpoint,
    setCurrentJourney,
    journeyHistory,
    loadJourneyFromHistory,
    removeJourneyFromHistory,
    theme,
    toggleTheme,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
