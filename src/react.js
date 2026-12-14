// <UniIcon icon={uilStar} size={24} color="currentColor" title="Favourite" />
// Written without JSX, so it needs no build step and works with React 16.8+.
import { createElement, forwardRef } from 'react'
import { svgAttributes, titleMarkup } from './core.js'

export const UniIcon = forwardRef(function UniIcon(
  { icon, size, color, title, ...props },
  ref,
) {
  return createElement('svg', {
    ...svgAttributes({ size, color, title }),
    ...props,
    ref,
    dangerouslySetInnerHTML: { __html: titleMarkup(title) + icon.body },
  })
})
