import { useState } from 'react';
import { Lightbulb, Sparkles } from 'lucide-react';

interface TopicInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

const EXAMPLE_TOPICS = [
  'Learn Python programming',
  'Master chess strategy',
  'Understand quantum physics',
  'Learn to play guitar',
  'Study machine learning',
  'Master public speaking',
  'Learn web development',
  'Understand cryptocurrency',
];

export function TopicInput({ value, onChange, disabled }: TopicInputProps) {
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleSuggestionClick = (topic: string) => {
    onChange(topic);
    setShowSuggestions(false);
  };

  return (
    <div className="space-y-3">
      <label className="block">
        <span className="flex items-center gap-2 text-sm font-medium text-[var(--color-text-primary)] mb-2">
          <Lightbulb className="w-4 h-4 text-primary-500" />
          What do you want to learn?
        </span>
        <div className="relative">
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            placeholder="e.g., Learn to play guitar, Master data science, Understand philosophy..."
            className="input min-h-[80px] resize-none"
            disabled={disabled}
          />
        </div>
      </label>

      {showSuggestions && !value && (
        <div className="animate-slide-down">
          <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)] mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Try one of these topics:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {EXAMPLE_TOPICS.map((topic) => (
              <button
                key={topic}
                onClick={() => handleSuggestionClick(topic)}
                className="px-3 py-1.5 text-sm rounded-full bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] hover:bg-primary-100 hover:text-primary-700 dark:hover:bg-primary-900/30 dark:hover:text-primary-400 transition-colors"
              >
                {topic}
              </button>
            ))}
          </div>
        </div>
      )}

      {value && value.length < 5 && (
        <p className="text-sm text-amber-600 dark:text-amber-400">
          Please provide a more detailed topic description
        </p>
      )}
    </div>
  );
}
