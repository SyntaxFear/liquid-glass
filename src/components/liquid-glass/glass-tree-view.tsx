'use client'

// GlassTreeView — things inside things: the folders of a project, the parts of an outline.
//
//   | ⌄ ▣ Trip to Lisbon          |      a press on a folder opens it: the chevron turns and what is
//   | │ › ▢ Tickets               |      in it comes out from under it
//   | │   ▤ Packing list          |      one row is chosen: a flat highlight lies on it, and slides
//   |   ▤ Budget               3  |      to the next one, a little past it, then settled
//
//   <GlassTreeView
//     aria-label="Files"
//     defaultExpanded={['trip']}
//     items={[{ value: 'trip', label: 'Trip to Lisbon', icon: <Folder />, openIcon: <FolderOpen />, children: [
//       { value: 'budget', label: 'Budget', icon: <Sheet />, trailing: 3 },
//     ] }]}
//   />
//   <GlassTreeView multiple checkboxes items={folders} value={picked} onValueChange={setPicked} />
//   <GlassTreeView items={files} onMove={(value, to) => setFiles(moveTreeItem(files, value, to))}
//     onRename={(value, label) => setFiles(renameTreeItem(files, value, label))} />
//
// An item with `children` is a folder, one with none in it (`[]`) an empty folder. `loadChildren` fetches
// what is in an empty one the first time it opens: give the children back and the tree keeps them, or put
// them in `items` yourself. With `multiple` it works as a file list does, and as GlassListbox: a press takes
// one alone, ⌘ or Ctrl adds and takes away, Shift takes all up to it; on a touch screen a tap adds and takes
// away. `checkboxes` puts a box before each, a folder's half on while only some of what is in it is, and the
// value lists the ends that are on.
//
// `onMove` lets a row be dragged (on a touch screen, held first): a blue line says where it would land, a
// ring that it goes into a folder, which opens if you wait. From the keyboard it is Alt and Shift with the
// arrow keys. F2 writes a new name (`onRename`), and `renaming` begins it from a menu of yours. The items
// are yours: `moveTreeItem` and `renameTreeItem` give you them changed.
//
// It is GlassListbox's list on a GlassPanel, its rows, its highlight and all; `variant="glass"` is for one
// that floats over something. The row in the hand is GlassSortableList's glass. UI SDK's Tree owns the behaviour (the keys, typing to an item, what is open, chosen
// and half on, the loading, ARIA); the drag, the names and the motion are written here. Needs @ui-sdk/core
// and @ui-sdk/react. Without WebGL2 the glass is a plain frosted panel.
// COPY VERBATIM. MIT, see LICENSE.

import { isComposing } from '@ui-sdk/core'
import { Tree, TreeGroup, TreeItem, TreeItemCheckbox, TreeItemIndicator, TreeItemLabel, createTreeController, type TreeAnnouncement, type TreeController, type TreeItemState, type TreeProps } from '@ui-sdk/react/tree'
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type FocusEvent, type HTMLAttributes, type KeyboardEvent, type PointerEvent, type ReactNode, type RefObject } from 'react'
import { flushSync } from 'react-dom'

import { CheckboxPlain } from './controls/Checkbox'
import { getGlassEngine } from './engine'
import { GlassCard } from './glass-card'
import { GlassEmptyState } from './glass-empty-state'
import { followGlass } from './glass-layer'
import { slideMark } from './glass-listbox'
import { GlassPanel } from './glass-panel'
import { EASE, FRAMED, Glyph, LINE, LIST_ROWS, QUIET, ROW_CORNERS, SLIDE, TONE, still, useValue, placed } from './glass-parts'
import { LIFTED_GLASS, LIFTED_SLACK } from './glass-sortable-list'
import { SURFACE_CARD } from './glass-surface'
import { GlassSpinner } from './glass-spinner'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'

export { createTreeController } from '@ui-sdk/react/tree'

export type GlassTreeViewSize = 'sm' | 'md' | 'lg'

export type GlassTreeItem = {
  /** Its own in the whole tree. */
  value: string
  /** Its name, and what typing is matched against. */
  label: string
  /** An icon before the name. */
  icon?: ReactNode
  /** The icon in its place while the folder is open. */
  openIcon?: ReactNode
  /** At the row's end, quiet: a count, a date, a GlassKbd. It is only read. */
  trailing?: ReactNode
  /** What is in it: this makes it a folder. An empty list is an empty folder, or one that `loadChildren` fills. */
  children?: GlassTreeItem[]
  /** It can be reached, and not chosen, opened, moved or renamed. */
  disabled?: boolean
}

/** Where an item goes: into which folder (`null`: none), and its place there, from 0. */
export type GlassTreePlace = { parent: string | null; index: number }

export type GlassTreeViewProps<Multiple extends boolean = false> = {
  /** The items, in order, each with what is in it. */
  items: GlassTreeItem[]
  /** Several can be chosen: the value is then an array. Default false. */
  multiple?: Multiple
  /** With `multiple`: a box to tick before each item. A press on a folder's ticks all that is in it, and the value lists the items that are ticked and hold no others. Default false. */
  checkboxes?: boolean
  /** What is chosen, when it is yours to keep. `null`: nothing. */
  value?: Multiple extends true ? string[] : string | null
  /** What is chosen at first, when the tree keeps it itself. */
  defaultValue?: Multiple extends true ? string[] : string | null
  /** Runs with the new value. */
  onValueChange?: (value: Multiple extends true ? string[] : string | null) => void
  /** `automatic` (default): the arrow keys choose as they go, and with `multiple` a press takes one alone. `manual`: they only move, Space, Enter or a press chooses, and with `multiple` adds or takes away. */
  activation?: 'automatic' | 'manual'
  /** The folders that are open, when that is yours to keep. */
  expanded?: string[]
  /** The folders that are open at first. */
  defaultExpanded?: string[]
  /** Runs with the folders that are open. */
  onExpandedChange?: (expanded: string[]) => void
  /** Fetches what is in an empty folder, the first time it opens. Shut again meanwhile, `signal` aborts it; if it fails, the next press tries again. */
  loadChildren?: (value: string, details: { signal: AbortSignal }) => Promise<GlassTreeItem[] | void>
  /** Lets the rows be moved, by a drag or from the keyboard, and runs with where one is to go: change `items` there (`moveTreeItem` does). */
  onMove?: (value: string, to: GlassTreePlace) => void
  /** Lets the items be renamed (F2), and runs with the new name: change `items` there (`renameTreeItem` does). */
  onRename?: (value: string, label: string) => void
  /** The item whose name is being written, when that is yours to say. */
  renaming?: string | null
  /** Runs when the writing of a name begins, with the item, and when it ends, with `null`. */
  onRenamingChange?: (value: string | null) => void
  /** Rows of 32, 40 or 48 px. Default `sm`: a tree is long. */
  size?: GlassTreeViewSize
  /** `plain` (default): a GlassPanel that lies on the page. `glass`: a pane that floats over what is behind it. */
  variant?: 'plain' | 'glass'
  /** Shown in an open folder with nothing in it, and in a tree with no items. Default `Nothing here`. */
  empty?: ReactNode
  disabled?: boolean
  /** The accessible name of the field a name is written in. Default `Name`. */
  renameLabel?: string
  /** Beside a folder whose items could not be fetched. Default `Not loaded`. */
  errorLabel?: string
  /** What a screen reader hears once an item has moved. Default `Budget, 2 of 5 in Trip to Lisbon`. */
  moveLabel?: (label: string, to: { parent: string | null; position: number; total: number }) => string
  /** What a screen reader hears when a folder opens, shuts, loads or fails to. Default: a few English words. */
  announcement?: (change: TreeAnnouncement) => string | null | undefined
  /** Opens and shuts folders, chooses and shows an item from elsewhere: make one with `createTreeController()`. */
  controller?: TreeController
  /** On the panel: its size (`w-64`, `h-80`), its corners (`rounded-*`). As wide as what it stands in by default. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'defaultChecked' | 'children' | 'className' | 'onChange'>

// ── The items ───────────────────────────────────────────────────────────────

type Node = { value: string; children?: Node[] }
type Found<T> = { item: T; parent: T | null; index: number; siblings: T[] }

function find<T extends Node>(items: T[], value: string, parent: T | null = null): Found<T> | null {
  for (const [index, item] of items.entries()) {
    if (item.value === value) return { item, parent, index, siblings: items }
    const inside = item.children && find(item.children as T[], value, item)
    if (inside) return inside
  }
  return null
}

/** `items` with one of them (and all that is in it) somewhere else: for `onMove`. */
export function moveTreeItem<T extends Node>(items: T[], value: string, to: { parent: string | null; index: number }): T[] {
  const moved = find(items, value)?.item
  if (!moved || (to.parent !== null && (find([moved], to.parent) || !find(items, to.parent)))) return items
  const place = (list: T[], parent: string | null): T[] => {
    const rest = list.filter((item) => item.value !== value).map((item) => (item.children || item.value === to.parent ? { ...item, children: place((item.children ?? []) as T[], item.value) } : item))
    return parent === to.parent ? [...rest.slice(0, to.index), moved, ...rest.slice(to.index)] : rest
  }
  return place(items, null)
}

/** `items` with another name for one of them: for `onRename`. */
export const renameTreeItem = <T extends Node & { label: string }>(items: T[], value: string, label: string): T[] =>
  items.map((item) => (item.value === value ? { ...item, label } : item.children ? { ...item, children: renameTreeItem(item.children as T[], value, label) } : item))

// ── The rows ────────────────────────────────────────────────────────────────

/** `step`: how far in each level stands (px): the chevron and its gap, so that a chevron is under its folder's icon. */
const STEP: Record<GlassTreeViewSize, number> = { sm: 20, md: 22, lg: 24 }
/** The room before the first level's chevron. */
const EDGE = 8

const rowsIn = (el: Element) => [...el.querySelectorAll<HTMLElement>('[data-tree-row]')].filter((row) => {
    // (A shut folder in it: what stands around it, a context menu's trigger, says the same of itself.)
    const shut = row.closest('[data-closed]')
    return !shut || !el.contains(shut)
  })
const itemOf = (row: Element) => row.parentElement as HTMLElement

/**
 * The highlight of GlassListbox, for rows that are themselves on the move while folders open: each row has its own,
 * and the one that is chosen has it come from where the last one's was. Several chosen rows next to each other are one shape.
 */
function useHighlight(sheet: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const el = sheet.current
    if (!el) return
    let on: HTMLElement | null = null
    let slide: Animation | undefined
    const look = (slides: boolean) => {
      const rows = rowsIn(el)
      const chosen = rows.map((row) => itemOf(row).hasAttribute('data-selected'))
      rows.forEach((row, i) => {
        row.toggleAttribute('data-joins-up', chosen[i] && !!chosen[i - 1])
        row.toggleAttribute('data-joins-down', chosen[i] && !!chosen[i + 1])
      })
      const at = chosen.indexOf(true)
      const mark = at >= 0 && at === chosen.lastIndexOf(true) ? (rows[at].querySelector('[data-tree-mark]') as HTMLElement) : null
      if (mark && on && mark !== on && slides && on.isConnected && !still()) {
        slide = slideMark(mark, on, slide)
      }
      on = mark
    }
    look(false)
    const watch = new MutationObserver((changes) => look(changes.some((change) => change.type === 'attributes')))
    watch.observe(el, { subtree: true, childList: true, attributeFilter: ['data-selected'] })
    return () => watch.disconnect()
  }, [sheet])
}

/** The name, while it is written. Enter or leaving the field takes it, Escape does not. */
function NameField({ label, folder, name, onDone }: { label: string; folder: boolean; name: string; onDone: (label: string | null, byKey: boolean) => void }) {
  const field = useRef<HTMLInputElement>(null)
  const over = useRef(false)
  useEffect(() => {
    // (As Finder does: a file's name without its ending.)
    const dot = folder ? -1 : label.lastIndexOf('.')
    field.current?.focus()
    field.current?.setSelectionRange(0, dot > 0 ? dot : label.length)
  }, [])
  const done = (text: string | null, byKey: boolean) => {
    if (over.current) return
    over.current = true
    onDone(text?.trim() && text.trim() !== label ? text.trim() : null, byKey)
  }
  // What is typed or pressed here is the field's, not the tree's.
  const own = (event: { stopPropagation: () => void }) => event.stopPropagation()
  return (
    <input
      ref={field}
      defaultValue={label}
      aria-label={name}
      autoComplete="off"
      autoCorrect="off"
      spellCheck={false}
      onKeyDown={(event) => {
        own(event)
        // (The Enter or the Escape that ends a word being composed is the keyboard's own.)
        if (isComposing(event)) return
        if (event.key === 'Enter') done(event.currentTarget.value, true)
        else if (event.key === 'Escape') {
          event.preventDefault()
          done(null, true)
        }
      }}
      onBlur={(event: FocusEvent<HTMLInputElement>) => done(event.currentTarget.value, false)}
      onPointerDown={own}
      onClick={own}
      className={`-mx-1 h-6 w-[calc(100%+8px)] min-w-0 rounded-[10px] bg-transparent px-1 text-[16px] font-medium text-inherit outline-2 -outline-offset-1 outline-[#3291FF] select-text sm:text-[length:inherit]`}
    />
  )
}

// ── The drag ────────────────────────────────────────────────────────────────

const DRAG = {
  /** How far a mouse goes before the row comes along (px), and how long a finger rests on it (ms). */
  from: 5,
  hold: 350,
  /** This share of a folder's row, in its middle, is the folder itself; above and below it are the places beside it. */
  into: 0.5,
  /** Over a shut folder this long (ms), and it opens. */
  open: 600,
  /** This near an end of the list (px) it scrolls, by at most this much a frame. */
  edge: 32,
  speed: 10,
  /** How far beside the pointer the card with its name goes (px). */
  beside: 12,
}

type DragParts = { list: RefObject<HTMLElement | null>; sheet: RefObject<HTMLElement | null>; line: RefObject<HTMLElement | null>; ghost: RefObject<HTMLElement | null> }
type DragDoes = { items: GlassTreeItem[]; step: number; lift: (item: GlassTreeItem | null) => void; expand: (value: string) => void; drop: (value: string, to: GlassTreePlace, from: DOMRect | null) => void }

/** A row under the pointer, from the press to where it is let go. Everything it shows is written to the elements: no row renders while one is dragged. */
function startDrag(event: PointerEvent, el: HTMLElement, { list, sheet, line, ghost }: DragParts, does: () => DragDoes) {
  const box = list.current
  const page = sheet.current
  if (!box || !page) return
  const value = el.dataset.value as string
  const { pointerId } = event
  const touch = event.pointerType !== 'mouse'
  const from = { x: event.clientX, y: event.clientY }
  let at = from
  let live = false
  let told = false
  let goal: GlassTreePlace | null = null
  let into: HTMLElement | null = null
  let opening = 0
  let frame = 0
  const done = new AbortController()

  const enter = (row: HTMLElement | null) => {
    if (row === into) return
    clearTimeout(opening)
    into?.removeAttribute('data-drop')
    into = row
    row?.setAttribute('data-drop', '')
    const folder = row && itemOf(row)
    if (folder && !folder.hasAttribute('data-expanded')) opening = window.setTimeout(() => does().expand(folder.dataset.value as string), DRAG.open)
  }

  /** Where it would go from here. */
  const aim = () => {
    const { items, step } = does()
    const now = find(items, value)
    const rows = rowsIn(page).filter((row) => !el.contains(row))
    if (!now || !rows.length) return
    const sheetBox = page.getBoundingClientRect()
    const rtl = getComputedStyle(page).direction === 'rtl'
    const start = (level: number) => EDGE + (level - 1) * step
    const across = rtl ? sheetBox.right - at.x : at.x - sheetBox.left
    let row = rows[0]
    for (let lo = 0, hi = rows.length - 1; lo <= hi; ) {
      const mid = (lo + hi) >> 1
      if (rows[mid].getBoundingClientRect().top <= at.y) {
        row = rows[mid]
        lo = mid + 1
      } else hi = mid - 1
    }
    const item = itemOf(row)
    const spot = find(items, item.dataset.value as string)
    if (!spot) return
    const r = row.getBoundingClientRect()
    const part = (at.y - r.top) / r.height
    const folder = !!spot.item.children && !item.hasAttribute('data-disabled')
    const side = folder ? (1 - DRAG.into) / 2 : 0.5
    let level = Number(item.getAttribute('aria-level'))
    let y = r.top
    let place: GlassTreePlace
    let inside: HTMLElement | null = null
    if (part < side) place = { parent: spot.parent?.value ?? null, index: spot.index }
    else if (folder && part <= 1 - side) {
      inside = row
      place = { parent: spot.item.value, index: spot.item.children!.length }
    } else {
      y = r.bottom
      if (folder && item.hasAttribute('data-expanded') && spot.item.children!.some((child) => child.value !== value)) {
        level++
        place = { parent: spot.item.value, index: 0 }
      } else {
        // After the last of a folder it is after the folder too, or after the one around that: the pointer's place across says which.
        let up = spot
        while (up.parent && up.siblings.slice(up.index + 1).every((next) => next.value === value) && (across < start(level) || at.y > sheetBox.bottom)) {
          up = find(items, up.parent.value)!
          level--
        }
        place = { parent: up.parent?.value ?? null, index: up.index + 1 }
      }
    }
    // (Counted without the one that is moving.)
    const same = place.parent === (now.parent?.value ?? null)
    if (same && place.index > now.index) place.index--
    goal = same && place.index === now.index ? null : place
    enter(goal && inside)
    const mark = line.current!
    mark.toggleAttribute('data-on', !!goal && !inside)
    if (goal && !inside) Object.assign(mark.style, { translate: `0 ${y - sheetBox.top}px`, insetInlineStart: `${start(level)}px` })
  }

  const follow = () => {
    const sheetBox = page.getBoundingClientRect()
    const card = ghost.current!
    // Beside the pointer, and over a finger where there is room, so that the place it would land in stays in sight. (Never past
    // the last row, or it would make the list longer as it scrolls.)
    const over = at.y - sheetBox.top - card.offsetHeight - 2 * DRAG.beside
    const y = touch && over >= box.scrollTop ? over : at.y - sheetBox.top + (touch ? 2 : 1) * DRAG.beside
    card.style.translate = `${Math.min(at.x - sheetBox.left + DRAG.beside, page.offsetWidth - card.offsetWidth)}px ${Math.min(y, page.offsetHeight - card.offsetHeight)}px`
    // (The glass on it goes along on the same frame.)
    card.firstElementChild?.dispatchEvent(new Event('glass-measure'))
    aim()
  }

  // raf-ok: it scrolls a plain list while the row is held near its end; no glass moves.
  const scroll = () => {
    frame = requestAnimationFrame(scroll)
    const r = box.getBoundingClientRect()
    const near = at.y < r.top + DRAG.edge ? at.y - r.top - DRAG.edge : at.y > r.bottom - DRAG.edge ? at.y - r.bottom + DRAG.edge : 0
    if (!near) return
    const was = box.scrollTop
    box.scrollTop += Math.max(-1, Math.min(1, near / DRAG.edge)) * DRAG.speed
    if (box.scrollTop !== was) follow()
  }

  const begin = () => {
    const item = find(does().items, value)?.item
    if (!item || live) return
    live = true
    el.setAttribute('data-moving', '')
    box.setAttribute('data-dragging', '')
    // (It is there at once, with its size: its place goes by that.)
    flushSync(() => does().lift(item))
    getGlassEngine()?.dim(pointerId)
    follow()
    scroll()
  }

  const end = (drops: boolean, held = false) => {
    if (done.signal.aborted) return
    done.abort()
    clearTimeout(hold)
    cancelAnimationFrame(frame)
    const last = into
    enter(null)
    if (!live) return
    el.removeAttribute('data-moving')
    box.removeAttribute('data-dragging')
    line.current?.removeAttribute('data-on')
    // (The click that follows the drag chooses and opens nothing. After Escape it comes only once the button is let go.)
    const stop = (click: MouseEvent) => click.stopPropagation()
    const over = () => setTimeout(() => window.removeEventListener('click', stop, true))
    window.addEventListener('click', stop, { capture: true, once: true })
    if (held) window.addEventListener('pointerup', over, { capture: true, once: true })
    else over()
    const { lift, drop } = does()
    if (drops && goal) drop(value, goal, last ? null : ghost.current!.getBoundingClientRect())
    lift(null)
  }
  const hold = touch ? window.setTimeout(begin, DRAG.hold) : 0

  const { signal } = done
  window.addEventListener(
    'pointermove',
    (move) => {
      if (move.pointerId !== pointerId) return
      at = { x: move.clientX, y: move.clientY }
      // (A Sheet or a Carousel around it goes by the same moves. A mouse means the row from the first of them.)
      if (live || !touch) move.stopPropagation()
      // (What waits below for this finger to rest, a context menu, or to go, is told that it is taken: it hears no more of it.)
      if (live && touch && !told && Math.hypot(at.x - from.x, at.y - from.y) > DRAG.from * 2) {
        told = true
        document.dispatchEvent(new PointerEvent('pointercancel', { pointerId, pointerType: event.pointerType }))
      }
      if (live) return follow()
      if (Math.hypot(at.x - from.x, at.y - from.y) < (touch ? DRAG.from * 2 : DRAG.from)) return
      // A finger that moves before it has rested scrolls the page.
      if (touch) end(false)
      else begin()
    },
    { signal, capture: true },
  )
  window.addEventListener('pointerup', (up) => up.pointerId === pointerId && end(true), { signal })
  window.addEventListener('pointercancel', (gone) => gone.isTrusted && gone.pointerId === pointerId && end(false), { signal })
  window.addEventListener('touchmove', (move) => live && (move.cancelable && move.preventDefault(), move.stopPropagation()), { signal, capture: true, passive: false })
  window.addEventListener('contextmenu', (menu) => touch && live && menu.preventDefault(), { signal })
  window.addEventListener(
    'keydown',
    (key) => {
      if (key.key !== 'Escape' || !live) return
      key.preventDefault()
      key.stopPropagation()
      end(false, true)
    },
    { signal, capture: true },
  )
  return () => end(false)
}

// ── The whole ───────────────────────────────────────────────────────────────

/** What the rows lie on. */
const paneOf = (sheet: HTMLElement) => sheet.parentElement!.parentElement!

export function GlassTreeView<Multiple extends boolean = false>({
  items: given,
  multiple,
  checkboxes: boxes = false,
  value,
  defaultValue,
  onValueChange,
  activation = 'automatic',
  expanded,
  defaultExpanded,
  onExpandedChange,
  loadChildren,
  onMove,
  onRename,
  renaming: givenName,
  onRenamingChange,
  size = 'sm',
  variant = 'plain',
  empty = 'Nothing here',
  disabled = false,
  renameLabel = 'Name',
  errorLabel = 'Not loaded',
  moveLabel = (label, { parent, position, total }) => `${label}, ${position} of ${total}${parent === null ? '' : ` in ${parent}`}`,
  announcement,
  controller,
  className = '',
  onPointerDown,
  onKeyDownCapture,
  ...rest
}: GlassTreeViewProps<Multiple>) {
  const [own] = useState(createTreeController)
  const control = controller ?? own
  const [fetched, setFetched] = useState<Record<string, GlassTreeItem[]>>({})
  const [renaming, setRenaming] = useValue(givenName, null, onRenamingChange)
  const [lifted, setLifted] = useState<GlassTreeItem | null>(null)
  const [said, setSaid] = useState('')
  const list = useRef<HTMLDivElement>(null)
  const sheet = useRef<HTMLDivElement>(null)
  const line = useRef<HTMLSpanElement>(null)
  const ghost = useRef<HTMLDivElement>(null)
  const letGo = useRef<(() => void) | undefined>(undefined)
  const finger = useRef(false)
  const s = LIST_ROWS[size]
  const step = STEP[size]
  const checkboxes = boxes && !!multiple

  // What was fetched stands in the empty folder it was fetched for.
  const items = useMemo(() => {
    const fill = (some: GlassTreeItem[]): GlassTreeItem[] => some.map((item) => (item.children ? { ...item, children: fill(item.children.length ? item.children : (fetched[item.value] ?? [])) } : item))
    return fill(given)
  }, [given, fetched])
  useHighlight(sheet)

  // ── Moving ──
  // Where every row stood before the items changed, and what to do once they have: rows slide from there, the focus stays on the one that moved, and it is said.
  const stood = useRef<{ rows: Map<string, { x: number; y: number }>; moved: string; tall: number; focus: boolean; said: string } | null>(null)
  const room = useRef<Animation>(null)
  useLayoutEffect(() => {
    const was = stood.current
    const page = sheet.current
    stood.current = null
    if (!was || !page) return
    if (was.focus) rowsIn(page).map(itemOf).find((el) => el.dataset.value === was.moved)?.focus()
    setSaid(was.said)
    if (still()) return
    const top = page.getBoundingClientRect().top
    for (const row of rowsIn(page)) {
      const old = was.rows.get(itemOf(row).dataset.value as string)
      const y = old && old.y - (row.getBoundingClientRect().top - top)
      if (old && (old.x || Math.abs(y!) > 0.5)) row.animate([{ translate: `${old.x}px ${y}px` }, { translate: '0 0' }], SLIDE)
    }
    // Into a folder that was shut, or out of one: a row less in sight, or one more, and the pane's edge goes along. (By a margin
    // under the rows and not by its height, since that folder may be opening at the same time.)
    room.current?.cancel()
    const less = was.tall - paneOf(page).offsetHeight
    if (Math.abs(less) < 1) return
    room.current = page.animate({ marginBottom: [`${less}px`, '0px'] }, SLIDE)
    followGlass(document.body)
  }, [given])

  const move = (moved: string, to: GlassTreePlace, from: DOMRect | null) => {
    const spot = find(items, moved)
    const page = sheet.current
    if (!spot || !page) return
    const folder = to.parent === null ? null : find(items, to.parent)!.item
    const total = (folder?.children ?? items).filter((item) => item.value !== moved).length + 1
    const { left, top } = page.getBoundingClientRect()
    const rows = new Map(rowsIn(page).map((row) => [itemOf(row).dataset.value as string, { x: 0, y: row.getBoundingClientRect().top - top }]))
    if (from) rows.set(moved, { x: from.left - left, y: from.top - top })
    const mine = { rows, moved, tall: paneOf(page).offsetHeight, focus: page.contains(document.activeElement), said: moveLabel(spot.item.label, { parent: folder?.label ?? null, position: to.index + 1, total }) }
    stood.current = mine
    onMove?.(moved, to)
    // (Your code may refuse the move, or ask a server first: then nothing slides later on, when the items change for another reason.)
    setTimeout(() => stood.current === mine && (stood.current = null), 100)
  }
  const does = useRef<DragDoes>(null as unknown as DragDoes)
  does.current = { items, step, lift: setLifted, expand: (folder) => control.expand(folder), drop: move }
  useEffect(() => () => letGo.current?.(), [])

  /** Alt and Shift with an arrow: up and down among its own, and past them out of the folder; in and out. */
  const nudge = (event: KeyboardEvent, moved: string) => {
    const spot = find(items, moved)
    const forward = getComputedStyle(event.currentTarget).direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
    const back = forward === 'ArrowRight' ? 'ArrowLeft' : 'ArrowRight'
    if (!spot || spot.item.disabled) return
    const { parent, index, siblings } = spot
    const out = parent && find(items, parent.value)!
    const around = out && (out.parent?.value ?? null)
    let to: GlassTreePlace | undefined
    if (event.key === 'ArrowUp') to = index ? { parent: parent?.value ?? null, index: index - 1 } : out ? { parent: around, index: out.index } : undefined
    else if (event.key === 'ArrowDown') to = index < siblings.length - 1 ? { parent: parent?.value ?? null, index: index + 1 } : out ? { parent: around, index: out.index + 1 } : undefined
    else if (event.key === back) to = out ? { parent: around, index: out.index + 1 } : undefined
    else if (event.key === forward) {
      const before = siblings[index - 1]
      if (before?.children && !before.disabled) {
        to = { parent: before.value, index: before.children.length }
        control.expand(before.value)
      }
    } else return
    event.preventDefault()
    event.stopPropagation()
    if (to) move(moved, to, null)
  }

  const press = (event: PointerEvent<HTMLDivElement>) => {
    onPointerDown?.(event)
    finger.current = event.pointerType === 'touch'
    const target = event.target as Element
    const el = target.closest<HTMLElement>('[role=treeitem]')
    if (event.defaultPrevented || !onMove || event.button !== 0 || !el || lifted || target.closest('input') || el.matches('[data-disabled]')) return
    // (One row at a time: a second finger lets go of the first one's.)
    letGo.current?.()
    letGo.current = startDrag(event, el, { list, sheet, line, ghost }, () => does.current)
  }
  const keys = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDownCapture?.(event)
    const el = event.target as HTMLElement
    if (event.defaultPrevented || el.getAttribute('role') !== 'treeitem' || el.matches('[data-disabled]')) return
    if (event.key === 'F2' && onRename) {
      event.preventDefault()
      setRenaming(el.dataset.value as string)
    } else if (event.altKey && event.shiftKey && onMove) nudge(event, el.dataset.value as string)
  }
  const named = (item: GlassTreeItem, label: string | null, byKey: boolean) => {
    if (byKey) rowsIn(sheet.current!).map(itemOf).find((el) => el.dataset.value === item.value)?.focus()
    setRenaming(null)
    if (label) onRename?.(item.value, label)
  }

  // ── Drawing ──
  const face = (item: GlassTreeItem, open: boolean) =>
    item.icon && (
      <span className="grid shrink-0 [&>*]:[grid-area:1/1]">
        <span className={`grid transition-[opacity,scale] ${EASE} ${open && item.openIcon ? 'scale-80 opacity-0 motion-reduce:scale-100' : ''}`}>{item.icon}</span>
        {item.openIcon && <span className={`grid transition-[opacity,scale] ${EASE} ${open ? '' : 'scale-80 opacity-0 motion-reduce:scale-100'}`}>{item.openIcon}</span>}
      </span>
    )
  const indent = { paddingInlineStart: `calc(${EDGE}px + (var(--tree-level) - 1) * ${step}px)` }

  const node = (item: GlassTreeItem) => (
    <TreeItem key={item.value} value={item.value} data-value={item.value} label={item.label} disabled={item.disabled} branch={item.children !== undefined} aria-description={typeof item.trailing === 'string' || typeof item.trailing === 'number' ? String(item.trailing) : undefined} className="outline-none">
      {(state: TreeItemState) => (
        <>
          <div
            data-tree-row=""
            // (A press on a row lights the pane there, as on any list of choices.)
            data-glass-item={state.disabled ? undefined : ''}
            style={indent}
            className={`group/row relative flex items-center gap-2! font-medium whitespace-nowrap select-none [-webkit-touch-callout:none] transition-[background-color,opacity] duration-150 ${ROW_CORNERS} ${s.row} ${s.one} [&_svg]:shrink-0 [[role=treeitem]:focus-visible>&]:outline-2 [[role=treeitem]:focus-visible>&]:-outline-offset-2 [[role=treeitem]:focus-visible>&]:outline-[#3291FF] [[role=treeitem]:focus-visible>&]:outline-solid [[data-moving]_&]:opacity-40 data-drop:outline-2 data-drop:-outline-offset-2 data-drop:outline-[#0088ff] dark:data-drop:outline-[#0091ff] data-drop:outline-solid ${state.disabled ? 'cursor-not-allowed opacity-40' : 'cursor-pointer'} ${state.selected ? 'font-semibold' : state.disabled ? '' : 'not-in-data-dragging:hover:bg-current/10'}`}
          >
            <span aria-hidden data-tree-mark="" className={`pointer-events-none absolute inset-0 -z-1 bg-current/10 group-data-joins-down/row:rounded-b-none group-data-joins-up/row:rounded-t-none ${FRAMED} ${ROW_CORNERS} ${state.selected ? '' : 'opacity-0'}`} />
            {/* (Its gap to the icon is 4 px: the row's own 8, less 4. A leaf keeps the room, so that names stand in one line.) */}
            <span className="-me-1 grid shrink-0 place-items-center" style={{ width: step - 4 }}>
              {state.branch &&
                (state.loading ? (
                  <GlassSpinner size="xs" label="" />
                ) : (
                  <TreeItemIndicator className={`relative grid place-items-center opacity-60 transition-[rotate] duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] after:absolute after:-inset-1.5 motion-reduce:transition-none ${state.expanded ? 'rotate-90 rtl:-rotate-90' : ''}`}>
                    <Glyph name="chevron-right" />
                  </TreeItemIndicator>
                ))}
            </span>
            {checkboxes && (
              // (A leaf has nothing to open: its whole row ticks it. The box is a picture: the item says it to a screen reader, and has the focus.)
              <TreeItemCheckbox className={`-ms-px me-[3px] grid shrink-0 after:absolute ${state.branch ? 'relative after:-inset-1.5' : 'after:inset-0'} ${state.disabled ? '' : 'motion-safe:*:transition-[scale] motion-safe:*:duration-150 motion-safe:active:*:scale-110'}`}>
                <CheckboxPlain checked={state.checked === true} mixed={state.checked === 'indeterminate'} tabIndex={-1} className="pointer-events-none" />
              </TreeItemCheckbox>
            )}
            {face(item, state.expanded)}
            <TreeItemLabel className="min-w-0 flex-1 truncate has-[input]:overflow-visible">
              {renaming === item.value && onRename ? <NameField label={item.label} folder={state.branch} name={renameLabel} onDone={(label, byKey) => named(item, label, byKey)} /> : item.label}
            </TreeItemLabel>
            {state.failed && !state.loading && (
              <span className={`flex shrink-0 items-center gap-1 font-normal ${s.second} ${TONE.red.text}`}>
                <Glyph name="retry" />
                {errorLabel}
              </span>
            )}
            {/* (What went wrong stands in its place.) */}
            {item.trailing !== undefined && !(state.failed && !state.loading) && <span className={`flex shrink-0 items-center font-normal tabular-nums opacity-70 ${s.second}`}>{item.trailing}</span>}
          </div>
          {item.children && (
            // (It folds as GlassCollapsible does. Cut only while its height is on the way: at rest a highlight may slide out of it to another folder's row.)
            <TreeGroup className="group/inside relative h-(--tree-group-height) overflow-clip [transition:height_.25s_cubic-bezier(0.2,0.8,0.2,1),opacity_.15s_ease-out] motion-safe:data-[ending-style]:h-0 data-[ending-style]:opacity-0 data-[ending-style]:[transition:height_.2s_cubic-bezier(0.2,0.8,0.2,1),opacity_.15s_ease-out] motion-safe:data-[starting-style]:h-0 data-[starting-style]:opacity-0 motion-reduce:[transition:opacity_.15s_ease-out]! [&[style*='height:_auto']]:overflow-visible">
              <span aria-hidden className={`pointer-events-none absolute inset-y-0 w-px ${LINE}`} style={{ insetInlineStart: `calc(${EDGE + (step - 4) / 2 - 0.5}px + (var(--tree-level) - 1) * ${step}px)` }} />
              {item.children.map(node)}
              {!item.children.length && !state.loading && (
                <p className={`flex items-center ${s.row} ${s.one} ${QUIET}`} style={{ paddingInlineStart: `calc(${EDGE + step}px + var(--tree-level) * ${step}px)` }}>
                  {empty}
                </p>
              )}
            </TreeGroup>
          )}
        </>
      )}
    </TreeItem>
  )

  // ── Choosing, as in a file list ──
  // UI SDK's Tree adds or takes away with every press and leaves the arrow keys out of it. What is meant for one item
  // alone, or for all up to it, is refused there (`choose`) and done here (`take`), so that this list answers as GlassListbox does.
  const filing = !!multiple && !checkboxes && activation === 'automatic'
  const from = useRef<string | null>(null)
  type Press = Event & Partial<Pick<globalThis.KeyboardEvent, 'shiftKey' | 'ctrlKey' | 'metaKey' | 'key'>>
  const reaches = (event: Press) => !!event.shiftKey && (event.key === undefined || event.key.length > 1)
  const adds = (event: Press) => !!event.ctrlKey || !!event.metaKey || event.key === ' ' || finger.current
  const take = (to: string, { event }: { event?: Event }) => {
    if (!filing || !event || find(items, to)?.item.disabled || (adds(event) && !reaches(event))) return
    const all = rowsIn(sheet.current!).map(itemOf).filter((el) => !el.matches('[data-disabled]')).map((el) => el.dataset.value as string)
    if (!reaches(event) || !from.current || !all.includes(from.current)) from.current = to
    const [a, b] = [all.indexOf(from.current), all.indexOf(to)].sort((one, other) => one - other)
    const next = all.slice(a, b + 1)
    if (String(next) !== String(control.getValue())) control.setValue(next)
  }
  const choose: TreeProps<'multiple'>['onValueChange'] = (next, details) => {
    const { reason, event } = details
    if (filing && event) {
      if (reaches(event) || (reason === 'item-press' && !adds(event))) return details.cancel()
      if (reason === 'item-press') from.current = (event.target as Element).closest<HTMLElement>('[role=treeitem]')?.dataset.value ?? null
    }
    ;(onValueChange as ((value: unknown) => void) | undefined)?.(next)
  }
  const chosen = checkboxes
    ? { mode: 'none' as const, checkable: true, checked: value, defaultChecked: defaultValue, onCheckedChange: onValueChange }
    : { mode: multiple ? ('multiple' as const) : ('single' as const), value, defaultValue, onValueChange: choose, ...(filing ? { onHighlight: take, onAction: take } : {}) }
  const rows = (
    <Tree
      ref={list}
      {...rest}
      {...(chosen as unknown as Pick<TreeProps<'multiple'>, 'mode'>)}
      items={items}
      activation={activation}
      expanded={expanded}
      defaultExpanded={defaultExpanded}
      onExpandedChange={onExpandedChange}
      loadChildren={
        loadChildren &&
        ((folder, details) =>
          loadChildren(folder, details).then((children) => {
            if (children && !details.signal.aborted) setFetched((all) => ({ ...all, [folder]: children }))
          }))
      }
      disabled={disabled}
      announcement={announcement}
      controller={control}
      aria-keyshortcuts={[onMove && 'Alt+Shift+ArrowUp Alt+Shift+ArrowDown Alt+Shift+ArrowLeft Alt+Shift+ArrowRight', onRename && 'F2'].filter(Boolean).join(' ') || undefined}
      onPointerDown={press}
      onKeyDownCapture={keys}
      // No GlassScrollArea and no fade: the glass of the row in the hand lies in this box, and a mask would fade it at the edge where a drag scrolls.
      className={`min-h-0 scroll-py-1.5 overflow-x-clip overflow-y-auto rounded-[inherit] outline-none ${NO_BARS} data-dragging:cursor-grabbing data-dragging:[&_[data-tree-row]]:cursor-grabbing ${items.length ? 'flex-1 p-1.5' : ''}`}
    >
      <div ref={sheet} className="relative isolate">
        {items.map(node)}
        {onMove && (
          <>
            <span ref={line} aria-hidden className="pointer-events-none absolute end-2 top-0 z-2 h-0 opacity-0 data-on:opacity-100">
              <span className="absolute -top-px h-0.5 w-full rounded-full bg-[#0088ff] dark:bg-[#0091ff]" />
              <span className="absolute -start-1 -top-1 size-2 rounded-full bg-[#0088ff] dark:bg-[#0091ff]" />
            </span>
            <div ref={ghost} aria-hidden data-glass-skip="" className="pointer-events-none absolute top-0 left-0 z-1 max-w-48">
              {lifted && (
                <GlassCard {...SURFACE_CARD} optics={LIFTED_GLASS} slack={LIFTED_SLACK} className={`flex items-center font-medium whitespace-nowrap transition-opacity duration-150 starting:opacity-0 ${ROW_CORNERS} ${s.row} ${s.one} [&_svg]:shrink-0`}>
                  {lifted.icon}
                  <span className="truncate">{lifted.label}</span>
                </GlassCard>
              )}
            </div>
          </>
        )}
      </div>
    </Tree>
  )
  const nothing = !items.length && (typeof empty === 'string' ? <GlassEmptyState size="sm" title={empty} className="m-auto" /> : empty)
  const spoken = onMove && (
    <span role="status" className="sr-only">
      {said}
    </span>
  )
  const width = placed(className)
  if (variant === 'glass') {
    return (
      <GlassCard {...SURFACE_CARD} className={`flex min-w-0 flex-col ${width} ${/(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[20px]'} [:where(&)]:text-start ${className}`}>
        {rows}
        <GlassScrollBar />
        {nothing}
        {spoken}
      </GlassCard>
    )
  }
  return (
    <GlassPanel className={`flex min-w-0 flex-col ${width} [:where(&)]:text-start ${className}`}>
      {rows}
      <GlassScrollBar />
      {nothing}
      {spoken}
    </GlassPanel>
  )
}

export default GlassTreeView
