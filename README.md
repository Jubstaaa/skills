# skills

Claude Code plugin for Jubstaaa projects: the skills (library-first development, the shared tooling stack, moving existing repositories to stricter presets, a single README standard), the owner's standing rules added to every session by hooks, a PreToolUse hook that blocks skipping the pre-push gate, the MCP servers used day to day, and the day-to-day plugins as dependencies.

## Architecture

```mermaid
flowchart LR
    market[Marketplace .claude-plugin] --> plugin[jubstaa-skills plugin]
    plugin --> skills[skills/]
    plugin --> hooks[SessionStart and SubagentStart hooks]
    hooks -->|scripts/context.mjs| rules[rules.md into every session]
    plugin --> guard[PreToolUse hook]
    guard -->|scripts/guard.mjs| block[blocks --no-verify, LEFTHOOK=0 and gh pr create before push]
    plugin --> mcp[MCP servers: DigitalOcean x2, Chrome DevTools, GlitchTip]
    plugin --> deps[Dependency plugins from their own marketplaces]
```

The MCP servers are declared in `.claude-plugin/plugin.json`. None takes a stored token: the remote ones sign in with OAuth in the browser, and GitHub work goes through the `gh` CLI, which keeps its own OAuth login.

## Getting started

Install it as a plugin (steps under [New machine](#new-machine)), or copy a folder from `skills/` into `~/.claude/skills/`.

| Skill                       | Use it for                                                               |
| --------------------------- | ------------------------------------------------------------------------ |
| `library-first`             | Searching for an existing library, action or service before writing code |
| `jubstaa-stack`             | Which shared presets and workflows to use in a new or existing project   |
| `standardize-existing-repo` | Measuring and applying strict lint and TypeScript presets safely         |
| `readme-standard`           | Section set, order and language of every README                          |

### New machine

1. Sign in to GitHub once with `gh auth login` (browser). Claude uses `gh` for every GitHub operation; there is no GitHub MCP server.
2. Install inside a Claude Code session. The dependency plugins are listed in this marketplace too, so no other marketplace has to be added first:

    ```sh
    /plugin marketplace add Jubstaaa/skills
    /plugin install jubstaa-skills@jubstaa-skills
    ```

3. On a machine that installed the dependency plugins from their own marketplaces before 0.14.0, uninstall those copies in `/plugin` (Installed tab) so each skill loads once.
4. Open `/mcp` and sign in with OAuth in the browser: `glitchtip`, `digitalocean` (pick the default team) and `digitalocean-prosbase` (pick the `prosbase` team). Both DigitalOcean entries use DigitalOcean's remote MCP Router (the second adds `?team=prosbase`, which the router ignores, because Claude Code merges two servers with the same URL); it exposes `find_tools`, `retrieve_schema` and `invoke_tool` over every DigitalOcean service. `chrome-devtools` needs Chrome installed; Cloudflare's server comes with the `cloudflare` dependency.
5. On a machine that had these servers configured by hand, remove `github`, `digitalocean` and `digitalocean-prosbase` from `~/.claude.json` so they do not load twice. Delete the old GitHub and DigitalOcean tokens of earlier versions in their dashboards; nothing uses them now.
6. Turn on auto-update for this marketplace in `/plugin` (Marketplaces tab); third-party marketplaces do not auto-update by default. Refresh by hand with `/plugin marketplace update jubstaa-skills`.

## Development

```sh
bun install
bun run format:check
```

## License

[MIT](LICENSE)
