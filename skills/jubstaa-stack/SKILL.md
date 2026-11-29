---
name: jubstaa-stack
description: Use when creating a repository or touching tooling, CI, release, dependency or formatting setup in a Jubstaaa project. Says which shared presets and workflows to use instead of local copies.
---

# Jubstaaa stack

Shared pieces live in public repositories. Use them; do not copy their contents into a project.

| Need                       | Use                                                                                                                                               |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| ESLint, Prettier, tsconfig | `@jubstaa/config` (https://github.com/Jubstaaa/configs): `eslint/{base,library,next,node,react}`, `prettier`, `tsconfig/{base,library,next,node}` |
| Dependency updates         | Renovate with `extends: ["github>Jubstaaa/configs"]`; no Dependabot update PRs                                                                    |
| PR checks                  | Reusable workflows in https://github.com/Jubstaaa/deploy-actions: `quality-gate`, `doctor`, `pr-title`                                            |
| Release                    | The `release-please` composite action of `deploy-actions`, authenticated with a GitHub App token, never a personal token                          |
| Deploy                     | The `ssh`, `compose`, `static` and `cloudflare` composite actions of `deploy-actions`                                                             |
| Branch and tag protection  | https://github.com/Jubstaaa/protect-main                                                                                                          |
| Repository policy          | `alint` with the `alint.yml` ruleset of `@jubstaa/config`, run by the `doctor` workflow                                                           |

## Rules

- Library first, for tooling and CI as much as for features: run the `library-first` skill before writing a script, check, workflow or config, and give the reason in the pull request when nothing fits. When a rule can be checked by a tool, add it to the shared lint or policy config instead of relying on memory.
- Pin third-party actions to a full commit SHA with the version in a trailing comment.
- No prose comments in YAML; keep only version pins and tool directives.
- Prettier: 4 spaces, no semicolons, single quotes. ESLint is type-aware and strict; fix findings, do not disable rules without a reason after `--`.
- MIT license, `LICENSE` and `README.md` at the root, `packageManager` pinned in `package.json`.
- Node: a `.node-version` file naming Node 26 or newer is the single source; private applications also state `"engines": {"node": ">=26"}`, published libraries keep the range their users need; CI (`node-version-file: .node-version`) and local tools read it. The depcruise configuration is `.dependency-cruiser.ts`, and a package that loads TypeScript configs sets `"type": "module"`. A workflow that runs Node tooling sets Node up from the file with `actions/setup-node`.
- Duplication: `jscpd` with `minTokens` 60 and a `threshold` of 3 or lower. Above 3 percent, remove the copies by changing the code; never raise the threshold or ignore real source.
- Dependency rules: a repository's `.dependency-cruiser.cjs` extends `@jubstaa/config/dependency-cruiser` and adds only its own architecture rules. `eslint-plugin-depend` flags a dependency that has a native replacement.
- CI: a pull-request workflow calls the shared `quality-gate` from a job named `gate`, followed by a job named `check` that `needs` it (and any extra job) and fails unless they all succeeded. Branch rulesets require the context `check`, which a reusable-workflow call cannot produce by itself.
- Secrets never go in chat, commits or workflow files; use repository secrets or a secret manager.
- Do not add `CLAUDE.md`, `AGENTS.md` or ad hoc `docs/` folders to a project. The README is the project documentation.

## When the shared piece is missing something

Change the shared repository and release it, so every project benefits. Do not patch one project locally.

## Repository metadata

Every repository, public or private, has a description, a homepage and topics. Check them with `gh repo view --json description,homepageUrl,repositoryTopics` when creating a repository.

- Description: one sentence in English, sentence case, ending with a period, about 60 to 120 characters, no emoji and no dashes. Say what it is and does; the stack belongs in the topics.
- Homepage: the production site; for an extension its store page; for a package its npm page; for a tool without a site its README (`https://github.com/<owner>/<repo>#readme`). Never empty.
- Topics: at least three, lower case, describing the domain and the stack.
- Branches: only the default branch lives on. Squash-merge, delete the head branch after merge, and let Renovate manage its own branches.
