# Example Run: Media Provenance Packet

## Input Prompt

> Prepare a generation packet for a widescreen hero still of a dark machined synth workstation for our audio plugin launch, and hold Higgsfield video expansion until I approve the budget.

## Output Produced

### 1. Routing Decision

- **Hero still**: routed to `native-image` (Gemini / Nano Banana image pipeline) under native-first policy.
- **Higgsfield video expansion**: held at `PENDING_HUMAN_APPROVAL` behind the Higgsfield approved-plan gate until the shot count and credit cap are approved.

### 2. Media Provenance Packet

```yaml
packet_id: "synth-workstation-hero-still"
intent:
  deliverable: "still"
  audience_job: "Signal tactile hardware precision in the first glance on the launch header"
  channel_spec: "16:9 widescreen, 2K minimum, clean left third negative space for headline overlay"
direction:
  subject: "Anodized dark aluminum modular synthesizer deck angled on a matte slate bench"
  world_and_light: "Low-key studio softbox from camera-left grazing brushed metal knurling and amber LED indicators"
  composition_camera: "50mm medium-tight three-quarter overhead, shallow falloff toward back edge"
  palette_lock: "#121110 obsidian slate, #2a2724 brushed gunmetal, #d96b27 amber LED accent"
  continuity_refs: ["[OPEN - attach product CAD or hardware reference photo if exact chassis is required]"]
  negative_constraints:
    - "no floating holographic UI"
    - "no purple cyberpunk neon fog"
    - "no illegible AI-generated knob labels"
    - "no claymorphic plastic sheen"
routing:
  tier: "native-image"
  engine: "native image generator (Gemini / Nano Banana)"
  approved_plan_ref: "N/A for native still; Higgsfield video expansion PENDING_HUMAN_APPROVAL"
provenance:
  prompt_sha256: "<compute on final frozen prompt string>"
  model_version: "gemini-3.1-flash-image-preview"
  seed: "not-exposed"
  critic_verdict: "PENDING_RENDER_INSPECTION"
```

### 3. Gate Status

- **Native hero still**: cleared to generate once any hardware reference image is confirmed.
- **Higgsfield motion cut**: **BLOCKED** pending an approved plan specifying shot count, motion prompt, and credit ceiling.
