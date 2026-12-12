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
    plugin --> mcp[MCP servers: GitHub, DigitalOcean x2, Chrome DevTools, GlitchTip]
    plugin --> deps[Dependency plugins from their own marketplaces]
```

The MCP servers and their token options are declared in `.claude-plugin/plugin.json`; tokens live in the system credential store, never in the repository.

## Getting started

Install it as a plugin (steps under [New machine](#new-machine)), or copy a folder from `skills/` into `~/.claude/skills/`.

| Skill                       | Use it for                                                               |
| --------------------------- | ------------------------------------------------------------------------ |
| `library-first`             | Searching for an existing library, action or service before writing code |
| `jubstaa-stack`             | Which shared presets and workflows to use in a new or existing project   |
| `standardize-existing-repo` | Measuring and applying strict lint and TypeScript presets safely         |
| `readme-standard`           | Section set, order and language of every README                          |

### New machine

1. Install [Claude Code](https://code.claude.com/docs/en/setup) and Node.js.
2. Run the setup script once. It adds the marketplaces the dependency plugins come from (listed in `scripts/setup.mjs`, checked against `allowCrossMarketplaceDependenciesOn` in CI), then this marketplace, then installs the plugin:

    ```sh
    curl -fsSL https://raw.githubusercontent.com/Jubstaaa/skills/main/scripts/setup.mjs | node --input-type=module
    ```

    In PowerShell:

    ```powershell
    irm https://raw.githubusercontent.com/Jubstaaa/skills/main/scripts/setup.mjs | node --input-type=module
    ```

3. Start `claude` and run `/plugin configure jubstaa-skills@jubstaa-skills` to enter the three tokens. They go to the system credential store, never to a file. Restart Claude Code afterwards.

    | Option                        | Token                                               |
    | ----------------------------- | --------------------------------------------------- |
    | `github_token`                | Fine-grained GitHub token for the GitHub MCP server |
    | `digitalocean_token`          | DigitalOcean API token, default team                |
    | `digitalocean_prosbase_token` | DigitalOcean API token, `prosbase` team             |

4. Open `/mcp` and authenticate `glitchtip` in the browser (OAuth, no stored token). `chrome-devtools` needs Chrome installed; Cloudflare's server comes with the `cloudflare` dependency.
5. On a machine that had these servers configured by hand, remove `github`, `digitalocean` and `digitalocean-prosbase` from `~/.claude.json` so they do not load twice.
6. Turn on auto-update for this marketplace in `/plugin` (Marketplaces tab); third-party marketplaces do not auto-update by default. Refresh by hand with `/plugin marketplace update jubstaa-skills`.

## Development

```sh
bun install
bun run format:check
```

## License

[MIT](LICENSE)
