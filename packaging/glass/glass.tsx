// The glass of the "Liquid glass" setting. The kit in ./kit draws it with WebGL2: the page behind
// is pictured, bent at the rim and lit. This file only says which parts of Folio are made of it.
// Built into public/glass.js by build.mjs and loaded only when the setting is on.
import { render } from 'preact'
import { getGlassEngine } from './kit/engine'
import { GlassLayer, type GlassLayerProps } from './kit/glass-layer'
import { tabBar } from './bar'
import { edgeOf, followPointer } from './edge'

/** As dense as the kit makes its glass over text, always: else on a dark page it changes half a second after the text has gone. */
const EVEN = { tint: 0.85, blur: 3 }
/** How far the colours part at the rim: the kit's own 0.12 is hardly seen. */
const FRINGE = { dispersion: 0.4 }
type Pane = { at: string; when?: () => boolean; props: GlassLayerProps }
const phone = matchMedia('(max-width:810px)')
/** Asked for less transparency or more contrast: the style's solid shapes stay. */
const solid = matchMedia('(prefers-reduced-transparency:reduce),(prefers-contrast:more)')
const PANES: Pane[] = [
  { at: '#nav', when: () => phone.matches, props: { ...EVEN, surface: 'hybrid', floating: true, swell: false, flash: 0.25, slack: { x: 40, y: 40, fixedWidth: true }, optics: { ...FRINGE, pointerLight: false } } },
  { at: 'body:not(.new)>header', when: () => !phone.matches, props: { surface: 'hybrid', darkSurface: 'frosted', floating: true, swell: false, optics: FRINGE } },
  { at: 'body:not(.new)>header>div', when: () => phone.matches, props: { ...EVEN, surface: 'hybrid', floating: true, swell: false, optics: FRINGE } },
]

const ICON = { fill: 'none', stroke: 'currentColor', 'stroke-width': '1.7', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }

/** Preact owns only the glass at the start of `host`, never the host's own children. */
const inside = (host: Element) => {
  const own: ChildNode[] = []
  const put = (node: ChildNode) => {
    if (!own.includes(node)) own.push(node)
    host.prepend(...own)
    return node
  }
  return {
    nodeType: 1, namespaceURI: 'http://www.w3.org/1999/xhtml', childNodes: own, ownerDocument: document,
    get firstChild() { return own[0] ?? null },
    insertBefore: put, appendChild: put, contains: (n: Node) => host.contains(n),
    removeChild(node: ChildNode) { own.splice(own.indexOf(node), 1); node.remove(); return node },
  } as unknown as Element
}

const live = new Map<Element, { root: Element; first: ChildNode | null; edge: HTMLElement }>()
let bar: ReturnType<typeof tabBar> = null
let lens: HTMLCanvasElement | null = null
let letGo: (() => void) | undefined

const drop = (host: Element) => {
  const pane = live.get(host)
  if (!pane) return
  live.delete(host)
  render(null, pane.root)
  pane.edge.remove()
  host.removeAttribute('data-glass-host')
  if (host.id === 'nav') {
    bar?.stop()
    lens?.remove()
    bar = lens = null
  }
}

/** Puts the glass where it belongs now. Called after every render: what stands already is left alone. */
function sync() {
  const on = document.documentElement.hasAttribute('data-glass') && !solid.matches && !!getGlassEngine()
  const wanted = new Map<Element, GlassLayerProps>()
  if (on) for (const { at, when, props } of PANES) {
    const host = document.querySelector(at)
    if (host && when?.() !== false && !host.hasAttribute('hidden') && host.childNodes.length) wanted.set(host, props)
  }
  // (A host whose content was written anew has lost its canvas: made again.)
  for (const [host, { first }] of live) if (!wanted.has(host) || !first || first.parentNode !== host) drop(host)
  for (const [host, props] of wanted) {
    if (live.has(host)) continue
    const root = inside(host)
    host.setAttribute('data-glass-host', '')
    render(<GlassLayer {...props} />, root)
    live.set(host, { root, first: host.querySelector(':scope>canvas'), edge: edgeOf(host) })
    if (host.id !== 'nav') continue
    lens = document.createElement('canvas')
    lens.className = 'navLens'
    lens.ariaHidden = 'true'
    host.append(lens)
    // The lens draws the icons by themselves, without the page's style: their looks go with them.
    for (const icon of host.querySelectorAll('svg.i'))
      for (const [name, value] of Object.entries(ICON)) icon.setAttribute(name, value)
    bar = tabBar(host as HTMLElement, document.getElementById('marker')!, lens)
  }
  bar?.select()
  if (!on) letGo?.()
}
// The kit looks at the page again on a scroll, and knows nothing of a page that changes by itself:
// another tab, a post that has just come. The glass then follows it frame by frame until the new
// content has moved into its place. (To the kit it is a scroll of a box that holds the glass.)
let until = 0
let following = 0
const look = () => {
  following = 0
  if (!live.size) return
  document.body.dispatchEvent(new Event('scroll'))
  if (performance.now() < until) following = requestAnimationFrame(look)
}
const follow = (ms: number) => {
  if (!live.size) return
  until = Math.max(until, performance.now() + ms)
  following ||= requestAnimationFrame(look)
}

const start = () => {
  const main = document.getElementById('main')
  if (main) {
    new MutationObserver(() => follow(700)).observe(main, { childList: true, subtree: true })
    new ResizeObserver(() => follow(150)).observe(main)
    main.addEventListener('load', () => follow(150), true)
  }
  addEventListener('pageshow', () => follow(150))
  phone.addEventListener('change', sync)
  solid.addEventListener('change', sync)
  Object.assign(window, { folioPanes: sync })
  letGo = followPointer(function* () { for (const { edge } of live.values()) yield edge })
  sync()
}
if (document.body) start()
else addEventListener('DOMContentLoaded', start)
