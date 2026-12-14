// <UniIcon :icon="uilStar" :size="24" color="currentColor" title="Favourite" />
// Vue 3 only (on Vue 2, h() ignores innerHTML and renders an empty <svg>).
// Written with h(), so it needs no SFC compiler.
import { defineComponent, h } from 'vue'
import { svgAttributes, titleMarkup } from './core.js'

export const UniIcon = defineComponent({
  name: 'UniIcon',
  props: {
    icon: { type: Object, required: true },
    size: { type: [Number, String], default: 24 },
    color: { type: String, default: 'currentColor' },
    title: { type: String, default: undefined },
  },
  setup(props) {
    return () =>
      h('svg', {
        ...svgAttributes(props),
        innerHTML: titleMarkup(props.title) + props.icon.body,
      })
  },
})

export default UniIcon
