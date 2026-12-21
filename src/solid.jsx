// <UniIcon icon={uilStar} size={24} color="currentColor" title="Favourite" />
// Shipped as JSX under the "solid" export condition, which vite-plugin-solid and
// SolidStart compile with the app, so it works with Solid's server rendering too.
import { splitProps } from 'solid-js'
import { svgAttributes, titleMarkup } from './core.js'

export function UniIcon(props) {
  const [own, rest] = splitProps(props, ['icon', 'size', 'color', 'title'])
  return (
    <svg
      {...svgAttributes({ size: own.size, color: own.color, title: own.title })}
      {...rest}
      innerHTML={titleMarkup(own.title) + own.icon.body}
    />
  )
}

export default UniIcon
