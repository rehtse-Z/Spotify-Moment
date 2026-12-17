const assert = require('node:assert/strict')
const { createHash } = require('node:crypto')
const { readdirSync, readFileSync } = require('node:fs')
const { join } = require('node:path')

const output = process.argv[2]
const woff = /\.woff2?$/i
const digest = file => createHash('sha256').update(readFileSync(file)).digest('hex')
const allowed = new Map()
for (const [name, packageName] of [
  ['inter-tight', '@fontsource/inter-tight'],
  ['geist', '@fontsource-variable/geist'],
  ['geist-mono', '@fontsource/geist-mono'],
  ['roboto-mono', '@fontsource/roboto-mono'],
]) {
  const pkg = join('node_modules', packageName)
  assert.equal(digest(join(pkg, 'LICENSE')), digest(join(output, 'font-licenses', name + '.txt')), name + ' license notice')
  for (const file of readdirSync(join(pkg, 'files')).filter(name => woff.test(name))) {
    allowed.set(digest(join(pkg, 'files', file)), name)
  }
}

const found = new Set()
for (const file of readdirSync(output, {recursive:true})) {
  const path = join(output, file)
  if (woff.test(file)) {
    const family = allowed.get(digest(path))
    assert.ok(family, 'Unapproved webfont emitted: ' + file)
    found.add(family)
  } else if (/\.(css|js|html)$/i.test(file)) {
    assert.doesNotMatch(readFileSync(path, 'utf8'), /Phonic (?:Local|Trial)/i, file)
  }
}
assert.deepEqual([...found].sort(), ['geist', 'geist-mono', 'inter-tight', 'roboto-mono'])
console.log(output + ' contains only the approved Fontsource families and their license notices')
