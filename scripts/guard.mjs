import { readFileSync } from 'node:fs'

const BYPASS =
    /--no-verify\b|\bLEFTHOOK(?:_SKIP|_EXCLUDE)?=|\bcore\.hooksPath\b|\bgit\b[^;&|]*\bcommit\b[^;&|]*\s-[a-zA-Z]*n\b/
const GIT_WRITE = /\bgit\b[^;&|]*\b(?:push|commit)\b/
const MCP_WRITE =
    /^mcp__github__(?:push_files|create_or_update_file|delete_file|create_pull_request)$/

export function decide(tool, input = {}) {
    if (MCP_WRITE.test(tool) && /^Jubstaaa$/i.test(input.owner ?? ''))
        return 'Changing a Jubstaaa repository through the GitHub MCP server skips the pre-push gate. Commit in the checkout, `git push`, then `gh pr create`.'
    const command = input.command ?? ''
    if (GIT_WRITE.test(command) && BYPASS.test(command))
        return 'Pushing or committing without the lefthook hooks is blocked: the pre-push hook runs the local quality gate. Fix what it reports instead of skipping it.'
    return null
}

if (import.meta.url === `file://${process.argv[1]}`) {
    const { tool_input, tool_name } = JSON.parse(readFileSync(0, 'utf8'))
    const reason = decide(tool_name ?? '', tool_input)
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
