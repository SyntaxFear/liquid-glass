'use client'

// The board of a picker that shows many small pictures: a search, the pictures in rows of eight under their
// headings, the one that is pointed at with its name, and the kinds, which follow the scroll.
//
//   <GlassPickerBoard groups={groups} find={find} onPick={take} keyOf={…} nameOf={…} draw={…} labels={labels} />
//
// GlassEmojiPicker and GlassIconPicker are this board in a pane. Only the rows in sight are on the page. The
// focus stays in the search field, and the arrow keys move through the pictures from there. It draws no glass of its
// own: it stands on a pane (`PANE`). Needs @ui-sdk/core and @ui-sdk/react.
// COPY VERBATIM. MIT, see LICENSE.

import { isComposing } from '@ui-sdk/core'
import { memo, useCallback, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'

import { GlassEmptyState } from './glass-empty-state'
import { glide } from './glass-listbox'
import { FIELD_BOX, FIELD_TEXT, Glyph, GROUP_LABEL, QUIET_ON_GLASS } from './glass-parts'
import { useRoving } from './glass-roving'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'
import { useSideFade } from './glass-side-fade'
import { GlassSoftButton } from './glass-soft-button'

/** The pictures of one kind. `icon` stands for it in the row of kinds. */
export type GlassPickerGroup<T> = { id: string; label: string; icon: ReactNode; list: T[] }

export type GlassPickerBoardProps<T> = {
  /** The kinds, none of them empty. The same array for as long as nothing in it changes. */
  groups: GlassPickerGroup<T>[]
  /** What a few words find, the best first. The same function for as long as it finds the same. */
  find: (query: string) => T[]
  onPick: (one: T) => void
  keyOf: (one: T) => string
  nameOf: (one: T) => string
  /** The picture. The same function for as long as it draws the same. */
  draw: (one: T) => ReactNode
  /** The font of the pictures, where they are letters of one. */
  font?: string
  /** The key of the one that is chosen, where one is. It is marked, and in sight at first. */
  chosen?: string | null
  labels: { search: string; kinds: string; hint: string; empty: string; open: string; found: (count: number) => string }
  /** A button beside the search. */
  beside?: ReactNode
  /** What stands in the place of the search for a while. */
  instead?: ReactNode
  /** Runs as something else is searched. */
  onSearch?: () => void
}

const plain = (text: string) => text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
/** The words of a text as they are compared. */
export const wordsOf = (text: string) => plain(text).split(/[^\p{L}\p{N}+#*]+/u).filter(Boolean)

/** How well words are asked for by what is typed: every word of it has to begin one of `words`, whose first `names` are the name itself. The least is the best, `Infinity` is not at all. */
export function rankOf(asked: string[], words: string[], names: number) {
  let rank = 0
  for (const word of asked) {
    let best = Infinity
    words.forEach((own, i) => {
      if (own.startsWith(word)) best = Math.min(best, (own === word ? 0 : 2) + (i >= names ? 1 : i ? 0.5 : 0))
    })
    rank += best
  }
  return rank + names / 50
}

const ACROSS = 8
const CELL = 36
const HEAD = 32
/** Seven rows, before it is known how tall it is. Fewer pictures than fill them make a lower board, of three rows at least. */
const TALL = 7 * CELL
/** Rows over and under the ones in sight, so that a quick turn of the wheel meets no gap. */
const SPARE = 4

type Row<T> = { top: number; tall: number; head?: string; list: T[] }

/** Where every row stands. (Not one of them needs to be on the page for that: they have two heights.) */
function rowsOf<T>(sections: { id: string | null; list: T[] }[], across: number) {
  const rows: Row<T>[] = []
  const starts: { id: string; top: number }[] = []
  let top = 0
  for (const { id, list } of sections) {
    if (id) {
      starts.push({ id, top })
      rows.push({ top, tall: HEAD, head: id, list: [] })
      top += HEAD
    }
    for (let i = 0; i < list.length; i += across) {
      rows.push({ top, tall: CELL, list: list.slice(i, i + across) })
      top += CELL
    }
  }
  return { rows, starts, tall: top }
}

/** The one that is pointed at, by the pointer, the keys, or as the best thing found. */
type Active = { row: number; at: number; by: 'pointer' | 'key' | 'search' }

type LineProps<T> = Pick<GlassPickerBoardProps<T>, 'keyOf' | 'nameOf' | 'draw' | 'font' | 'chosen'> & { id: string; index: number; row: Row<T>; at: number; title?: string }
function LineOf<T>({ id, index, row, at, title, keyOf, nameOf, draw, font, chosen }: LineProps<T>) {
  return (
    <div role="row" aria-rowindex={index + 1} className="absolute inset-x-0 flex" style={{ top: row.top, height: row.tall, fontFamily: row.head ? undefined : font }}>
      {title !== undefined ? (
        <div role="rowheader" aria-colspan={ACROSS} className={`${GROUP_LABEL} px-1.5!`}>
          {title}
        </div>
      ) : (
        row.list.map((one, i) => (
          <div
            key={keyOf(one)}
            role="gridcell"
            id={`${id}-${index}-${i}`}
            aria-label={nameOf(one)}
            aria-selected={i === at}
            aria-current={keyOf(one) === chosen || undefined}
            data-glass-highlight={i === at ? '' : undefined}
            data-glass-pick=""
            data-cell={`${index} ${i}`}
            className={`grid size-9 cursor-pointer place-items-center rounded-[14px] select-none ${keyOf(one) === chosen ? 'bg-current/15' : 'aria-selected:bg-current/10'} [&>span]:transition-[scale] [&>span]:duration-150 motion-safe:active:[&>span]:scale-[0.97] motion-safe:aria-selected:not-active:[&>span]:scale-115`}
          >
            <span aria-hidden>{draw(one)}</span>
          </div>
        ))
      )}
    </div>
  )
}
const Line = memo(LineOf) as typeof LineOf

/** The turn each part of the pane arrives in: the ones next to the button first, whichever side of it the pane is on. */
const TURN = ['[--glass-i:0] in-data-[side=top]:[--glass-i:2]', '[--glass-i:1]', '[--glass-i:2] in-data-[side=top]:[--glass-i:0]']

export function GlassPickerBoard<T>({ groups, find, onPick, keyOf, nameOf, draw, font, chosen, labels, beside, instead, onSearch }: GlassPickerBoardProps<T>) {
  const id = useId()
  const grid = useRef<HTMLDivElement>(null)
  const tabs = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState<Active | null>(null)
  // The first row in sight, and the kind it belongs to.
  const [at, setAt] = useState({ row: 0, kind: groups[0]?.id ?? '' })
  const [view, setView] = useState(TALL)
  // (In a narrow place fewer stand in a row, or the last of each would be out of sight.)
  const [across, setAcross] = useState(ACROSS)
  useRoving(tabs, 'button')

  const searching = query.trim() !== ''
  // (One kind alone needs no heading and no row of kinds.)
  const kinds = groups.length > 1
  const everything = useMemo(() => rowsOf(groups.map(({ id, list }) => ({ id: kinds ? id : null, list })), across), [groups, kinds, across])
  const { rows, starts, tall } = useMemo(() => (searching ? rowsOf([{ id: null, list: find(query) }], across) : everything), [everything, find, query, searching])
  const count = searching ? rows.reduce((sum, row) => sum + row.list.length, 0) : 0

  const look = useCallback(() => {
    const el = grid.current
    if (!el) return
    let row = 0
    while (row < rows.length - 1 && rows[row + 1].top <= el.scrollTop) row++
    let kind = starts[0]?.id ?? ''
    // (The kind of what is just under the top: a press on a tab stands exactly on the line between two. At the very end it is the last.)
    for (const start of starts) if (start.top <= el.scrollTop + 1) kind = start.id
    if (starts.length && el.scrollTop > 0 && el.scrollTop + el.clientHeight >= el.scrollHeight - 1) kind = starts[starts.length - 1].id
    setAt((was) => (was.row === row && was.kind === kind ? was : { row, kind }))
  }, [rows, starts])
  useLayoutEffect(() => {
    const el = grid.current
    if (!el) return
    const fit = () => {
      if (el.clientWidth) setAcross(Math.max(1, Math.min(ACROSS, Math.floor(el.clientWidth / CELL)), Math.floor((el.clientWidth - 11) / CELL)))
    }
    fit()
    const size = new ResizeObserver(() => {
      if (el.clientHeight) setView(el.clientHeight)
      fit()
      look()
    })
    size.observe(el)
    return () => size.disconnect()
  }, [look])

  const from = Math.max(0, at.row - SPARE)
  let to = at.row
  while (to < rows.length && rows[to].top < (rows[at.row]?.top ?? 0) + view + CELL * SPARE) to++

  /** The row and the place of the one that is chosen. */
  const held = () => {
    for (const [row, { list }] of rows.entries()) {
      const at = list.findIndex((one) => keyOf(one) === chosen)
      if (at >= 0) return { row, at }
    }
  }
  useLayoutEffect(() => {
    const el = grid.current
    const place = chosen == null ? undefined : held()
    if (!el || !place) return
    const { top } = rows[place.row]
    const show = () => {
      if (top + CELL > el.clientHeight) el.scrollTop = top - (el.clientHeight - CELL) / 2
      look()
    }
    if (el.clientHeight) return show()
    // (In a tab that is not shown it has no height yet.)
    const seen = new ResizeObserver(() => {
      if (!el.clientHeight) return
      seen.disconnect()
      show()
    })
    seen.observe(el)
    return () => seen.disconnect()
    // (As it opens or gets another width, and never while somebody looks around.)
  }, [across, !everything.rows.length])

  // A press on a kind goes there at once: past a thousand emoji there is nothing to see on the way.
  const goal = useRef<string | null>(null)
  const go = useCallback(() => {
    const start = starts.find(({ id }) => id === goal.current)
    if (!grid.current || !start) return
    grid.current.scrollTop = start.top
    goal.current = null
    look()
  }, [starts, look])
  // (Out of a search, once the kinds are back.)
  useLayoutEffect(go, [go])

  const search = (next: string) => {
    setQuery(next)
    onSearch?.()
    if (grid.current) grid.current.scrollTop = 0
    setAt({ row: 0, kind: groups[0]?.id ?? '' })
    setActive(next.trim() ? { row: 0, at: 0, by: 'search' } : null)
  }
  const pointed = active && rows[active.row]?.list[active.at]

  /** Another cell by the keys: the next in the row, the one under it, the ends. The grid scrolls just enough to show it. */
  const move = (row: number, at: number) => {
    setActive({ row, at, by: 'key' })
    const el = grid.current
    if (!el) return
    // (With the first row its heading comes into sight, too.)
    const top = rows[row - 1]?.head ? rows[row - 1].top : rows[row].top
    if (top < el.scrollTop) el.scrollTop = top
    else if (rows[row].top + CELL > el.scrollTop + el.clientHeight) el.scrollTop = rows[row].top + CELL - el.clientHeight
    look()
  }
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (isComposing(event)) return
    if (event.key === 'Escape' && query) {
      // The first Escape empties the field; the pane waits for a second.
      event.preventDefault()
      event.stopPropagation()
      return search('')
    }
    if (event.key === 'Enter') {
      // (Never the Enter of a form around it.)
      event.preventDefault()
      if (pointed) onPick(pointed)
      return
    }
    /** The next row with emoji in it, that many further on. */
    const step = (from: number, by: number) => {
      let row = from
      for (let left = Math.abs(by); left > 0; ) {
        const next = row + Math.sign(by)
        if (!rows[next]) break
        row = next
        if (!rows[row].head) left--
      }
      return rows[row]?.head ? from : row
    }
    const now = active && rows[active.row]?.list.length ? active : null
    const start = step(-1, 1)
    if (start < 0) return
    const beside = (by: number) => {
      if (!now) return
      const next = now.at + by
      if (next >= 0 && next < rows[now.row].list.length) return move(now.row, next)
      const row = step(now.row, by)
      if (row !== now.row) move(row, by > 0 ? 0 : rows[row].list.length - 1)
    }
    const below = (by: number) => {
      if (!now) {
        const from = (!searching && held()) || { row: start, at: 0 }
        return by > 0 && move(from.row, from.at)
      }
      const row = step(now.row, by)
      if (row === now.row && by === -1) return setActive(null)
      move(row, Math.min(now.at, rows[row].list.length - 1))
    }
    const forward = getComputedStyle(event.currentTarget).direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
    const page = Math.max(1, Math.floor(view / CELL) - 1)
    const whole = event.ctrlKey || event.metaKey
    // Along a row the keys are the text's until somebody has gone down into the emoji.
    const inside = now && now.by !== 'search'
    if (event.key === 'ArrowDown') below(1)
    else if (event.key === 'ArrowUp') below(-1)
    else if (event.key === 'PageDown') below(page)
    else if (event.key === 'PageUp') below(-page)
    else if (!inside || event.shiftKey || event.altKey) return
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') beside(event.key === forward ? 1 : -1)
    else if (event.key === 'Home') move(whole ? start : now.row, 0)
    else if (event.key === 'End') {
      const row = whole ? rows.length - 1 : now.row
      move(row, rows[row].list.length - 1)
    } else return
    event.preventDefault()
  }

  const cellOf = (target: EventTarget) => (target as Element).closest<HTMLElement>('[data-cell]')?.dataset.cell?.split(' ').map(Number)
  const still = useRef('')
  const onPointerMove = (event: PointerEvent) => {
    // (A grid that scrolls under a pointer at rest has not been pointed at.)
    const place = `${event.clientX} ${event.clientY}`
    if (event.pointerType === 'touch' || place === still.current) return
    still.current = place
    const cell = cellOf(event.target)
    if (cell && !(active?.row === cell[0] && active.at === cell[1])) setActive({ row: cell[0], at: cell[1], by: 'pointer' })
  }

  const current = searching ? -1 : groups.findIndex(({ id }) => id === at.kind)
  // The disc under the kind goes to the next as Listbox's highlight does. (The curve is written before the style is worked out, so it is the one for this way.)
  const disc = useRef<HTMLSpanElement>(null)
  const under = useRef({ at: Math.max(0, current), until: 0 })
  useLayoutEffect(() => {
    const was = under.current
    const to = Math.max(0, current)
    if (!disc.current || to === was.at) return
    const now = performance.now()
    // (Chosen again while it is on its way, it hurries after the choice.)
    disc.current.style.transition = `opacity .15s ease-out, ${matchMedia('(prefers-reduced-motion: reduce)').matches ? 'translate 0s' : now < was.until ? 'translate .15s cubic-bezier(0.23,1,0.32,1)' : `translate .6s ${glide((to - was.at) * 32)}`}`
    under.current = { at: to, until: now + 600 }
  }, [current])
  const strip = useRef<HTMLDivElement>(null)
  // (Of 28 px each, with 4 between them: what does not fit scrolls sideways.)
  const crowded = groups.length * 32 - 4 > across * CELL
  useSideFade(strip, crowded)
  useLayoutEffect(() => {
    const [box, one] = [strip.current, tabs.current?.querySelector('[aria-current]')].map((el) => el?.getBoundingClientRect())
    if (strip.current && box && one) strip.current.scrollLeft += one.left + one.width / 2 - box.left - box.width / 2
  }, [current])
  const row = (
    <div ref={tabs} role="group" aria-label={labels.kinds} className={`relative isolate flex gap-1 ${crowded ? 'w-max' : ''}`}>
      <span ref={disc} aria-hidden className={`absolute start-0 top-0 -z-1 size-7 rounded-full bg-current/10 transition-opacity duration-150 ${current < 0 ? 'opacity-0' : ''} translate-x-[calc(var(--glass-kind)*2rem)] rtl:translate-x-[calc(var(--glass-kind)*-2rem)]`} style={{ '--glass-kind': Math.max(0, current) } as CSSProperties} />
      {groups.map((group, i) => (
        <GlassSoftButton
          key={group.id}
          size="sm"
          variant="bare"
          iconOnly
          aria-label={group.label}
          aria-current={i === current || undefined}
          onClick={() => {
            goal.current = group.id
            if (searching) search('')
            else go()
          }}
          className="aria-[current]:opacity-100 [&_svg]:size-4!"
        >
          {group.icon}
        </GlassSoftButton>
      ))}
    </div>
  )
  return (
    <div data-glass-list="" className="flex min-h-0 flex-1 flex-col gap-2">
      <div data-glass-part="" className={`flex h-10 shrink-0 items-center gap-2 ${TURN[0]}`}>
        {instead ?? (
          <>
            <label className={`${FIELD_BOX} cursor-text ps-3.5`}>
              <Glyph name="search" className="opacity-60" />
              <input
                type="text"
                role="combobox"
                aria-label={labels.search}
                aria-expanded
                aria-haspopup="grid"
                aria-autocomplete="list"
                aria-controls={`${id}-grid`}
                aria-activedescendant={pointed && active.row >= from && active.row < to ? `${id}-${active.row}-${active.at}` : undefined}
                placeholder={labels.search}
                value={query}
                onChange={(event) => search(event.target.value)}
                onKeyDown={onKeyDown}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                enterKeyHint="done"
                className={FIELD_TEXT}
              />
            </label>
            {beside}
          </>
        )}
      </div>
      {/* (Out over the pane's room at its end, where a scroll bar that takes up room stands.) */}
      <div
        ref={grid}
        role="grid"
        // (The search holds the focus and its keys: a browser makes a box that scrolls a tab stop, and there nothing would answer.)
        tabIndex={-1}
        id={`${id}-grid`}
        aria-label={searching ? labels.found(count) : labels.open}
        aria-rowcount={rows.length}
        aria-colcount={across}
        onScroll={look}
        onPointerMove={onPointerMove}
        onPointerLeave={() => active?.by === 'pointer' && setActive(null)}
        // (The focus stays where it is: in the search, or, under a finger, nowhere, and no keyboard comes up.)
        onMouseDown={(event) => event.preventDefault()}
        onClick={(event) => {
          const cell = cellOf(event.target)
          const one = cell && rows[cell[0]]?.list[cell[1]]
          if (one) onPick(one)
        }}
        data-glass-part=""
        style={everything.tall < TALL ? { height: Math.max(3 * CELL, everything.tall) } : undefined}
        className={`relative -me-[11px] h-63 min-h-9 shrink grow overflow-x-hidden overflow-y-auto ${tall > view ? 'overscroll-contain' : ''} text-[24px] leading-none outline-none ${NO_BARS} ${TURN[1]}`}
      >
        <div style={{ height: tall }}>
          {rows.slice(from, to).map((row, i) => (
            <Line key={from + i} id={id} index={from + i} row={row} at={active?.row === from + i ? active.at : -1} title={row.head && groups.find((group) => group.id === row.head)?.label} {...{ keyOf, nameOf, draw, font, chosen }} />
          ))}
        </div>
        {!rows.length && <GlassEmptyState size="sm" kind="search" role={undefined} title={labels.empty} className="absolute inset-0" />}
      </div>
      <GlassScrollBar />
      <span role="status" className="sr-only">
        {searching ? (count ? labels.found(count) : labels.empty) : ''}
      </span>
      <div data-glass-part="" className={`flex shrink-0 flex-col gap-1 [@media(max-height:26rem)]:hidden ${TURN[2]}`}>
        {/* (Under a finger nothing is pointed at before it is taken, and a low window has no room for it.) */}
        <div aria-hidden className="flex h-9 items-center gap-2.5 px-1.5 text-[13px] leading-4 font-medium pointer-coarse:hidden [@media(max-height:520px)]:hidden">
          {pointed ? (
            <>
              <span className="text-[28px] leading-none" style={{ fontFamily: font }}>
                {draw(pointed)}
              </span>
              <span className="line-clamp-2 min-w-0">
                {/* (Safari finds no first letter in the box that cuts the lines, only in one inside it.) */}
                <span className="block first-letter:uppercase">{nameOf(pointed)}</span>
              </span>
            </>
          ) : (
            <span className={QUIET_ON_GLASS}>{labels.hint}</span>
          )}
        </div>
        {kinds && (crowded ? <div ref={strip} onFocus={(event) => event.target.matches(':focus-visible') && event.target.scrollIntoView({ block: 'nearest', inline: 'center' })} className={`-ms-1 -me-3 -my-1 overflow-x-auto overscroll-x-contain p-1 pe-3 ${NO_BARS}`}>{row}</div> : row)}
      </div>
    </div>
  )
}

/** Eight cells and 12 px of room on both sides; its corners are 12 px off the search's round ends. */
export const PANE = 'w-78 max-w-[calc(100vw-1rem)] rounded-[32px]'
