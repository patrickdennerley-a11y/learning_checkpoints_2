import { Heart, ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
            <span>Built with</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            <span>using DeepSeek AI</span>
          </div>

          <div className="flex items-center gap-4 text-sm">
            <a
              href="https://platform.deepseek.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[var(--color-text-muted)] hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              Get API Key
              <ExternalLink className="w-3 h-3" />
            </a>
            <span className="text-[var(--color-border)]">|</span>
            <a
              href="https://api-docs.deepseek.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[var(--color-text-muted)] hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              API Docs
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-[var(--color-border)] text-center">
          <p className="text-xs text-[var(--color-text-muted)]">
            This app makes API calls directly to DeepSeek from your browser.
            Your API key is never stored on any external server.
          </p>
        </div>
      </div>
    </footer>
  );
}
