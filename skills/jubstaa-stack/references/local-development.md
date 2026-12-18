# Local development and git hooks

## Shared pieces

| Need              | Use                                                                                                               |
| ----------------- | ----------------------------------------------------------------------------------------------------------------- |
| Local development | Host toolchain pinned by `.node-version`, `packageManager` and the lockfile; `compose.yaml` for backing services  |
| Git hooks         | lefthook on the host, with the shared `lefthook/default.yml` of `configs` pulled in as a lefthook `remotes` entry |
| Tests             | vitest, the one test runner                                                                                       |

## Rules

- Docker holds what needs it: the backing services (databases, caches, mail catchers, object storage) and the production image. `docker compose up` starts the services, and the Dockerfile is the artifact CI builds and deploys.
- The language toolchain runs on the host, pinned by `.node-version`, `packageManager` and the lockfile. A lockfile and a pinned runtime already make a TypeScript project reproducible; a container adds little over that, and costs slow bind-mount I/O on macOS and Windows plus a failure mode for every tool that has to cross the boundary — editor language server, debugger, test runner, git hooks. Put the toolchain in a container only where the host cannot hold it: a system library the stack needs, or a service that must match production exactly.
- `.devcontainer/devcontainer.json` is offered, not required: it is the one-command path for a new machine. The documented start command in the README is the path everyone else takes, and both must work.
- Compose publishes ports on `127.0.0.1` only (`"127.0.0.1:5173:5173"`). A dev server listens on all interfaces only inside a container: the `0.0.0.0` host comes from the compose `command:` or an environment variable such as `VITE_HOST`, never from app config or a package script, so the same script on the host stays on localhost.
- Git hooks: lefthook runs on the host, next to git, and `lefthook.yml` holds only a `remotes` entry for `https://github.com/Jubstaaa/configs`, `configs: [lefthook/default.yml]`, pinned by a tag `ref` that Renovate bumps. A job reaches into a container (`docker compose run --rm -T …`) only when the host toolchain cannot run it. Do not run lefthook itself inside a container: the `lefthook:` key does not merge from `remotes`, so it has to be copied into every repository, and the git directory it then has to mount cannot be reached from a Linux container on a Windows host or from a git worktree, whose `.git` file holds a host path.
- Hooks stay fast, because a hook that takes minutes is a hook people skip. Pre-commit runs the `generate` script if there is one, then ESLint and Prettier on the staged files. Pre-push runs `typecheck`. Everything else — build, tests, knip, jscpd, depcruise, audit, alint, actionlint, zizmor, hadolint, Trivy — belongs to CI, which is the authority, and branch protection refuses a merge without a green `check`.
- Do not skip a hook to silence what it reports. A hook that is itself broken is a bug in the hook: fix it, and say so, rather than working around it.
- Every repository has a `verify` script (the gate's scripts in order) to run by hand before pushing a large change. No hook runs it.
- A repository whose `package.json` is not at the root sets `root:` on the named jobs in its own `lefthook.yml`.
