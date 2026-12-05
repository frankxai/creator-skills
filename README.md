# Creator Skills — creative production, from Agentic Creator OS

[![skills.sh](https://skills.sh/b/frankxai/creator-skills)](https://www.skills.sh/frankxai/creator-skills)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

![Creator Skills — route every AI tool into one pipeline](assets/creator-skills-card.svg)

You subscribed to five AI tools and still can't ship a video a day. The missing piece is routing, not another model.

## Install

**One command. It is the same for every harness** — the CLI asks which one you are on, then
writes the skills where that harness reads them.

```sh
npx skills add frankxai/creator-skills
```

| Harness | Then |
| --- | --- |
| **Claude Code** | Select Claude Code when prompted. Skills land in `.claude/skills/`. |
| **Codex** | Select Codex when prompted. This is a skills pack, not a plugin — Codex plugins use a separate marketplace flow. |
| **GitHub Copilot** | Select Copilot when prompted. |
| **Cursor / Gemini CLI / Windsurf** | Same command, same prompt. |

Roughly 30 seconds, no clone, no build step. If a harness is missing from the prompt list,
open an issue — that is a real gap, not a user error.

This **is** the ACOS public skill pack. Contract: [`SKILLPACK.md`](./SKILLPACK.md). Do not install `agentic-creator-os` or awesome-* as a pack.

<!-- door:start -->

> **Should creative production be the first evaluated pack?** These skills stay free. We are testing a paid tier of skills that arrive with their eval suite and the run output, so you can see where each one fails before you install it. If you would pay for creator skills delivered that way, [join the list and say which skill should go first](https://www.frankx.ai/waitlist?intent=creator-skills&utm_source=github&utm_medium=readme&utm_campaign=creator-skills). Two steps, every question skippable. No price is set for the evaluated pack yet.

<!-- door:end -->

## Join the community

- [Ask a question or share a finished workflow](https://github.com/frankxai/claude-skills-library/discussions) in the shared skills discussion space. Name the skill and destination, and share only work you have permission to show.
- [Report a bug or request a skill](https://github.com/frankxai/creator-skills/issues/new/choose) in this repository.
- [Contribute an improvement](CONTRIBUTING.md) with a reproducible example and clear service or cost requirements.
- [Report a vulnerability privately](SECURITY.md). Keep exploit details out of public threads.

Our [code of conduct](CODE_OF_CONDUCT.md) applies to participation. [Support routes](SUPPORT.md) explain where each request belongs.

One command, ~30 seconds. Works with Claude Code, Cursor, Gemini CLI, Windsurf, and Codex. Creative-production skills — video routing, music, image generation, brand voice — not marketing-ops.

**Start here:** [`production-review`](skills/reviews/production-review/SKILL.md) — a user-invoked skill that grills your video plan (hook, destination, consistency, cost) before you spend a credit, then hands the winning brief to the router.

## What people actually install

Install counts read from the [skills.sh registry](https://www.skills.sh/frankxai/creator-skills) on **2026-12-03** — measured, not estimated.

| Skill | Installs |
| --- | ---: |
| [arcanea-book-cover](skills/images/arcanea-book-cover/SKILL.md) | 22 |
| [suno-ai-mastery](skills/music/suno-ai-mastery/SKILL.md) | 21 |
| [suno-prompt-architect](skills/music/suno-prompt-architect/SKILL.md) | 21 |
| [brand-voice](skills/brand/brand-voice/SKILL.md) | 19 |
| [video-gen](skills/video/video-gen/SKILL.md) | 18 |
| [video-engine-routing](skills/video/video-engine-routing/SKILL.md) | 18 |
| [acos-visual-gen](skills/images/acos-visual-gen/SKILL.md) | 17 |
| [production-review](skills/reviews/production-review/SKILL.md) | 17 |
| [short-form-hooks](skills/growth/short-form-hooks/SKILL.md) | 3 |
| [creator-launch](skills/growth/creator-launch/SKILL.md) | 3 |
| [youtube-packaging](skills/growth/youtube-packaging/SKILL.md) | 2 |

**161 installs across 11 skills.** The spread is the useful part: book covers and Suno
prompting are installed roughly ten times more than the growth skills. If you are deciding
where to start, start at the top of this table — that is where other people already are.

## 60 seconds, end to end

The point of the pack is the decision before the render. This is a real run of
`production-review`.

**You type:**

```text
review my video plan: 90-second product demo, landscape, for our homepage.
Opens with a slow pan across the desk, then I explain the three features,
then a logo outro. Nobody has to stay consistent — it's just the product.
```

**It comes back:**

| Interrogation | Verdict | Finding |
| --- | --- | --- |
| Hook — first two seconds | **KILL** | A slow pan is a warm-up, not a hook. There is no reason to still be watching at second 3. |
| Destination fit | **SOFT** | 90s landscape on a homepage autoplays muted with no sound — your explanation is the whole payload and it is silent. |
| Identity & consistency | **GO** | Single product, one-shot is fine. But "the product" drifts between shots unless you pin one reference image. |
| Cost & scale | **SOFT** | Three features × 3 variations × retries is ~27 generations before you have a homepage asset. |

**Verdict: rework the brief, do not generate.** The skill then hands a corrected brief to
`video-gen`: open on the product's *result* for the first 1.5 seconds, cut the explanation
to on-screen text so it survives mute, pin one reference image for the product, and render
one 15-second cut first to prove the hook before spending the other 26 generations.

That rework is the product. It costs nothing and it saves the credit spend.

## Catalog

Two kinds of skills. **User-invoked** ones you run deliberately — a review you start. **Model-invoked** ones fire on their own when the work matches.

| Skill | Category | Invocation | Fires when |
|---|---|---|---|
| [production-review](skills/reviews/production-review/SKILL.md) | reviews | **user-invoked** | you ask to pressure-test a video/content plan before generating |
| [video-gen](skills/video/video-gen/SKILL.md) | video | model-invoked | any image/video request — classifies intent, dispatches engines, chains assembly and editing |
| [video-engine-routing](skills/video/video-engine-routing/SKILL.md) | video | model-invoked | cost, volume, or capability forces an engine decision: subscription vs pay-per-use vs cloud ComfyUI |
| [suno-prompt-architect](skills/music/suno-prompt-architect/SKILL.md) | music | model-invoked | writing Suno prompts that need commercial quality |
| [suno-ai-mastery](skills/music/suno-ai-mastery/SKILL.md) | music | model-invoked | advanced Suno composition: genre systems, structure, vocals |
| [acos-visual-gen](skills/images/acos-visual-gen/SKILL.md) | images | model-invoked | research-grounded infographics and educational visuals |
| [arcanea-book-cover](skills/images/arcanea-book-cover/SKILL.md) | images | model-invoked | book covers designed from tension, emotion, and genre |
| [creator-launch](skills/growth/creator-launch/SKILL.md) | growth | model-invoked | launching a course, pack or product to your own audience: one offer, a waitlist, a gift, a founding window |
| [short-form-hooks](skills/growth/short-form-hooks/SKILL.md) | growth | model-invoked | writing or testing the first two seconds of a Reel, TikTok or Short |
| [youtube-packaging](skills/growth/youtube-packaging/SKILL.md) | growth | model-invoked | choosing a YouTube title, thumbnail brief and first 30 seconds as one promise |
| [brand-voice](skills/brand/brand-voice/SKILL.md) | brand | model-invoked | writing or reviewing anything that must sound like YOUR brand |
| [design-system-token-lock](skills/design/design-system-token-lock/SKILL.md) | design | model-invoked | locking UI references, machined or calibrated tokens, WCAG AA contrast, and anti-averaging checks before writing UI |
| [interactive-svg-motion-blueprint](skills/design/interactive-svg-motion-blueprint/SKILL.md) | design | model-invoked | authoring data-driven interactive SVG schematic plates with prefers-reduced-motion parity and zero decorative bloat |
| [media-provenance-packet](skills/media/media-provenance-packet/SKILL.md) | media | model-invoked | building intent-led media packets with native-first routing, provenance fields, and a Higgsfield approved-plan gate |

## How the video lane works

`video-gen` is a router: it classifies the request (deliverable × identity-consistency ×
destination) and dispatches to whichever engines you have installed — an all-in-one engine
such as the Higgsfield CLI skills, or another image or video engine, for generation; Nano
Banana for reference edits; HyperFrames for HTML compositions and captions; Descript for
text-based editing. Those engine skills ship from their vendors;
this repo deliberately does not republish them. Install the engines you pay for, and the
router uses what it finds.

`video-engine-routing` is the escalation path: the current pricing table and the graduation
triggers for moving between subscription credits, pay-per-use APIs (fal.ai), and cloud
ComfyUI — including the rule that integrated-GPU machines never render video locally.

## Field notes

Long-form walkthroughs of these pipelines, from the site:

- [The Ultimate Higgsfield Workflow (2026)](https://www.frankx.ai/blog/ultimate-higgsfield-workflow-2026)
- [The Research → Generation Flywheel](https://www.frankx.ai/blog/the-research-generation-flywheel-sandcastles-higgsfield-grok-2026)
- [Faceless YouTube: ElevenLabs narration + Higgsfield b-roll](https://www.frankx.ai/blog/using-elevenlabs-for-faceless-youtube-channels-and-higgsfield-for-b-roll)

These skills ship inside [Agentic Creator OS](https://github.com/frankxai/agentic-creator-os),
the full creator operating system — productized as the [ACOS Creator Kit ($47)](https://www.frankx.ai/acos?utm_source=github&utm_medium=readme&utm_campaign=creator-skills). Disclosure: I'm a Higgsfield Ambassador; Higgsfield links
on frankx.ai may be affiliate links. The routing logic here sends you elsewhere whenever
elsewhere genuinely wins.

## Related lanes

- [frankxai/skills](https://github.com/frankxai/skills) — the architect lane: MCP, orchestration, model routing, context engineering.
- [agentic-creator-os](https://github.com/frankxai/agentic-creator-os) — the full creator operating system these skills ship inside.
- [claude-skills-library](https://github.com/frankxai/claude-skills-library) — the full 100+ skill catalog.

## Newsletter

One new skill every week, with the problem it solves. [Subscribe →](https://www.frankx.ai/newsletter?utm_source=github&utm_medium=readme&utm_campaign=creator-skills)

## Contributors

Skills get better when someone else breaks them first. Merged contributions are credited
here and in the release note that ships them.

<!-- Add each merged contributor, named and linked. -->
- Frank Riemer ([@frankxai](https://github.com/frankxai)) — maintainer

Want your name here? [`CONTRIBUTING.md`](CONTRIBUTING.md) explains the shape of a good pull
request: one skill or one fix, a reproducible example, and the service or cost requirement
stated up front.

## License

MIT — see [LICENSE](LICENSE).
