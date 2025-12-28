import { useState } from 'react';
import { Eye, EyeOff, Key, CheckCircle, XCircle, Loader2, AlertTriangle, Unplug } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function ApiKeyInput() {
  const { apiKey, apiKeyStatus, setApiKeyValue, testConnection, disconnectApiKey } = useApp();
  const [showKey, setShowKey] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleTestConnection = async () => {
    await testConnection();
    if (!apiKeyStatus.error) {
      setIsCollapsed(true);
    }
  };

  if (apiKeyStatus.isConnected && isCollapsed) {
    return (
      <div className="card p-4 animate-fade-in">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="font-medium text-[var(--color-text-primary)]">API Connected</p>
              <p className="text-sm text-[var(--color-text-muted)]">
                Key: ••••••••{apiKey.slice(-4)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsCollapsed(false)}
              className="btn-ghost text-sm"
            >
              Edit
            </button>
            <button
              onClick={disconnectApiKey}
              className="btn-ghost text-sm text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              <Unplug className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card p-5 animate-fade-in">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
          <Key className="w-5 h-5 text-primary-600 dark:text-primary-400" />
        </div>
        <div>
          <h2 className="font-semibold text-[var(--color-text-primary)]">DeepSeek API Key</h2>
          <p className="text-sm text-[var(--color-text-muted)]">
            Enter your API key to get started
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <input
            type={showKey ? 'text' : 'password'}
            value={apiKey}
            onChange={(e) => setApiKeyValue(e.target.value)}
            placeholder="sk-xxxxxxxxxxxxxxxxxxxxxxxx"
            className="input pr-12"
            disabled={apiKeyStatus.isLoading}
          />
          <button
            type="button"
            onClick={() => setShowKey(!showKey)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] transition-colors"
            tabIndex={-1}
          >
            {showKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>

        {apiKeyStatus.error && (
          <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 text-sm animate-slide-down">
            <XCircle className="w-4 h-4 flex-shrink-0" />
            <span>{apiKeyStatus.error}</span>
          </div>
        )}

        {apiKeyStatus.isConnected && (
          <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-green-700 dark:text-green-400 text-sm animate-slide-down">
            <CheckCircle className="w-4 h-4 flex-shrink-0" />
            <span>Connected successfully!</span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleTestConnection}
            disabled={!apiKey.trim() || apiKeyStatus.isLoading}
            className="btn-primary flex items-center justify-center gap-2 flex-1"
          >
            {apiKeyStatus.isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Testing...
              </>
            ) : apiKeyStatus.isConnected ? (
              <>
                <CheckCircle className="w-4 h-4" />
                Connected
              </>
            ) : (
              'Test Connection'
            )}
          </button>
          {apiKeyStatus.isConnected && (
            <button
              onClick={() => setIsCollapsed(true)}
              className="btn-secondary"
            >
              Collapse
            </button>
          )}
        </div>

        <div className="flex items-start gap-2 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg text-amber-700 dark:text-amber-400 text-sm">
          <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium">Security Notice</p>
            <p className="text-amber-600 dark:text-amber-500">
              Your API key is stored only in this browser session and is never sent to any server other than DeepSeek.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
