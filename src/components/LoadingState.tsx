import { Loader2, BookOpen, Brain, Target, CheckCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

interface LoadingStateProps {
  message: string;
  progress: number;
}

const loadingSteps = [
  { icon: <BookOpen className="w-6 h-6" />, text: 'Analyzing your topic...' },
  { icon: <Brain className="w-6 h-6" />, text: 'Designing learning path...' },
  { icon: <Target className="w-6 h-6" />, text: 'Creating milestones...' },
  { icon: <CheckCircle className="w-6 h-6" />, text: 'Finalizing journey...' },
];

export function LoadingState({ message, progress }: LoadingStateProps) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (progress < 25) setCurrentStep(0);
    else if (progress < 50) setCurrentStep(1);
    else if (progress < 75) setCurrentStep(2);
    else setCurrentStep(3);
  }, [progress]);

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 animate-fade-in">
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
          <Loader2 className="w-12 h-12 text-primary-600 dark:text-primary-400 animate-spin" />
        </div>
        <svg className="absolute inset-0 w-24 h-24 -rotate-90">
          <circle
            cx="48"
            cy="48"
            r="44"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            className="text-primary-200 dark:text-primary-800"
          />
          <circle
            cx="48"
            cy="48"
            r="44"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            className="text-primary-600 dark:text-primary-400 transition-all duration-500"
            strokeDasharray={`${progress * 2.76} 276`}
          />
        </svg>
      </div>

      <h3 className="text-xl font-semibold text-[var(--color-text-primary)] mb-2">
        Generating Your Learning Journey
      </h3>
      <p className="text-[var(--color-text-muted)] mb-8">{message}</p>

      <div className="w-full max-w-md space-y-3">
        {loadingSteps.map((step, index) => (
          <div
            key={index}
            className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
              index === currentStep
                ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                : index < currentStep
                ? 'text-green-600 dark:text-green-400'
                : 'text-[var(--color-text-muted)]'
            }`}
          >
            <div className={`transition-transform duration-300 ${
              index === currentStep ? 'scale-110' : ''
            }`}>
              {index < currentStep ? (
                <CheckCircle className="w-6 h-6" />
              ) : index === currentStep ? (
                <div className="animate-pulse">{step.icon}</div>
              ) : (
                step.icon
              )}
            </div>
            <span className="font-medium">{step.text}</span>
            {index === currentStep && (
              <Loader2 className="w-4 h-4 ml-auto animate-spin" />
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
        <div className="flex gap-1">
          <span className="w-2 h-2 rounded-full bg-primary-400 animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-2 h-2 rounded-full bg-primary-400 animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-2 h-2 rounded-full bg-primary-400 animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
        <span>This may take 30-60 seconds</span>
      </div>
    </div>
  );
}
