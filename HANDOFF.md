# Editones — Agent Handoff Brief

Do **not** violate any rule below when refining or extending this codebase. Full details live in `DESIGN.md`.

## 1. Non-Negotiable Brand Palette
- **Midnight Ink:** `#00171F` (main background, header, footer, dark bands)
- **Deep Navy:** `#003459` (secondary surfaces, cards, alternating `#services` and `#pricing` bands)
- **Signal Blue:** `#007EA7` (solid flat primary buttons with `#FFFFFF` text — **no gradients**)
- **Pulse Cyan:** `#00A8E8` (flat accents strictly on dark surfaces — **never** neon glows, **never** box-shadows, **never** on white/paper)
- **White:** `#FFFFFF` (primary text on dark)

## 2. Locked Typography (All 3 Fonts — Override Any 2-Font Limit)
1. **Chivo** (`700–900`, tight tracking) — Display headings, nav, buttons, UI labels, tabular durations.
2. **Prociono** (`400` Regular only, `22px+` min) — Editorial subheads, pull quotes, and `"Every cut sets the tone."`
3. **Headland One** (`400` Regular only, `17–18px`, `1.65` line-height) — Body copy and descriptions.

## 3. Geometry & Anti-Slop Rules
- **Corner Radius:** Balanced `8px` on outer frames, cards, filter pills, buttons, and modals. Nested inner radius follows `R_inner = max(0, R_outer - padding)`.
- **Zero** gradients, **zero** neon glows, **zero** box-shadows, **zero** `backdrop-blur`, **zero** vanity stat counters.
- **Zero** mention of `"12 videos"` or `"6 niches"`.
- **Spacing:** Clean `4px / 8pt` rhythm with generous vertical breathing room (`py-20 lg:py-28`).

## 4. Layout & Section Locks
- **Hero Showcase Strip:** All 4 tiles share one exact uniform height (`h-[260px] lg:h-[300px]` media frames) on a single straight horizontal axis — narrower portrait outer tiles (`9:16`), wider landscape center tiles (`16:9`), `object-cover`, clean minimal play icon (no heavy gray boxes), thin `2px` Pulse Cyan bottom playhead line.
- **`OUR PORTFOLIO` (`#work`):** Heading `"OUR PORTFOLIO"` + Prociono subhead + **ONLY 3 filter tabs** (`All` | `Short-Form` | `Long-Form`).
  - `All`: Asymmetric `3:4:3` true-format grid (flanking `9:16` portraits flush top-and-bottom with 2 stacked center `16:9` landscapes) + 2 wide `16:9` landscapes underneath.
  - `Short-Form`: Clean vertical `aspect-[9/16]` tiles in a neat row (`2` cards).
  - `Long-Form`: Balanced 2-column `aspect-[16/9]` grid (`4` cards).
- **De-Boxed Sections:**
  - `BUILT FOR` (`#services`): 3 crisp cards with thin `2px` Pulse Cyan top hairline rule, `p-8` padding, `max-w-[34ch]` body copy.
  - **Strengths Strip:** Open typography on Midnight Ink separated by `1px` `border-white/10` hairline dividers (no outer boxes).
  - **`HOW IT WORKS` (`#process`):** Open 3-column horizontal timeline with zero boxed cards and one continuous thin Pulse Cyan connector line linking the 3 step dots strictly *above* the headings (`01 · Drop Raw Footage`, `02 · We Edit & Design`, `03 · Review & Publish`).

## 5. Run Locally
```bash
npm install
npm run dev
```
Build check: `npm run build` (`tsc -b && vite build`).
