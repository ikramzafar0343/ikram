// Fails when any maintained source file exceeds 300 physical lines (project rule).
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const MAX = 300
const roots = ['src', 'scripts', 'tests']
const exts = /\.(ts|tsx|mjs|js|css)$/
const offenders = []

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) walk(path)
    else if (exts.test(name)) {
      const lines = readFileSync(path, 'utf8').split('\n').length
      if (lines > MAX) offenders.push(`${path}: ${lines}`)
    }
  }
}

for (const root of roots) {
  try { walk(root) } catch { /* root may not exist */ }
}
if (offenders.length) {
  console.error(`Files over ${MAX} lines:\n${offenders.join('\n')}`)
  process.exit(1)
}
console.log(`All files ≤ ${MAX} lines`)
