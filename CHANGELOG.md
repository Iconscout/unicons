# Changelog

## Unreleased

### Added

- `uitCalender` as a deprecated alias of Thin Line `calendar`, like `uilCalender`, `uisCalender` and `uimCalender`. IconScout renamed the Thin Line icon after those aliases were added.

### Fixed

- New icons get their font codepoints in name order, so rebuilding the same icon set gives the same codepoints. Before, they followed download completion order. In 4.3.0 this gave the npm package and the CDN swapped codepoints for the two new Thin Line icons. The next release matches the CDN: `uit-calendar` is `\e8d6` and `uit-social-media-logo` is `\e8d7`. Icons used by class name aren't affected.

### Note for 4.3.0

- IconScout renamed Thin Line `calender` to `calendar`, so 4.3.0's Thin Line CSS has `uit-calendar` and no `uit-calender` class. Replace `uit-calender` with `uit-calendar`. The old `svg/thinline/calender.svg` file stays in the package, like the other styles' old `calender.svg`.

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
