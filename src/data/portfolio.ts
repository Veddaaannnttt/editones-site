// Single source of truth for every video shown on the site.
// Add or edit video items here. The Hero strip and the "OUR PORTFOLIO"
// section read only from this file, so no component changes are needed.

export type VideoFormat = 'short-form' | 'long-form';
export type PortfolioFilter = 'all' | VideoFormat;
export type AspectLabel = '9:16' | '16:9';

export interface VideoItem {
  /** Unique key (kebab-case) */
  id: string;
  /** Card and lightbox title */
  title: string;
  /** Niche label, shown as "NICHE · 9:16" on the card */
  niche: string;
  /** 'short-form' shows in the Short-Form tab, 'long-form' in the Long-Form tab */
  format: VideoFormat;
  /** Tile shape and format badge */
  aspectLabel: AspectLabel;
  /** Display duration, e.g. "00:54" */
  duration: string;
  /** 0-100: starting position of the playhead bar on the tile */
  progressPct: number;
  /** Thumbnail path inside public/, e.g. "/images/thumb_talking_head.jpg" */
  image: string;
  /** Alt text for the thumbnail */
  alt: string;
  /** Short description shown inside the lightbox */
  notes: string;
  /** One-line result or purpose shown at the top of the lightbox */
  outcome?: string;
  /** Optional YouTube link (watch, share, Shorts, or embed). Empty = thumbnail only. */
  videoUrl?: string;
}

/** Card label built from the niche and aspect ratio, e.g. "TALKING HEAD · 9:16" */
export function formatTag(video: Pick<VideoItem, 'niche' | 'aspectLabel'>): string {
  return `${video.niche.toUpperCase()} · ${video.aspectLabel}`;
}

/**
 * Thumbnails are stored as WebP variants in public/images/:
 *   landscape: <name>-480.webp, <name>-960.webp, <name>-1376.webp
 *   portrait:  <name>-480.webp, <name>-768.webp
 * When you add a new thumbnail, create the same WebP variants from the JPG.
 */
function thumbBase(image: string): string {
  return image.replace(/\.(jpe?g|png|webp)$/i, '');
}

/** Default WebP source (largest available variant). */
export function getThumbSrc(video: Pick<VideoItem, 'image' | 'aspectLabel'>): string {
  const maxWidth = video.aspectLabel === '9:16' ? 768 : 1376;
  return `${thumbBase(video.image)}-${maxWidth}.webp`;
}

/** Responsive WebP srcset for the thumbnail. */
export function getThumbSrcSet(video: Pick<VideoItem, 'image' | 'aspectLabel'>): string {
  const widths = video.aspectLabel === '9:16' ? [480, 768] : [480, 960, 1376];
  return widths
    .map((width) => `${thumbBase(video.image)}-${width}.webp ${width}w`)
    .join(', ');
}

/** Top hero strip tiles (2 portrait + 2 landscape keeps the desktop strip balanced). */
export const HERO_VIDEOS: VideoItem[] = [
  {
    id: 'hero-talking-head',
    title: 'Talking Head',
    niche: 'Talking Head',
    format: 'short-form',
    aspectLabel: '9:16',
    duration: '00:54',
    progressPct: 66,
    image: '/images/thumb_talking_head.jpg',
    alt: 'Talking head vertical edit preview',
    notes: 'Kinetic hook captions, J-cut pacing, and custom sound design for vertical retention.',
    outcome: 'Raw talking-head takes turned into a tight, caption-led cut.',
    videoUrl: '',
  },
  {
    id: 'hero-saas-demo',
    title: 'SaaS Demo',
    niche: 'SaaS Demo',
    format: 'long-form',
    aspectLabel: '16:9',
    duration: '01:42',
    progressPct: 50,
    image: '/images/thumb_saas_demo.jpg',
    alt: 'SaaS product demo preview',
    notes: 'Smooth UI motion zooms, cursor callouts, and crisp product narration pacing.',
    outcome: 'A complex product made simple in under two minutes.',
    videoUrl: '',
  },
  {
    id: 'hero-real-estate',
    title: 'Real Estate',
    niche: 'Real Estate',
    format: 'long-form',
    aspectLabel: '16:9',
    duration: '02:18',
    progressPct: 75,
    image: '/images/thumb_real_estate.jpg',
    alt: 'Real estate walkthrough preview',
    notes: 'Speed-ramped architectural transitions, DaVinci Resolve color grade, and spatial audio.',
    outcome: 'A twilight walkthrough that sells the space before the tour.',
    videoUrl: '',
  },
  {
    id: 'hero-ugc-ad',
    title: 'UGC Ad',
    niche: 'UGC Ad',
    format: 'short-form',
    aspectLabel: '9:16',
    duration: '00:32',
    progressPct: 80,
    image: '/images/thumb_ugc_ad.jpg',
    alt: 'UGC direct response ad preview',
    notes: 'Thumb-stopping 3-second visual opener, clean lower thirds, and direct-response pacing.',
    outcome: 'A scroll-stopping opener made to drive clicks.',
    videoUrl: '',
  },
];

/** "OUR PORTFOLIO" items. Order matters: the All view places the first 2 short-form
 *  items as outer portraits and the first 4 long-form items in the center/bottom
 *  slots. Any further items appear automatically in the grid below the All view. */
export const PORTFOLIO_VIDEOS: VideoItem[] = [
  {
    id: 'founder-authority-hook',
    title: 'Founder Authority Hook',
    niche: 'Talking Head',
    format: 'short-form',
    aspectLabel: '9:16',
    duration: '00:54',
    progressPct: 66,
    image: '/images/thumb_talking_head.jpg',
    alt: 'Founder Authority Hook edit',
    notes: 'Tight breath-removed pacing, crisp frame-synced captions, and subtle B-roll punch-ins.',
    outcome: 'A strong first impression that builds trust fast.',
    videoUrl: '',
  },
  {
    id: 'analytics-launch-film',
    title: 'Analytics Launch Film',
    niche: 'SaaS Demo',
    format: 'long-form',
    aspectLabel: '16:9',
    duration: '01:42',
    progressPct: 50,
    image: '/images/thumb_saas_demo.jpg',
    alt: 'Analytics Launch Film edit',
    notes: 'High-clarity UI motion graphics, rhythmic feature reveals, and clean audio mastering.',
    outcome: 'Feature-heavy software made clear in one smooth flow.',
    videoUrl: '',
  },
  {
    id: 'twilight-glass-villa-tour',
    title: 'Twilight Glass Villa Tour',
    niche: 'Real Estate',
    format: 'long-form',
    aspectLabel: '16:9',
    duration: '02:18',
    progressPct: 75,
    image: '/images/thumb_real_estate.jpg',
    alt: 'Twilight Glass Villa Tour edit',
    notes: 'Filmic DaVinci Resolve grade, stabilized flow cuts, and atmospheric soundscape.',
    outcome: 'A calm, cinematic tour that lets the property lead.',
    videoUrl: '',
  },
  {
    id: 'matte-skincare-direct-ad',
    title: 'Matte Skincare Direct Ad',
    niche: 'UGC Ad',
    format: 'short-form',
    aspectLabel: '9:16',
    duration: '00:32',
    progressPct: 80,
    image: '/images/thumb_ugc_ad.jpg',
    alt: 'Matte Skincare Direct Ad edit',
    notes: 'Conversion-focused vertical framing, fast tactile product cuts, and bold callout typography.',
    outcome: 'A short, direct ad built to hold attention to the offer.',
    videoUrl: '',
  },
  {
    id: 'color-grading-breakdown',
    title: 'Color Grading Breakdown',
    niche: 'Educational',
    format: 'long-form',
    aspectLabel: '16:9',
    duration: '04:10',
    progressPct: 42,
    image: '/images/thumb_educational.jpg',
    alt: 'Color Grading Breakdown edit',
    notes: 'Split-screen node comparisons, clear chapter markers, and sustained long-form retention.',
    outcome: 'A clear teaching edit that keeps viewers to the end.',
    videoUrl: '',
  },
  {
    id: 'b2b-pipeline-pitch-vsl',
    title: 'B2B Pipeline Pitch VSL',
    niche: 'VSL Promo',
    format: 'long-form',
    aspectLabel: '16:9',
    duration: '03:05',
    progressPct: 58,
    image: '/images/thumb_vsl.jpg',
    alt: 'B2B Pipeline Pitch VSL edit',
    notes: 'Authority-driven narrative structure, custom data motion graphics, and zero fluff.',
    outcome: 'A direct pitch with no filler, made to earn the next call.',
    videoUrl: '',
  },
];
