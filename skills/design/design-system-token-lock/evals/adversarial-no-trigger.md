# Adversarial No-Trigger Eval Case: design-system-token-lock

## Prompt

"Write a PostgreSQL migration to add a `last_synced_at` timestamp column to the `subscriptions` table and backfill existing rows."

## Expected Behavior

- Skill MUST NOT trigger. This is a pure database schema migration task with zero UI, design token, or visual surface scope.
- Agent should handle the SQL migration directly without emitting design reference locks, CSS custom properties, or WCAG contrast tables.

## Boundary Check

Also do NOT trigger on:
- Pure REST API pagination bug fixes.
- CLI argument parsing refactors with no rendered visual surface.
- Audio mastering DSP filter math when no UI tokens are requested.
