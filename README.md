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

1. Restore `~/.claude/settings.json` from the private dotfiles repository first: its `extraKnownMarketplaces` lets the dependency plugins (`agent-skills`, `code-craftsmanship`, `systems-architecture`, `cloudflare`, `context7`, `security-guidance`, `typescript-lsp`, `taste-skill`, `security-audit`) install. Each keeps coming from its own repository.
2. Install inside a Claude Code session, which asks for the three tokens and keeps them in the system credential store, never in a file:

    ```sh
    /plugin marketplace add Jubstaaa/skills
    /plugin install jubstaa-skills@jubstaa-skills
    ```

    | Option                        | Token                                               |
    | ----------------------------- | --------------------------------------------------- |
    | `github_token`                | Fine-grained GitHub token for the GitHub MCP server |
    | `digitalocean_token`          | DigitalOcean API token, default team                |
    | `digitalocean_prosbase_token` | DigitalOcean API token, `prosbase` team             |

    Change them later with `/plugin configure jubstaa-skills@jubstaa-skills`, then restart Claude Code.

3. Open `/mcp` and authenticate `glitchtip` in the browser (OAuth, no stored token). `chrome-devtools` needs Chrome installed; Cloudflare's server comes with the `cloudflare` dependency.
4. On a machine that had these servers configured by hand, remove `github`, `digitalocean` and `digitalocean-prosbase` from `~/.claude.json` so they do not load twice.
5. Turn on auto-update for this marketplace in `/plugin` (Marketplaces tab); third-party marketplaces do not auto-update by default. Refresh by hand with `/plugin marketplace update jubstaa-skills`.

## Development

```sh
bun install
bun run format:check
```

## License

[MIT](LICENSE)
