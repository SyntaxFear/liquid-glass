'use client'

// GlassScrollBar: the kit's scroll bar for a box that scrolls by itself. GlassScrollArea has the
// same one; this is for a box that cannot be one: a list a component owns, a text field, a page in
// a frame. It is written right after the box, whose own bar is put out of sight.
//
//   <div className={`max-h-72 overflow-y-auto ${NO_BARS}`}>…</div>
//   <GlassScrollBar />
//
// The browser goes on scrolling (wheel, finger, keys): the bar only shows where the box is, and can
// be taken hold of. It lies over the box and takes no room from it, whatever the system does with
// its own bars. It is there while the pointer is on the box and while the box scrolls, and there is
// none where everything fits: as GlassScrollArea's. In what opens over the page (a menu, a list) it is
// also there for a moment once that is open, as on a Mac: a row may end just where the box does, and
// nothing else would say that there is more. It finds the box by itself: the element before it, or the
// one you hand over as `of`.

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type Ref, type RefObject } from 'react'

/** For the box: the browser's own bars out of sight. */
export const NO_BARS = '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden'

/**
 * Whether the words in a box have less room than they need (`cut`): only then is it to be a box that scrolls, since one
 * cuts what stands out over its edge, as the focus ring of a link does. `least`: a box that gives way to what
 * is beside it, down to so much of its words (px). `given` is the `ref` somebody else has for the same box.
 */
export function useCut(given?: Ref<HTMLElement>, least?: number) {
  const box = useRef<HTMLElement | null>(null)
  const [cut, setCut] = useState(false)
  const measure = useCallback(() => {
    const el = box.current
    if (!el) return
    if (least !== undefined) {
      el.style.minHeight = '0px'
      // (A px less than the words are: their height is rounded.)
      el.style.minHeight = `${Math.min(least, el.scrollHeight - 1)}px`
    }
    setCut(el.scrollHeight > el.clientHeight + 1)
  }, [least])
  // (Other words, another height.)
  useLayoutEffect(measure)
  const ref = useCallback(
    (el: HTMLElement | null) => {
      box.current = el
      const theirs = typeof given === 'function' ? given(el) : given && void (given.current = el)
      const size = new ResizeObserver(measure)
      if (el) size.observe(el)
      return () => {
        size.disconnect()
        box.current = null
        if (typeof theirs === 'function') theirs()
        else if (typeof given === 'function') given(null)
        else if (given) given.current = null
      }
    },
    [given, measure],
  )
  return { ref, cut, box }
}

const STOPS = 'a[href],button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),summary,[tabindex]:not([tabindex="-1"]),[contenteditable]'
/**
 * The `tabIndex` of a box of words in a pane: once they scroll (`cut`) and nothing in them can be reached, the box is a stop
 * of its own. A browser would stop there by itself, but the pane keeps Tab to itself and passes over it.
 * `still`: in a Drawer, which scrolls what gets the focus into sight and would take the box itself for a field.
 */
export function useWordsStop(box: RefObject<HTMLElement | null>, cut: boolean, still = false) {
  const [stop, setStop] = useState(false)
  useEffect(() => {
    // (Not before the pane has given the focus away: that stays as it was. Nor is a box that has the focus turned off.)
    const el = box.current
    if (!el) return
    let later = 0
    const look = () => {
      clearTimeout(later)
      later = window.setTimeout(() => setStop((was) => ((cut || el.scrollHeight > el.clientHeight + 1) && !el.querySelector(STOPS)) || (was && el === document.activeElement)), 50)
    }
    look()
    // (What is in it may come, or be turned off, by itself: a part of yours that fetches its own words.)
    const changed = new MutationObserver(look)
    changed.observe(el, { childList: true, subtree: true, characterData: true, attributeFilter: ['disabled'] })
    return () => {
      clearTimeout(later)
      changed.disconnect()
    }
  })
  useEffect(() => {
    const el = box.current
    if (!still || !el) return
    const hold = (event: Event) => void (event.target === el && event.stopPropagation())
    // (A mouse pulls a Drawer by all that is no control, and to it a stop is one: for the press it is none.)
    const pulled = () => {
      if (el.tabIndex !== 0) return
      el.tabIndex = -1
      setTimeout(() => el.hasAttribute('tabindex') && (el.tabIndex = 0))
    }
    el.addEventListener('focusin', hold)
    el.addEventListener('pointerdown', pulled)
    return () => {
      el.removeEventListener('focusin', hold)
      el.removeEventListener('pointerdown', pulled)
    }
  }, [box, still])
  return stop ? 0 : undefined
}

/** What is seen of a thumb, here and in GlassScrollArea: drawn at the outer side of the 14 px that can be held. */
// (A mark that is looked for and not a fill: under 50% it has no 3:1 on the glass.)
export const SCROLL_THUMB = {
  look: "before:absolute before:rounded-full before:bg-current/50 before:shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.4)] before:transition-[width,height,background-color] before:content-[''] group-hover/bar:before:bg-current/65 group-data-dragging/bar:before:bg-current/65 dark:before:shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.2)] before:duration-[250ms] before:ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:before:transition-none",
  y: 'before:inset-y-0 before:end-[3px] before:w-[5px] group-hover/bar:before:w-2 group-data-dragging/bar:before:w-2',
  x: 'before:inset-x-0 before:bottom-[3px] before:h-[5px] group-hover/bar:before:h-2 group-data-dragging/bar:before:h-2',
}

/** How wide the bar is, how far its thumb stays from the box's ends, and the least a thumb is long (px). */
const BAR = { wide: 14, inset: 4, least: 28 }
/** So little past the box is a width or a height that was rounded, and nothing to scroll to (px). */
const ROUNDED = 2
/** What rises into its place reaches past the box for a moment: there is a bar once it has reached as far past it for so long (ms). */
const STILL = 200
/** And through so many frames: a slow machine draws two in that time, and what rises has not moved yet. */
const FRAMES = 6
/** How long it stays when nothing scrolls any more and the pointer has gone (ms): UI SDK's own time for GlassScrollArea. */
const STAYS = 600
/** And how long it shows itself in a menu or a list that has just opened (ms): as long as a glance takes. */
const SAYS = 1200
const OPENS = '[data-glass-popup],[popover]'

export type GlassScrollBarProps = {
  /** The way it scrolls: `y` or `x`. A box that scrolls both ways has two bars. */
  axis?: 'y' | 'x'
  /** The box, where it is not the element right before the bar. */
  of?: RefObject<HTMLElement | null>
  className?: string
}

export function GlassScrollBar({ axis = 'y', of, className = '' }: GlassScrollBarProps) {
  const bar = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = bar.current!
    const thumb = el.firstElementChild as HTMLElement
    let before = el.previousElementSibling
    // (Not another bar, nor the unseen field UI SDK puts after a list for the form.)
    while (before?.matches('[data-glass-scroll-bar],[aria-hidden=true]:is(input,textarea,select)')) before = before.previousElementSibling
    const box = of?.current ?? (before as HTMLElement | null)
    if (!box) return
    const upright = axis === 'y'
    const life = new AbortController()
    let frame = 0
    let past = 0
    let since = 0
    let frames = 0
    // Until when it shows itself because what it is in has opened: as long, it looks on every frame, and goes the moment nothing is past the box.
    let says = 0
    // There is more to scroll, and it has come to rest; the pointer is on the box; the box scrolls, or did a moment ago.
    let ready = false
    let over = false
    let lately = false
    let timer = 0
    let held: { pointer: number; from: number; at: number } | null = null
    // What the thumb has to travel, and what the box has.
    let way = 0
    let far = 0

    const show = () => el.toggleAttribute('data-visible', ready && (over || lately || held !== null))
    const leave = (after = STAYS) => {
      clearTimeout(timer)
      timer = window.setTimeout(() => {
        lately = false
        show()
      }, after)
    }
    const place = () => {
      const style = getComputedStyle(box)
      const scrolls = /auto|scroll/.test(upright ? style.overflowY : style.overflowX)
      far = !scrolls ? 0 : upright ? box.scrollHeight - box.clientHeight : box.scrollWidth - box.clientWidth
      if (far <= ROUNDED) {
        // (Or it would keep its old length, and be something to scroll to in a box around this one.)
        el.style[upright ? 'height' : 'width'] = thumb.style[upright ? 'height' : 'width'] = '0px'
        thumb.style.translate = 'none'
        return
      }
      const rtl = style.direction === 'rtl'
      const seen = upright ? box.clientHeight : box.clientWidth
      // In a round corner the thumb begins where the corner has left it room.
      const corner = Math.min(parseFloat(style.borderEndEndRadius) || 0, seen / 2)
      const inset = Math.max(BAR.inset, corner > 3 ? corner - Math.sqrt(corner ** 2 - (corner - 3) ** 2) : 0)
      // (Both are measured where they are seen, so it does not matter what either is placed by; a popup on its way in is scaled.)
      const at = box.getBoundingClientRect()
      const own = el.getBoundingClientRect()
      const k = at.width / box.offsetWidth || 1
      const x = upright && !rtl ? at.right - box.clientLeft * k - BAR.wide * k : at.left + box.clientLeft * k
      const y = upright ? at.top + box.clientTop * k : at.bottom - box.clientTop * k - BAR.wide * k
      el.style.left = `${(parseFloat(el.style.left) || 0) + (x - own.left) / k}px`
      el.style.top = `${(parseFloat(el.style.top) || 0) + (y - own.top) / k}px`
      el.style[upright ? 'height' : 'width'] = `${seen}px`
      const room = seen - 2 * inset
      const long = Math.min(room, Math.max(BAR.least, (room * seen) / (seen + far)))
      way = room - long
      thumb.style[upright ? 'height' : 'width'] = `${long}px`
      const share = Math.min(1, Math.max(0, Math.abs(upright ? box.scrollTop : box.scrollLeft) / far))
      const to = inset + way * (upright || !rtl ? share : 1 - share)
      thumb.style.translate = upright ? `0 ${to}px` : `${to}px 0`
    }
    // (raf-ok: it only reads and moves its own thumb, no glass, for as long as something is on its way in.)
    const look = (now: number) => {
      frame = 0
      // (Not while a popup's glass or its rows are on their way in. One that is only frosted is there at once.)
      const popup = box.closest('[data-glass-popup]')
      if (popup?.matches(':not([data-glass-off],[data-glass-arrived])')) {
        // (Closed, it may stay in the page: its size tells when it opens again.)
        if (popup.hasAttribute('data-open')) return wake()
        ready = false
        return show()
      }
      place()
      if (far <= ROUNDED) ready = false
      else if (!ready) {
        if (Math.abs(far - past) > 0.5) [past, since, frames] = [far, now, 0]
        ready = ++frames > FRAMES && now - since >= STILL
        if (!ready) frame = requestAnimationFrame(look)
        else if (box.closest(OPENS)) {
          lately = true
          leave(SAYS)
          says = now + SAYS
        }
      }
      show()
      if (now < says) wake()
    }
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(look)
    }

    // The size of the box, of what is around it (it may be moved by it), and of what is in it.
    const size = new ResizeObserver(wake)
    const watch = () => {
      size.disconnect()
      size.observe(box)
      if (el.parentElement) size.observe(el.parentElement)
      // (Enough for a page or a tree whose parts fold; a long list has rows of a fixed size.)
      for (const part of [...box.children].slice(0, 40)) size.observe(part)
      wake()
    }
    const content = new MutationObserver((all) => (all.some((one) => one.target === box) ? watch() : wake()))
    content.observe(box, { childList: true, subtree: true, characterData: true })
    watch()
    const { signal } = life
    const passive = { passive: true, signal }
    // (At once and not a frame later: the thumb goes with what scrolls.)
    const onScroll = () => {
      lately = true
      leave()
      if (!ready) return wake()
      place()
      show()
    }
    box.addEventListener('scroll', onScroll, passive)
    for (const part of [box, el]) {
      part.addEventListener('pointerenter', (event) => {
        if (event.pointerType !== 'mouse') return
        over = true
        wake()
      }, passive)
      part.addEventListener('pointerleave', () => {
        over = false
        lately = true
        leave()
      }, passive)
    }
    // What is typed in a text field changes no element.
    box.addEventListener('input', wake, passive)

    // ── Taking hold of it ──
    const along = (event: PointerEvent) => {
      const own = el.getBoundingClientRect()
      return upright ? ((event.clientY - own.top) * el.offsetHeight) / own.height : ((event.clientX - own.left) * el.offsetWidth) / own.width
    }
    const go = (px: number) => {
      box[upright ? 'scrollTop' : 'scrollLeft'] = px
    }
    const down = (event: PointerEvent) => {
      if (event.button !== 0) return
      // The focus stays where it was, and what is under the bar hears nothing: no press on glass, no drag of a sheet.
      event.preventDefault()
      event.stopPropagation()
      place()
      if (!thumb.contains(event.target as Node)) {
        // Beside the thumb: its middle comes to the pointer.
        const own = thumb.getBoundingClientRect()
        const middle = upright ? own.top + own.height / 2 - event.clientY : own.left + own.width / 2 - event.clientX
        go((upright ? box.scrollTop : box.scrollLeft) - (middle * far) / (way || 1))
      }
      el.setPointerCapture(event.pointerId)
      el.setAttribute('data-dragging', '')
      held = { pointer: event.pointerId, from: along(event), at: upright ? box.scrollTop : box.scrollLeft }
    }
    const move = (event: PointerEvent) => {
      if (held?.pointer !== event.pointerId) return
      event.stopPropagation()
      go(held.at + ((along(event) - held.from) * far) / (way || 1))
    }
    const up = (event: PointerEvent) => {
      if (held?.pointer !== event.pointerId) return
      held = null
      el.removeAttribute('data-dragging')
      lately = true
      leave()
    }
    const quiet = (event: Event) => {
      event.preventDefault()
      event.stopPropagation()
    }
    el.addEventListener('pointerdown', down, { signal })
    el.addEventListener('pointermove', move, { signal })
    el.addEventListener('lostpointercapture', up, { signal })
    el.addEventListener('mousedown', quiet, { signal })
    el.addEventListener('click', quiet, { signal })
    // (The wheel over the bar is the box's too.)
    el.addEventListener('wheel', (event) => box.scrollBy({ top: event.deltaY, left: event.deltaX }), passive)
    return () => {
      life.abort()
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      size.disconnect()
      content.disconnect()
    }
  }, [axis, of])

  return (
    <div
      ref={bar}
      aria-hidden
      data-glass-skip=""
      data-glass-scroll-bar=""
      className={`group/bar pointer-events-none absolute top-0 left-0 z-2 m-0! opacity-0 transition-opacity duration-150 select-none data-visible:pointer-events-auto data-visible:opacity-100 pointer-coarse:pointer-events-none! ${axis === 'y' ? 'w-3.5' : 'h-3.5'} ${className}`}
    >
      {/* (From the left, whichever way the page runs: so its place is counted.) */}
      <div className={`absolute top-0 left-0 ${SCROLL_THUMB.look} ${axis === 'y' ? `w-full ${SCROLL_THUMB.y}` : `h-full ${SCROLL_THUMB.x}`}`} />
    </div>
  )
}

export default GlassScrollBar
