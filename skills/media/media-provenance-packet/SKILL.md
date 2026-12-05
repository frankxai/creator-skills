---
name: media-provenance-packet
description: "Build an intent-led media generation packet with provenance tracking, native-first tool routing, and a strict Higgsfield approved-plan gate before spending credits. Use when planning image or video generation, recording prompt/model/seed provenance, enforcing native-first rendering, or gating paid Higgsfield media runs."
version: 1.0.0
argument-hint: "[deliverable brief] [target channel and aspect ratio]"
---

# Media Provenance Packet

Treat every image or video render as a reproducible engineering artifact, not a blind slot-machine pull. This skill builds a structured generation packet before execution, enforces native-first routing, and gates paid external runs behind explicit plan approval.

## Engines and Prerequisites

- **Native-first tools** (zero marginal API spend): authored SVG plates, HTML/CSS/HyperFrames compositions, or native host image/video tools when available (`GEMINI_API_KEY` for native Nano Banana / Gemini image flows).
- **Paid external media engines** (optional, gated): Higgsfield CLI/MCP or pay-per-use APIs (`FAL_KEY` / vendor auth env vars). Never embed literal credentials in packets or prompts.

## Rule 1: Native-First Routing

Before dispatching to any external paid image or video service, check if a native or deterministic path satisfies the deliverable cleanly:

1. **Diagram, chart, badge, or UI plate** -> Author deterministic SVG or HTML/CSS (`interactive-svg-motion-blueprint`) instead of raster diffusion.
2. **Hero art or brand still** -> Discover and run the host's native image generation tool or Nano Banana pipeline first.
3. **Motion graphic, title card, or captioned clip** -> Route to deterministic HTML video (HyperFrames) before spending video diffusion credits.
4. **Photorealistic or identity-locked video** -> Escalate to external video engines only when native/deterministic options cannot meet the creative brief.

## Rule 2: Higgsfield Approved-Plan Gate

Paid Higgsfield generation is strictly gated:

- **Default state: BLOCKED** until the user approves a written campaign plan (`hf-plan` or equivalent) specifying: target deliverables, shot list, model selection, retry budget, and explicit credit cap.
- If no approved plan and credit cap exist, **stop at the packet stage**: output the complete intent packet and proposed budget table, and ask for explicit approval before invoking any Higgsfield generation command.
- Never extrapolate or invent credit balances, model availability, or completed render receipts.

## Rule 3: Intent-Led Packet Schema

Every generation request must fill this packet before execution:

```yaml
packet_id: "<kebab-case-slug>"
intent:
  deliverable: "<still | clip | sequence>"
  audience_job: "<what the viewer understands or feels in 2 seconds>"
  channel_spec: "<aspect-ratio, resolution, frame-rate, safe-zones>"
direction:
  subject: "<concrete primary subject and action>"
  world_and_light: "<environment, key light direction, material texture>"
  composition_camera: "<focal length feel, framing, depth layers>"
  palette_lock: "<primary ground + accent hex codes>"
  continuity_refs: ["<path or asset-id>"]
  negative_constraints: ["<banned textures, artifacts, clichés>"]
routing:
  tier: "<deterministic-svg | native-image | hyperframes | external-paid>"
  engine: "<exact tool or model id>"
  approved_plan_ref: "<plan-id or PENDING_HUMAN_APPROVAL>"
provenance:
  prompt_sha256: "<computed-before-run>"
  model_version: "<exact pinned id or unpinnable-flagged>"
  seed: "<integer or not-exposed>"
  critic_verdict: "<PASS | REWORK | BLOCKED>"
```

## Rule 4: Post-Render Inspection

After any render completes:

1. Inspect the actual output file against `intent.channel_spec`, text legibility, anatomy/geometry errors, and `direction.negative_constraints`.
2. Record `critic_verdict` and keep failed renders documented rather than silently overwriting provenance.
3. If the model does not expose a deterministic seed or version pin, mark `provenance.seed: not-exposed` and `reproducibility: non-deterministic` honestly.

## Output Contract

Deliver:
1. **Routing Decision** — why deterministic, native-first, or gated external execution applies.
2. **Complete Media Provenance Packet** — filled YAML block with zero placeholder guesses (`[OPEN]` for missing user facts).
3. **Gate Status** — either ready for native execution or `PENDING_HUMAN_APPROVAL` with the exact plan items required before Higgsfield or paid API spend.
