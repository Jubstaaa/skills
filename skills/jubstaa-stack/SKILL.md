---
name: jubstaa-stack
description: Use when creating a repository or touching tooling, CI, release, dependency or formatting setup in a Jubstaaa project. Says which shared presets and workflows to use instead of local copies.
---

# Jubstaaa stack

Shared pieces live in public repositories. Use them; do not copy their contents into a project.

| Need                                            | Use                                                                                                                                                    |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| ESLint, Prettier, tsconfig                      | `@jubstaa/config` (https://github.com/Jubstaaa/configs): `eslint/{base,library,next,node,react}`, `prettier`, `tsconfig/{base,library,next,node,vite}` |
| CI, release, deploy                             | `deploy-actions` — read `references/ci-release-deploy.md`                                                                                              |
| Local development, git hooks, tests             | Host toolchain, Docker for services, lefthook, vitest — read `references/local-development.md`                                                         |
| Imports, packages, containers, performance      | `@jubstaa/config`, alint, Renovate — read `references/conventions.md`                                                                                  |
| Required documents, AGENTS.md, decision records | The `documentation-standard` skill                                                                                                                     |
| Branch and tag protection, repository metadata  | `protect-main` — read `references/repository-settings.md`                                                                                              |

Read the reference for the area you are touching; do not read all four.

## Rules that apply to every change

- Library first, for tooling and CI as much as for features: run the `library-first` skill before writing a script, check, workflow or config. When a rule can be checked by a tool, add it to the shared lint or policy config instead of relying on memory.
- Enforced by tools, do not restate or work around: Prettier style, type-aware ESLint, `eslint-disable` only with a reason, SHA-pinned actions (`# vX` comment, zizmor, protect-main), `LICENSE`, README title, start section and `## License` last, `packageManager`, `.node-version` 26+, no `CLAUDE.md` and no nested `AGENTS.md`, `docs/` a warning (alint). Size limits (function and file length, parameters) are warnings: split code when it reads better, not to silence a warning. Comments say why, never what: nothing that restates the code, and a short line wherever behaviour is deliberate but not obvious — a workaround, an upstream bug, an ordering that looks wrong. The pull request does not cover this; it is not in the reader’s editor six months later.
- Someone else's repository: follow its conventions (structure, naming, comment style, no tests or tooling it does not have), keep the diff small, and list its problems for its owner instead of fixing them.
- Secrets never go in chat, commits or workflow files; use repository secrets or a secret manager.

## When the shared piece is missing something

Change the shared repository and release it, so every project benefits. Do not patch one project locally.
