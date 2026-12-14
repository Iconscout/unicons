// Framework-free helpers. No dependencies.

/** Escapes text for an SVG attribute value or element content. */
export const escape = (value) =>
  String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

export const VIEW_BOX = '0 0 24 24'

/** The <title> markup for an accessible name, or '' without one. */
export const titleMarkup = (title) => (title ? `<title>${escape(title)}</title>` : '')

/**
 * Attributes shared by toSvgString, React and Vue. `color` sets both `fill`
 * and the `color` property, so stroke-based icons (whose stroke is
 * `currentColor`) follow it too.
 */
export const svgAttributes = ({ size = 24, color = 'currentColor', title } = {}) => ({
  xmlns: 'http://www.w3.org/2000/svg',
  width: size,
  height: size,
  viewBox: VIEW_BOX,
  fill: color,
  ...(color !== 'currentColor' && { color }),
  ...(title ? { role: 'img' } : { 'aria-hidden': 'true' }),
})

/** The icon as an SVG string, ready for innerHTML or a file. */
export function toSvgString(icon, options = {}) {
  const attrs = { ...svgAttributes(options), ...(options.class && { class: options.class }) }
  const attrString = Object.entries(attrs)
    .map(([name, value]) => `${name}="${escape(value)}"`)
    .join(' ')
  return `<svg ${attrString}>${titleMarkup(options.title)}${icon.body}</svg>`
}

/** The icon as a `data:` URL, for CSS backgrounds or <img src>. */
export function toDataUrl(icon, options = {}) {
  return `data:image/svg+xml,${encodeURIComponent(toSvgString(icon, options))}`
}
