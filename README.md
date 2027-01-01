# Editones — Video Editing Agency Landing Page

High-retention video editing studio landing page built with **React 19**, **Vite**, **TypeScript**, and **Tailwind CSS v4**.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:5173/` to preview locally.

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start local Vite development server |
| `npm run build` | Type-check (`tsc -b`) and build production bundle to `dist/` |
| `npm run preview` | Preview the production `dist/` build locally |

## Project Structure

- `DESIGN.md` — Locked Editones brand system (colors, typography, radii, anti-slop rules).
- `HANDOFF.md` — Concise guardrails for continuing work in external coding agents.
- `public/images/` — Local portfolio & hero video thumbnail assets: JPG originals plus smaller WebP versions used by the site.
- `src/data/portfolio.ts` — All Hero and "OUR PORTFOLIO" video items (single file to edit when adding videos).
- `src/data/editones.ts` — Site content (audience cards, strengths, process steps) and the WhatsApp helper (`WHATSAPP_NUMBER` placeholder).
- `src/components/` — Modular React components (`Navbar`, `Hero`, `SelectedWork`, `ServicesSection`, `StrengthsStrip`, `ProcessSection`, `PricingSection`, `Footer`, `StartProjectModal`, `PreviewModal`, `EditonesMark`).

## Before Launch

Update `WHATSAPP_NUMBER` in `src/data/editones.ts` (currently placeholder `15550192834`) and verify social links in `src/components/Footer.tsx`.

## How to Add a New Video

Open `src/data/portfolio.ts` and add one object to `PORTFOLIO_VIDEOS` (or to `HERO_VIDEOS` for the top strip). No component changes are needed.

```ts
{
  id: 'my-new-video',                  // unique key (kebab-case)
  title: 'My New Video',               // card and lightbox title
  niche: 'Fitness Ad',                 // niche label; the card shows "FITNESS AD · 9:16"
  format: 'short-form',                // 'short-form' (9:16) or 'long-form' (16:9)
  aspectLabel: '9:16',                 // '9:16' or '16:9'
  duration: '00:45',                   // display duration
  progressPct: 60,                     // 0-100: starting position of the playhead bar
  image: '/images/thumb_my_new_video.jpg', // thumbnail inside public/images/
  alt: 'Fitness Ad edit preview',      // alt text for the thumbnail
  notes: 'Short description shown in the lightbox.',
  outcome: 'One short result line shown at the top of the lightbox.', // optional
  videoUrl: 'https://www.youtube.com/watch?v=VIDEO_ID', // optional YouTube link
}
```

- Put the thumbnail file in `public/images/` and start the `image` path with `/images/`.
- The site loads WebP versions of the thumbnail (the JPG is the source file). Create the matching WebP files next to the JPG:
  - Landscape `16:9`: `<name>-480.webp`, `<name>-960.webp`, `<name>-1376.webp`
  - Portrait `9:16`: `<name>-480.webp`, `<name>-768.webp`
  - Example: `npx sharp-cli -i public/images/thumb_my_new_video.jpg -o public/images/thumb_my_new_video-960.webp -f webp -q 78 resize 960`
- `format` decides which tab shows the card. `aspectLabel` sets the tile shape.
- `videoUrl` is optional. Leave it as `''` to show the thumbnail only. A YouTube watch, share, Shorts, or embed link plays inside the lightbox.
- No iframe loads on page load. The video embed is created only when a visitor clicks a card.
- Adding a new niche only needs a new `niche` value in this file.
