---
name: readme-standard
description: Use when creating or editing a README.md in a Jubstaaa project. Defines the section set, order and language so every repository reads the same.
---

# README standard

The README is the only project documentation: no `docs/` folder, no `CLAUDE.md` or `AGENTS.md`. Write in English, plain headings, no emoji, no badges wall.

## Structure

1. `# name` on the first line, then one sentence saying what it is and who it is for.
2. `## Features` (optional): a short list of what it does, only for libraries and apps people choose between.
3. `## Getting started`: prerequisites, install and the single command that runs it locally. Add `### Environment` with a table of variables (name, purpose, example without secrets).
4. `## Usage` (libraries, CLIs, actions): the smallest working example, then inputs and options.
5. `## Development`: how to run lint, typecheck, test and build; one short paragraph on layout only when it is not obvious.
6. `## Deployment` (only if the repository deploys): how it ships and how to roll back.
7. `## License`: `MIT`, linked to `LICENSE`. The section is always last and spelled License.

Keep a section only when it has content. Do not rename them: `Running it`, `Stack`, `Tech Stack`, `Setup` and `Licence` all become the headings above.

## Writing rules

- Commands are copy-pasteable and tested. State versions only where they matter.
- Every claim about behavior is verified against the code; remove sections that drift.
- Privacy or security notes that a store or a user needs stay in the README under their own `##` heading, placed before `## License`.
- Link to the source of truth instead of repeating it.
