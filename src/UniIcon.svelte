<!--
  <UniIcon icon={uilStar} size={24} color="currentColor" title="Favourite" />
  Svelte 4 and 5. Shipped as source; SvelteKit and vite-plugin-svelte compile it.
-->
<script>
  import { svgAttributes, titleMarkup } from './core.js'

  export let icon
  export let size = 24
  export let color = 'currentColor'
  export let title = undefined

  $: attrs = svgAttributes({ size, color, title })
</script>

<svg {...attrs} {...$$restProps}>{@html titleMarkup(title) + icon.body}</svg>
