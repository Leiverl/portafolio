# Design System

## Direction

**Registro de exportación.** The portfolio reads like a well-printed traceability ledger from coastal Ecuador: a deep mangrove field for the opening and closing statements, cool salt paper for reading, and a shrimp-coral stamp for actions and data markers. It replaces the earlier cream/gold cadastral-survey look (corner ticks, fake parcel diagram, monograms and gradient covers) with real project plates and ledger rows.

## Palette

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| `--background` | `#f7f8f4` | `#0c1714` | Page ground (also set on `html`, `body` and `main`) |
| `--foreground` | `#10201b` | `#edf1e8` | Body text |
| `--surface` | `#edf1ea` | `#11211d` | Raised bands, plates |
| `--surface-raised` | `#e3e9e0` | `#172c26` | Image backing |
| `--line` | `#cdd7ce` | `#243a33` | Hairline rules, borders |
| `--muted` | `#50635a` | `#9cb0a5` | Secondary copy (AA on background) |
| `--accent` | `#c0461e` | `#ff8a65` | Links, actions, badges |
| `--accent-strong` | `#a63a16` | `#ffa184` | Hover state of accent fills |
| `--on-accent` | `#fff7f0` | `#1a0c06` | Text on accent |
| `--field` | `#0e2b25` | `#081512` | Hero / contact / nav field |
| `--field-fg` | `#eef2e8` | `#eef2e8` | Text on field |
| `--field-muted` | `#a9c0b5` | `#93aca1` | Secondary text on field |
| `--field-line` | `#29443d` | `#213a33` | Rules on field |
| `--field-accent` | `#ff8a65` | `#ff8a65` | Primary action on field |
| `--field-ink` | `#1a0c06` | `#1a0c06` | Text on field accent |

Project accents (`lib/site-config.ts`) are used only as small status dots, never as text colour or overlay tints.

## Typography

- **Display:** Bricolage Grotesque, 500–800, tracking `-0.02em` to `-0.035em`, line-height `0.9–0.95`.
- **Body / UI:** Hanken Grotesk, 400–700.
- **Data / register:** Spline Sans Mono, 400–500, only for coordinates, counters and stack lists.
- Fonts are self-hosted from `public/fonts/` via `@font-face` in `app/globals.css` (no `next/font/google` network fetch at build time).
- Body measure stays under ~46ch in the hero and ~65ch in the about copy; display headings use `text-pretty`.

## Layout

- Container `max-w-6xl` with `px-5 md:px-8`; sections `py-24 md:py-28/32`.
- 12-column grid: hero copy (7) + manifest plate (5); about heading (4) + copy (7, offset to column 6); projects alternate plate (7) and copy (5).
- No repeated icon-card grid. Projects are editorial records; skills are a definition list; extra repos are ruled rows.
- Featured order: Velmac (flagship, with a three-shot gallery under the cover), Pristino, UniFix TI, PetCare. Covers are real screenshots of each live product, not mocks or painterly overlays.
- No `content-visibility: auto` on sections: every section paints its content and ground on first scroll so backgrounds and copy never appear blank.
- Header is a constant dark field bar, fixed, with 44px controls on mobile and 40px on desktop.

## Signature Element

`components/ui/manifest-plate.tsx`: the hero's **project register**. It pairs a real cover plate with four selectable project rows. Hover or focus swaps the cover and the `01 / 04` counter; selecting a row jumps to its full record. It uses only real project data and images.

## Motion

- One authored entrance: hero copy and plate stagger in over 550ms with `cubic-bezier(0.23, 1, 0.32, 1)`.
- Scroll reveals: 16px rise, 500ms, once, only on about copy and project records.
- Micro-interactions: 150–200ms ease-out on colour, underline scale and arrow nudges; buttons press to `scale(0.98)`.
- `prefers-reduced-motion` collapses durations globally and `MotionConfig reducedMotion="user"` is active.

## Accessibility

- Contrast checked for body, muted and accent pairs in both themes.
- Visible `:focus-visible` rings on both light sections (`.focus-ring`) and field surfaces (`.focus-ring-field`).
- Semantic landmarks, single `h1`, section `h2`, project `h3`, descriptive alt text on active cover, `aria-current` on active manifest row.
- Theme and language preferences persist in `localStorage`; document `lang` follows the toggle.
