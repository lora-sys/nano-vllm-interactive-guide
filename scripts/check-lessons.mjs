import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'

const dir = path.resolve('docs/guide')
const files = (await readdir(dir)).filter((f) => f.endsWith('.md')).sort()
const errors = []
for (const file of files) {
  const text = await readFile(path.join(dir, file), 'utf8')
  if (!text.includes('<HtmlLab')) errors.push(`${file}: missing <HtmlLab>`)
  if (!text.includes('<ExerciseCard')) errors.push(`${file}: missing <ExerciseCard>`)
  const match = text.match(/src="\/labs\/([^"]+)"/)
  if (!match) errors.push(`${file}: missing lab src`)
}
if (files.length !== 13) errors.push(`expected 13 lessons, found ${files.length}`)
if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`OK: ${files.length} lessons all contain an HTML lab and exercise card.`)
