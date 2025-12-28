import { useState } from 'react';
import { Rocket, XCircle } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import {
  ApiKeyInput,
  TopicInput,
  DifficultySelector,
  LoadingState,
  JourneyDisplay,
  JourneyHistory,
  Header,
  Footer,
} from './components';
import type { DifficultyLevel } from './types';

function AppContent() {
  const {
    apiKeyStatus,
    currentJourney,
    generationStatus,
    journeyHistory,
    generateJourney,
    loadJourneyFromHistory,
    removeJourneyFromHistory,
  } = useApp();

  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('beginner');

  const canGenerate = apiKeyStatus.isConnected && topic.trim().length >= 5 && !generationStatus.isLoading;

  const handleGenerate = async () => {
    if (canGenerate) {
      await generateJourney(topic, difficulty);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey && canGenerate) {
      handleGenerate();
    }
  };

  return (
    <div className="min-h-screen flex flex-col" onKeyDown={handleKeyDown}>
      <Header />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Input Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* API Key Section */}
            <ApiKeyInput />

            {/* Topic and Difficulty Section */}
            <div className="card p-5 space-y-5">
              <TopicInput
                value={topic}
                onChange={setTopic}
                disabled={generationStatus.isLoading}
              />

              <DifficultySelector
                value={difficulty}
                onChange={setDifficulty}
                disabled={generationStatus.isLoading}
              />

              {/* Generate Button */}
              <button
                onClick={handleGenerate}
                disabled={!canGenerate}
                className="btn-primary w-full py-3 text-lg font-semibold flex items-center justify-center gap-2"
              >
                <Rocket className="w-5 h-5" />
                Generate Learning Journey
              </button>

              {!apiKeyStatus.isConnected && (
                <p className="text-sm text-center text-[var(--color-text-muted)]">
                  Connect your API key above to generate journeys
                </p>
              )}

              {generationStatus.error && (
                <div className="flex items-center gap-2 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 text-sm animate-slide-down">
                  <XCircle className="w-5 h-5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Generation Failed</p>
                    <p className="text-red-600 dark:text-red-500">{generationStatus.error}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Loading State */}
            {generationStatus.isLoading && (
              <LoadingState
                message={generationStatus.message}
                progress={generationStatus.progress}
              />
            )}

            {/* Journey Display */}
            {!generationStatus.isLoading && currentJourney && (
              <JourneyDisplay journey={currentJourney} />
            )}

            {/* Empty State */}
            {!generationStatus.isLoading && !currentJourney && (
              <div className="card p-12 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                  <Rocket className="w-8 h-8 text-primary-500" />
                </div>
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">
                  Ready to Start Learning?
                </h3>
                <p className="text-[var(--color-text-muted)] max-w-md mx-auto">
                  Enter a topic you want to learn, select your difficulty level, and generate
                  a personalized learning journey powered by AI.
                </p>
              </div>
            )}
          </div>

          {/* Right Column - History Section */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-24">
              <JourneyHistory
                journeys={journeyHistory}
                onSelect={loadJourneyFromHistory}
                onDelete={removeJourneyFromHistory}
                currentJourneyId={currentJourney?.id}
              />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
