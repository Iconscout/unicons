import type { SvelteComponent } from 'svelte'
import type { SVGAttributes } from 'svelte/elements'
import type { UniconsIcon } from './types.js'
export type { UniconsIcon, UniconsStyle } from './types.js'

export interface UniIconProps extends Omit<SVGAttributes<SVGSVGElement>, 'color'> {
  icon: UniconsIcon
  /** Width and height. Default `24`. */
  size?: number | string
  /** Fill colour. Default `currentColor`. */
  color?: string
  /** Accessible name. Without it the icon is `aria-hidden`. */
  title?: string
}

export declare class UniIcon extends SvelteComponent<UniIconProps> {}
export default UniIcon
