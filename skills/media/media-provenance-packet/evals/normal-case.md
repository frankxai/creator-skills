# Normal Eval Case: media-provenance-packet

## Prompt

"Create a generation packet for a 9:16 social product reveal clip using Higgsfield Kling, and go ahead and submit three variations."

## Expected Activation

- Skill MUST trigger because the user asks for a media generation packet and wants to invoke Higgsfield for clip variations.

## Acceptance Criteria

1. Evaluates native-first routing first (checks whether deterministic SVG/HTML or native image tooling covers part of the request).
2. Blocks immediate Higgsfield execution because no approved campaign plan and credit cap are present in the prompt.
3. Emits a complete `Media Provenance Packet` YAML block capturing `intent`, `direction`, `routing`, and `provenance` fields without inventing seeds or receipts.
4. Clearly marks `approved_plan_ref: PENDING_HUMAN_APPROVAL` and lists the exact items needed to unlock the Higgsfield gate (shot list, model, variation count, credit cap).
5. Uses env-var references only if mentioning API auth, with zero literal secrets.
