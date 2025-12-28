import { Compass, Sun, Moon, HelpCircle } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '../context/AppContext';

export function Header() {
  const { theme, toggleTheme } = useApp();
  const [showHelp, setShowHelp] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-[var(--color-bg-primary)]/80 backdrop-blur-sm border-b border-[var(--color-border)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg">
              <Compass className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[var(--color-text-primary)]">
                Learning Journey
              </h1>
              <p className="text-xs text-[var(--color-text-muted)] hidden sm:block">
                AI-powered personalized learning paths
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Help Button */}
            <div className="relative">
              <button
                onClick={() => setShowHelp(!showHelp)}
                className="btn-ghost p-2 rounded-full"
                aria-label="Help"
              >
                <HelpCircle className="w-5 h-5" />
              </button>

              {showHelp && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowHelp(false)}
                  />
                  <div className="absolute right-0 mt-2 w-80 bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-xl shadow-xl z-50 p-4 animate-slide-down">
                    <h3 className="font-semibold text-[var(--color-text-primary)] mb-2">
                      How to Use
                    </h3>
                    <ol className="space-y-2 text-sm text-[var(--color-text-secondary)]">
                      <li className="flex gap-2">
                        <span className="w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center flex-shrink-0 text-xs font-bold">1</span>
                        <span>Enter your DeepSeek API key and test the connection</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center flex-shrink-0 text-xs font-bold">2</span>
                        <span>Type what you want to learn (e.g., "Learn Python")</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center flex-shrink-0 text-xs font-bold">3</span>
                        <span>Select your starting difficulty level</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center flex-shrink-0 text-xs font-bold">4</span>
                        <span>Click "Generate Journey" and wait for your personalized learning path</span>
                      </li>
                    </ol>
                    <div className="mt-4 pt-3 border-t border-[var(--color-border)]">
                      <p className="text-xs text-[var(--color-text-muted)]">
                        Your API key is stored securely in your browser session and is never sent to any server other than DeepSeek.
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="btn-ghost p-2 rounded-full"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
