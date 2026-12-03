# DESIGN.md — Arkadiusz Włodarczyk (Morfidon)

Design contract following **Impeccable** (`impeccable.style/docs/`) principles: *Warmth with Authority*, *Poster Logic, Product Discipline*, *Color as Rhythm*, and zero AI-slop defaults.

## Aesthetic Direction
- **Tone:** Warm dark editorial engineering — confident, human, structured, never pitch-black neon or template-like.
- **Canvas & Tonal Surfaces (OKLCH):**
  - Canvas: `oklch(15.5% 0.011 260)` (`#0f1117`)
  - Surface 1 (elevated): `oklch(19.5% 0.012 260)` (`#161922`)
  - Surface 2 (interactive/code): `oklch(23% 0.013 260)` (`#1d212d`)
  - Hairline rules: `oklch(100% 0 0 / 0.09)`
- **Ink & Accents:**
  - Primary Ink: Warm ivory `oklch(94.5% 0.012 85)` (`#f1efe9`) — high contrast without harsh `#fff` vibration
  - Secondary Ink: Cool stone `oklch(74% 0.014 255)` (`#a6acb9`)
  - Muted Ink: `oklch(56% 0.014 255)` (`#727988`)
  - Primary Accent (Warmth & Authority): Warm Amber `oklch(79% 0.135 72)` (`#e8a849`)
  - Secondary Accent (Technical Precision): Calm Emerald-Sage `oklch(75% 0.105 168)` (`#4fc09e`)

## Typography
- **Display:** `Bricolage Grotesque` (tight tracking `-0.03em`, `text-wrap: balance`)
- **Editorial Emphasis:** `Instrument Serif` italic for selective human highlights (*global impact*, *Still learning*, *Bad explanations are*)
- **Body:** `IBM Plex Sans` (`1rem`, `1.65` line-height, `text-wrap: pretty`, comfortable `56–68ch` measure)
- **Data / Code / Years:** `IBM Plex Mono` (`tabular-nums`)

## Structural Rhythm (Anti-Card-Fatigue)
- Reserve framed surfaces strictly for distinct objects: Hero Profile, `Now` focus card, clickable `Selected Courses`, `Core Skills` icon badge containers, and `Contact` cards.
- Use open editorial typography and crisp `1px` hairline matrices/rails for `Impact`, `Achievements`, `Builder Playbook`, `Experience`, `Timeline`, and `Testimonials`.
- Glassmorphism is restricted exclusively to the sticky top navigation bar.
- Icons are intentional, uniform `1em` inline SVGs across nav, metrics, CTAs, contact, and footer; `Core Skills` preserves full-color `shields.io` tech badges in a balanced 2+1 layout.
