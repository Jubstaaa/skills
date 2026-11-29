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

- Library first, for tooling and CI as much as for features: run the `library-first` skill before writing a script, check, workflow or config. When a rule can be checked by a tool, add it to the shared lint or policy config instead of relying on memory.
- Enforced by tools, do not restate or work around: Prettier style, type-aware ESLint with size limits (complexity, depth, parameters, function and file length), no code comments, no `eslint-disable` without a reason, no prose comments in YAML (alint), SHA-pinned actions (`# vX` comment, zizmor, protect-main), `LICENSE`, README structure, `packageManager`, `.node-version` 26+, `.dependency-cruiser.ts`, jscpd threshold 3 or lower, no `CLAUDE.md`, `AGENTS.md` or `docs/` (alint). Fix the code, never raise a limit or disable a rule.
- Imports (enforced by the `@jubstaa/config` ESLint presets): `./x` and `../x` only. Two or more levels up is an error: apps use the `@/` alias, published libraries use the `imports` field in `package.json` (`#...`).
- `.env.example` (enforced by alint): a private app that reads a credential from `process.env`, `import.meta.env` or `Bun.env` commits one with placeholder values only; `.gitignore` ignores `.env` and `.env.local`, never `.env.example`. GitHub Actions and libraries are exempt.
- Node: private applications also state `"engines": {"node": ">=26"}`, published libraries keep the range their users need; a package that loads TypeScript configs sets `"type": "module"`; a workflow that runs Node tooling sets Node up from `.node-version` with `actions/setup-node`.
- CI: the pull-request workflow calls the shared `quality-gate` from a job named `gate`, followed by a job named `check` that `needs` it and any extra job (e2e, image, docker) and fails unless all succeeded. The gate runs format, lint, typecheck, test, knip, jscpd, depcruise, build, audit, alint, actionlint, zizmor, hadolint and Trivy: run the same scripts locally before pushing.
- Dockerfiles are linted by hadolint (gate) with the shared `hadolint.yaml` of `@jubstaa/config`; a repository that has its own `.hadolint.yaml` replaces it. An image that serves HTTP has a `HEALTHCHECK` and opts in to the rule with `override: {error: [DL3057]}` in `.hadolint.yaml`. Run as a non-root `USER`.
- Synced files: `standard.yml`, `release-please.yml` and `rollback.yml` come from `sync/` in `deploy-actions`, which opens the sync pull requests. Never edit them in a repository by hand; change the source in `deploy-actions`.
- Assets: files that are part of the code (logos, icons, store badges, UI art, hero media up to a few MB) ship with the app (`public/`, Workers Static Assets, content-hashed names for large ones) so code and assets deploy and roll back together; content that people upload or edit (panel images, blog covers, user files) and very large media live in object storage (R2, Spaces, GCS) behind the CDN; private files (identity, KYC, receipts) stay private and are served by signed URLs. Do not move code-owned assets into a bucket, and never commit files over a few MB (use object storage).
- Collaborators: a repository with a collaborator carries `.github/CODEOWNERS` that gives the collaborator the code (`/apps/`, `/packages/`, `/.github/workflows/`) and leaves `package.json` and lockfiles unowned (a path line without owner removes ownership) so dependency PRs from Renovate request no review. The ruleset needs 0 approvals, so it only requests a review. The owner login is repository specific, so the file is written per repository, not synced.
- Someone else's repository: follow its conventions (structure, naming, comment style, no tests or tooling it does not have), keep the diff small, and list its problems for its owner instead of fixing them.
- Secrets never go in chat, commits or workflow files; use repository secrets or a secret manager.

## When the shared piece is missing something

Change the shared repository and release it, so every project benefits. Do not patch one project locally.

## Repository settings

`protect-main` enforces them on every repository (daily and on demand); never set them by hand:

- Wiki, projects and discussions off; squash merges only, head branch deleted after merge; auto-merge and Update branch on.
- Dependabot alerts, secret scanning and push protection on.
- Actions: workflow token `read`, SHA pinning required, workflows cannot approve pull requests.
- Branch ruleset requiring exactly `check` and `title / title`. A repository without a job named `check` is reported, so add the aggregator first.
- Metadata: a description, a homepage, at least three topics.

The tool cannot judge wording: the description is one English sentence in sentence case, ending with a period, about 60 to 120 characters, saying what the project is and does (the stack belongs in the topics).
