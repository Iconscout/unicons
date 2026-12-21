# Changelog

## 4.4.0

### Added

- `UniIcon` for Svelte 4 and 5 (`@iconscout/unicons/svelte`). It ships as source under the `svelte` export condition, so SvelteKit, `vite-plugin-svelte`, svelte-loader and rollup-plugin-svelte compile it.
- `UniIcon` for Solid (`@iconscout/unicons/solid`), as JSX under the `solid` condition, so `vite-plugin-solid` and SolidStart compile it, server rendering included.
- A `<uni-icon>` custom element (`@iconscout/unicons/web-component`) for plain HTML, Angular (with `CUSTOM_ELEMENTS_SCHEMA`), Lit and other frameworks. Call `registerIcons()` and `defineUniIcon()`, then use `<uni-icon name="uilStar">` with the `size`, `color` and `label` attributes. `label` sets the accessible name; without it the icon is `aria-hidden`. Defining the element is explicit and does nothing on the server, so the module is safe to import during SSR. It is written in ES2018, so it also builds on webpack 4 (Nuxt 2, Vue CLI 4).
- The Svelte and Solid components take the same props as React and Vue (`icon`, `size`, `color`, `title`) and pass other attributes to the `<svg>`. `svelte` and `solid-js` are optional peer dependencies. Their types resolve under every TypeScript `moduleResolution`, `node` included. Without the `svelte` or `solid` condition (plain Node, Jest), those entries fail with "not exported" instead of a syntax error.

## 4.3.1

### Added

- `uitCalender` as a deprecated alias of Thin Line `calendar`, like `uilCalender`, `uisCalender` and `uimCalender`. 4.3.0 missed it. Renamed icons are now listed once for all styles, so one style can't be missed again.

### Fixed

- The monochrome CDN script (`script/monochrome/bundle.js`) starts when the document is parsed instead of on `window.onload`. Added after the page had loaded (async, injected, single-page apps), it never ran, so no monochrome icons appeared. It also replaced the page's own `window.onload` handler, or was replaced by it. It no longer touches `window.onload`.
- Font codepoints stay stable. An existing icon keeps its codepoint by its IconScout id, so a rename upstream no longer moves it. New icons get the next free codepoints in name order, decided before the downloads. Before, a rename got a new codepoint, and new icons were numbered in download completion order.
- On 2026-12-15, the CDN's 4.3.0 Thin Line font briefly had two codepoints swapped, because its release was rebuilt after the npm publish: `uit-calendar` was `\e8d6` and `uit-social-media-logo` was `\e8d7`. The same day, the CDN's Thin Line CSS, fonts, `json/thinline.json` and `lib/metadata.json` were replaced with npm 4.3.0's. So 4.2.0, 4.3.0 (npm and CDN) and this release all have `uit-calendar` at `\e8d7` and `uit-social-media-logo` at `\e8d6`.

### Changed

- Build tools updated: `ttf2woff2` 8 and `svgo` 3. The fonts and monochrome SVGs they produce are byte-identical to 4.3.0's.

## 4.3.0

### Added

- Every icon as a tree-shakeable SVG module: `import { uilStar } from '@iconscout/unicons'`. 1,901 icons across Line (`uil`), Solid (`uis`), Thin Line (`uit`) and Monochrome (`uim`). A bundle carries only the icons it imports: one icon with `toSvgString` is about 600 B gzipped.
- `UniIcon` components for React 16.8+ (`@iconscout/unicons/react`) and Vue 3 (`@iconscout/unicons/vue`), with `size`, `color` and `title` props. Without `title` the icon is `aria-hidden`. `color` sets both `fill` and the `color` property, so stroke-based icons follow it too.
- One file per icon (`import uilStar from '@iconscout/unicons/icons/line/star'`) for tools that don't tree-shake, such as dev servers, Jest and Node SSR.
- `toSvgString` and `toDataUrl` for framework-free code (`@iconscout/unicons/core`).
- TypeScript types for every export ([#148](https://github.com/Iconscout/unicons/issues/148)).
- Iconify JSON per style (`@iconscout/unicons/icons/line.json`, …) and `metadata.json` with style, export name, CSS class, category, tags, codepoint and the icon's page on iconscout.com.
- Monochrome icons as modules, with the layer opacities of the CDN script baked in, so they need no script or stylesheet.
- `uilCalender`, `uisCalender` and `uimCalender` as deprecated aliases of the renamed `calendar` icons ([#157](https://github.com/Iconscout/unicons/issues/157)).
- CI on every pull request: builds the modules on Node 20.19, 22 and 24, runs the tests, checks the packed files, and fails if the package gains a runtime dependency.
- `react` and `vue` are optional peer dependencies of any version, so installing 4.3.0 in a Vue 2 or older React project doesn't fail.

### Changed

- The package has no runtime dependencies. The 15 build tools it listed under `dependencies` (axios, cheerio, fontello-cli, svgo, …) are `devDependencies` now, so installing Unicons no longer downloads about 10,000 files or reports their vulnerabilities ([#236](https://github.com/Iconscout/unicons/issues/236), [#204](https://github.com/Iconscout/unicons/issues/204), [#171](https://github.com/Iconscout/unicons/issues/171)). Thanks to @dizco for [#237](https://github.com/Iconscout/unicons/pull/237).
- The package publishes only what consumers use (`css`, `fonts`, `json`, `svg`, `sprite`, `script`, `lib`): 4.2.0 also shipped the build scripts, demo pages and a `.fontello-session` file.
- `@font-face` rules use `font-display: block`, so icons don't flash a fallback glyph while the font loads, and the Lighthouse font-display audit passes.
- The release workflows build the modules right after downloading the icons, before anything is uploaded to the CDN or npm.
- Build dependencies updated (axios, webpack, lodash and their transitive dependencies).
- README rewritten: the CDN link in 4.2.0's README (`release/v4.0.0/css/unicons.css`) returned 404; the stylesheets are `css/line.css`, `css/solid.css` and `css/thinline.css` ([#221](https://github.com/Iconscout/unicons/issues/221)).

### Unchanged

- CSS class names, fonts, `json/`, `svg/`, `sprite/` and the monochrome script stay at the same paths, and deep imports such as `@iconscout/unicons/css/line.css` keep working.

### Note

- Thin Line `uit-calender` has been `uit-calendar` since 4.2.0: IconScout renamed the icon, and 4.2.0's build picked that up. 4.3.0 adds no `uitCalender` export; the next release does. The old `svg/thinline/calender.svg` stays in the package on purpose, like the other styles' old `calender.svg`, for code that imports SVG paths directly.
