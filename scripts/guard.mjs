import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const BYPASS =
    /--no-verify\b|\bLEFTHOOK(?:_SKIP|_EXCLUDE)?=|\bcore\.hooksPath\b|\bgit\b[^;&|]*\bcommit\b[^;&|]*\s-[a-zA-Z]*n\b/
const GIT_WRITE = /\bgit\b[^;&|]*\b(?:push|commit)\b/
const PR_CREATE = /\bgh\s+pr\s+create\b/
const OWNER = /github\.com[:/]Jubstaaa\//i

export function decideMcp(tool, input) {
    if (
        !/^mcp__github__(?:push_files|create_or_update_file|delete_file|create_pull_request)$/.test(
            tool
        )
    )
        return null
    if (!/^Jubstaaa$/i.test(input?.owner ?? '')) return null
    return 'Changing a Jubstaaa repository through the GitHub MCP server skips the pre-push gate. Commit in the checkout, `git push` (the hook runs verify, audit and alint), then `gh pr create`.'
}

export function decide(command, cwd, git = runGit) {
    if (GIT_WRITE.test(command) && BYPASS.test(command))
        return 'Pushing or committing without the lefthook hooks is blocked: the pre-push hook runs the local quality gate. Fix what it reports instead of skipping it.'
    if (!PR_CREATE.test(command)) return null
    const dir = targetDir(command, cwd)
    const origin = git(dir, ['remote', 'get-url', 'origin'])
    const targetsOwner =
        OWNER.test(origin ?? '') || /-R\s+Jubstaaa\//i.test(command)
    if (!targetsOwner) return null
    if (origin === null || !OWNER.test(origin))
        return 'Open a pull request for a Jubstaaa repository from its checkout (cd into it first), so the guard can see that the branch went through the pre-push gate.'
    const status = git(dir, ['status', '--porcelain=v2', '--branch']) ?? ''
    if (!/^# branch\.upstream /m.test(status))
        return 'Push the branch first: `git push -u origin <branch>` runs bun run verify, audit and alint in the pre-push hook. Open the pull request after it passes.'
    const ahead = Number(/^# branch\.ab \+(\d+)/m.exec(status)?.[1] ?? 0)
    if (ahead > 0)
        return `The branch has ${String(ahead)} commit(s) that are not pushed. Push them so the pre-push gate checks them, then open the pull request.`
    return null
}

function targetDir(command, cwd) {
    const cd = /^\s*cd\s+("[^"]+"|'[^']+'|\S+)\s*&&/.exec(command)?.[1]
    if (!cd) return cwd
    const path = cd
        .replace(/^["']|["']$/g, '')
        .replace(/^~(?=\/|$)/, process.env.HOME ?? '~')
    return resolve(cwd, path)
}

function runGit(dir, args) {
    try {
        return execFileSync('git', ['-C', dir, ...args], {
            encoding: 'utf8',
            stdio: ['ignore', 'pipe', 'ignore'],
        }).trim()
    } catch {
        return null
    }
}

if (import.meta.url === `file://${process.argv[1]}`) {
    const input = JSON.parse(readFileSync(0, 'utf8'))
    const reason = decide(
        input.tool_input?.command ?? '',
        input.cwd ?? process.cwd()
    )
    if (reason)
        process.stdout.write(
            JSON.stringify({
                hookSpecificOutput: {
                    hookEventName: 'PreToolUse',
                    permissionDecision: 'deny',
                    permissionDecisionReason: reason,
                },
            })
        )
}
