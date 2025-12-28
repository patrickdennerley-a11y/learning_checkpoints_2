import { useState } from 'react';
import { ChevronDown, ChevronUp, Clock, Target, BookOpen, Wrench, RefreshCw, Loader2 } from 'lucide-react';
import type { Checkpoint } from '../types';
import { DifficultyBadge } from './DifficultySelector';

interface CheckpointCardProps {
  checkpoint: Checkpoint;
  isLast: boolean;
  onRegenerate?: () => void;
  isRegenerating?: boolean;
}

export function CheckpointCard({ checkpoint, isLast, onRegenerate, isRegenerating }: CheckpointCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="relative animate-slide-up" style={{ animationDelay: `${checkpoint.number * 50}ms` }}>
      {/* Timeline connector */}
      {!isLast && (
        <div className="absolute left-6 top-14 w-0.5 h-[calc(100%+1rem)] bg-gradient-to-b from-primary-400 to-primary-200 dark:from-primary-600 dark:to-primary-800" />
      )}

      <div className="flex gap-4">
        {/* Checkpoint number circle */}
        <div className="relative z-10 flex-shrink-0">
          <div className="w-12 h-12 rounded-full bg-primary-600 dark:bg-primary-500 text-white flex items-center justify-center font-bold text-lg shadow-lg">
            {checkpoint.number}
          </div>
        </div>

        {/* Card content */}
        <div className={`flex-1 checkpoint-card ${isRegenerating ? 'opacity-60' : ''}`}>
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
            <div>
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-1">
                {checkpoint.title}
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                <DifficultyBadge difficulty={checkpoint.difficulty} />
                <span className="flex items-center gap-1 text-sm text-[var(--color-text-muted)]">
                  <Clock className="w-4 h-4" />
                  {checkpoint.estimatedTime}
                </span>
              </div>
            </div>
            {onRegenerate && (
              <button
                onClick={onRegenerate}
                disabled={isRegenerating}
                className="btn-ghost p-2 group"
                title="Regenerate this checkpoint"
              >
                {isRegenerating ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
                )}
              </button>
            )}
          </div>

          <p className="text-[var(--color-text-secondary)] mb-4">
            {checkpoint.description}
          </p>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 text-primary-600 dark:text-primary-400 text-sm font-medium hover:underline focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded"
          >
            {isExpanded ? (
              <>
                <ChevronUp className="w-4 h-4" />
                Hide details
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" />
                Show details
              </>
            )}
          </button>

          {isExpanded && (
            <div className="mt-4 space-y-4 animate-slide-down">
              {/* Learning Objectives */}
              <div>
                <div className="flex items-center gap-2 text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  <Target className="w-4 h-4 text-primary-500" />
                  Learning Objectives
                </div>
                <ul className="space-y-1.5 pl-6">
                  {checkpoint.learningObjectives.map((objective, index) => (
                    <li
                      key={index}
                      className="text-sm text-[var(--color-text-secondary)] list-disc"
                    >
                      {objective}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Activities */}
              <div>
                <div className="flex items-center gap-2 text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  <Wrench className="w-4 h-4 text-primary-500" />
                  Activities
                </div>
                <ul className="space-y-1.5 pl-6">
                  {checkpoint.activities.map((activity, index) => (
                    <li
                      key={index}
                      className="text-sm text-[var(--color-text-secondary)] list-disc"
                    >
                      {activity}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Resources */}
              <div>
                <div className="flex items-center gap-2 text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  <BookOpen className="w-4 h-4 text-primary-500" />
                  Resources
                </div>
                <ul className="space-y-1.5 pl-6">
                  {checkpoint.resources.map((resource, index) => (
                    <li
                      key={index}
                      className="text-sm text-[var(--color-text-secondary)] list-disc"
                    >
                      {resource}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
