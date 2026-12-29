'use client'

// The button under a list that has more: it waits for what it asked for, and once there is no more it goes and
// hands the focus to the first of what it brought. GlassCommentThread and GlassActivityFeed have it.
//
//   {onLoadMore && <GlassLoadMore list={root} row="[data-glass-comment]" onLoadMore={onLoadMore}>More comments</GlassLoadMore>}
//
// It is a GlassSoftButton, with no glass of its own: the list may lie on a panel.
// COPY VERBATIM. MIT, see LICENSE.

import { useLayoutEffect, useRef, useState, type RefObject } from 'react'

import { GlassSoftButton } from './glass-soft-button'
import { AT_WORK, SpinnerOver } from './glass-spinner'

export type GlassLoadMoreProps = {
  children: string
  /** What the list is in, and the selector of one row: a row can have the focus (`tabIndex={-1}`). */
  list: RefObject<HTMLElement | null>
  row: string
  /** Runs when it is pressed. Return a Promise and it waits. */
  onLoadMore: () => unknown
}

export function GlassLoadMore({ children, list, row, onLoadMore }: GlassLoadMoreProps) {
  const button = useRef<HTMLButtonElement>(null)
  const had = useRef(0)
  const [busy, setBusy] = useState(false)
  useLayoutEffect(() => {
    const el = button.current
    return () => {
      if (!el || el !== document.activeElement) return
      // (In development React's StrictMode does this once to what stays.)
      queueMicrotask(() => {
        const rows = list.current?.querySelectorAll<HTMLElement>(row)
        if (!el.isConnected) (rows?.[had.current] ?? rows?.[rows.length - 1])?.focus()
      })
    }
  }, [list, row])
  const load = async () => {
    if (busy) return
    had.current = list.current?.querySelectorAll(row).length ?? 0
    const answer = onLoadMore()
    if (typeof (answer as PromiseLike<unknown> | undefined)?.then !== 'function') return
    setBusy(true)
    // (It failed: it can be pressed again. What to say of it is yours.)
    await Promise.resolve(answer).catch(() => {})
    setBusy(false)
  }
  return (
    <GlassSoftButton ref={button} className={`self-center ${AT_WORK}`} aria-busy={busy || undefined} onClick={() => void load()}>
      <SpinnerOver>{children}</SpinnerOver>
    </GlassSoftButton>
  )
}

export default GlassLoadMore
