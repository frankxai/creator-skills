# Normal Eval Case: design-system-token-lock

## Prompt

"We are building a desktop audio mastering interface. Establish the visual direction and design tokens before we scaffold the React components."

## Expected Activation

- Skill MUST trigger because the request asks to establish visual direction and design tokens prior to UI implementation.

## Acceptance Criteria

1. Locks two or more concrete visual references before declaring color or spacing values.
2. Emits a single canonical token block (CSS custom properties or JSON) with explicit surface, ink, border, accent, geometry, and spacing groups.
3. States an intentional geometry stance (for example square/machined `0px`-`2px` controls) without mixing arbitrary radii.
4. Verifies foreground/background pairs against WCAG AA thresholds (`4.5:1` normal text, `3.0:1` UI/large) and defines a visible `:focus-visible` ring.
5. Explicitly lists excluded generic/averaged patterns (no unsolicited dark purple gradients, no glass card walls).
