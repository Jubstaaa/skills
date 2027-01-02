# Code, package and testing conventions

## Shared pieces

| Need               | Use                                                                                                                                                                                    |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dependency updates | Renovate with `extends: ["github>Jubstaaa/configs"]`; no Dependabot update PRs                                                                                                         |
| Repository policy  | `alint` with the `alint.yml` ruleset of `@jubstaa/config`, run by `quality-gate` (or `doctor` without a package.json)                                                                  |
| Performance checks | Public web pages: a weekly Lighthouse CI audit of the live site, not a pull request check. Published libraries and apps behind a login: `size-limit` with `@jubstaa/config/size-limit` |

## Imports and packages

- Imports (enforced by the `@jubstaa/config` ESLint presets): `./x` and `../x` only. Two or more levels up is an error: apps use the `@/` alias, published libraries use the `imports` field in `package.json` (`#...`).
- `.env.example` (enforced by alint): a private app that reads a credential from `process.env`, `import.meta.env` or `Bun.env` commits one with placeholder values only; `.gitignore` ignores `.env` and `.env.local`, never `.env.example`. GitHub Actions and libraries are exempt.
- Bun repositories set `[install] minimumReleaseAge = 604800` in `bunfig.toml`, with own `@jubstaa/*` packages in `minimumReleaseAgeExcludes`: Renovate cannot age lock file maintenance, so Bun holds back versions published in the last week (alint warns when it is missing). Every own `@jubstaa/*` dependency belongs in that list: one that is left out blocks the dependency pull request of every repository that uses it for a week after each release, failing the install with a resolution error that names the age limit.
- Node: private applications also state `"engines": {"node": ">=26"}`, published libraries keep the range their users need; a package that loads TypeScript configs sets `"type": "module"`; a workflow that runs Node tooling sets Node up from `.node-version` with `actions/setup-node`.

## Containers

- Dockerfiles are linted by hadolint (gate) with the shared `hadolint.yaml` of `@jubstaa/config`; a repository that has its own `.hadolint.yaml` replaces it. An image that serves HTTP has a `HEALTHCHECK` and opts in to the rule with `override: {error: [DL3057]}` in `.hadolint.yaml`. Run as a non-root `USER`.

## Testing and performance

- Performance: a public page is checked by what its visitors get, so Lighthouse CI asserts its scores against the live site every Monday (`lighthouse.yml`) and opens an issue when one fails; it has no bundle-size budget. `size-limit` is for what Lighthouse cannot measure: the install size of a published library, and apps behind a login that Lighthouse cannot reach without a scripted sign-in.
- Small sites (content, marketing and portfolio pages) have no visual regression snapshot tests and no committed baseline screenshots: such tests fail on every intended change and have not caught a regression. Lighthouse CI, a smoke test and the screenshot in the pull request cover them.
- Visual verification screenshots never go into a repository: attach them to the pull request as a comment or upload them as a CI artifact.
