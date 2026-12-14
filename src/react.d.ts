import type { ForwardRefExoticComponent, RefAttributes, SVGProps } from 'react'
import type { UniconsIcon } from './types.js'
export type { UniconsIcon, UniconsStyle } from './types.js'

export interface UniIconProps
  extends Omit<SVGProps<SVGSVGElement>, 'ref' | 'children' | 'dangerouslySetInnerHTML'> {
  icon: UniconsIcon
  /** Width and height. Default `24`. */
  size?: number | string
  /** Fill colour. Default `currentColor`. */
  color?: string
  /** Accessible name. Without it the icon is `aria-hidden`. */
  title?: string
}

export declare const UniIcon: ForwardRefExoticComponent<UniIconProps & RefAttributes<SVGSVGElement>>
