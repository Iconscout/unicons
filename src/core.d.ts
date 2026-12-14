import type { UniconsIcon, UniconsSvgOptions } from './types.js'
export type { UniconsIcon, UniconsStyle, UniconsSvgOptions } from './types.js'
export declare const VIEW_BOX: '0 0 24 24'
export declare function escape(value: unknown): string
export declare function titleMarkup(title?: string): string
export declare function svgAttributes(
  options?: Omit<UniconsSvgOptions, 'class'>,
): Record<string, string | number>
export declare function toSvgString(icon: UniconsIcon, options?: UniconsSvgOptions): string
export declare function toDataUrl(icon: UniconsIcon, options?: UniconsSvgOptions): string
