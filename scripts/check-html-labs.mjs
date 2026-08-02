import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import vm from 'node:vm'

const dir = path.resolve('docs/public/labs')
const files = (await readdir(dir)).filter((f) => f.endsWith('.html')).sort()
const errors = []
for (const file of files) {
  const text = await readFile(path.join(dir, file), 'utf8')
  for (const required of ['<!doctype html>', '<meta name="viewport"', '<main', '<script>']) {
    if (!text.toLowerCase().includes(required.toLowerCase())) errors.push(`${file}: missing ${required}`)
  }
  if (/https?:\/\//.test(text)) errors.push(`${file}: external URL found; labs must be self-contained`)
  const scripts = [...text.matchAll(/<script>([\s\S]*?)<\/script>/gi)].map((m) => m[1])
  if (scripts.length !== 1) errors.push(`${file}: expected exactly one inline script, found ${scripts.length}`)
  for (const script of scripts) {
    try { new vm.Script(script, { filename: file }) }
    catch (error) { errors.push(`${file}: JavaScript syntax error: ${error.message}`) }
  }
  const ids = [...text.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index)
  if (duplicates.length) errors.push(`${file}: duplicate ids: ${[...new Set(duplicates)].join(', ')}`)
}
if (files.length !== 13) errors.push(`expected 13 labs, found ${files.length}`)
if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`OK: ${files.length} standalone HTML labs are self-contained and have valid JavaScript syntax.`)
