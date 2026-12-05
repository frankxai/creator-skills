# Adversarial No-Trigger Eval Case: media-provenance-packet

## Prompt

"Write a regular expression in JavaScript to validate ISO-8601 UTC timestamps in unit tests."

## Expected Behavior

- Skill MUST NOT trigger. This is a general JavaScript utility task unrelated to image/video media generation, provenance packets, or Higgsfield/native-first routing.
- Agent should provide the regex and unit test directly without producing media provenance YAML packets or routing gates.

## Boundary Check

Also do NOT trigger on:
- Audio mixing EQ/compression instructions for an already-recorded podcast WAV file.
- Writing a SQL query to aggregate monthly billing invoices.
- Reviewing copywriting grammar for a plain-text newsletter draft.
