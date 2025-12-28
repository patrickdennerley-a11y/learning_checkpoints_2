import { Clock, RefreshCw, Download, Copy, FileJson, FileText, Check, Loader2 } from 'lucide-react';
import { useState } from 'react';
import type { LearningJourney } from '../types';
import { CheckpointCard } from './CheckpointCard';
import { DifficultyBadge } from './DifficultySelector';
import { exportToJSON, downloadMarkdown, copyToClipboard } from '../utils/export';
import { useApp } from '../context/AppContext';

interface JourneyDisplayProps {
  journey: LearningJourney;
}

export function JourneyDisplay({ journey }: JourneyDisplayProps) {
  const { regenerateEntireJourney, regenerateSingleCheckpoint, generationStatus } = useApp();
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [regeneratingCheckpoint, setRegeneratingCheckpoint] = useState<number | null>(null);

  const handleCopy = async () => {
    await copyToClipboard(journey);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const handleRegenerateCheckpoint = async (index: number) => {
    setRegeneratingCheckpoint(index);
    await regenerateSingleCheckpoint(index);
    setRegeneratingCheckpoint(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Journey Header */}
      <div className="card p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2">
              {journey.topic}
            </h2>
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <DifficultyBadge difficulty={journey.baseDifficulty} />
              <span className="flex items-center gap-1.5 text-[var(--color-text-muted)]">
                <Clock className="w-4 h-4" />
                {journey.totalEstimatedTime}
              </span>
              <span className="text-[var(--color-text-muted)]">
                {journey.checkpoints.length} checkpoints
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Regenerate Journey */}
            <button
              onClick={regenerateEntireJourney}
              disabled={generationStatus.isLoading}
              className="btn-secondary flex items-center gap-2"
            >
              {generationStatus.isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4" />
              )}
              Regenerate
            </button>

            {/* Copy Button */}
            <button
              onClick={handleCopy}
              className="btn-secondary flex items-center gap-2"
            >
              {copySuccess ? (
                <>
                  <Check className="w-4 h-4 text-green-600" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy
                </>
              )}
            </button>

            {/* Export Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowExportMenu(!showExportMenu)}
                className="btn-primary flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Export
              </button>

              {showExportMenu && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowExportMenu(false)}
                  />
                  <div className="absolute right-0 mt-2 w-48 bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-lg shadow-lg z-50 animate-slide-down overflow-hidden">
                    <button
                      onClick={() => {
                        downloadMarkdown(journey);
                        setShowExportMenu(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)] transition-colors"
                    >
                      <FileText className="w-4 h-4" />
                      Download as Markdown
                    </button>
                    <button
                      onClick={() => {
                        exportToJSON(journey);
                        setShowExportMenu(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)] transition-colors"
                    >
                      <FileJson className="w-4 h-4" />
                      Download as JSON
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Journey Progress Overview */}
      <div className="card p-4">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-thin pb-2">
          {journey.checkpoints.map((checkpoint, index) => (
            <div key={checkpoint.id} className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0 ${
                  getDifficultyColor(checkpoint.difficulty)
                }`}
                title={checkpoint.title}
              >
                {checkpoint.number}
              </div>
              {index < journey.checkpoints.length - 1 && (
                <div className="w-8 h-0.5 bg-[var(--color-border)] flex-shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Checkpoints Timeline */}
      <div className="space-y-6">
        {journey.checkpoints.map((checkpoint, index) => (
          <CheckpointCard
            key={checkpoint.id}
            checkpoint={checkpoint}
            isLast={index === journey.checkpoints.length - 1}
            onRegenerate={() => handleRegenerateCheckpoint(index)}
            isRegenerating={regeneratingCheckpoint === index}
          />
        ))}
      </div>

      {/* Journey Footer */}
      <div className="card p-6 text-center">
        <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">
          Journey Complete! 🎉
        </h3>
        <p className="text-[var(--color-text-muted)]">
          You've viewed all {journey.checkpoints.length} checkpoints.
          Start learning and track your progress!
        </p>
      </div>
    </div>
  );
}

function getDifficultyColor(difficulty: string): string {
  switch (difficulty) {
    case 'beginner':
      return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
    case 'intermediate':
      return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
    case 'advanced':
      return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
    case 'expert':
      return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
    default:
      return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
  }
}
