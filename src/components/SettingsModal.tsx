import { useState } from 'react';
import { X, Eye, EyeOff, Key } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  apiKey: string;
  onSaveApiKey: (key: string) => void;
}

export default function SettingsModal({ isOpen, onClose, apiKey, onSaveApiKey }: SettingsModalProps) {
  const [key, setKey] = useState(apiKey);
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    onSaveApiKey(key);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />
      <div
        className="relative bg-[var(--color-card-bg)] rounded-2xl p-6 w-full max-w-md animate-scale-in shadow-2xl shadow-black/10 border border-[var(--color-border-light)]"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[var(--color-tint-indigo)]">
              <Key size={20} className="text-[var(--color-primary)]" />
            </div>
            <h2 className="text-base font-semibold text-[var(--color-text-heading)]">Settings</h2>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[var(--color-page-bg)] transition-colors cursor-pointer">
            <X size={18} className="text-[var(--color-text-muted)]" />
          </button>
        </div>

        {/* API Key */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-[var(--color-text-body)]">Gemini API Key</label>
          <div className="relative">
            <input
              type={showKey ? 'text' : 'password'}
              value={key}
              onChange={e => setKey(e.target.value)}
              placeholder="Enter your Gemini API key..."
              className="w-full px-4 py-3 pr-12 bg-[var(--color-page-bg)] border border-[var(--color-border)] rounded-xl text-[var(--color-text-heading)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/10 transition-all text-sm"
            />
            <button
              type="button"
              onClick={() => setShowKey(!showKey)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-[var(--color-text-body)] transition-colors cursor-pointer"
            >
              {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          <p className="text-[11px] text-[var(--color-text-muted)]">
            Stored locally in your browser. Never sent to third-party servers.
          </p>
        </div>

        {/* Save */}
        <button
          onClick={handleSave}
          disabled={!key.trim()}
          className={`mt-6 w-full py-3 rounded-xl font-medium text-sm transition-all cursor-pointer
            ${key.trim()
              ? saved
                ? 'bg-[var(--color-tint-green)] text-green-500 border border-[var(--color-tint-green-border)]'
                : 'bg-[var(--color-primary)] text-white shadow-md shadow-[var(--color-primary)]/20 hover:bg-[var(--color-primary-hover)]'
              : 'bg-[var(--color-btn-disabled)] text-[var(--color-text-muted)] border border-[var(--color-border)] cursor-not-allowed'
            }`}
        >
          {saved ? '✓ Saved Successfully' : 'Save API Key'}
        </button>
      </div>
    </div>
  );
}
