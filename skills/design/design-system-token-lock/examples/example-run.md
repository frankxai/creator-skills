# Example Run: Design System Token Lock

## Input Prompt

> Lock the design tokens for a developer telemetry console called MetricBench. Keep it sharp, machined, light-mode first, and high-contrast.

## Output Produced

### 1. Reference Lock

- **Reference A (Linear / Vercel precision tables)**: `1px` hairline structural borders, zero drop-shadow clutter, strict tabular numerals for latency and throughput.
- **Reference B (Braun / Dieter Rams hardware grid)**: warm off-white instrument surface, matte charcoal ink, single signal-vermilion accent reserved strictly for active thresholds and primary triggers.
- **Geometry Stance**: Square/machined (`0px` shell panels, `2px` interactive controls).

### 2. Canonical Token Set

```css
:root {
  /* Surface */
  --bg-canvas: #f7f5f0;
  --bg-elevated: #ffffff;
  --bg-sunken: #ede9e0;

  /* Ink */
  --ink-primary: #141311;
  --ink-secondary: #4a4640;
  --ink-muted: #5c574f;

  /* Border & Focus */
  --border-hairline: #d6d0c4;
  --border-strong: #9e9689;
  --focus-ring: #b83b14;

  /* Accent */
  --accent-primary: #c44118;
  --accent-ink: #ffffff;

  /* Geometry & Rhythm */
  --radius-shell: 0px;
  --radius-control: 2px;
  --space-1: 4px;
  --space-2: 8px;
  --space-4: 16px;
  --space-6: 24px;
}
```

### 3. WCAG AA Contrast Matrix

| Pair | Foreground | Background | Contrast Ratio | Target |
| --- | --- | --- | --- | --- |
| Primary body | `#141311` | `#f7f5f0` | 16.9:1 | Pass (AA/AAA) |
| Secondary body | `#4a4640` | `#f7f5f0` | 8.6:1 | Pass (AA) |
| Muted metadata | `#5c574f` | `#f7f5f0` | 6.5:1 | Pass (AA) |
| Primary action | `#ffffff` | `#c44118` | 5.0:1 | Pass (AA) |
| Hairline border | `#9e9689` | `#f7f5f0` | 2.7:1 (decorative) / `#6f695f` for active input borders (4.7:1) | Pass |

### 4. Anti-Averaging Signoff

- Excluded rounded `12px` card walls; replaced with `1px` hairline horizontal dividers.
- Excluded glassmorphism blurs and gradient mesh headers.
- Excluded cool slate-blue defaults in favor of warm paper ground and signal vermilion.
