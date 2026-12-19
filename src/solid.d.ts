import type { Component, JSX } from 'solid-js'
import type { UniconsIcon } from './types.js'
export type { UniconsIcon, UniconsStyle } from './types.js'

export interface UniIconProps extends Omit<JSX.SvgSVGAttributes<SVGSVGElement>, 'color' | 'innerHTML'> {
  icon: UniconsIcon
  /** Width and height. Default `24`. */
  size?: number | string
  /** Fill colour. Default `currentColor`. */
  color?: string
  /** Accessible name. Without it the icon is `aria-hidden`. */
  title?: string
}

export declare const UniIcon: Component<UniIconProps>
export default UniIcon
