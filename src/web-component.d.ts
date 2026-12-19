import type { UniconsIcon } from './types.js'
export type { UniconsIcon, UniconsStyle } from './types.js'

/** Makes icons available to `<uni-icon name="...">` by their export name, e.g. `uilStar`. */
export declare function registerIcons(icons: Record<string, UniconsIcon>): void

/** Registers `<uni-icon>` (or another tag name). Safe to call on the server and more than once. */
export declare function defineUniIcon(tagName?: string): void

export interface UniIconElement extends HTMLElement {
  /**
   * The icon to draw. Takes priority over the `name` attribute. Attributes: `name`,
   * `size`, `color`, and `label` for the accessible name (without it the icon is
   * `aria-hidden`).
   */
  icon: UniconsIcon | null
}

// Typed for the default tag name only. Under another tag (`defineUniIcon('my-icon')`),
// cast: `document.querySelector('my-icon') as UniIconElement`.
declare global {
  interface HTMLElementTagNameMap {
    'uni-icon': UniIconElement
  }
}
