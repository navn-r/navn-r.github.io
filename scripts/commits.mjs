import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8' })
}

function validate(message) {
  const [subject, separator, ...body] = message.split(/\r?\n/)
  if (!/^\p{L}[\p{L}\p{N}_-]*(?:\([^()\s]+(?: [^()\s]+)*\))?!?: \S/u.test(subject)) {
    return 'Use type: description or type(scope): description.'
  }
  if (separator?.trim()) return 'Leave a blank line after the subject.'

  let paragraphStart = true
  let footers = false
  for (const line of body) {
    if (paragraphStart) footers = /^(?:[\w-]+|BREAKING CHANGE)(?:: | #)\S/.test(line)
    if (/^breaking[ -]change(?:[:#]| #|$)/i.test(line)) {
      if (!/^BREAKING[ -]CHANGE: \S/.test(line)) {
        return 'Use BREAKING CHANGE: description or BREAKING-CHANGE: description.'
      }
      if (!footers) return 'Leave a blank line before the footers.'
    }
    paragraphStart = !line.trim()
  }
}

function check(message, source) {
  const error = validate(message)
  if (error) {
    console.error(`${source}: ${message.split('\n')[0]}\n${error}`)
    process.exitCode = 1
  }
}

function checkHistory(refs) {
  if (!refs.length) return
  const entries = git('log', '-z', '--format=%h%x00%B', ...refs, '--').split('\0')
  for (let i = 0; i + 1 < entries.length; i += 2) check(entries[i + 1], entries[i])
}

const [, , action, file] = process.argv
if (action === 'install') {
  if (!process.env.CI && existsSync('.git')) {
    for (const event of ['commit-msg', 'pre-push']) {
      const key = `hook.portfolio-${event}`
      git('config', '--local', key + '.command', `node scripts/commits.mjs ${event}`)
      git('config', '--local', key + '.event', event)
    }
  }
} else if (action === 'commit-msg') {
  const message = execFileSync('git', ['stripspace', '--strip-comments'], {
    input: readFileSync(file),
    encoding: 'utf8',
  })
  check(message, 'Commit message')
} else if (action === 'pre-push') {
  const refs = readFileSync(0, 'utf8')
    .split('\n')
    .map((line) => line.split(' ')[1])
  checkHistory(refs.filter((sha) => sha && !/^0+$/.test(sha)))
} else {
  checkHistory(['HEAD'])
}
