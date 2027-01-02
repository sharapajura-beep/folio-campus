// The light on the edge of the glass and the pull of its buttons towards the pointer.
// Both after liquid-glass-react by Max Rovensky (https://github.com/rdev/liquid-glass-react, MIT):
// the edge turns with the pointer, and what is near leans to it and stretches a little that way.

/** What leans: the round buttons of the bars and the big keys of the campus. Never text that is being read. */
const SOFT = '#inbox,#profile,.launchCreate .i,.launchers button'
const ZONE = 120 // px from the edge of a button at which it begins to feel the pointer
const PULL = 0.03 // of the way to the pointer
const STRETCH = 0.05
const calm = matchMedia('(prefers-reduced-motion:reduce)')

/** A thin ring laid on `host`; the looks are in the page's style (.glassEdge). */
export const edgeOf = (host: Element) => {
  const edge = document.createElement('span')
  edge.className = 'glassEdge'
  edge.ariaHidden = 'true'
  host.append(edge)
  return edge
}

type Lean = { x: number; y: number; w: number; h: number }
const REST: Lean = { x: 0, y: 0, w: 1, h: 1 }
const leaning = new Map<HTMLElement, { now: Lean; to: Lean }>()
let frame = 0
let at: PointerEvent | null = null

const wanted = (el: HTMLElement, now: Lean, e: PointerEvent): Lean => {
  const r = el.getBoundingClientRect()
  // (Measured as it stands now: its own lean is taken off, else it would chase itself.)
  const w = r.width / now.w, h = r.height / now.h
  const dx = e.clientX - (r.left + r.width / 2 - now.x), dy = e.clientY - (r.top + r.height / 2 - now.y)
  const far = Math.hypot(Math.max(0, Math.abs(dx) - w / 2), Math.max(0, Math.abs(dy) - h / 2))
  const all = Math.hypot(dx, dy)
  if (!w || far >= ZONE || !all) return REST
  const near = 1 - far / ZONE
  const much = Math.min(all / 100, 1) * STRETCH * near
  const ax = Math.abs(dx) / all, ay = Math.abs(dy) / all
  return { x: dx * PULL * near, y: dy * PULL * near, w: 1 + much * (ax - ay / 2), h: 1 + much * (ay - ax / 2) }
}

const step = () => {
  frame = 0
  if (at) for (const el of document.querySelectorAll<HTMLElement>(SOFT)) {
    const own = leaning.get(el)
    const to = wanted(el, own?.now ?? REST, at)
    if (own) own.to = to
    else if (to !== REST) leaning.set(el, { now: { ...REST }, to })
  }
  at = null
  for (const [el, { now, to }] of leaning) {
    let left = 0
    for (const k of ['x', 'y', 'w', 'h'] as const) {
      now[k] += (to[k] - now[k]) * 0.2
      left = Math.max(left, Math.abs(to[k] - now[k]) * (k === 'x' || k === 'y' ? 1 : 100))
    }
    if (!el.isConnected || (to === REST && left < 0.05)) {
      el.style.removeProperty('translate')
      el.style.removeProperty('scale')
      leaning.delete(el)
      continue
    }
    el.style.translate = `${now.x.toFixed(2)}px ${now.y.toFixed(2)}px`
    el.style.scale = `${now.w.toFixed(4)} ${now.h.toFixed(4)}`
    if (left >= 0.05) frame ||= requestAnimationFrame(step)
  }
}
const run = () => (frame ||= requestAnimationFrame(step))
const letGo = () => {
  at = null
  for (const own of leaning.values()) own.to = REST
  if (leaning.size) run()
}

/** `edges`: the rings that stand now. */
export const followPointer = (edges: () => Iterable<HTMLElement>) => {
  const turn = (e: PointerEvent) => {
    for (const edge of edges()) {
      const r = edge.getBoundingClientRect()
      if (!r.width || !r.height) continue
      const x = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / r.width))
      const y = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / r.height))
      edge.style.setProperty('--turn', `${Math.round(135 + x * 90)}deg`)
      edge.style.setProperty('--slide', `${Math.round(y * 22)}%`)
    }
  }
  addEventListener('pointermove', (e) => {
    if (calm.matches) return
    turn(e)
    // A finger covers what it touches: only a mouse or a pen pulls.
    if (e.pointerType === 'touch' || !document.documentElement.hasAttribute('data-glass')) return
    at = e
    run()
  }, { passive: true })
  document.documentElement.addEventListener('pointerleave', letGo)
  addEventListener('blur', letGo)
  return letGo
}
