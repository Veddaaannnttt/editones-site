import { FormEvent, useEffect, useRef, useState } from 'react';
import { Check, Loader2, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/editones';

export type ProjectFormatOption = 'Short-Form (9:16)' | 'Long-Form (16:9)' | 'Both / Ongoing';

interface StartProjectModalProps {
  isOpen: boolean;
  initialFormat?: ProjectFormatOption;
  onClose: () => void;
}

export function StartProjectModal({
  isOpen,
  initialFormat = 'Short-Form (9:16)',
  onClose,
}: StartProjectModalProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [format, setFormat] = useState<ProjectFormatOption>(initialFormat);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setFormat(initialFormat);
  }, [initialFormat]);

  useEffect(() => {
    if (!isOpen) return;
    setError(null);
    setStatus('idle');
    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!contact.trim()) {
      setError('Please provide an email or WhatsApp number.');
      return;
    }
    setError(null);
    setStatus('submitting');

    window.setTimeout(() => {
      setStatus('success');
    }, 350);
  };

  const whatsappBriefUrl = buildWhatsAppUrl(
    `Hi Editones, I'm ${name.trim() || 'interested in starting a project'}.\nFormat: ${format}\nContact: ${contact.trim()}\nNotes: ${notes.trim() || 'Ready to share raw footage.'}`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-black/85"
      role="dialog"
      aria-modal="true"
      aria-labelledby="start-project-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-[8px] bg-deep-navy border border-white/15 text-white overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/[0.08] flex items-center justify-between gap-4">
          <div>
            <h2
              id="start-project-title"
              className="font-display-chivo font-black text-[22px] leading-[1.2] tracking-[-0.015em] text-white uppercase"
            >
              Start a Project
            </h2>
            <p className="font-body-headland text-[15px] text-white/75 mt-1">
              Share your footage scope and preferred format.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex items-center justify-center w-11 h-11 rounded-[8px] border border-white/15 bg-ink-black text-white hover:border-pulse-cyan hover:text-pulse-cyan transition-colors duration-[140ms] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pulse-cyan cursor-pointer shrink-0"
          >
            <X size={20} strokeWidth={1.75} />
          </button>
        </div>

        {/* Body */}
        {status === 'success' ? (
          <div className="p-6 flex flex-col gap-5">
            <div className="flex items-start gap-3 p-4 rounded-[8px] bg-ink-black border border-pulse-cyan/50">
              <span className="w-8 h-8 rounded-[8px] bg-pulse-cyan text-ink-black flex items-center justify-center shrink-0 mt-0.5">
                <Check size={18} strokeWidth={2.25} aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-display-chivo font-extrabold text-[18px] text-white">
                  Project brief ready
                </h3>
                <p className="font-body-headland text-[16px] leading-[1.6] text-white/80">
                  Thanks, {name}. Send your brief straight to our WhatsApp desk to get your shared Google Drive folder immediately.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary-hairline px-5 py-2.5"
              >
                Done
              </button>
              <a
                href={whatsappBriefUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-signal px-6 py-2.5"
              >
                Send Brief on WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4" noValidate>
            {error && (
              <div
                role="alert"
                className="px-4 py-3 rounded-[8px] bg-ink-black border border-pulse-cyan text-white font-display-chivo font-bold text-[13px]"
              >
                {error}
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="project-name"
                className="font-display-chivo font-bold text-[13px] tracking-[0.02em] text-white"
              >
                Your Name
              </label>
              <input
                ref={nameInputRef}
                id="project-name"
                name="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                className="w-full min-h-[44px] rounded-[8px] bg-ink-black border border-white/15 px-3.5 py-2.5 text-white placeholder:text-white/40 font-body-headland text-[16px] focus:outline-none focus:border-pulse-cyan focus-visible:ring-2 focus-visible:ring-pulse-cyan/40"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="project-contact"
                className="font-display-chivo font-bold text-[13px] tracking-[0.02em] text-white"
              >
                Email or WhatsApp Number
              </label>
              <input
                id="project-contact"
                name="contact"
                type="text"
                autoComplete="email"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="alex@company.com or +1 555 019 2834"
                className="w-full min-h-[44px] rounded-[8px] bg-ink-black border border-white/15 px-3.5 py-2.5 text-white placeholder:text-white/40 font-body-headland text-[16px] focus:outline-none focus:border-pulse-cyan focus-visible:ring-2 focus-visible:ring-pulse-cyan/40"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-display-chivo font-bold text-[13px] tracking-[0.02em] text-white">
                Primary Format
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(['Short-Form (9:16)', 'Long-Form (16:9)', 'Both / Ongoing'] as const).map(
                  (option) => {
                    const active = format === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setFormat(option)}
                        aria-pressed={active}
                        className={`min-h-[44px] rounded-[8px] px-3 py-2 font-display-chivo font-bold text-[12px] tracking-[0.01em] border cursor-pointer transition-colors duration-[140ms] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pulse-cyan ${
                          active
                            ? 'bg-pulse-cyan text-ink-black border-pulse-cyan'
                            : 'bg-ink-black text-white border-white/15 hover:border-pulse-cyan'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="project-notes"
                className="font-display-chivo font-bold text-[13px] tracking-[0.02em] text-white"
              >
                Footage Link or Brief <span className="text-white/55 font-normal">(Optional)</span>
              </label>
              <textarea
                id="project-notes"
                name="notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Google Drive / Frame.io link, reference style, or target cadence..."
                className="w-full rounded-[8px] bg-ink-black border border-white/15 px-3.5 py-2.5 text-white placeholder:text-white/40 font-body-headland text-[16px] leading-[1.55] resize-none focus:outline-none focus:border-pulse-cyan focus-visible:ring-2 focus-visible:ring-pulse-cyan/40"
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary-hairline px-5 py-2.5"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="btn-primary-signal px-6 py-2.5"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                    Preparing Brief...
                  </>
                ) : (
                  'Continue'
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
