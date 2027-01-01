---
name: "Editones — Brand & Production Design System"
description: "Non-negotiable Editones agency design system locking Midnight Ink (#00171F), Deep Navy (#003459), Signal Blue (#007EA7), Pulse Cyan (#00A8E8), and White (#FFFFFF) with Chivo, Prociono, and Headland One."
---

# Editones — Design System (`DESIGN.md`)

Editones is a high-retention video editing agency for creators, founders, and brands.  
**Tagline:** *Every cut sets the tone.*

---

## 1. Non-Negotiable Brand Color Palette

Strictly flat, high-contrast surfaces. **Zero gradients. Zero neon glows. Zero arbitrary slate/indigo/purple colors.**

| Token | Hex | Role & Strict Usage Rules |
| :--- | :--- | :--- |
| **Midnight Ink** (`ink-black`) | `#00171F` | Primary page background, dark canvas sections, header, footer, and dark grounds. |
| **Deep Navy** (`deep-space-blue`) | `#003459` | Secondary surfaces, video showcase containers, portfolio cards, and alternating full-bleed bands (`#services`, `#pricing`). |
| **Signal Blue** (`cerulean`) | `#007EA7` | **Solid primary CTA buttons** with `#FFFFFF` text (no gradients). |
| **Pulse Cyan** (`fresh-sky`) | `#00A8E8` | **Flat energy accents strictly on dark surfaces** (`#00171F` or `#003459`). Used for logo symbol, playhead tracks, active filter pill fill (with `#00171F` text), interactive hover highlights, and timeline markers. **NEVER** use neon box-shadow glows. **NEVER** place on `#FFFFFF` or `#F5F3EE`. |
| **White** (`white`) | `#FFFFFF` | Primary headings, primary body text on dark, button label on Signal Blue. |
| **Muted On-Dark** (`on-dark-muted`) | `rgba(255, 255, 255, 0.78)` | Secondary descriptions on Midnight Ink / Deep Navy (passes WCAG AA contrast). |
| **Paper** (`paper`) | `#F5F3EE` | Reserved warm light surface for print/decks (not used as a dark-site accent; never pair with Pulse Cyan). |
| **Hairline Border** (`outline-dark`) | `rgba(255, 255, 255, 0.12)` | Crisp `1px` structural dividers on dark grounds. |

---

## 2. Locked Typography (All 3 Brand Fonts — Required Override)

This system **explicitly retains all 3 locked brand fonts** from the Editones Brand Usage Guide (overriding any generic 2-font limit). Never substitute fonts, synthesize bold/italic on single-weight faces, or add a fourth font family.

1. **Chivo** (`700` Bold, `800` ExtraBold, `900` Black — tight tracking)
   - **Usage:** Display headlines (`H1`, `H2`), section titles, navbar links, buttons, UI labels, format tags, and tabular timecodes (`font-variant-numeric: tabular-nums`).
   - **Scale:**
     - Display XL: `36px` mobile / `64px` desktop, weight `900`, line-height `1.06`, tracking `-0.025em`, uppercase.
     - Headline LG: `28px` mobile / `40px` desktop, weight `900`, line-height `1.1`, tracking `-0.02em`, uppercase.
     - Headline MD: `20px–24px`, weight `800`, line-height `1.25`, tracking `-0.015em`.
     - UI Labels / Nav / Buttons: `12px–15px`, weight `700`, tight/clean tracking.
2. **Prociono** (`400` Regular only — **22px+ minimum**, never body copy)
   - **Usage:** Editorial subheads, pull quotes, and the brand tagline `"Every cut sets the tone."`
   - **Scale:** `22px` (`1.375rem`) to `24px` (`1.5rem`), weight `400`, line-height `1.38`.
   - *Glyph Note:* Prociono lacks `¥ Ð ð Þ þ ™`; render those characters in Chivo or Headland One if ever required.
3. **Headland One** (`400` Regular only — `17px–18px`, `1.65` line-height)
   - **Usage:** All body copy, service descriptions, process step copy, and modal helper text.
   - **Scale:** `17px–18px` (`1.0625rem–1.125rem`), weight `400`, line-height `1.65`, capped at `65ch–75ch` (`max-w-prose`) for readability.

---

## 3. Logo & Mark Rules

- **Mark:** The Interlocking `"ET"` Timeline Pulse SVG symbol (`viewBox="48 281 82 78"`), keeping the open gap between the E's top ribbon and middle pill.
- **On Dark Grounds:** Use the Dark Duo lockup — **Pulse Cyan** (`#00A8E8`) symbol + **White** (`#FFFFFF`) `"editones"` wordmark.
- **Clear Space:** Minimum clear space `X` (~12% of symbol height) on all sides. Never stretch, squash, rotate, outline, shadow, or apply gradients.

---

## 4. Geometry, Spacing & Anti-Slop Rules

- **Balanced Corners:** `8px` (`rounded`) border-radius on cards, video frames, filter pills, buttons, inputs, and modals. Inner thumbnail frames inside padded containers follow `R_inner = max(0, R_outer - padding)` or crisp `0px` top-bleed inside `overflow-hidden` `8px` cards.
- **4px / 8pt Spatial Cadence:**
  - `4px` (`1`), `8px` (`2`), `12px` (`3`), `16px` (`4`), `24px` (`6`), `32px` (`8`), `48px` (`12`), `64px` (`16`), `80px` (`20`).
- **Open Typography over Repetitive Boxes:**
  - **Strengths Strip:** Open typographic columns separated by `1px` hairline dividers (`rgba(255,255,255,0.12)`) directly on Midnight Ink — zero outer card box.
  - **How It Works (`#process`):** Clean 3-step horizontal timeline connected by a `2px` Pulse Cyan track and circular playhead nodes (`#00A8E8` with `#00171F` ring), with open step typography and subtle hairline top/left accents — zero heavy boxed cards around each step.
- **8-State Interactive Primitives:**
  - Snappy transitions (`140ms cubic-bezier(0.23, 1, 0.32, 1)` — never `ease-in`).
  - Tactile `:active` press (`transform: scale(0.97)`).
  - Visible `:focus-visible` ring (`2px solid #00A8E8`, `outline-offset: 2px`).
  - Crisp single-weight SVG vector icons (`lucide-react`, `1.75px` stroke) — zero raw emojis, zero icon-font FOUT.

---

## 5. Portfolio & Content Constraints

- **ONLY 3 format filter tabs:** `All` | `Short-Form` | `Long-Form` filtering the **6-card** portfolio grid.
- **Zero** niche filter tabs.
- **Zero** vanity stat counters or fabricated metrics.
- **Zero** mention of `"12 videos"` or `"6 niches"`.
