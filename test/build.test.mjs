// node --test test/  (Node 20+; no dependencies)
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { createRequire } from 'node:module'
import { build, toExportName, svgBody, ALIASES, STYLES } from '../scripts/build-js.mjs'

const require = createRequire(import.meta.url)
const counts = build({ quiet: true })

test('builds every style listed in json/', () => {
  for (const style of ['line', 'solid', 'thinline', 'monochrome']) {
    const expected = JSON.parse(fs.readFileSync(`json/${style}.json`, 'utf-8')).length
    assert.equal(counts[style], expected, style)
  }
})

test('every renamed icon keeps its old name as a deprecated alias', async () => {
  const icons = await import('@iconscout/unicons')
  for (const { style, prefix } of STYLES) {
    const names = new Set(
      JSON.parse(fs.readFileSync(`json/${style}.json`, 'utf-8')).map((i) => i.name),
    )
    for (const [oldName, newName] of Object.entries(ALIASES)) {
      // Until the icon data has the new name, the old one is the real icon.
      if (!names.has(newName) || names.has(oldName)) continue
      const alias = toExportName(prefix, oldName)
      assert.equal(icons[alias], icons[toExportName(prefix, newName)], alias)
      const file = await import(`@iconscout/unicons/icons/${style}/${oldName}`)
      assert.equal(file.default.name, newName, `icons/${style}/${oldName}`)
    }
  }
})

test('the package entry resolves through its own exports map', async () => {
  const icons = await import('@iconscout/unicons')
  assert.equal(icons.uilStar.name, 'star')
  assert.equal(icons.uilStar.style, 'line')
  assert.equal(icons.uisStar.style, 'solid')
  assert.equal(icons.uilCalender, icons.uilCalendar, 'deprecated alias')
  const core = await import('@iconscout/unicons/core')
  assert.equal(typeof core.toSvgString, 'function')
  // Paths that 4.x users import directly keep working.
  assert.ok(require.resolve('@iconscout/unicons/json/line.json'))
  assert.ok(require.resolve('@iconscout/unicons/svg/line/star.svg'))
  assert.ok(require.resolve('@iconscout/unicons/icons/line.json'))
  assert.ok(require.resolve('@iconscout/unicons/metadata.json'))
})

test('every export is a plain object literal, so bundlers can drop unused ones', () => {
  const lines = fs.readFileSync('lib/index.js', 'utf-8').split('\n')
  const exports = lines.filter((l) => l.startsWith('export '))
  for (const line of exports) {
    assert.match(line, /^export const [a-zA-Z_$][\w$]* = (\{ name: .* \}|[a-zA-Z_$][\w$]*)$/)
  }
  assert.ok(!lines.some((l) => /^(import|require|[a-z]+\()/.test(l)), 'no top-level code')
})

test('bodies are self-contained SVG markup', async () => {
  const icons = await import('@iconscout/unicons')
  for (const [key, icon] of Object.entries(icons)) {
    assert.ok(icon.body.length > 0, key)
    assert.doesNotMatch(icon.body, /<svg|class="uim-|#000\b/i, key)
  }
})

test('monochrome layers get the CDN script default opacities', () => {
  const svg = '<svg><path class="uim-primary" d="a"/><path class="uim-tertiary" d="b"/></svg>'
  assert.equal(svgBody(svg, 'monochrome'), '<path d="a"/><path opacity="0.5" d="b"/>')
})

test('export names', () => {
  assert.equal(toExportName('uil', 'arrow-circle-down'), 'uilArrowCircleDown')
  assert.equal(toExportName('uil', '0-plus'), 'uil0Plus')
  assert.equal(toExportName('uim', '500px'), 'uim500px')
})

test('toSvgString', async () => {
  const { uilStar } = await import('@iconscout/unicons')
  const { toSvgString, toDataUrl } = await import('@iconscout/unicons/core')
  const plain = toSvgString(uilStar)
  assert.match(plain, /^<svg xmlns="http:\/\/www.w3.org\/2000\/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">/)
  const titled = toSvgString(uilStar, { size: '1em', color: 'red', title: 'A <b> & "c"', class: 'x' })
  assert.match(titled, /width="1em".*fill="red" color="red" role="img" class="x"><title>A &#60;b&#62; &#38; &#34;c&#34;<\/title><path/)
  // currentColor needs no color attribute: the icon follows the text colour.
  assert.doesNotMatch(plain, / color=/)
  assert.match(toDataUrl(uilStar), /^data:image\/svg\+xml,%3Csvg/)
})

test('one file per icon, for tools that do not tree-shake', async () => {
  const { uilStar, uimGithub, uilCalendar } = await import('@iconscout/unicons')
  assert.deepEqual((await import('@iconscout/unicons/icons/line/star')).default, uilStar)
  assert.deepEqual((await import('@iconscout/unicons/icons/monochrome/github')).default, uimGithub)
  assert.deepEqual((await import('@iconscout/unicons/icons/line/calender')).default, uilCalendar)
  // The Iconify JSON keeps its own, more specific pattern.
  assert.equal(require('@iconscout/unicons/icons/line.json').prefix, 'uil')
})

test('metadata links every icon to its page on iconscout.com', async () => {
  const metadata = require('../lib/metadata.json')
  const star = metadata.find((m) => m.style === 'line' && m.name === 'star')
  assert.equal(star.export, 'uilStar')
  assert.equal(star.class, 'uil uil-star')
  assert.equal(star.url, 'https://iconscout.com/unicons/free-line-icon/star')
  const mono = metadata.find((m) => m.style === 'monochrome')
  assert.match(mono.url, /\/unicons\/monochrome-icon\//)
})

test('Iconify JSON', () => {
  const line = require('../lib/icons/line.json')
  assert.equal(line.prefix, 'uil')
  assert.equal(line.width, 24)
  assert.ok(line.icons.star.body.startsWith('<path'))
  assert.deepEqual(line.aliases.calender, { parent: 'calendar' })
})

test('the Svelte, Solid and Web Component entries resolve and ship their sources', async () => {
  assert.ok(fs.existsSync('lib/UniIcon.svelte'), 'the Svelte component ships as source')
  assert.ok(fs.existsSync('lib/solid.jsx'), 'the Solid component ships as JSX')
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf-8'))
  assert.equal(pkg.exports['./svelte'].svelte, './lib/svelte.js')
  assert.equal(pkg.exports['./solid'].solid, './lib/solid.jsx')
  // Server rendering imports it with no DOM: defining the element must be a no-op there.
  const wc = await import('@iconscout/unicons/web-component')
  assert.equal(typeof wc.registerIcons, 'function')
  assert.doesNotThrow(() => wc.defineUniIcon())
  assert.ok(require.resolve('../web-component/package.json'), 'folder entry for webpack 4')
})

test('Svelte and Solid folders give types to moduleResolution "node", and no main', () => {
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf-8'))
  for (const entry of ['svelte', 'solid']) {
    assert.ok(pkg.files.includes(entry), `${entry}/ is published`)
    const folder = JSON.parse(fs.readFileSync(`${entry}/package.json`, 'utf-8'))
    assert.equal(folder.types, `../lib/${entry}.d.ts`)
    assert.ok(fs.existsSync(`${entry}/${folder.types}`), `${entry} types exist`)
    assert.equal(folder.main, undefined, `${entry}/ must not point Node at raw source`)
    assert.equal(folder.module, undefined, entry)
  }
  assert.equal(JSON.parse(fs.readFileSync('svelte/package.json', 'utf-8')).svelte, '../lib/svelte.js')
})

test('Svelte and Solid sources need their bundler condition, not a default', () => {
  // Node, Jest or a bundler without the plugin gets "not exported", not a syntax error.
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf-8'))
  for (const entry of ['./svelte', './solid']) {
    assert.equal(pkg.exports[entry].default, undefined, entry)
    assert.equal(pkg.exports[entry].import, undefined, entry)
  }
})

test('plain JS entries stay ES2018, so webpack 4 (Nuxt 2, Vue CLI 4) can parse them', () => {
  for (const file of fs.readdirSync('src').filter((f) => f.endsWith('.js'))) {
    const code = fs.readFileSync(`src/${file}`, 'utf-8').replace(/^\s*(\/\/|\*|\/\*).*$/gm, '')
    assert.doesNotMatch(code, /\?\?|\?\.[\w([]/, `${file}: no ?? or ?.`)
    assert.doesNotMatch(code, /(^|\s)#[a-zA-Z_]|\bstatic\s+\w+\s*=/m, `${file}: no class or private fields`)
  }
})
