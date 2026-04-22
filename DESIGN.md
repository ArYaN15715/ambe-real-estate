# Design Brief

## Direction

**Luxury Minimalist Consulting** — Premium real estate advisory platform designed as an exclusive deal showcase, not commodity listings.

## Tone

Sophisticated editorial minimalism with cinematic depth; dark navy premium consulting firm aesthetic with surgical metallic gold accents used sparingly for authority and wealth signals.

## Differentiation

Cinematic parallax hero with animated gold accent lines on property cards + deep modal dives that reveal full property context and investment narrative; treats listings as premium consultative experiences rather than commodities.

## Color Palette

| Token          | OKLCH           | Role                            |
| -------------- | --------------- | ------------------------------- |
| background     | 0.12 0.01 260   | Near-black, premium foundation  |
| foreground     | 0.95 0.01 260   | Clean white text                |
| card           | 0.18 0.015 260  | Elevated surfaces, property cards |
| primary        | 0.15 0.02 260   | Deep navy, authority            |
| accent         | 0.68 0.18 70    | Metallic gold, sparingly used   |
| muted          | 0.25 0.02 260   | Secondary text, borders         |
| destructive    | 0.55 0.2 25     | Red for critical actions        |

## Typography

- Display: `Fraunces` (serif, editorial authority) — hero headings, section titles
- Body: `General Sans` (clean, refined, professional) — paragraphs, UI labels, descriptions
- Mono: `JetBrains Mono` — data, property IDs, technical content
- Scale: hero `text-6xl md:text-7xl font-bold`, h2 `text-4xl md:text-5xl`, body `text-base md:text-lg`

## Elevation & Depth

Dark mode with layered greyscale (background 0.12 → card 0.18 → elevated 0.22). Subtle shadows with no glows: elevated surfaces cast soft 30px shadows at 30% opacity. Gold accents animate on hover/focus. Parallax on hero reinforces depth perception.

## Structural Zones

| Zone       | Background                  | Border             | Notes                                |
| ---------- | --------------------------- | ------------------ | ------------------------------------ |
| Header     | `bg-background`             | `border-b border-muted/30` | Sticky, minimal, no shadow           |
| Hero       | `bg-primary` + overlay      | —                  | Full-screen parallax, gold dividers  |
| Cards      | `bg-card`                   | `border-muted/40`  | Hover: gold accent line, shadow lift |
| Content    | `bg-background`             | —                  | Spacious, breathing room             |
| Footer     | `bg-muted/5`                | `border-t border-muted/30` | Minimal, consistent with header |
| Modal      | `bg-popover`                | `border-accent/30` | Centered, gold accent border         |

## Spacing & Rhythm

Spacious breathing room (6-8 spacing units between major sections). Micro-spacing (2-4px) for tight UI. Large images dominate; minimal text overlay. Cards grouped in 2-3 column grids (mobile: 1 column). Padding: 24px mobile, 32px desktop. Gap: 32px sections.

## Component Patterns

- Buttons: Minimal, `bg-accent text-accent-foreground`, border-none, hover: scale(105%) + shadow-lg, transition 0.3s
- Cards: `bg-card border border-muted/40`, border-radius 0.5rem, hover: scale(102%) + gold accent underline, shadow-md
- Badges: `bg-muted text-muted-foreground`, small, uppercase 0.75rem
- CTAs: Gold background, dark text, hover: glow effect, no shadow
- Modal: Centered, fade-in from 0.95 scale, overlay: black 50%, border gold

## Motion

- Entrance: Fade-in on scroll (0.6s ease-out) with slight translate-y
- Hover: Lift + gold border-bottom animation (0.3s), slight shadow increase
- Modal: Scale-up from 0.95 (0.4s) with fade overlay
- Parallax: Hero background moves 30% on scroll (desktop only)
- Decorative: Subtle floating gold accent lines, pulsing on CTA buttons

## Constraints

- Gold accent used only on hover/focus/active states and key CTAs
- No bright colors; maintain dark navy foundation
- Avoid drop shadows > 30% opacity
- Mobile: single-column layout, sticky bottom CTA bar with call/WhatsApp/consult
- Density: spacious, premium whitespace encouraged
- Never use opacity < 0.1 for text (maintain AA+ contrast)

## Signature Detail

Gold accent lines that animate upward on property card hover, revealing a subtle divider between image and details — creates tactile premium feeling and guides eye to interactive elements without aggressive UI flourishes.

---

## Token Exports

| File                       | Customizations                                                   |
| -------------------------- | ---------------------------------------------------------------- |
| `src/frontend/src/index.css` | Navy + gold palette (OKLCH), Fraunces + General Sans fonts, gold glow utilities |
| `src/frontend/tailwind.config.js` | Elevated shadows, fade-in/scale-up/slide-in animations         |
