<p align="center">
  <a href="https://iconscout.com/unicons"><b>Browse all icons</b></a>
  ·
  <a href="#quick-start">Quick start</a>
  ·
  <a href="#svg-icons">SVG icons</a>
  ·
  <a href="#react">React</a>
  ·
  <a href="#vue">Vue</a>
  ·
  <a href="#svelte">Svelte</a>
  ·
  <a href="#solid">Solid</a>
  ·
  <a href="#web-component-angular-and-plain-html">Web Component</a>
  ·
  <a href="https://docs.iconscout.com/docs/unicons">Docs</a>
  ·
  <a href="CHANGELOG.md">Changelog</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@iconscout/unicons"><img src="https://img.shields.io/npm/v/@iconscout/unicons?style=flat-square&color=1a66f0" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/@iconscout/unicons"><img src="https://img.shields.io/npm/dm/@iconscout/unicons?style=flat-square" alt="npm downloads per month"></a>
  <a href="https://github.com/Iconscout/unicons/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/Iconscout/unicons/ci.yml?branch=master&style=flat-square&label=CI" alt="CI status"></a>
  <img src="https://img.shields.io/npm/types/@iconscout/unicons?style=flat-square&color=3178c6" alt="TypeScript types included">
</p>

# Unicons

Unicons is a free icon set by [IconScout](https://iconscout.com/unicons): more than 1,900 pixel-perfect icons on a 24 × 24 grid in four styles. This package has every one of them as a **web font**, as **tree-shakeable SVG modules**, and as **React and Vue components**, with TypeScript types and no runtime dependencies.

On [iconscout.com/unicons](https://iconscout.com/unicons) you can search the set, change colour and size, copy SVG or PNG, and find the 3D and Animated Unicons styles, which are not in this package.

| Style | Icons | CSS class | SVG export |
|---|---|---|---|
| [Line](https://iconscout.com/unicons/free-line-icons) | 1,206 | `uil uil-star` | `uilStar` |
| [Solid](https://iconscout.com/unicons/solid-icons) | 189 | `uis uis-star` | `uisStar` |
| [Thin Line](https://iconscout.com/unicons/thin-line-icons) | 214 | `uit uit-star` | `uitStar` |
| [Monochrome](https://iconscout.com/unicons/monochrome-icons) | 292 | `uim uim-github` | `uimGithub` |

## Quick start

**Web font, no build step.** Add the stylesheet of a style, then put classes on an element:

```html
<link rel="stylesheet" href="https://unicons.iconscout.com/release/v4.4.0/css/line.css" />

<i class="uil uil-star"></i>
```

**SVG in a JavaScript app.** Install the package and import icons by name. Icons you don't import stay out of your bundle:

```bash
npm install @iconscout/unicons
```

```jsx
import { uilStar } from '@iconscout/unicons'
import { UniIcon } from '@iconscout/unicons/react' // or '@iconscout/unicons/vue'

export const Favourite = () => <UniIcon icon={uilStar} size={24} title="Favourite" />
```

## Choose how to use it

| You want | Use | What the page loads |
|---|---|---|
| Icons by CSS class, no build step | [The web font](#the-web-font), from the CDN or npm | the CSS of each style and the font files it needs |
| Only the icons you use, in an app | [SVG icons](#svg-icons) with `UniIcon`, `<uni-icon>` or `toSvgString` (React, Vue 3, Svelte, Solid, Angular, any JS) | each imported icon, inlined in your JavaScript (one Line icon with `toSvgString` is about 600 B gzipped) |
| Icons through Iconify | [Iconify JSON](#iconify) | each used icon |
| Icons in a design tool | the [Figma plugin](https://www.figma.com/community/plugin/1334018023334266887) or [iconscout.com/unicons](https://iconscout.com/unicons) | |

## The web font

### CDN

```html
<!-- Line -->
<link rel="stylesheet" href="https://unicons.iconscout.com/release/v4.4.0/css/line.css" />
<!-- Solid -->
<link rel="stylesheet" href="https://unicons.iconscout.com/release/v4.4.0/css/solid.css" />
<!-- Thin Line -->
<link rel="stylesheet" href="https://unicons.iconscout.com/release/v4.4.0/css/thinline.css" />
```

Keep the version in the URL, so a new release can't change your icons without you knowing. The same files are on jsDelivr: `https://cdn.jsdelivr.net/npm/@iconscout/unicons@4.4.0/css/line.css`.

### npm

```js
import '@iconscout/unicons/css/line.css'
```

### Classes

Put the style class and the icon class on an element:

```html
<i class="uil uil-comments"></i>
<i class="uis uis-star"></i>
<i class="uit uit-house-user"></i>
```

The icons follow `color` and `font-size`. `flip-horizontal`, `flip-vertical`, `rotate-90`, `rotate-180` and `rotate-270` flip and rotate an icon; [`css/animation.css`](css/animation.css) adds animation classes.

### Monochrome

Monochrome icons have up to four layers in shades of one colour, so they ship as SVG, not as a font. The CDN script swaps `uim` elements for inline SVG:

```html
<script src="https://unicons.iconscout.com/release/v4.4.0/script/monochrome/bundle.js"></script>

<i class="uim uim-github"></i>
```

In an app, import them like any other icon (`uimGithub`): see [SVG icons](#svg-icons).

## SVG icons

Every icon is a named export: the style prefix plus the icon name in camel case (`arrow-circle-down` → `uilArrowCircleDown`). Each export is a plain object, so any bundler (webpack 4 and 5, Vite, Rollup, esbuild, Next.js, Nuxt) drops the icons you don't import.

```ts
import { uilStar, uisStar, uitStar, uimGithub, type UniconsIcon } from '@iconscout/unicons'

uilStar // { name: 'star', style: 'line', body: '<path d="…"/>' }
```

`body` is the inner markup of a `0 0 24 24` SVG. Search names and copy them on [iconscout.com/unicons](https://iconscout.com/unicons), or look them up in [`metadata.json`](#metadata).

Production builds keep only the icons you import. Dev servers, Jest and Node SSR don't tree-shake, so they parse the whole 1.2 MB entry. There you can import each icon from its own file instead, by style and name:

```js
import uilStar from '@iconscout/unicons/icons/line/star'
import uimGithub from '@iconscout/unicons/icons/monochrome/github'
```

On webpack 4 (Nuxt 2, Vue CLI 4), which doesn't read `exports`, use the full path: `@iconscout/unicons/lib/icons/line/star.js`.

### React

React 16.8 or newer:

```jsx
import { uilStar } from '@iconscout/unicons'
import { UniIcon } from '@iconscout/unicons/react'

<UniIcon icon={uilStar} />
<UniIcon icon={uilStar} size={32} color="#1a66f0" title="Favourite" className="icon" />
```

| Prop | Default | |
|---|---|---|
| `icon` | | an icon export, required |
| `size` | `24` | width and height; a number is pixels, a string is used as is (`"1em"`) |
| `color` | `currentColor` | icon colour; by default the icon takes the text colour |
| `title` | | accessible name; without it the icon is decorative (`aria-hidden`) |

Any other prop (`className`, `style`, `onClick`, `aria-*`, a `ref`) goes to the `<svg>`.

### Vue

Vue 3 only. On Vue 2 the component renders an empty `<svg>`: use the [web font](#the-web-font) or [`@iconscout/vue-unicons`](https://github.com/Iconscout/vue-unicons) there.

```vue
<script setup>
import { uilStar } from '@iconscout/unicons'
import { UniIcon } from '@iconscout/unicons/vue'
</script>

<template>
  <UniIcon :icon="uilStar" :size="32" color="#1a66f0" title="Favourite" />
</template>
```

The props are the same as for React.

### Svelte

Svelte 4 and 5. The component ships as source, so SvelteKit or `vite-plugin-svelte` compiles it with your app. It's written in the Svelte 4 syntax, which Svelte 5 still compiles. If your app sets `compilerOptions.runes: true` for every file, limit it to your own files with `dynamicCompileOptions` in `vite-plugin-svelte`, or that setting fails on this component.

```svelte
<script>
  import { uilStar } from '@iconscout/unicons'
  import { UniIcon } from '@iconscout/unicons/svelte'
</script>

<UniIcon icon={uilStar} size={32} color="#1a66f0" title="Favourite" class="icon" />
```

### Solid

The component ships as JSX under the `solid` export condition, which `vite-plugin-solid` and SolidStart compile with your app, server rendering included.

```jsx
import { uilStar } from '@iconscout/unicons'
import { UniIcon } from '@iconscout/unicons/solid'

<UniIcon icon={uilStar} size={32} title="Favourite" class="icon" />
```

The props for Svelte and Solid are the same as for React; any other attribute goes to the `<svg>`.

### Web Component, Angular and plain HTML

`<uni-icon>` works in any framework, or none. Register the icons you use, then define the element once in the browser:

```js
import { uilStar } from '@iconscout/unicons'
import { defineUniIcon, registerIcons } from '@iconscout/unicons/web-component'

registerIcons({ uilStar })
defineUniIcon()
```

```html
<uni-icon name="uilStar" size="32" color="#1a66f0" label="Favourite"></uni-icon>
```

`label` is the accessible name; without it the icon is `aria-hidden`. It isn't called `title`, because a `title` on the element itself would also show the browser's tooltip. Icons registered after an element is on the page (in a lazily loaded route, say) still render in it.

Or skip the registry and set the property: `element.icon = uilStar`. `defineUniIcon()` does nothing on the server, so the module is safe to import during server rendering. In Angular, add `CUSTOM_ELEMENTS_SCHEMA` to the component that uses it.

### Without a framework

```js
import { uilStar } from '@iconscout/unicons'
import { toSvgString, toDataUrl } from '@iconscout/unicons/core'

element.innerHTML = toSvgString(uilStar, { size: 20, title: 'Favourite' })
image.src = toDataUrl(uilStar, { color: '#1a66f0' })
```

`toSvgString` takes the same options as the components, plus `class`.

### Iconify

Every style also ships as an [Iconify JSON](https://iconify.design/docs/types/iconify-json.html) collection, in step with each release:

```js
import { addCollection, Icon } from '@iconify/react' // or '@iconify/vue'
import line from '@iconscout/unicons/icons/line.json' // also solid, thinline, monochrome

addCollection(line)
// <Icon icon="uil:star" />
```

For unplugin-icons, UnoCSS and Tailwind, the [`@iconify-json/uil`](https://www.npmjs.com/package/@iconify-json/uil) package (and `uis`, `uit`, `uim`) uses the same names.

### Metadata

`@iconscout/unicons/metadata.json` lists every icon with its style, export name, CSS class, category, tags, font codepoint and its page on iconscout.com. Use it to build an icon picker or a search.

### Node.js and CommonJS

The modules are ES modules. `require('@iconscout/unicons')` works on Node 20.19+ and 22.12+; on older Node use `import()`. The CSS, fonts, `json/` and `svg/` folders are at the same paths as in 4.2.

Jest doesn't transform `node_modules` by default, so it can't read ES modules there. Let it transform this package, or use Vitest:

```js
// jest.config.js
module.exports = {
  transformIgnorePatterns: ['/node_modules/(?!@iconscout/unicons)'],
}
```

## Other packages

These packages still work. New projects should use `UniIcon` from this package, which covers every style and has types.

- React: [`@iconscout/react-unicons`](https://github.com/Iconscout/react-unicons) (Line, with TypeScript types), [`@iconscout/react-unicons-solid`](https://github.com/Iconscout/react-unicons-solid), [`@iconscout/react-unicons-thinline`](https://github.com/Iconscout/react-unicons-thinline), [`@iconscout/react-unicons-monochrome`](https://github.com/Iconscout/react-unicons-monochrome)
- Vue 2: [`@iconscout/vue-unicons`](https://github.com/Iconscout/vue-unicons) (Line), [`@iconscout/vue-unicons-solid`](https://github.com/Iconscout/vue-unicons-solid), [`@iconscout/vue-unicons-thinline`](https://github.com/Iconscout/vue-unicons-thinline)
- React Native: [`@iconscout/react-native-unicons`](https://github.com/Iconscout/react-native-unicons)
- Flutter: [`unicons`](https://pub.dev/packages/unicons) by [Pedro Lemos](https://github.com/pedrolemoz) (community)

## Design tools and AI

- **Figma:** the [Unicons plugin](https://www.figma.com/community/plugin/1334018023334266887) puts icons straight into your file.
- **AI assistants:** the [IconScout MCP server](https://iconscout.com/mcp) lets Claude, ChatGPT, Cursor and other assistants search and download IconScout icons.

## Request an icon

Missing an icon? [Open an issue](https://github.com/Iconscout/unicons/issues/new?title=Icon%20request%3A%20) with its name and what it should show, or ask on [Discord](https://discord.gg/RfXAwxXXU9). You can also search [iconscout.com](https://iconscout.com/icons), which has millions of icons beyond Unicons.

## Building from source

```bash
npm ci
npm run build:js   # lib/ from json/ and svg/: modules, types, Iconify JSON, metadata
npm test
```

The web fonts and CSS (`npm run line:build`, `solid:build`, `thinline:build`, `monochrome:build`) are built in CI from the icons on IconScout when a release is tagged. A version bump in `package.json` on `master` tags the release, which publishes to npm and the CDN.

## License

Unicons are free for personal and commercial use under the [IconScout Simple License](LICENSE). Attribution is appreciated but not required.
