# skills

Claude Code plugin for Jubstaaa projects: the skills (library-first development, the shared tooling stack, moving existing repositories to stricter presets, one documentation and README standard), the owner's standing rules added to every session by a SessionStart hook, the MCP servers used day to day, and the day-to-day plugins as dependencies.

## Architecture

```mermaid
flowchart LR
    market[Marketplace .claude-plugin] --> plugin[jubstaa-skills plugin]
    plugin --> skills[skills/]
    plugin --> hooks[SessionStart hook]
    hooks -->|cat| rules[rules.md into every session]
    plugin --> mcp[MCP servers: DigitalOcean, Chrome DevTools, Grafana Cloud, Sentry, Infisical]
    plugin --> deps[Dependency plugins, pinned in this marketplace]
```

The MCP servers are declared in `.claude-plugin/plugin.json`. None takes a stored token: the remote ones sign in with OAuth in the browser, and GitHub work goes through the `gh` CLI, which keeps its own OAuth login.

## Getting started

Install it as a plugin (steps under [New machine](#new-machine)), or copy a folder from `skills/` into `~/.claude/skills/`.

| Skill                       | Use it for                                                                     |
| --------------------------- | ------------------------------------------------------------------------------ |
| `library-first`             | Searching for an existing library, action or service before writing code       |
| `jubstaa-stack`             | Which shared presets and workflows to use in a new or existing project         |
| `standardize-existing-repo` | Measuring and applying strict lint and TypeScript presets safely               |
| `documentation-standard`    | Required documents, AGENTS.md and decision record templates, keeping them true |
| `readme-standard`           | Section set, order and language of every README                                |

The dependency plugins cover the rest of a one-person company:

| Area                  | Plugins                                                                                                                                                 |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Engineering workflow  | `agent-skills` (Addy Osmani): TDD, debugging, review, security, CI/CD, shipping                                                                         |
| Code and architecture | `code-craftsmanship`, `systems-architecture` (wondel.ai), `typescript-lsp`                                                                              |
| Frontend              | `react-best-practices`, `composition-patterns`, `react-native-skills`, `web-design-guidelines` (Vercel), `impeccable` (Paul Bakaus), `expo` (Expo team) |
| Data                  | `postgres-best-practices` (Supabase)                                                                                                                    |
| Platform and security | `cloudflare`, `security-audit` (Cloudflare), `security-guidance`, `context7`                                                                            |

The product, UX, marketing, sales and strategy plugins of wondel.ai are in this marketplace but are not installed with `jubstaa-skills`: together they are 36 skills whose descriptions would sit in every coding session's context for work that comes up a few times a year. Install one when that work comes up:

```sh
/plugin install product-strategy@jubstaa-skills
/plugin install ux-design@jubstaa-skills
/plugin install product-innovation@jubstaa-skills
/plugin install marketing-cro@jubstaa-skills
/plugin install sales-influence@jubstaa-skills
/plugin install strategy-growth@jubstaa-skills
```

### New machine

1. Sign in to GitHub once with `gh auth login` (browser). Claude uses `gh` for every GitHub operation; there is no GitHub MCP server.
2. Install inside a Claude Code session. The dependency plugins are listed in this marketplace too, so no other marketplace has to be added first:

    ```sh
    /plugin marketplace add https://github.com/Jubstaaa/skills.git
    /plugin install jubstaa-skills@jubstaa-skills
    ```

3. On a machine that installed the dependency plugins from their own marketplaces before 0.14.0, uninstall those copies in `/plugin` (Installed tab) so each skill loads once.
4. Open `/mcp` and sign in with OAuth in the browser: `digitalocean`, `grafana`, `sentry` and `infisical`. `grafana` is Grafana Cloud's hosted MCP server; pick the stack on the consent page, and it queries the stack's Loki logs and Prometheus metrics. `sentry` is Sentry's hosted MCP server; it reads issues and events of the EU organization. `infisical` is Infisical Cloud EU's MCP server; it reads and manages secrets in the projects the signed-in account can reach. `digitalocean` is DigitalOcean's remote MCP Router; it exposes `find_tools`, `retrieve_schema` and `invoke_tool` over every DigitalOcean service. `chrome-devtools` needs Chrome installed, `shadcn` needs no sign-in, and Cloudflare's server comes with the `cloudflare` dependency.
5. The DigitalOcean router reaches only the team chosen on its consent page. For the second team (prosbase), add a token-based server once: `claude mcp add digitalocean-prosbase -s user -e DIGITALOCEAN_API_TOKEN=<token of that team> -- npx -y @digitalocean/mcp`. On a machine that had servers configured by hand, remove `github`, `digitalocean` and `shadcn` from `~/.claude.json` so they do not load twice, and delete the old GitHub and DigitalOcean tokens that only those entries used.
6. Turn on auto-update for this marketplace in `/plugin` (Marketplaces tab); third-party marketplaces do not auto-update by default. Refresh by hand with `/plugin marketplace update jubstaa-skills`.

## Development

```sh
bun install
bun run verify
```

release-please cuts each release from the conventional commits on `main` once CI passed, and writes the version into `plugin.json` and `marketplace.json`; never bump them by hand. A `feat` or `fix` is a change to what the plugin ships (skills, rules, hooks, MCP servers, plugin sources); CI and Renovate config are `ci` or `chore`.

Every third-party source in `marketplace.json` is pinned to a commit (`ref` and `sha`); Renovate opens one pull request per repository when its branch moves. Claude Code also loads a source's whole `skills/` folder and its `.mcp.json`, whatever the entry lists, so a skill taken from a larger repository (Vercel, Supabase) points `git-subdir` at that one skill folder with `skills: ["./"]`. The wondel.ai entries list their skill folders here (`strict: false`), copied from the upstream marketplace: when Renovate bumps that repository, compare the upstream list and add new folders in the same pull request, or the new skills do not install. `claude plugin details <name>@jubstaa-skills` shows what a plugin actually loads.

## License

[MIT](LICENSE)
