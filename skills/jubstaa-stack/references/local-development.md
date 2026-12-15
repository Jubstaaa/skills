# Local development and git hooks

## Shared pieces

| Need              | Use                                                                                                                        |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Local development | Docker only: `compose.yaml` with a dev service using `develop.watch`, and `.devcontainer/devcontainer.json` pointing at it |
| Git hooks         | lefthook with the shared `lefthook/default.yml` of `configs`, pulled in as a lefthook `remotes` entry                      |
| Tests             | vitest, the one test runner                                                                                                |

## Rules

- Local development: every repository runs with Docker only. `docker compose up --watch` starts a dev service whose `develop.watch` syncs the source and rebuilds on lockfile changes, next to any backing services; `.devcontainer/devcontainer.json` points at the same compose service. Exceptions, where a container cannot reach the hardware or the platform: Tauri apps, Expo native builds and browser extensions loaded unpacked. They pin their toolchain (`rust-toolchain.toml`, `.node-version`) and start with one documented command.
- Compose publishes ports on `127.0.0.1` only (`"127.0.0.1:5173:5173"`). A dev server listens on all interfaces only inside the container: the `0.0.0.0` host comes from the compose `command:` or an environment variable such as `VITE_HOST`, never from app config or a package script, so the same script on the host stays on localhost. Next.js apps mount the source at `/workspace`, not `/app`, because Next lint skips paths under `/app/`.
- Git hooks: `lefthook.yml` holds only the `lefthook:` line that runs lefthook in the dev container (`docker compose run … dev bunx lefthook`) and a `remotes` entry for `https://github.com/Jubstaaa/configs`, `configs: [lefthook/default.yml]`, pinned by a tag `ref` that Renovate bumps. The shared hooks run the `generate` script if there is one, then ESLint and Prettier on the staged files before each commit, and `verify`, `audit` and alint before each push, all in the dev container; never skip them with `--no-verify` or `LEFTHOOK=0`. CI stays the authority and alone runs zizmor, actionlint, hadolint and Trivy. A repository whose `package.json` is not at the root sets `root:` on the named jobs in its own `lefthook.yml`.
- Every repository has a `verify` script (the gate's scripts in order); the pre-push hook runs it, so every push pays for a full local run, build included.
