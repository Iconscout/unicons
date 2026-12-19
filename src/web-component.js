// <uni-icon> custom element, for plain HTML, Angular, Lit or any framework.
//
//   import { defineUniIcon, registerIcons } from '@iconscout/unicons/web-component'
//   import { uilStar } from '@iconscout/unicons'
//   registerIcons({ uilStar })
//   defineUniIcon()
//   <uni-icon name="uilStar" size="32" color="#2479ff" title="Favourite"></uni-icon>
//
// Or skip the registry and set the property: `el.icon = uilStar`.
// Defining the element is explicit (no import side effect), so bundlers can still drop
// what isn't used, and the module is safe to import during server rendering.
import { svgAttributes, titleMarkup, escape } from './core.js'

const registry = new Map()

/** Makes icons available to `<uni-icon name="...">` by their export name. */
export function registerIcons(icons) {
  for (const [name, icon] of Object.entries(icons)) registry.set(name, icon)
}

const ATTRIBUTES = ['name', 'size', 'color', 'title']

const createElementClass = () =>
  class UniIconElement extends HTMLElement {
    static observedAttributes = ATTRIBUTES

    #icon = null

    get icon() {
      return this.#icon ?? registry.get(this.getAttribute('name')) ?? null
    }

    set icon(value) {
      this.#icon = value
      this.render()
    }

    connectedCallback() {
      this.render()
    }

    attributeChangedCallback() {
      if (this.isConnected) this.render()
    }

    render() {
      const icon = this.icon
      if (!icon) {
        this.replaceChildren()
        return
      }
      const attrs = svgAttributes({
        size: this.getAttribute('size') ?? undefined,
        color: this.getAttribute('color') ?? undefined,
        title: this.getAttribute('title') ?? undefined,
      })
      const attrString = Object.entries(attrs)
        .map(([key, value]) => `${key}="${escape(value)}"`)
        .join(' ')
      this.innerHTML = `<svg ${attrString}>${titleMarkup(this.getAttribute('title'))}${icon.body}</svg>`
    }
  }

/**
 * Registers the element. Call it once in the browser; it does nothing on the server or
 * when the tag is already defined.
 */
export function defineUniIcon(tagName = 'uni-icon') {
  if (typeof customElements === 'undefined' || customElements.get(tagName)) return
  customElements.define(tagName, createElementClass())
}
