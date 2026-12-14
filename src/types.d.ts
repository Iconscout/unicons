export type UniconsStyle = 'line' | 'solid' | 'thinline' | 'monochrome'

export interface UniconsIcon {
  /** Icon name, as in the CSS class (`uil-star` → `star`). */
  readonly name: string
  readonly style: UniconsStyle
  /** Inner SVG markup for a `0 0 24 24` view box. */
  readonly body: string
}

export interface UniconsSvgOptions {
  /** Width and height. Default `24`. A number is pixels; a string is used as is (`'1em'`). */
  size?: number | string
  /** Colour. Default `currentColor`, so the icon follows the text colour. */
  color?: string
  /** Accessible name. Without it the icon is decorative (`aria-hidden="true"`). */
  title?: string
  /** Extra `class` attribute. */
  class?: string
}
