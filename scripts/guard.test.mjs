import { describe, expect, it } from 'vitest'

import { decide, decideMcp } from './guard.mjs'

const ORIGIN = 'https://github.com/Jubstaaa/brief.git'
const fakeGit =
    (status, origin = ORIGIN) =>
    (_dir, args) =>
        args[0] === 'remote' ? origin : status

describe('decide', () => {
    it.each([
        'git push --no-verify',
        'LEFTHOOK=0 git push -u origin x',
        'cd repo && LEFTHOOK=0 git commit -qm "x"',
        'git commit -n -m x',
        'git -c core.hooksPath=/dev/null push',
    ])('blocks %s', command => {
        expect(decide(command, '/r', fakeGit(''))).toMatch(/blocked/)
    })

    it.each([
        'git push -u origin x',
        'git push -n',
        'git commit -qm "fix: no-verify docs"',
        'ls',
    ])('allows %s', command => {
        expect(decide(command, '/r', fakeGit(''))).toBeNull()
    })

    it('blocks a pull request from a branch that was never pushed', () => {
        expect(
            decide('gh pr create --fill', '/r', fakeGit('# branch.head x\n'))
        ).toMatch(/Push the branch first/)
    })

    it('blocks a pull request while commits are not pushed', () => {
        const status = '# branch.upstream origin/x\n# branch.ab +2 -0\n'
        expect(decide('gh pr create --fill', '/r', fakeGit(status))).toMatch(
            /2 commit/
        )
    })

    it('allows a pull request once the branch is pushed', () => {
        const status = '# branch.upstream origin/x\n# branch.ab +0 -0\n'
        expect(
            decide('cd /r && gh pr create --fill', '/', fakeGit(status))
        ).toBeNull()
    })

    it('blocks a Jubstaaa pull request opened from outside its checkout', () => {
        expect(
            decide(
                'gh pr create -R Jubstaaa/brief --head x',
                '/tmp',
                fakeGit('', null)
            )
        ).toMatch(/checkout/)
    })

    it('leaves other owners alone', () => {
        expect(
            decide(
                'gh pr create --fill',
                '/r',
                fakeGit('', 'git@github.com:someone/x.git')
            )
        ).toBeNull()
    })
})

describe('decideMcp', () => {
    it('blocks GitHub MCP writes to Jubstaaa repositories', () => {
        expect(
            decideMcp('mcp__github__push_files', { owner: 'Jubstaaa' })
        ).toMatch(/pre-push gate/)
    })

    it('leaves reads and other owners alone', () => {
        expect(
            decideMcp('mcp__github__get_file_contents', { owner: 'Jubstaaa' })
        ).toBeNull()
        expect(
            decideMcp('mcp__github__push_files', { owner: 'someone' })
        ).toBeNull()
    })
})
