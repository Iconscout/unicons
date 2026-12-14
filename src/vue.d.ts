import type { DefineComponent, PropType } from 'vue'
import type { UniconsIcon } from './types.js'
export type { UniconsIcon, UniconsStyle } from './types.js'

export declare const UniIcon: DefineComponent<{
  icon: { type: PropType<UniconsIcon>; required: true }
  size: { type: PropType<number | string>; default: 24 }
  color: { type: StringConstructor; default: 'currentColor' }
  title: { type: StringConstructor; default: undefined }
}>
export default UniIcon
