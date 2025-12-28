import type { DifficultyLevel } from '../types';
import { Target, TrendingUp, Zap, Award } from 'lucide-react';

interface DifficultySelectorProps {
  value: DifficultyLevel;
  onChange: (value: DifficultyLevel) => void;
  disabled?: boolean;
}

interface DifficultyOption {
  level: DifficultyLevel;
  label: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  borderColor: string;
}

const difficultyOptions: DifficultyOption[] = [
  {
    level: 'beginner',
    label: 'Beginner',
    description: 'Start from the basics with no prior knowledge required',
    icon: <Target className="w-5 h-5" />,
    color: 'text-green-600 dark:text-green-400',
    bgColor: 'bg-green-50 dark:bg-green-900/20',
    borderColor: 'border-green-300 dark:border-green-700',
  },
  {
    level: 'intermediate',
    label: 'Intermediate',
    description: 'Build on fundamental knowledge with practical applications',
    icon: <TrendingUp className="w-5 h-5" />,
    color: 'text-yellow-600 dark:text-yellow-400',
    bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
    borderColor: 'border-yellow-300 dark:border-yellow-700',
  },
  {
    level: 'advanced',
    label: 'Advanced',
    description: 'Dive deep into complex concepts and techniques',
    icon: <Zap className="w-5 h-5" />,
    color: 'text-orange-600 dark:text-orange-400',
    bgColor: 'bg-orange-50 dark:bg-orange-900/20',
    borderColor: 'border-orange-300 dark:border-orange-700',
  },
  {
    level: 'expert',
    label: 'Expert',
    description: 'Master-level content for pushing your limits',
    icon: <Award className="w-5 h-5" />,
    color: 'text-red-600 dark:text-red-400',
    bgColor: 'bg-red-50 dark:bg-red-900/20',
    borderColor: 'border-red-300 dark:border-red-700',
  },
];

export function DifficultySelector({ value, onChange, disabled }: DifficultySelectorProps) {
  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-[var(--color-text-primary)]">
        Difficulty Level
      </label>
      <div className="grid grid-cols-2 gap-3">
        {difficultyOptions.map((option) => {
          const isSelected = value === option.level;
          return (
            <button
              key={option.level}
              onClick={() => onChange(option.level)}
              disabled={disabled}
              className={`
                relative p-4 rounded-xl border-2 text-left transition-all duration-200
                ${isSelected
                  ? `${option.borderColor} ${option.bgColor} ring-2 ring-offset-2 ring-offset-[var(--color-bg-primary)]`
                  : 'border-[var(--color-border)] hover:border-[var(--color-text-muted)]'
                }
                ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
              `}
              style={{
                '--tw-ring-color': isSelected ? option.borderColor.includes('green') ? '#22c55e' :
                  option.borderColor.includes('yellow') ? '#eab308' :
                  option.borderColor.includes('orange') ? '#f97316' : '#ef4444' : undefined
              } as React.CSSProperties}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className={option.color}>{option.icon}</span>
                <span className={`font-semibold ${isSelected ? option.color : 'text-[var(--color-text-primary)]'}`}>
                  {option.label}
                </span>
              </div>
              <p className="text-xs text-[var(--color-text-muted)] line-clamp-2">
                {option.description}
              </p>
              {isSelected && (
                <div className={`absolute top-2 right-2 w-2 h-2 rounded-full ${option.color.replace('text-', 'bg-')}`} />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function DifficultyBadge({ difficulty }: { difficulty: DifficultyLevel }) {
  const option = difficultyOptions.find(o => o.level === difficulty);
  if (!option) return null;

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${option.bgColor} ${option.color}`}>
      {option.icon}
      {option.label}
    </span>
  );
}
