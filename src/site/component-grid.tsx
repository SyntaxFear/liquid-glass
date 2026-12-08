import { Fragment, Suspense, memo, use, useEffect, useLayoutEffect, useRef, useState, type ComponentType } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight02Icon } from '@hugeicons/core-free-icons'
import { tiles } from 'virtual:docs/tiles'

import type { Tile as TileData } from '@/docs/site-data'

import type { Locale } from './i18n'
import { DocLink } from './links'
import { UI } from './ui'

// The components as live tiles, by kind: the page of all components.
// Each tile renders the component's hero demo (the same file its docs page shows), centred
// on a quiet neutral stage: colour lives only inside the demos, where the glass bends it.

const onScreen = (el: Element) => {
  const r = el.getBoundingClientRect()
  return r.bottom > 0 && r.top < innerHeight
}

/*
 * A tile's demo comes when the tile is within a screen of the view, its script with it: a page of
 * every component would else load the whole kit and run all of it at once. Until then the server's
 * page shows the demo as it was written there, so nothing is empty and nothing changes its height;
 * React takes it over where it stands (a Suspense boundary waits with that for as long as its
 * demo is not there). A page one comes to by a link has empty stages where the demos will be.
 */
const arriving = new WeakMap<Element, () => void>()
let near: IntersectionObserver | null = null
function whenNear(el: Element, come: () => void) {
  near ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) arriving.get(e.target)?.()
    },
    { rootMargin: '100% 0px' },
  )
  arriving.set(el, come)
  near.observe(el)
  return () => {
    near?.unobserve(el)
    arriving.delete(el)
  }
}

/** The demo of a tile, and how to call it. */
function lazyDemo(slug: string) {
  const tile = tiles[slug]
  if (typeof tile !== 'function') return { demo: tile.default, come: () => {} }
  let ready: (demo: ComponentType) => void
  const demo = new Promise<ComponentType>((r) => (ready = r))
  let asked = false
  const come = () => {
    if (asked) return
    asked = true
    // (It could not be had: the tile keeps what it shows, and asks again the next time it comes near.)
    tile().then((m) => ready(m.default), () => (asked = false))
  }
  return { demo, come }
}

function Demo({ demo }: { demo: ComponentType | Promise<ComponentType> }) {
  const Component = demo instanceof Promise ? use(demo) : demo
  return <Component />
}

/** Memo: a boundary that waits is drawn anew, empty, when what is around it is rendered again with other props. */
/** How tall a tile's demo was as its page was left, for when one comes back to it: empty and shorter, it would put another component under the reader's eyes. */
const tall = new Map<string, number>()

const Stage = memo(function Stage({ slug, className }: { slug: string; className: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [{ demo, come }] = useState(() => lazyDemo(slug))
  useEffect(() => whenNear(box.current!, come), [come])
  useLayoutEffect(() => {
    const el = box.current!
    return () => {
      const { paddingTop, paddingBottom } = getComputedStyle(el)
      tall.set(slug, el.clientHeight - parseFloat(paddingTop) - parseFloat(paddingBottom))
    }
  }, [slug])
  return (
    <div ref={box} className={className}>
      <Suspense fallback={<div style={{ height: tall.get(slug) }} />}>
        <Demo demo={demo} />
      </Suspense>
    </div>
  )
})

/**
 * The keys some demos take wherever the focus is: Sidebar's ⌘B, the shortcuts of Command's rows, Escape
 * in Action Bar. A page of tiles is not their page, so one that is off the screen does not hear them:
 * else ⌘B would fold a sidebar nobody sees, and the browser would not do what it does with that key.
 */
const TAKES: Record<string, (event: KeyboardEvent, mod: boolean) => boolean> = {
  sidebar: ({ code }, mod) => mod && code === 'KeyB',
  command: ({ code }, mod) => mod && /^Key[LIE]$/.test(code),
  'action-bar': ({ key }) => key === 'Escape',
}
function useQuietKeys() {
  useEffect(() => {
    const hush = (event: KeyboardEvent) => {
      if (event.target !== document.body) return
      for (const slug in TAKES) {
        if (!TAKES[slug](event, event.metaKey || event.ctrlKey)) continue
        const tile = document.querySelector(`[data-tile="${slug}"]`)
        if (tile && !onScreen(tile)) event.stopImmediatePropagation()
      }
    }
    // (On the window as the key comes down, before anything on the page.)
    addEventListener('keydown', hush, { capture: true })
    return () => removeEventListener('keydown', hush, { capture: true })
  }, [])
}

function Tile({ page, locale, wide = false, inspector = false }: { page: TileData; locale: Locale; wide?: boolean; inspector?: boolean }) {
  return (
    <article data-tile={page.slug} className={`group/tile @container relative flex min-w-0 flex-col overflow-hidden rounded-[28px] bg-stage ${wide ? 'sm:col-span-2' : ''}`}>
      <Stage
        slug={page.slug}
        // (A demo marked data-bleed runs edge to edge in any tile.)
        className={`flex w-full flex-1 items-center justify-center pt-16 pb-2 sm:pt-24 px-5 sm:px-6 sm:pb-6 has-[>[data-bleed]:not([data-bleed=y])]:px-0! ${
          inspector ? 'min-h-[360px] sm:min-h-[520px]' : wide ? 'min-h-[320px] sm:min-h-[460px]' : 'min-h-[280px] sm:min-h-[420px]'
        }`}
      />
      {inspector && <Inspector locale={locale} />}
      <DocLink
        page={page}
        locale={locale}
        aria-label={`${UI[locale].docs.open}: ${page.title}`}
        // Under the stage at every width: a long signature (two or three lines in Turkish) never covers the demo or takes its presses.
        className="group/link relative flex items-end justify-between gap-6 px-7 pt-4 pb-6"
      >
        <span className="flex min-w-0 flex-col gap-1">
          <span className="text-[19px] leading-tight font-semibold tracking-[-0.02em] text-foreground">{page.title}</span>
          <span className="max-w-[40ch] text-body-sm leading-snug text-muted-foreground">{page.signature}</span>
        </span>
        <span
          aria-hidden
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-foreground/[0.06] text-foreground transition-[background-color,translate] duration-150 group-hover/link:bg-foreground/[0.11] motion-safe:group-hover/link:translate-x-0.5"
        >
          <HugeiconsIcon icon={ArrowRight02Icon} className="size-4" />
        </span>
      </DocLink>
    </article>
  )
}

/**
 * Design-inspector notes either side of the Press scene (a 576px box), on the rows 20px
 * above and below its centre, where the scene's grid lines run. Only when the tile has room.
 */
function Inspector({ locale }: { locale: Locale }) {
  const i = UI[locale].inspector
  const note = 'flex h-0 items-center gap-2.5 font-mono text-micro whitespace-nowrap text-muted-foreground'
  const line = 'h-px w-10 bg-[linear-gradient(to_right,var(--border-strong)_50%,transparent_0)] bg-[size:4px_1px]'
  const dot = 'size-[5px] rounded-full bg-foreground/35'
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden @min-[1080px]:block">
      <div className="absolute top-1/2 right-[calc(50%+312px)] flex flex-col items-end">
        {[i.material, i.size].map((n, k) => (
          <span key={n} className={note} style={{ translate: `0 ${k ? 20 : -20}px` }}>
            {n}
            <span className={line} />
            <span className={dot} />
          </span>
        ))}
      </div>
      <div className="absolute top-1/2 left-[calc(50%+312px)] flex flex-col items-start">
        {[i.spring, i.refract].map((n, k) => (
          <span key={n} className={note} style={{ translate: `0 ${k ? 20 : -20}px` }}>
            <span className={dot} />
            <span className={line} />
            {n}
          </span>
        ))}
      </div>
    </div>
  )
}

// Tiles that run full width wherever they come: a row of slides needs the room, and so do those that are
// made of two parts side by side, or of columns: in half a row they show what they do when there is no
// room, not what they are.
const WIDE = new Set(['carousel', 'navbar', 'sidebar', 'table-of-contents', 'table', 'data-table', 'kanban', 'event-calendar', 'resizable-panels'])

/**
 * Each kind under its name. In it the tiles go two by two, but for Press, which comes first, and the
 * ones in WIDE, which take a row each; a tile left without a neighbour moves up beside the
 * last one alone (`grid-flow-dense`), and an odd one out at the end runs full width too.
 */
export function ComponentGrid({ locale, kinds }: { locale: Locale; kinds: { id: string; title: string; tiles: TileData[] }[] }) {
  useQuietKeys()
  return kinds.map((kind, k) => {
    const first = k === 0 ? kind.tiles[0] : null
    const narrow = kind.tiles.filter((p) => p !== first && !WIDE.has(p.slug))
    const odd = narrow.length % 2 === 1 ? narrow[narrow.length - 1] : null
    return (
      <Fragment key={kind.id}>
        <h2 id={kind.id} className="scroll-mt-24 pt-10 text-title font-semibold tracking-[-0.02em] text-foreground">
          {kind.title}
        </h2>
        <div className="grid grid-flow-dense gap-3 sm:grid-cols-2">
          {kind.tiles.map((p) => (
            <Tile key={p.slug} page={p} locale={locale} wide={p === first || WIDE.has(p.slug) || p === odd} inspector={p === first} />
          ))}
        </div>
      </Fragment>
    )
  })
}
