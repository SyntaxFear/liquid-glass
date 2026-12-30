'use client'

// Rows in sight: of a list of any length only the rows that are seen, and some beside them, are in the
// page. GlassVirtualList and GlassJsonViewer stand on it.
//
// Every row lies at a place of its own (`top`) in a box as high as all of them. How high a row is, the
// page says: until it has been drawn once it counts as `estimated`. When one turns out another height, or
// rows come and go above, what one is looking at stays where it is.
//
// No browser scrolls a box of a million rows to its end: they stop at some millions of px. Past `TALLEST` the box
// is shorter than its rows, and `shift` is what is between the two: a turn of the wheel moves the rows by
// just as much, a pull at the bar by its share of the whole, and once it rests the two are matched again.
// COPY VERBATIM. MIT, see LICENSE.

/** The highest a box may be (px). The least any browser can do is about 17 million. */
export const TALLEST = 8_000_000
/** What is drawn above and below what is seen (px): as far as a quick turn of the wheel goes before the next frame. */
const BESIDE = 400
/** The rows of the first draw, which knows no height yet: a server's too (px). */
const FIRST = 800
/** A row that is gone to stands clear of the edge that fades (px): GlassScrollArea's. */
const FADE = 32
/** Once nothing has scrolled for so long (ms), a box that is shorter than its rows is matched with them. */
const RESTS = 150

export type RowKey = string | number
/** Which rows are drawn (`end` is past the last), and what is taken off their places. */
export type RowsView = { start: number; end: number; shift: number; version: number }
export type RowsAlign = 'start' | 'center' | 'end' | 'nearest'

/** Where each row stands: `starts[i]` to `starts[i + 1]`. */
export type RowsPlan = { keys: readonly RowKey[]; starts: Float64Array; estimated: number }

const planOf = (keys: readonly RowKey[], known: Map<RowKey, number>, estimated: number): RowsPlan => {
  const starts = new Float64Array(keys.length + 1)
  if (!known.size) for (let i = 0; i < keys.length; i++) starts[i + 1] = (i + 1) * estimated
  else for (let i = 0; i < keys.length; i++) starts[i + 1] = starts[i] + (known.get(keys[i]) ?? estimated)
  return { keys, starts, estimated }
}
/** The row a place (px) lies in. */
const rowAt = (starts: Float64Array, y: number) => {
  let low = 0
  let high = starts.length - 2
  while (low < high) {
    const middle = (low + high + 1) >> 1
    if (starts[middle] <= y) low = middle
    else high = middle - 1
  }
  return Math.max(0, low)
}
/** Its height as it is laid out: with its fraction, but not with the scale of a dialog that is still opening. */
const heightOf = (el: HTMLElement) => {
  const { height } = el.getBoundingClientRect()
  return Math.abs(height - el.offsetHeight) < 1 ? height : el.offsetHeight
}

/** One list's rows: `subscribe` and `view` are for `useSyncExternalStore`. */
export function createRows(first: number) {
  /** The heights that were seen, by key: a row that comes back, or moves, has its own again. */
  const known = new Map<RowKey, number>()
  const heard = new Set<() => void>()
  let plan: RowsPlan = { keys: [], starts: new Float64Array(1), estimated: first }
  let view: RowsView = { start: 0, end: Math.ceil(FIRST / Math.max(1, first)), shift: 0, version: 0 }
  let box: HTMLElement | null = null
  let list: HTMLElement | null = null
  let last = 0
  let timer = 0
  let goal: { index: number; align: RowsAlign; until: number } | null = null
  let guessed = false

  const total = () => plan.starts[plan.keys.length]
  const tall = () => Math.min(total(), TALLEST)
  /** Where the rows begin in the box: under its room. (As it is laid out: a dialog that opens is still scaled.) */
  const head = () => {
    let y = 0
    let el: Element | null = list
    for (; el && el !== box && el !== box?.offsetParent; el = (el as HTMLElement).offsetParent) y += (el as HTMLElement).offsetTop
    return box && el !== box ? y - box.offsetTop - box.clientTop : y
  }
  const most = () => (box ? Math.max(0, box.scrollHeight - box.clientHeight) : 0)
  const over = () => total() - tall()

  const tell = (next: RowsView) => {
    if (next.start === view.start && next.end === view.end && next.shift === view.shift && next.version === view.version) return
    view = next
    heard.forEach((hear) => hear())
  }
  /** Which rows are to be drawn now. */
  const look = (version = view.version) => {
    if (!box?.clientHeight) return tell({ ...view, end: Math.min(plan.keys.length, Math.max(view.end, view.start)), version })
    const top = box.scrollTop - head() + view.shift
    const n = plan.keys.length
    const start = n ? rowAt(plan.starts, top - BESIDE) : 0
    const end = n ? Math.min(n, rowAt(plan.starts, top + box.clientHeight + BESIDE) + 1) : 0
    tell({ start, end, shift: view.shift, version })
  }
  /** Goes to a place among the rows. Where the box is shorter than they are, it stands at its share of the way. */
  const goTo = (top: number) => {
    if (!box) return
    const all = most() + over()
    const to = Math.min(all, Math.max(0, top))
    const at = over() ? (to / Math.max(1, all)) * most() : to
    box.scrollTop = at
    last = box.scrollTop
    view = { ...view, shift: over() ? to - last : 0, version: view.version + 1 }
  }
  const top = () => (box ? box.scrollTop + view.shift : 0)
  const match = () => {
    if (!over()) return
    goTo(top())
    look()
    heard.forEach((hear) => hear())
  }
  const onScroll = () => {
    if (!box) return
    const now = box.scrollTop
    const went = now - last
    last = now
    if (over()) {
      // A pull at the bar goes over many screens at once; at an end of the box the rows are at their end too.
      if (Math.abs(went) > box.clientHeight * 2 || now <= 0 || now >= most() - 1) {
        const share = most() ? now / most() : 0
        const asked = share * (most() + over())
        const real = now + view.shift
        const near = Math.abs(went) <= box.clientHeight * 2
        if (near && Math.abs(asked - real) > 1) match()
        else view = { ...view, shift: asked - now, version: view.version + 1 }
      }
      clearTimeout(timer)
      timer = window.setTimeout(match, RESTS)
    } else if (view.shift) view = { ...view, shift: 0, version: view.version + 1 }
    look()
    heard.forEach((hear) => hear())
  }

  /** Changes the plan, and leaves what is seen where it is: the row at the top edge, or else the next that is still there. */
  const change = (next: RowsPlan, moved: boolean) => {
    if (!box || !list) return void (plan = next)
    const from = head()
    const at = top() - from
    const before = plan
    // (By the heights it had: a row that has grown already makes the box longer.)
    const atEnd = !moved && top() > 0 && at + box.clientHeight >= total() - 1
    const same = before.keys === next.keys
    // (At the very top one sees what comes in there, as a page does it.)
    let index = top() > 0 && before.keys.length ? rowAt(before.starts, at) : -1
    let away = 0
    if (index >= 0) {
      away = at - before.starts[index]
      if (!same) {
        const places = new Map<RowKey, number>()
        for (let i = next.keys.length - 1; i >= 0; i--) places.set(next.keys[i], i)
        let was = index
        while (was < before.keys.length && !places.has(before.keys[was])) was++
        if (was !== index) away = before.starts[was] !== undefined && was < before.keys.length ? at - before.starts[was] : 0
        index = was < before.keys.length ? places.get(before.keys[was])! : -1
      }
    }
    plan = next
    list.style.height = `${tall()}px`
    if (goal && performance.now() < goal.until) goTo(placeOf(goal.index, goal.align))
    else if (atEnd) goTo(most() + over())
    else if (index >= 0) goTo(from + plan.starts[index] + away)
    else goTo(top())
    look(view.version + 1)
  }

  const placeOf = (asked: number, align: RowsAlign) => {
    if (!box) return 0
    // (Gone to in the moment it is added: until it is among them, the last one.)
    const index = Math.min(plan.keys.length - 1, asked)
    const from = head()
    const [start, end] = [plan.starts[index] + from, plan.starts[index + 1] + from]
    const room = box.clientHeight
    const now = top()
    if (align === 'center') return (start + end - room) / 2
    if (align === 'end') return index === plan.keys.length - 1 ? Infinity : end - room + FADE
    if (align === 'start') return index ? start - FADE : 0
    if (start < now + FADE) return index ? start - FADE : 0
    return end > now + room - FADE ? (index === plan.keys.length - 1 ? Infinity : end - room + FADE) : now
  }

  const go = (index: number, align: RowsAlign) => {
    // (The rows there have not been drawn yet: until they have said how high they are, it is gone to again.)
    goal = { index, align, until: performance.now() + 500 }
    goTo(placeOf(index, align))
    look(view.version + 1)
  }

  return {
    subscribe: (hear: () => void) => {
      heard.add(hear)
      return () => void heard.delete(hear)
    },
    view: () => view,
    /** For a draw with other keys: it is taken over by `take` once that is in the page. */
    plan: (keys: readonly RowKey[]) => planOf(keys, known, plan.estimated),
    current: () => plan,
    take: (next: RowsPlan) => {
      if (next.keys === plan.keys) return
      // (Heights may have been heard since it was made.)
      change(planOf(next.keys, known, plan.estimated), true)
    },
    /** Hears of the rows that are drawn: their heights go into the plan. */
    measure: (rows: Iterable<[HTMLElement, RowKey]>) => {
      const news: { index: number; more: number }[] = []
      let sum = 0
      let count = 0
      for (const [el, key] of rows) {
        if (!el.isConnected || !el.getClientRects().length) continue
        const height = heightOf(el)
        sum += height
        count++
        const was = known.get(key)
        if (was !== undefined && Math.abs(was - height) < 0.1) continue
        known.set(key, height)
        const index = Number(el.dataset.index)
        // (One that is no longer where it was drawn: all are laid out again.)
        news.push({ index: plan.keys[index] === key ? index : -1, more: height - (was ?? plan.estimated) })
      }
      if (!news.length) return
      // The first rows say how high the others are likely to be. (Only once: another guess would move the bar with every row.)
      let estimated = plan.estimated
      if (!guessed && sum > 0) {
        guessed = true
        estimated = sum / count
      }
      if (estimated !== plan.estimated || news.some(({ index }) => index < 0)) return change(planOf(plan.keys, known, estimated), false)
      // Those under a row that is higher than was thought are lower by that. (Of a million, laying out each again takes as long as a frame.)
      news.sort((a, b) => a.index - b.index)
      const starts = plan.starts.slice()
      let more = 0
      let next = 0
      for (let i = news[0].index; i < plan.keys.length; i++) {
        while (next < news.length && news[next].index === i) more += news[next++].more
        starts[i + 1] += more
      }
      change({ ...plan, starts }, false)
    },
    bind: (to: HTMLElement, rows: HTMLElement) => {
      box = to
      list = rows
      last = to.scrollTop
      // What somebody takes hold of goes where they want.
      const free = () => void (goal = null)
      // The browser would go to where the end was before the rows there had their heights.
      const ends = (event: KeyboardEvent) => {
        const { key, target, defaultPrevented } = event
        if ((key !== 'Home' && key !== 'End') || defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
        const el = target as HTMLElement
        // (A field has its own use for them, and so has a list or a layer of yours in a row.)
        if (el.isContentEditable || el.closest('input,textarea,select,[role=menu],[role=listbox],[role=tablist],[role=radiogroup],[role=slider],[role=tree]') || el.closest('[popover],dialog') !== to.closest('[popover],dialog')) return
        event.preventDefault()
        go(key === 'End' ? plan.keys.length - 1 : 0, 'nearest')
      }
      const size = new ResizeObserver(() => {
        if (goal && performance.now() < goal.until) goTo(placeOf(goal.index, goal.align))
        look()
        heard.forEach((hear) => hear())
      })
      size.observe(to)
      to.addEventListener('scroll', onScroll, { passive: true })
      for (const type of ['wheel', 'pointerdown', 'keydown'] as const) to.parentElement!.addEventListener(type, free, { passive: true, capture: true })
      to.parentElement!.addEventListener('keydown', ends)
      look()
      return () => {
        to.parentElement?.removeEventListener('keydown', ends)
        size.disconnect()
        clearTimeout(timer)
        to.removeEventListener('scroll', onScroll)
        for (const type of ['wheel', 'pointerdown', 'keydown'] as const) to.parentElement?.removeEventListener(type, free, { capture: true })
        box = list = null
      }
    },
    scrollTo: (index: number, align: RowsAlign) => {
      if (plan.keys.length && Number.isFinite(index)) go(Math.max(0, Math.round(index)), align)
    },
    /** How far it is from what is seen to the end (px). */
    left: () => (box ? most() + over() - top() : Infinity),
  }
}
export type Rows = ReturnType<typeof createRows>
