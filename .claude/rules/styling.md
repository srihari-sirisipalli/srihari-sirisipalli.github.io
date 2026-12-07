# Styling and copy rules

## Styling

Dark-only "bold / tech" theme: near-black canvas + electric-cyan accent. The palette is dark by design, not via a `darkMode` toggle (none configured). Custom Tailwind tokens in `tailwind.config.ts`:

- `bg` (`#0A0A0F`) with `bg-elev` and `bg-sunk` variants.
- `ink` (`#F0F0F5`) with `ink-soft` and `ink-faint` (`#7A7A88`, chosen for WCAG AA at small sizes; don't darken it).
- `rule` (`#1E1F28`) with `rule-soft`. Use for borders and dividers.
- `accent` (`#00E5FF` cyan) with `accent-ink` (dark text on cyan) and `accent-soft` (translucent).
- `signal-ok` (`#00FF9C`) and `signal-warn` (`#FFB800`).
- `shadow-lit` (cyan ring + glow) for hovered cards.

Prefer these tokens over raw hex. Recharts in `ResultsChart` uses a cyan/lime/gold series palette on a dark grid.

Typography: `font-display` = **Space Grotesk** (headings, logo), `font-sans` = **Inter** (body), `font-mono` = **JetBrains Mono** (nav, eyebrows, stats, metadata). All load from Google Fonts in `client/index.html`. Display sizes `display-xl`/`display-lg`/`display-md` are fluid `clamp()`s with tight tracking.

Global classes in `client/src/index.css`: `.link-underline`, `.hairline` / `.hairline-b`, `.mono-eyebrow` (mono section labels), `.card-lit` (card with cyan hover glow), `.corners` (corner-bracket decoration), `.animate-scanline`, `.ring-pulse`, and `.case-study-prose` (~68ch MDX typography).

Case-study MDX convention: each file opens with a `MetricRow` or `Callout` above the fold; "what broke" sections go in `<Callout kind="warning">`, key decisions in `<Callout kind="insight">`.

A `prefers-reduced-motion` rule disables animations globally. Keep that working when adding new animated elements.

## Em-dash discipline

Zero em-dash (`—`, U+2014) characters anywhere in user-facing copy, comments, MDX, or strings — they read as AI-generated. Use `:`, `,`, `;`, periods, parentheses, or rephrase. En-dashes (`–`, U+2013) are fine for date ranges (`Mar 2024 – Present`) and number ranges (`5–7×`). Run `Grep` for `—` across `client/` after any text edit; it should return zero matches.

## shadcn/ui

`components.json` exists (style `new-york`, aliases set), but **no shadcn components or Radix packages are installed**. `client/src/components/ui/` holds only small bespoke components (`Badge.tsx`, `PortfolioCard.tsx`). Adding a real shadcn component requires installing the underlying Radix package; do not assume it is present.

