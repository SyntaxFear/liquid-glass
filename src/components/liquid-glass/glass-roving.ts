'use client'

// One tab stop for a row of controls: Tab reaches the row once, the arrow keys (turned round where
// the text runs right to left), Home and End move along it, and it is entered again where it was
// left. Used by GlassAvatarGroup and GlassChipGroup, whose items are your own elements in any order
// and may come and go; a toolbar of buttons is UI SDK's Toolbar (glass-button-group.tsx).
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { useLayoutEffect, type RefObject } from 'react'

/** The controls of `row` that match `stops` share one tab stop. If the one with the focus is taken away, the one in its place has it. */
export function useRoving(row: RefObject<HTMLElement | null>, stops: string) {
  useLayoutEffect(() => {
    const el = row.current
    if (!el) return
    const list = () => [...el.querySelectorAll<HTMLElement>(stops)]
    let current: HTMLElement | undefined
    let at = 0
    let held = false
    let left = 0

    const settle = () => {
      const items = list()
      if (!current || !items.includes(current)) {
        const gone = !!current && !current.isConnected
        current = items[Math.min(at, items.length - 1)]
        if (gone && held && document.activeElement === document.body) current?.focus()
      }
      at = current ? items.indexOf(current) : 0
      for (const item of items) item.tabIndex = item === current ? 0 : -1
    }
    settle()
    const watch = new MutationObserver(settle)
    watch.observe(el, { subtree: true, childList: true, attributeFilter: ['disabled'] })

    const onFocusIn = (event: FocusEvent) => {
      clearTimeout(left)
      held = true
      const item = list().find((one) => one === event.target)
      if (!item || item === current) return
      current = item
      settle()
    }
    // (An element taken away while it has the focus may say it lost it first: the row lets go a task later.)
    const onFocusOut = () => {
      left = window.setTimeout(() => (held = false))
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return
      const items = list()
      const from = items.indexOf(event.target as HTMLElement)
      if (from < 0) return
      const forward = getComputedStyle(el).direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
      const step = event.key === forward ? 1 : event.key === 'ArrowLeft' || event.key === 'ArrowRight' ? -1 : 0
      const to = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : step ? (from + step + items.length) % items.length : -1
      if (to < 0) return
      event.preventDefault()
      items[to].focus()
    }
    el.addEventListener('focusin', onFocusIn)
    el.addEventListener('focusout', onFocusOut)
    el.addEventListener('keydown', onKeyDown)
    return () => {
      clearTimeout(left)
      watch.disconnect()
      el.removeEventListener('focusin', onFocusIn)
      el.removeEventListener('focusout', onFocusOut)
      el.removeEventListener('keydown', onKeyDown)
    }
  }, [row, stops])
}
