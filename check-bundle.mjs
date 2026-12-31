/*
Verifies that the production build emits index.html with the Google Fonts
stylesheet link intact and a non-empty bundled CSS asset in dist/assets/.
*/
import { readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'

const html = await readFile('dist/index.html', 'utf8')
const fontLink = /<link[^>]+href=["'](https:\/\/fonts\.googleapis\.com\/css2\?[^"']+)["']/i.exec(html)
if (!fontLink) {
  throw new Error('dist/index.html is missing the Google Fonts <link> stylesheet')
}

const dir = 'dist/assets'
const sheets = (await readdir(dir)).filter((f) => f.endsWith('.css'))
if (sheets.length !== 1) {
  throw new Error(`expected one bundled stylesheet in ${dir}, found ${sheets.length}: ${sheets}`)
}

const css = await readFile(join(dir, sheets[0]), 'utf8')
if (css.trim().length === 0) {
  throw new Error(`bundled stylesheet ${sheets[0]} is empty`)
}

console.log(`fonts link ok: ${fontLink[1]}`)
console.log(`bundled stylesheet ok: ${sheets[0]} (${(css.length / 1024).toFixed(1)} KB)`)
