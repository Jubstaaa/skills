---
name: jubstaa-stack
description: Use when creating a repository or touching tooling, CI, release, dependency or formatting setup in a Jubstaaa project. Says which shared presets and workflows to use instead of local copies.
---

# Jubstaaa stack

Shared pieces live in public repositories. Use them; do not copy their contents into a project.

| Need                       | Use                                                                                                                                                                                                            |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ESLint, Prettier, tsconfig | `@jubstaa/config` (https://github.com/Jubstaaa/configs): `eslint/{base,library,next,node,react}`, `prettier`, `tsconfig/{base,library,next,node}`                                                              |
| Dependency updates         | Renovate with `extends: ["github>Jubstaaa/configs"]`; no Dependabot update PRs                                                                                                                                 |
| PR checks                  | Reusable workflows in https://github.com/Jubstaaa/deploy-actions: `quality-gate`, `doctor`, `pr-title`                                                                                                         |
| Release                    | The `release-please` composite action of `deploy-actions`, authenticated with a GitHub App token, never a personal token                                                                                       |
| Deploy                     | Containers: Kamal 2 through the `ssh` and `kamal` actions of `deploy-actions`, deploy config in the app repository. Static sites and Workers: Cloudflare Workers static assets through the `cloudflare` action |
| Branch and tag protection  | https://github.com/Jubstaaa/protect-main                                                                                                                                                                       |
| Repository policy          | `alint` with the `alint.yml` ruleset of `@jubstaa/config`, run by the `doctor` workflow                                                                                                                        |
| Local development          | Docker only: `compose.yaml` with a dev service using `develop.watch`, and `.devcontainer/devcontainer.json` pointing at it                                                                                     |
| Tests                      | vitest, the one test runner                                                                                                                                                                                    |
| Performance checks         | Public web pages: Lighthouse CI score assertions. Published libraries and apps behind a login: `size-limit` with `@jubstaa/config/size-limit`                                                                  |

## Rules

- Library first, for tooling and CI as much as for features: run the `library-first` skill before writing a script, check, workflow or config. When a rule can be checked by a tool, add it to the shared lint or policy config instead of relying on memory.
- Enforced by tools, do not restate or work around: Prettier style, type-aware ESLint, `eslint-disable` only with a reason, SHA-pinned actions (`# vX` comment, zizmor, protect-main), `LICENSE`, README title, start section and `## License` last, `packageManager`, `.node-version` 26+, no `CLAUDE.md`, `AGENTS.md` or `docs/` (alint). Size limits (function and file length, parameters) are warnings: split code when it reads better, not to silence a warning. Comments that explain why are welcome.
- Imports (enforced by the `@jubstaa/config` ESLint presets): `./x` and `../x` only. Two or more levels up is an error: apps use the `@/` alias, published libraries use the `imports` field in `package.json` (`#...`).
- `.env.example` (enforced by alint): a private app that reads a credential from `process.env`, `import.meta.env` or `Bun.env` commits one with placeholder values only; `.gitignore` ignores `.env` and `.env.local`, never `.env.example`. GitHub Actions and libraries are exempt.
- Node: private applications also state `"engines": {"node": ">=26"}`, published libraries keep the range their users need; a package that loads TypeScript configs sets `"type": "module"`; a workflow that runs Node tooling sets Node up from `.node-version` with `actions/setup-node`.
- CI: the pull-request workflow calls the shared `quality-gate` from a job named `gate`, followed by a job named `check` that `needs` it and any extra job (e2e, image, docker) and fails unless all succeeded. The gate runs format, lint, typecheck, test, knip, jscpd, depcruise, build, audit, alint, actionlint, zizmor, hadolint and Trivy: run the same scripts locally before pushing.
- The forced-command `compose` and `static` deploy actions are being retired; do not use them for new deploys.
- Deploy runs only after the CI gate passed for the same commit: the deploy job `needs` the gate, or is triggered by its successful `workflow_run` on that SHA. Production migrations run the tool's migrate command on versioned migration files (for example `drizzle-kit migrate`), never a schema push.
- Local development: every repository runs with Docker only. `docker compose up --watch` starts a dev service whose `develop.watch` syncs the source and rebuilds on lockfile changes, next to any backing services; `.devcontainer/devcontainer.json` points at the same compose service. Exceptions, where a container cannot reach the hardware or the platform: Tauri apps, Expo native builds and browser extensions loaded unpacked. They pin their toolchain (`rust-toolchain.toml`, `.node-version`) and start with one documented command.
- Compose publishes ports on `127.0.0.1` only (`"127.0.0.1:5173:5173"`). A dev server listens on all interfaces only inside the container: the `0.0.0.0` host comes from the compose `command:` or an environment variable such as `VITE_HOST`, never from app config or a package script, so the same script on the host stays on localhost. Next.js apps mount the source at `/workspace`, not `/app`, because Next lint skips paths under `/app/`. The pre-push hook (lefthook) runs `bun run verify` in the dev container.
- Every repository has a `verify` script (lint, typecheck, test and build), run by a lefthook `pre-push` hook.
- Visual verification screenshots never go into a repository: attach them to the pull request as a comment or upload them as a CI artifact.
- Dockerfiles are linted by hadolint (gate) with the shared `hadolint.yaml` of `@jubstaa/config`; a repository that has its own `.hadolint.yaml` replaces it. An image that serves HTTP has a `HEALTHCHECK` and opts in to the rule with `override: {error: [DL3057]}` in `.hadolint.yaml`. Run as a non-root `USER`.
- Synced files: `standard.yml`, `release-please.yml` and `rollback.yml` come from `sync/` in `deploy-actions`, which opens the sync pull requests. Never edit them in a repository by hand; change the source in `deploy-actions`.
- Someone else's repository: follow its conventions (structure, naming, comment style, no tests or tooling it does not have), keep the diff small, and list its problems for its owner instead of fixing them.
- Performance: a public page is checked by what its visitors get, so it has Lighthouse CI score assertions and no bundle-size budget. `size-limit` is for what Lighthouse cannot measure: the install size of a published library, and apps behind a login that Lighthouse cannot reach without a scripted sign-in.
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
