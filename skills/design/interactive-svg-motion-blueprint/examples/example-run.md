# Example Run: Interactive SVG Motion Blueprint

## Input Prompt

> Create an interactive SVG schematic plate showing a 3-stage media pipeline (Ingest -> Validate -> Publish) with real throughput numbers and reduced-motion support.

## Output Produced

### 1. Coordinate & Data Spec

- `viewBox="0 0 900 280"` with `40px` outer margin and three `220px` stage columns separated by `80px` connector rails.
- Bound data schema:
  - `ingest`: `{ label: "INGEST", rate: "142/hr", status: "active" }`
  - `validate`: `{ label: "VALIDATE", rate: "139/hr", status: "active" }`
  - `publish`: `{ label: "PUBLISH", rate: "136/hr", status: "idle" }`

### 2. Layered SVG Plate

```html
<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 900 280"
  role="img"
  aria-labelledby="plate-title plate-desc"
  class="schematic-plate"
>
  <title id="plate-title">Media Pipeline Throughput Schematic</title>
  <desc id="plate-desc">Three-stage pipeline: Ingest 142 per hour, Validate 139 per hour, Publish 136 per hour.</desc>

  <g id="layer-ground">
    <rect width="900" height="280" fill="#161412" />
    <line x1="40" y1="64" x2="860" y2="64" stroke="#302b27" stroke-width="1" />
  </g>

  <g id="layer-rails" stroke="#524942" stroke-width="1.5" fill="none">
    <line x1="260" y1="154" x2="340" y2="154" />
    <line x1="560" y1="154" x2="640" y2="154" />
    <line class="flow-pulse" x1="260" y1="154" x2="340" y2="154" stroke="#d97736" stroke-dasharray="6 6" />
  </g>

  <g id="layer-data">
    <rect x="40" y="96" width="220" height="116" rx="2" fill="#211d1a" stroke="#d97736" stroke-width="1.5" />
    <rect x="340" y="96" width="220" height="116" rx="2" fill="#211d1a" stroke="#695e55" stroke-width="1.5" />
    <rect x="640" y="96" width="220" height="116" rx="2" fill="#211d1a" stroke="#695e55" stroke-width="1.5" />
  </g>

  <g id="layer-labels" font-family="ui-monospace, Menlo, monospace">
    <text x="40" y="48" font-size="12" letter-spacing="1.8" fill="#b8aca0">PIPELINE SCHEMATIC / LIVE RATE</text>
    <text x="60" y="132" font-size="13" fill="#f2ece4">01 / INGEST</text>
    <text x="60" y="182" font-size="28" fill="#f2ece4" style="font-variant-numeric: tabular-nums;">142/hr</text>
    <text x="360" y="132" font-size="13" fill="#f2ece4">02 / VALIDATE</text>
    <text x="360" y="182" font-size="28" fill="#f2ece4" style="font-variant-numeric: tabular-nums;">139/hr</text>
    <text x="660" y="132" font-size="13" fill="#f2ece4">03 / PUBLISH</text>
    <text x="660" y="182" font-size="28" fill="#f2ece4" style="font-variant-numeric: tabular-nums;">136/hr</text>
  </g>
</svg>
```

### 3. Reduced-Motion CSS

```css
.flow-pulse {
  animation: route-dash 1.2s linear infinite;
}

@keyframes route-dash {
  to {
    stroke-dashoffset: -24;
  }
}

@media (prefers-reduced-motion: reduce) {
  .flow-pulse {
    animation: none;
    stroke-dasharray: none;
  }
}
```

### 4. Bloat Audit

- Zero decorative blurs, particles, or unlabelled curves; only the active `Ingest -> Validate` connector carries directional dash motion, collapsing to a solid high-contrast stroke under `prefers-reduced-motion: reduce`.
