---
name: readme-standard
description: Use when creating or editing a README.md in a Jubstaaa project. Defines the section set, order and language so every repository reads the same.
---

# README standard

The README is the documentation. A `docs/` folder is a warning, not a refusal: keep one only where the surface has outgrown a single file — an action or a package per directory — or for architecture decision records. Agent instructions are not documentation and live in one `AGENTS.md` at the root; `CLAUDE.md` and a nested `AGENTS.md` are refused by alint. alint cannot judge what is inside it: it points an agent at the README for the start command, at `bun run verify` for the gate and at github.com/Jubstaaa/skills for the standards, and states nothing that a linter already enforces. A file that restates the conventions is the copy that goes stale. Write in English, plain headings, no emoji, no badges wall.

One README per repository. A folder gets its own README only when it is a published package inside a monorepo, because the registry shows that file.

## Structure

1. `# name` on the first line, then one sentence saying what it does and who it is for.
2. `## Architecture` only when the repository has more than one deployable part (for example web, API and worker): one small Mermaid `flowchart` of those parts and the services between them, then at most three lines. Leave it out otherwise.
3. `## Getting started`: the single command that runs it locally (`docker compose up --watch`, or the documented exception command), then `### Environment` with a table of variables (name, purpose, example without secrets).
4. `## Usage` (libraries, CLIs, actions): the smallest working example, then inputs and options.
5. `## Deployment` (only if the repository deploys): how it ships and how to roll back.
6. `## License`: `MIT`, linked to `LICENSE`. The section is always last and spelled License.

Keep a section only when it has content. Do not rename them: `Running it`, `Stack`, `Tech Stack`, `Setup` and `Licence` all become the headings above.

## Writing rules

- Commands are copy-pasteable and tested. State versions only where they matter.
- Every claim about behavior is verified against the code; remove sections that drift.
- No rationale essays or history: why a choice was made belongs in the pull request or a code comment.
- Privacy or security notes that a store or a user needs stay in the README under their own `##` heading, placed before `## License`.
- Link to the source of truth instead of repeating it: no lists of every file, script or dependency, no restated config.
