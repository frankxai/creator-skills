---
name: interactive-svg-motion-blueprint
description: "Author data-driven interactive SVG schematic plates with strict prefers-reduced-motion support and zero decorative bloat. Use when building technical architecture diagrams, telemetry charts, interactive flow plates, animated SVG hero graphics, or replacing generic raster illustrations with inspectable code-driven SVG."
version: 1.0.0
argument-hint: "[diagram subject or telemetry schema] [interaction goals]"
---

# Interactive SVG Motion Blueprint

Build technical, data-driven SVG schematic plates where every vector primitive and transition carries meaning. Never ship decorative glow blobs, floating particle clouds, or unlabelled curves.

## Step 1: Data and Coordinate Contract

Define the plate geometry and data binding before writing SVG markup:

1. **Fixed coordinate grid**: set an explicit `viewBox="0 0 W H"` (for example `0 0 960 420`) with a consistent outer margin (`32px` or `48px`) and column tracks.
2. **Data schema first**: every node, edge, bar, or path corresponds to a typed record in JSON or TypeScript (`id`, `label`, `value`, `unit`, `state`). Never hardcode fake sparkline coordinates to "look busy".
3. **Tabular legibility**: apply `font-variant-numeric: tabular-nums` on all numeric SVG `<text>` readouts and lock minimum label font size to `12px` at intended desktop render width.
4. **Accessibility semantics**: give the root `<svg>` `role="img"` (or `role="region"` for interactive controls) with `<title>` and `<desc>` elements, plus keyboard-focusable `<button>` or `<g tabindex="0">` controls when nodes are inspectable.

## Step 2: Schematic Plate Structure

Organize SVG markup into deterministic `<g>` layers in paint order:

1. `layer-ground`: flat solid ground or subtle `1px` architectural grid lines (never heavy radial gradient meshes).
2. `layer-rails`: static connection tracks, axis ticks, and structural hairlines.
3. `layer-data`: data-bound paths, bars, state nodes, and active route highlights.
4. `layer-labels`: crisp typographic annotations, callout rules, and unit badges positioned to avoid overlapping data paths.

## Step 3: Motion and Reduced-Motion Parity

Motion must clarify state transitions (active route, packet flow, threshold breach) — never loop endlessly for atmosphere.

- **Static-first rule**: the plate at frame zero (with animations disabled) must remain 100% readable and complete.
- **Transform & opacity only**: animate `transform`, `opacity`, or calibrated `stroke-dashoffset` on GPU-friendly layers; avoid animating layout geometry or blur filters.
- **Mandatory reduced-motion guard**: include a `@media (prefers-reduced-motion: reduce)` rule (and `window.matchMedia('(prefers-reduced-motion: reduce)')` check in JS) that disables continuous travel/pulse animations and renders steady state indicators via stroke weight or color contrast alone.
- **Interruptible states**: hover/focus/selection transitions use short deterministic durations (`140ms`–`240ms`, `cubic-bezier(0.2, 0.8, 0.2, 1)`) and cancel cleanly on rapid pointer or keyboard movement.

## Step 4: Zero Decorative Bloat Gate

Reject the draft SVG if any of these appear:

1. Ambient `<circle>` or `<ellipse>` shapes with `filter="url(#blur)"` that represent no data point.
2. Unlabelled sine waves, fake radar rings, or random background dots.
3. Multi-stop neon gradient fills masking weak hierarchy.
4. Animations that keep firing when `prefers-reduced-motion: reduce` is active.

## Output Contract

Deliver:
1. **Coordinate & Data Spec** — `viewBox`, track geometry, and typed input record shape.
2. **Layered SVG Plate** — clean, semantic SVG markup with `<title>`, `<desc>`, and tabular labels.
3. **Reduced-Motion & Interaction CSS/JS** — deterministic state transitions with verified `prefers-reduced-motion: reduce` fallback.
4. **Bloat Audit** — one-line confirmation mapping every animated element to its state or data signal.
