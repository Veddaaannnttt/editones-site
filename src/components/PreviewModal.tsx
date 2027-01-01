import { CSSProperties, useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/editones';
import { getThumbSrc, getThumbSrcSet, type VideoFormat } from '../data/portfolio';

export interface PreviewMedia {
  title: string;
  subtitle: string;
  aspectLabel: '9:16' | '16:9';
  format: VideoFormat;
  duration: string;
  image: string;
  alt: string;
  notes: string;
  /** One-line result or purpose shown at the top of the lightbox */
  outcome?: string;
  /** Optional YouTube link. The iframe is created only while the lightbox is open. */
  videoUrl?: string;
}

/** Turns a YouTube watch, share, Shorts, or embed link into an embed URL. */
function getYouTubeEmbedUrl(url?: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '').replace(/^m\./, '');
    let videoId: string | null = null;

    if (host === 'youtu.be') {
      videoId = parsed.pathname.split('/')[1] ?? null;
    } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      if (parsed.pathname === '/watch') {
        videoId = parsed.searchParams.get('v');
      } else if (parsed.pathname.startsWith('/embed/') || parsed.pathname.startsWith('/shorts/')) {
        videoId = parsed.pathname.split('/')[2] ?? null;
      }
    }

    if (!videoId) return null;
    return `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
  } catch {
    return null;
  }
}

interface PreviewModalProps {
  media: PreviewMedia | null;
  onClose: () => void;
  onRequestSimilar: (format: VideoFormat) => void;
}

export function PreviewModal({ media, onClose, onRequestSimilar }: PreviewModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!media) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [media, onClose]);

  if (!media) return null;

  const isPortrait = media.format === 'short-form';
  const formatLabel = isPortrait ? 'Short-Form' : 'Long-Form';
  const formatTag =
    media.subtitle === media.aspectLabel ? media.aspectLabel : media.subtitle;
  const whatsappUrl = buildWhatsAppUrl(
    `Hi Editones, I'm interested in an edit like "${media.title}" (${formatLabel} ${media.aspectLabel}).`
  );

  const embedUrl = getYouTubeEmbedUrl(media.videoUrl);

  const frame = (
    <div
      className={`relative overflow-hidden rounded-[8px] border border-white/[0.08] bg-ink-black ${
        isPortrait
          ? 'mx-auto aspect-[9/16] w-full max-w-[260px] sm:max-w-[280px]'
          : 'aspect-[16/9] w-full'
      }`}
    >
      {embedUrl ? (
        <iframe
          src={embedUrl}
          title={`${media.title} — video preview`}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <>
          <img
            src={getThumbSrc(media)}
            srcSet={getThumbSrcSet(media)}
            sizes={isPortrait ? '(min-width: 768px) 280px, 260px' : '(min-width: 768px) 640px, 100vw'}
            width={isPortrait ? 768 : 1376}
            height={isPortrait ? 1376 : 768}
            alt={media.alt}
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-ink-black/10" />
          <span className="font-display-chivo font-bold text-[12px] tracking-[0.04em] absolute top-3 left-3 rounded-[4px] bg-ink-black/90 text-pulse-cyan px-2 py-0.5 tabular-nums">
            {media.aspectLabel}
          </span>
          <div className="playhead" aria-hidden="true">
            <div
              className="playhead-fill"
              style={{ '--playhead-start': `${isPortrait ? 72 : 64}%` } as CSSProperties}
            />
          </div>
        </>
      )}
    </div>
  );

  const details = (
    <div className="flex flex-col gap-5 min-w-0">
      {media.outcome && (
        <div className="flex flex-col gap-1.5 border-l-2 border-pulse-cyan pl-4">
          <span className="font-display-chivo font-bold text-[11px] tracking-[0.2em] text-pulse-cyan uppercase">
            Outcome
          </span>
          <p className="font-subhead-prociono text-[20px] leading-[1.35] text-white text-pretty">
            {media.outcome}
          </p>
        </div>
      )}
      <p className="font-body-headland text-[17px] leading-[1.65] text-white/[0.85] max-w-prose text-pretty">
        {media.notes}
      </p>

      <div className="flex flex-col-reverse sm:flex-row sm:flex-wrap sm:items-center sm:justify-end gap-3 pt-1">
        <button
          type="button"
          onClick={onClose}
          className="btn-secondary-hairline px-5 py-2.5"
        >
          Close
        </button>
        <button
          type="button"
          onClick={() => onRequestSimilar(media.format)}
          className="btn-secondary-hairline px-5 py-2.5"
        >
          Request Similar Edit
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary-signal px-6 py-2.5"
        >
          Chat on WhatsApp
          <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
    </div>
  );

  return (
    <div
      className="lightbox-backdrop fixed inset-0 z-50 flex items-start sm:items-center justify-center overflow-y-auto p-4 sm:p-6 bg-ink-black/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        className={`lightbox-panel w-full ${
          isPortrait ? 'max-w-3xl' : 'max-w-2xl'
        } my-auto rounded-[8px] bg-deep-navy border border-white/[0.08] text-white overflow-hidden outline-none`}
      >
        {/* Header: format tag + duration + title */}
        <div className="px-5 sm:px-6 py-4 border-b border-white/[0.08] flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display-chivo font-bold text-[11px] tracking-[0.06em] uppercase rounded-[4px] bg-pulse-cyan text-ink-black px-2 py-0.5">
                {formatLabel}
              </span>
              <span className="font-display-chivo font-bold text-[12px] tracking-[0.05em] text-pulse-cyan uppercase tabular-nums">
                {formatTag}
              </span>
              <span className="font-display-chivo font-bold text-[12px] text-white/[0.78] tabular-nums">
                · {media.duration}
              </span>
            </div>
            <h2
              id="preview-modal-title"
              className="font-display-chivo font-black text-[22px] sm:text-[26px] leading-[1.15] tracking-[-0.02em] text-white"
            >
              {media.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] border border-white/[0.08] bg-ink-black text-white hover:border-pulse-cyan hover:text-pulse-cyan transition-colors duration-[140ms] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pulse-cyan cursor-pointer shrink-0"
          >
            <X size={18} strokeWidth={1.75} />
          </button>
        </div>

        {isPortrait ? (
          <div className="p-5 sm:p-6 grid gap-6 md:grid-cols-[minmax(0,280px)_minmax(0,1fr)] md:items-start">
            {frame}
            {details}
          </div>
        ) : (
          <div className="p-5 sm:p-6 flex flex-col gap-5">
            {frame}
            {details}
          </div>
        )}
      </div>
    </div>
  );
}
