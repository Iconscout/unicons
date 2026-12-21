// <uni-icon> custom element, for plain HTML, Angular, Lit or any framework.
//
//   import { defineUniIcon, registerIcons } from '@iconscout/unicons/web-component'
//   import { uilStar } from '@iconscout/unicons'
//   registerIcons({ uilStar })
//   defineUniIcon()
//   <uni-icon name="uilStar" size="32" color="#2479ff" label="Favourite"></uni-icon>
//
// Or skip the registry and set the property: `el.icon = uilStar`.
// Defining the element is explicit (no import side effect), so bundlers can still drop
// what isn't used, and the module is safe to import during server rendering.
//
// ES2018 on purpose, like the other entries: the `web-component/` folder entry exists
// for webpack 4 (Nuxt 2, Vue CLI 4), whose parser has no class fields, private fields
// or `??`, and those apps don't transpile node_modules.
import { toSvgString } from './core.js'

const registry = new Map()
// Connected elements, so icons registered later (a code-split route) still show up.
const connected = new Set()

/** Makes icons available to `<uni-icon name="...">` by their export name. */
export function registerIcons(icons) {
  const names = Object.keys(icons)
  for (const name of names) registry.set(name, icons[name])
  connected.forEach((el) => {
    if (!el._icon && names.includes(el.getAttribute('name'))) el.render()
  })
}

// `label`, not `title`: `title` is a global attribute, so it would stay on the host and
// give a second tooltip and accessible name next to the SVG's <title>.
const ATTRIBUTES = ['name', 'size', 'color', 'label']

const createElementClass = () =>
  class UniIconElement extends HTMLElement {
    static get observedAttributes() {
      return ATTRIBUTES
    }

    get icon() {
      return this._icon || registry.get(this.getAttribute('name')) || null
    }

    set icon(value) {
      this._icon = value
      if (this.isConnected) this.render()
    }

    connectedCallback() {
      // `el.icon = ...` set before defineUniIcon() ran is an own property that hides
      // the accessors; move it onto the setter so later changes still render.
      if (Object.prototype.hasOwnProperty.call(this, 'icon')) {
        const value = this.icon
        delete this.icon
        this._icon = value
      }
      connected.add(this)
      this.render()
    }

    disconnectedCallback() {
      connected.delete(this)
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
      this.innerHTML = toSvgString(icon, {
        size: this.getAttribute('size') || undefined,
        color: this.getAttribute('color') || undefined,
        title: this.getAttribute('label') || undefined,
      })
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
