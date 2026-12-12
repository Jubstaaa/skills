import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

export const MARKETPLACE = 'Jubstaaa/skills'
export const PLUGIN = 'jubstaa-skills@jubstaa-skills'
export const OFFICIAL = ['claude-plugins-official']
export const SOURCES = {
    'addy-agent-skills': 'addyosmani/agent-skills',
    'cloudflare': 'cloudflare/skills',
    'taste-skill': 'Leonxlnx/taste-skill',
    'wondelai-skills': 'wondelai/skills',
}

export function sourceDrift(allowlist, sources = SOURCES) {
    return {
        missing: allowlist.filter(
            name => !OFFICIAL.includes(name) && !(name in sources)
        ),
        unused: Object.keys(sources).filter(name => !allowlist.includes(name)),
    }
}

async function readManifest(fromCheckout) {
    if (fromCheckout)
        return JSON.parse(
            readFileSync(
                new URL('../.claude-plugin/marketplace.json', import.meta.url),
                'utf8'
            )
        )
    const response = await fetch(
        `https://raw.githubusercontent.com/${MARKETPLACE}/main/.claude-plugin/marketplace.json`
    )
    if (!response.ok)
        throw new Error(`marketplace.json: HTTP ${String(response.status)}`)
    return response.json()
}

function claude(args) {
    return (
        spawnSync('claude', args, {
            stdio: 'inherit',
            shell: process.platform === 'win32',
        }).status ?? 1
    )
}

async function main(args, fromCheckout) {
    const manifest = await readManifest(fromCheckout)
    const { missing, unused } = sourceDrift(
        manifest.allowCrossMarketplaceDependenciesOn ?? []
    )
    if (missing.length > 0 || unused.length > 0) {
        process.stderr.write(
            `SOURCES in scripts/setup.mjs does not match allowCrossMarketplaceDependenciesOn. Missing: ${missing.join(', ') || 'none'}. Unused: ${unused.join(', ') || 'none'}.\n`
        )
        return 1
    }
    if (args.includes('--check')) return 0
    if (claude(['--version']) !== 0) {
        process.stderr.write(
            'Install Claude Code first: https://code.claude.com/docs/en/setup\n'
        )
        return 1
    }
    for (const repo of [...Object.values(SOURCES), MARKETPLACE])
        claude(['plugin', 'marketplace', 'add', repo])
    const status = claude(['plugin', 'install', PLUGIN])
    if (status === 0)
        process.stdout.write(
            `\nStart claude and run /plugin configure ${PLUGIN} to enter the three tokens.\n`
        )
    return status
}

const self = import.meta.url ?? ''
const direct =
    Boolean(process.argv[1]) && pathToFileURL(process.argv[1]).href === self
const piped = !self.endsWith('/scripts/setup.mjs')
if (direct || piped)
    process.exitCode = await main(process.argv.slice(2), direct)
