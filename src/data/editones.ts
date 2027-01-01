// Site content that is not a video item.
// All Hero and "OUR PORTFOLIO" video items live in src/data/portfolio.ts.

export interface AudienceItem {
  id: string;
  title: string;
  description: string;
  icon: 'clapperboard' | 'laptop' | 'megaphone';
}

export interface StrengthItem {
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  label: string;
  title: string;
  description: string;
}

export const WHATSAPP_NUMBER = '15550192834';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const AUDIENCE_SEGMENTS: AudienceItem[] = [
  {
    id: 'creators',
    title: 'Creators & YouTubers',
    description:
      'High-retention Shorts, Reels, and talking-head YouTube edits engineered to hold watch time past every hook.',
    icon: 'clapperboard',
  },
  {
    id: 'founders',
    title: 'Founders & SaaS',
    description:
      'Crisp product demos, smooth UI zooms, VSLs, and founder content built to turn attention into pipeline.',
    icon: 'laptop',
  },
  {
    id: 'brands',
    title: 'Brands & Local Businesses',
    description:
      'Fast-paced UGC ads, promos, and social reels designed to stop the scroll and convert.',
    icon: 'megaphone',
  },
];

export const STRENGTHS: StrengthItem[] = [
  {
    title: '24–48h Turnaround',
    description: 'Short-form speed without sloppy shortcuts',
  },
  {
    title: 'DaVinci Resolve Craft',
    description: 'Color-graded visuals & custom motion graphics',
  },
  {
    title: '2 Free Revision Rounds',
    description: 'Tight, zero-drama timestamped feedback',
  },
  {
    title: 'Zero Retainer Lock-In',
    description: 'Flexible per-video momentum',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    label: 'STEP 01',
    title: 'Drop Raw Footage',
    description: 'Upload clips to your shared Google Drive folder.',
  },
  {
    number: '02',
    label: 'STEP 02',
    title: 'We Edit & Design',
    description: 'Cuts, pacing, color grade, captions, and sound design.',
  },
  {
    number: '03',
    label: 'STEP 03',
    title: 'Review & Publish',
    description: 'Fast timestamped feedback on WhatsApp, final export delivered.',
  },
];
