export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export interface Checkpoint {
  id: string;
  number: number;
  title: string;
  description: string;
  estimatedTime: string;
  difficulty: DifficultyLevel;
  learningObjectives: string[];
  activities: string[];
  resources: string[];
}

export interface LearningJourney {
  id: string;
  topic: string;
  baseDifficulty: DifficultyLevel;
  checkpoints: Checkpoint[];
  createdAt: string;
  totalEstimatedTime: string;
}

export interface ApiKeyStatus {
  isConnected: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface GenerationStatus {
  isLoading: boolean;
  progress: number;
  message: string;
  error: string | null;
}

export interface JourneyHistory {
  journeys: LearningJourney[];
}
