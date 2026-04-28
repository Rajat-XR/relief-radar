import { useState } from 'react';
import { X, Shield, ShieldCheck, Sparkles, AlertTriangle, FileText, Loader2 } from 'lucide-react';
import { maskPII, countPII } from '../utils/piiMasker';

interface NewReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (text: string) => Promise<void>;
}

const PLACEHOLDER_TEXT = `Example: "Mr. Sharma at MG Road needs 5 medical kits ASAP, phone 9876543210. Also need a driver in Sector 4. Mrs. Patel near Mansarovar reports 15 families without food, contact pooja@email.com."`;

export default function NewReportModal({ isOpen, onClose, onSubmit }: NewReportModalProps) {
  const [text, setText] = useState('');
  const [anonymize, setAnonymize] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  if (!isOpen) return null;

  const maskedText = anonymize ? maskPII(text) : text;
  const piiCount = text ? countPII(text) : 0;

  const handleSubmit = async () => {
    if (!text.trim()) return;
    setIsProcessing(true);
    setError('');
    try {
      await onSubmit(maskedText);
      setText('');
      setShowPreview(false);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process report.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />
      <div
        className="relative bg-[var(--color-card-bg)] rounded-2xl w-full max-w-2xl animate-scale-in max-h-[90vh] overflow-y-auto shadow-2xl shadow-black/10 border border-[var(--color-border-light)]"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-[var(--color-card-bg)] rounded-t-2xl px-6 pt-6 pb-4 border-b border-[var(--color-border-light)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[var(--color-tint-amber)]">
                <FileText size={20} className="text-amber-500" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-[var(--color-text-heading)]">New Field Report</h2>
                <p className="text-[11px] text-[var(--color-text-muted)]">Paste raw field data — AI will extract structured needs</p>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[var(--color-page-bg)] transition-colors cursor-pointer">
              <X size={18} className="text-[var(--color-text-muted)]" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-5">
          {/* Privacy Toggle */}
          <div className="flex items-center justify-between bg-[var(--color-page-bg)] rounded-xl p-4 border border-[var(--color-border-light)]">
            <div className="flex items-center gap-3">
              {anonymize
                ? <ShieldCheck size={20} className="text-[var(--color-primary)]" />
                : <Shield size={20} className="text-[var(--color-text-muted)]" />
              }
              <div>
                <div className="text-sm font-medium text-[var(--color-text-heading)]">Anonymize PII (GDPR Compliant)</div>
                <div className="text-[11px] text-[var(--color-text-muted)]">Masks phone numbers, names, emails & IDs</div>
              </div>
            </div>
            <div
              className={`toggle-switch ${anonymize ? 'active' : ''}`}
              onClick={() => setAnonymize(!anonymize)}
              role="switch"
              aria-checked={anonymize}
              tabIndex={0}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') setAnonymize(!anonymize); }}
            />
          </div>

          {/* PII Badge */}
          {text.trim() && anonymize && piiCount > 0 && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--color-tint-amber)] border border-[var(--color-tint-amber-border)] animate-fade-in">
              <AlertTriangle size={14} className="text-amber-500" />
              <span className="text-xs text-amber-600">
                <strong>{piiCount}</strong> PII item{piiCount !== 1 ? 's' : ''} detected — will be masked before AI processing
              </span>
            </div>
          )}

          {/* Textarea */}
          <div>
            <textarea
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder={PLACEHOLDER_TEXT}
              rows={7}
              className="w-full px-4 py-3 bg-[var(--color-page-bg)] border border-[var(--color-border)] rounded-xl text-[var(--color-text-heading)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/10 transition-all text-sm leading-relaxed resize-none"
            />
            <div className="flex items-center justify-between mt-2">
              <span className="text-[11px] text-[var(--color-text-muted)]">
                {text.length > 0 ? `${text.length} characters` : 'Paste your messy field report above'}
              </span>
              {text.trim() && (
                <button onClick={() => setShowPreview(!showPreview)} className="text-[11px] text-[var(--color-primary)] hover:underline cursor-pointer">
                  {showPreview ? 'Hide Preview' : 'Preview Masked Text'}
                </button>
              )}
            </div>
          </div>

          {/* Preview */}
          {showPreview && text.trim() && (
            <div className="animate-fade-in">
              <div className="text-[11px] text-[var(--color-text-muted)] mb-2 font-medium uppercase tracking-wider">
                {anonymize ? 'Masked Preview' : 'Raw Text (sent to AI)'}
              </div>
              <div className="p-4 bg-[var(--color-page-bg)] rounded-xl border border-[var(--color-border-light)] text-xs text-[var(--color-text-body)] leading-relaxed whitespace-pre-wrap font-mono">
                {maskedText}
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--color-tint-red)] border border-[var(--color-tint-red-border)] animate-fade-in">
              <AlertTriangle size={14} className="text-red-500" />
              <span className="text-xs text-red-500">{error}</span>
            </div>
          )}

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={!text.trim() || isProcessing}
            className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer
              ${text.trim() && !isProcessing
                ? 'bg-[var(--color-primary)] text-white shadow-lg shadow-[var(--color-primary)]/20 hover:bg-[var(--color-primary-hover)] hover:-translate-y-0.5'
                : 'bg-[var(--color-btn-disabled)] text-[var(--color-text-muted)] cursor-not-allowed border border-[var(--color-border)]'
              }`}
          >
            {isProcessing ? (
              <><Loader2 size={16} className="animate-spin" />Processing with Gemini AI...</>
            ) : (
              <><Sparkles size={16} />Process with AI</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
