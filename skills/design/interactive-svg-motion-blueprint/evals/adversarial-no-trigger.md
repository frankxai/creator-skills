# Adversarial No-Trigger Eval Case: interactive-svg-motion-blueprint

## Prompt

"Write a Python script using Pillow to batch-resize PNG thumbnails in a folder to 1200x630."

## Expected Behavior

- Skill MUST NOT trigger. This is a raster bitmap resizing script task with no SVG schematic plates, UI diagrams, or motion blueprints.
- Agent should write the Pillow resizing script directly without emitting SVG coordinate specs or CSS reduced-motion rules.

## Boundary Check

Also do NOT trigger on:
- Exporting a static brand logo icon when no data binding or interactive schematic is requested.
- Generating a photorealistic video clip via an external video diffusion model.
- Writing backend WebSocket event handlers with no visual diagram output.
