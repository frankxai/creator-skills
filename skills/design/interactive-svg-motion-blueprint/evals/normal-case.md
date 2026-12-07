# Normal Eval Case: interactive-svg-motion-blueprint

## Prompt

"Build an interactive SVG architecture schematic for a four-node event router showing live throughput per branch, keyboard node selection, and accessible motion handling."

## Expected Activation

- Skill MUST trigger because the request asks for an interactive data-driven SVG schematic diagram with motion handling.

## Acceptance Criteria

1. Declares explicit `viewBox`, grid geometry, and typed data bindings before SVG markup.
2. Uses semantic `<g>` layers (`layer-ground`, `layer-rails`, `layer-data`, `layer-labels`) plus `<title>` and `<desc>`.
3. Uses `font-variant-numeric: tabular-nums` on numeric labels and keyboard-accessible focus states on interactive nodes.
4. Implements `@media (prefers-reduced-motion: reduce)` (and JS `matchMedia` if scripted) so the plate remains 100% legible without motion.
5. Contains zero decorative glow blobs, unlabelled curves, or fake sparkline coordinates.
