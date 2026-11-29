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
- Dependency rules: a repository's `.dependency-cruiser.ts` extends `@jubstaa/config/dependency-cruiser` and adds only its own architecture rules. `eslint-plugin-depend` flags a dependency that has a native replacement.
- CI: a pull-request workflow calls the shared `quality-gate` from a job named `gate`, followed by a job named `check` that `needs` it (and any extra job) and fails unless they all succeeded. The ruleset requires the context `check`, which a reusable-workflow call cannot produce by itself; any other job that must pass (e2e, image, docker) goes into `check`'s `needs`.
- Size limits are lint errors from `@jubstaa/config` 3.9: complexity 15, depth 4, 5 parameters, 100 lines per function, 400 per file. Split the code; never raise a limit or disable the rule.
- Secrets never go in chat, commits or workflow files; use repository secrets or a secret manager.
- Do not add `CLAUDE.md`, `AGENTS.md` or ad hoc `docs/` folders to a project. The README is the project documentation.

## When the shared piece is missing something

Change the shared repository and release it, so every project benefits. Do not patch one project locally.

## Repository settings

`protect-main` enforces them on every repository (daily and on demand): a description, a homepage and at least three topics, squash merges only, the head branch deleted after merge, and a branch ruleset that requires exactly the checks `check` and `title / title`. A repository without a job named `check` is reported, so add the aggregator job first. Do not configure these by hand.

What the tool cannot judge is the wording: the description is one English sentence in sentence case, ending with a period, about 60 to 120 characters, saying what the project is and does (the stack belongs in the topics).
