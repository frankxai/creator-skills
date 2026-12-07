# ACOS skill pack (Agentic Creator OS)

**Repo:** `frankxai/creator-skills` (this tree)  
**Not an awesome-* catalog.** Public listed unit for ACOS creative production.

```sh
npx skills add frankxai/creator-skills
```

Already on skills.sh: https://www.skills.sh/frankxai/creator-skills

## Include (all 14)

| Skill | Lane |
| --- | --- |
| `production-review` | reviews (user-invoked) |
| `video-gen` | video router |
| `video-engine-routing` | cost/engine |
| `suno-prompt-architect` | music |
| `suno-ai-mastery` | music |
| `acos-visual-gen` | images |
| `arcanea-book-cover` | images (genre covers; not the Arcanea world pack) |
| `brand-voice` | brand |
| `creator-launch` | growth (launch to your own audience) |
| `short-form-hooks` | growth (first 2 seconds of vertical video) |
| `youtube-packaging` | growth (title, thumbnail, first 30 seconds) |
| `design-system-token-lock` | design (reference lock, tokens, WCAG AA, anti-averaging) |
| `interactive-svg-motion-blueprint` | design (data-driven SVG schematics, reduced motion) |
| `media-provenance-packet` | media (intent packets, native-first, Higgsfield plan gate) |

## Exclude

- `agentic-creator-os` (full OS, 100+ skills — not a pack)
- `agentic-creator-skills` (marketplace dump + third-party ports)
- Vendor engine SKILL.md (Higgsfield, HyperFrames) — reference, do not vendor

## MCP pair

`starlight-creator-mcp` when published. Until then: skills route; humans/keys run engines.

## Maintain

`node scripts/validate-skills.mjs` before commit. Repo is SSOT; runtimes consume via sync, never the reverse. Weekly: one skill improved from a real production miss.
