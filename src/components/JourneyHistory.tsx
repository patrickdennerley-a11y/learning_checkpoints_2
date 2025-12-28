import { History, Trash2, ChevronRight, Calendar, Target } from 'lucide-react';
import type { LearningJourney } from '../types';
import { DifficultyBadge } from './DifficultySelector';

interface JourneyHistoryProps {
  journeys: LearningJourney[];
  onSelect: (journeyId: string) => void;
  onDelete: (journeyId: string) => void;
  currentJourneyId?: string;
}

export function JourneyHistory({ journeys, onSelect, onDelete, currentJourneyId }: JourneyHistoryProps) {
  if (journeys.length === 0) {
    return (
      <div className="card p-6 text-center">
        <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[var(--color-bg-tertiary)] flex items-center justify-center">
          <History className="w-6 h-6 text-[var(--color-text-muted)]" />
        </div>
        <h3 className="font-medium text-[var(--color-text-primary)] mb-1">
          No Journey History
        </h3>
        <p className="text-sm text-[var(--color-text-muted)]">
          Your generated learning journeys will appear here
        </p>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center gap-2 p-4 border-b border-[var(--color-border)]">
        <History className="w-5 h-5 text-primary-500" />
        <h3 className="font-semibold text-[var(--color-text-primary)]">
          Journey History
        </h3>
        <span className="ml-auto text-sm text-[var(--color-text-muted)]">
          {journeys.length} saved
        </span>
      </div>

      <div className="max-h-96 overflow-y-auto scrollbar-thin">
        {journeys.map((journey) => {
          const isActive = journey.id === currentJourneyId;
          const createdDate = new Date(journey.createdAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          });

          return (
            <div
              key={journey.id}
              className={`group relative border-b border-[var(--color-border)] last:border-b-0 ${
                isActive ? 'bg-primary-50 dark:bg-primary-900/20' : 'hover:bg-[var(--color-bg-tertiary)]'
              } transition-colors`}
            >
              <button
                onClick={() => onSelect(journey.id)}
                className="w-full text-left p-4 pr-12 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-[var(--color-text-primary)] truncate">
                      {journey.topic}
                    </h4>
                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <DifficultyBadge difficulty={journey.baseDifficulty} />
                      <span className="flex items-center gap-1 text-xs text-[var(--color-text-muted)]">
                        <Target className="w-3 h-3" />
                        {journey.checkpoints.length} checkpoints
                      </span>
                    </div>
                    <div className="flex items-center gap-1 mt-2 text-xs text-[var(--color-text-muted)]">
                      <Calendar className="w-3 h-3" />
                      {createdDate}
                    </div>
                  </div>
                  <ChevronRight className={`w-5 h-5 text-[var(--color-text-muted)] transition-transform ${
                    isActive ? 'rotate-90' : 'group-hover:translate-x-1'
                  }`} />
                </div>
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(journey.id);
                }}
                className="absolute right-12 top-1/2 -translate-y-1/2 p-2 text-[var(--color-text-muted)] hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-red-500 rounded"
                title="Delete journey"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
