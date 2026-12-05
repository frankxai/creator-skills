---
name: design-system-token-lock
description: "Lock UI design tokens, visual references, WCAG AA contrast, and anti-averaging rules before writing components or CSS. Use when designing a new UI surface, auditing design tokens, replacing generic gradient/card soup, enforcing square or machined geometry, or establishing a reference-locked design system."
version: 1.0.0
argument-hint: "[surface or product] [target aesthetic or reference URLs]"
---

# Design System Token Lock

Lock the visual grammar before writing a single component. Unpinned interfaces drift toward averaged SaaS templates: rounded-corner card soup, glowing dark-mode purple gradients, low-contrast muted labels, and decorative chrome that hides hierarchy.

## Step 1: Reference Lock

Inspect two to three concrete, real-world visual references before defining tokens. Never invent an aesthetic from vague adjectives ("modern", "clean", "sleek").

Record for each reference:
1. **Surface register**: paper-warm, clinical white, obsidian-ink, or machined slate.
2. **Geometry stance**: square/machined (`0px` to `4px` radius, hairline `1px` borders) or intentional organic (`12px`+ pills paired with generous whitespace). Never mix default `8px`/`12px` radii blindly across every element.
3. **Typographic voice**: display face, UI body face, and tabular monospace face (`font-variant-numeric: tabular-nums` for metrics).
4. **One focal accent**: a single high-contrast action color, plus neutral ink steps.

Write the locked reference notes into a `DESIGN-LOCK.md` or token header before touching layout code.

## Step 2: Token Discipline

Declare tokens in one explicit CSS custom property block or JSON token manifest. Every component consumes tokens; raw hex values in component files fail review.

| Token Group | Required Primitives | Discipline Rule |
| --- | --- | --- |
| Surface | `--bg-canvas`, `--bg-elevated`, `--bg-sunken` | Distinct luminance steps; avoid muddy mid-gray stacking |
| Ink | `--ink-primary`, `--ink-secondary`, `--ink-muted` | Every ink step verified against its target surface |
| Border | `--border-hairline`, `--border-strong`, `--focus-ring` | Crisp `1px` structural dividers over heavy drop shadows |
| Accent | `--accent-primary`, `--accent-ink` | One interactive accent; reserve color for action and state |
| Geometry | `--radius-shell`, `--radius-control`, `--radius-pill` | Explicit zero-radius or calibrated scale; no arbitrary values |
| Spacing | `--space-unit` base grid (`4px` or `8px` steps) | Rhythm locked to strict multiples; no magic pixel offsets |

## Step 3: WCAG AA Contrast Gate

Verify every foreground/background pair before approving the token set:

- **Normal body text** (under `18px` regular or `14px` bold): minimum contrast ratio **4.5:1**.
- **Large display text and UI borders/icons**: minimum contrast ratio **3.0:1**.
- **Focus indicator**: visible `2px` solid `--focus-ring` with `2px` offset; never remove `:focus-visible` outlines.
- **Motion safety**: pair state transitions with `prefers-reduced-motion: reduce` fallbacks that collapse spatial travel to instant opacity/border swaps.

Reject any muted label or placeholder whose contrast drops below AA on either light or dark surfaces.

## Step 4: Anti-Averaging Audit

Before implementation, run these four rejection checks against the draft token set and wireframe:

1. **No blended purple-neon defaults**: reject unsolicited violet/indigo glow meshes on generic dark backgrounds.
2. **No ungrounded symmetry**: every grid column and card must earn its boundary; prefer open typographic hierarchy and hairline rules over boxed card walls.
3. **No mixed geometry**: a square/machined system stays crisp across buttons, inputs, tables, and callouts (`0px`–`2px` radius); do not inject bubbly pills inside a technical plate.
4. **No decorative blur**: drop `backdrop-filter` glass cards unless layered over active media that requires legibility separation.

## Output Contract

Deliver:
1. **Reference Lock Table** — the inspected sources and extracted structural rules.
2. **Canonical Token Set** — CSS custom properties (or JSON tokens) with surface, ink, border, accent, geometry, and spacing scales.
3. **WCAG AA Contrast Matrix** — exact foreground/background pairs with pass/fail ratios.
4. **Anti-Averaging Signoff** — explicit statement of what common patterns were excluded and why.
