'use client'

// The strip a scroll bar leaves. Where bars are always visible (Windows, a Mac with a mouse), UI SDK
// locks the page under a dialog and keeps the bar's room free (`scrollbar-gutter: stable`), so that
// nothing jumps. But nothing can be painted in that room: beside the dimmed page a strip as wide as
// the bar stays bright. Here the room is the page's own instead, padding of `<html>`, and what covers
// the page covers it whole. What is fixed to the window would now stand in that room, and is held
// where it was. Where a bar takes no room (a phone, a trackpad) nothing is done.
//
//   useFullWindow() // in whatever dims the page
//
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { useLayoutEffect } from 'react'

/** On `<html>` while the room is its padding: the side the bar was on. */
const MARK = 'data-glass-gutter'
/** (`style` is asked too: UI SDK writes the bar's width there and takes it away as it lets go of the page, and in that moment the room is the bar's again.) */
const HELD = `html[${MARK}][style*='--scrollbar-width']`
const CSS_TEXT = `${HELD} [data-glass-held=right]{right:var(--glass-hold)!important}${HELD} [data-glass-held=left]{left:var(--glass-hold)!important}${HELD} :is([data-glass-held=share],[data-glass-held=wide]){margin-left:var(--glass-hold)!important}${HELD} [data-glass-held=wide]{width:var(--glass-hold-width)!important}${HELD}{scrollbar-gutter:auto!important}${HELD}[${MARK}=right]{padding-right:var(--glass-gutter)!important}${HELD}[${MARK}=left]{padding-left:var(--glass-gutter)!important}`

type Box = { el: HTMLElement; left: number; width: number }

const boxOf = (el: HTMLElement) => el.getBoundingClientRect()
const near = (a: number, b: number) => Math.abs(a - b) < 0.1

/** What stands in the window and not in the page. (Not the dialog and its dim: they are to fill it.) */
function pinned(): Box[] {
  const all: Box[] = []
  const still = getComputedStyle(document.body).position === 'static'
  for (const el of document.body.querySelectorAll<HTMLElement>('*')) {
    const { position } = getComputedStyle(el)
    if (position !== 'fixed' && !(position === 'absolute' && still && el.offsetParent === document.body)) continue
    if (el.dataset.slot?.endsWith('-backdrop') || el.closest('[aria-modal=true]') || el.querySelector('[aria-modal=true]')) continue
    const { left, width } = boxOf(el)
    if (width) all.push({ el, left, width })
  }
  return all
}

/** Changes an element with none of its own transitions. */
function quietly(el: HTMLElement, change: () => void) {
  const { transition } = el.style
  el.style.transition = 'none'
  change()
  void el.offsetWidth
  el.style.transition = transition
}

/**
 * Holds each where it was, by the first of two ways that does it, and gives back what lets go of them. (By a rule and
 * not by the element's own `style`, where a place written with `inset-inline-end` would not come back as it was.)
 */
function hold(boxes: Box[], side: 'left' | 'right', gutter: number) {
  const held: HTMLElement[] = []
  const stands = ({ el, left, width }: Box) => near(boxOf(el).left, left) && near(boxOf(el).width, width)
  const free = (el: HTMLElement) => {
    delete el.dataset.glassHeld
    for (const name of ['--glass-hold', '--glass-hold-width']) el.style.removeProperty(name)
  }
  for (const box of boxes) {
    // (Some do not move, and some are held with what they stand in.)
    if (stands(box)) continue
    const { el } = box
    const now = boxOf(el)
    const style = getComputedStyle(el)
    const px = (value: string) => parseFloat(value) || 0
    const ways = [
      // At that side, between both, or in the middle of them.
      [side, px(style[side]) + gutter, 0],
      // By a share of the window: `left: 50%`, `width: 100%`.
      [near(now.width, box.width) ? 'share' : 'wide', px(style.marginLeft) + box.left - now.left, px(style.width) + box.width - now.width],
    ] as const
    quietly(el, () => {
      for (const [way, at, width] of ways) {
        el.dataset.glassHeld = way
        el.style.setProperty('--glass-hold', `${at}px`)
        el.style.setProperty('--glass-hold-width', `${width}px`)
        if (stands(box)) return void held.push(el)
      }
      free(el)
    })
  }
  return () => held.forEach((el) => quietly(el, () => free(el)))
}

let users = 0
let stop: (() => void) | null = null

function watch() {
  const root = document.documentElement
  let letGo: (() => void) | null = null
  const look = () => {
    const locked = root.style.getPropertyValue('scrollbar-gutter') === 'stable' && root.style.getPropertyValue('--scrollbar-width') !== ''
    if (locked === !!letGo) return
    if (!locked) {
      letGo?.()
      letGo = null
      return
    }
    if (!document.getElementById('glass-gutter')) {
      const css = document.createElement('style')
      css.id = 'glass-gutter'
      css.textContent = CSS_TEXT
      document.head.append(css)
    }
    const gutter = parseFloat(root.style.getPropertyValue('--scrollbar-width'))
    const side = boxOf(root).left + scrollX > gutter / 2 ? 'left' : 'right'
    const { width } = boxOf(root)
    root.style.setProperty('--glass-gutter', `${gutter + (parseFloat(getComputedStyle(root)[side === 'left' ? 'paddingLeft' : 'paddingRight']) || 0)}px`)
    root.setAttribute(MARK, side)
    let undo = () => {}
    letGo = () => {
      undo()
      root.removeAttribute(MARK)
      root.style.removeProperty('--glass-gutter')
    }
    // (A page wider than a phone's screen looks to UI SDK as one with a bar. Only where the page gets wider there was one.)
    if (boxOf(root).width - width < gutter - 1) return letGo()
    root.removeAttribute(MARK)
    const boxes = pinned()
    root.setAttribute(MARK, side)
    undo = hold(boxes, side, gutter)
  }
  // (Heard in the same moment, before anything is drawn.)
  const style = new MutationObserver(look)
  style.observe(root, { attributes: true, attributeFilter: ['style'] })
  look()
  return () => {
    style.disconnect()
    letGo?.()
  }
}

/** The page under a dialog is dimmed to the last px, and nothing on it moves. */
export function useFullWindow() {
  useLayoutEffect(() => {
    if (!users++) stop = watch()
    return () => {
      if (--users) return
      stop?.()
      stop = null
    }
  }, [])
}
