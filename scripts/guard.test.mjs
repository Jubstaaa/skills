import { describe, expect, it } from 'vitest'

import { decide } from './guard.mjs'

const bash = command => decide('Bash', { command })

describe('decide', () => {
    it.each([
        'git push --no-verify',
        'LEFTHOOK=0 git push -u origin x',
        'cd repo && LEFTHOOK=0 git commit -qm "x"',
        'git commit -n -m x',
        'git -c core.hooksPath=/dev/null push',
    ])('blocks %s', command => {
        expect(bash(command)).toMatch(/blocked/)
    })

    it.each([
        'git push -u origin x',
        'git push -n',
        'git commit -qm "fix: no-verify docs"',
        'gh pr create --fill',
    ])('allows %s', command => {
        expect(bash(command)).toBeNull()
    })

    it('blocks GitHub MCP writes to Jubstaaa repositories only', () => {
        expect(
            decide('mcp__github__push_files', { owner: 'Jubstaaa' })
        ).toMatch(/pre-push gate/)
        expect(
            decide('mcp__github__push_files', { owner: 'someone' })
        ).toBeNull()
        expect(
            decide('mcp__github__get_file_contents', { owner: 'Jubstaaa' })
        ).toBeNull()
    })
})
