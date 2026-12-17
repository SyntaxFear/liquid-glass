'use client'

// GlassResizablePanels — two or more panels side by side, or one over the other, with a line between
// them that is dragged to give one more room and the other less.
//
//   <GlassResizablePanels storageKey="mail" className="h-96">
//     <GlassResizablePanel defaultSize="240px" minSize="180px" maxSize={40} collapsible>…</GlassResizablePanel>
//     <GlassResizableHandle label="Resize the list" />
//     <GlassResizablePanel minSize={30}>…</GlassResizablePanel>
//   </GlassResizablePanels>
//
// A size is a share of the whole (`30`: 30%) or has a unit (`"240px"`, `"16rem"`), which holds while the
// window changes. A `collapsible` panel dragged past half of its least size snaps shut, and open again
// the same way; Enter on its line does it too. A double press on a line puts it back where it began, and
// `storageKey` has it where it was left on the next visit, from the first paint.
// GlassResizableHandle is the line: a hairline that is easy to take hold of, with a small capsule of
// glass on it that grows under the pointer. The panels are plain boxes: put the whole on a GlassPanel, or in
// something of yours, and what is longer than its panel in a GlassScrollArea. Panels can hold panels: where two lines meet, both move.
// UI SDK's Resizable owns the behaviour (the drag, over iframes and text too, the limits, the arrow
// keys, Home and End, ARIA). Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion a panel is shut
// or open at once. Without WebGL2 the capsule is a plain one. COPY VERBATIM.
// MIT — https://github.com/bilalgursen/liquid-glass

import { Resizable, ResizableHandle, ResizablePanel, createResizableController } from '@ui-sdk/react/resizable'
import { useEffect, useImperativeHandle, useLayoutEffect, useRef, useState, type ComponentProps, type CSSProperties, type MouseEvent, type ReactNode } from 'react'

import { getGlassEngine } from './engine'
import { GlassLayer, followGlass } from './glass-layer'
import { FOCUS, ownHeight, fills, SPRING, useWritten } from './glass-parts'

export { createResizableController }

export type GlassResizablePanelsProps = {
  children?: ReactNode
  /** Where the sizes are remembered in the browser (`localStorage`), as they are left. Not with a `layout` of yours. Default: nowhere. */
  storageKey?: string
  /** On the whole of it: its size. It fills its place by default. */
  className?: string
} & Omit<ComponentProps<typeof Resizable>, 'children' | 'className' | 'render' | 'autoSaveId' | 'storage'>

export type GlassResizablePanelProps = {
  children?: ReactNode
  /** On the box inside: its room (`p-4`), its colour. */
  className?: string
} & Omit<ComponentProps<typeof ResizablePanel>, 'children' | 'className' | 'render'>

export type GlassResizableHandleProps = {
  /** What a screen reader says for the line. Write it in the page's language. Default `Resize`. */
  label?: string
  /** The capsule of glass on the line. Default true. */
  grabber?: boolean
  /** On the line: a colour of your own (`text-*`), which it has at 15%. */
  className?: string
} & Omit<ComponentProps<typeof ResizableHandle>, 'children' | 'className' | 'render'>

// ── What is remembered ──────────────────────────────────────────────────────

const read = (key: string, count: number): number[] | null => {
  try {
    const kept: unknown = JSON.parse(localStorage.getItem(key) ?? 'null')
    return Array.isArray(kept) && kept.length === count && kept.every(Number.isFinite) ? kept : null
  } catch {
    return null
  }
}
const keep = (key: string, layout: number[]) => {
  try {
    localStorage.setItem(key, JSON.stringify(layout.map((size) => Math.round(size * 1000) / 1000)))
  } catch {}
}
/**
 * Run by the browser as it reads the page, before the panels: they have their sizes from the first paint.
 * (In a style sheet, so that React finds the elements as the server wrote them.)
 */
const WAS = `try{var k=document.currentScript.parentNode.dataset.glassPanels,s=document.createElement('style');s.textContent=JSON.parse(localStorage.getItem(k)).map(function(v,i){return '[data-glass-panels='+CSS.escape(k)+']>:nth-child('+(i+1)+' of [data-glass-resizable]){--resizable-panel-size:'+(+v)+'%}'}).join('');document.head.append(s)}catch(e){}`

// ── Where the panels began ──────────────────────────────────────────────────

/** (Not `data-glass-panel`: that is GlassPanel's, and one of yours in here would take itself for nested.) */
const panelsOf = (root: HTMLElement) => [...root.children].filter((el): el is HTMLElement => el instanceof HTMLElement && el.hasAttribute('data-glass-resizable'))
/** What each panel says of its size (%), and for those that say nothing `undefined`. */
const beginnings = (panels: HTMLElement[], upright: boolean) => {
  const room = panels.reduce((sum, el) => sum + (upright ? el.offsetHeight : el.offsetWidth), 0) || 1
  return panels.map((el) => {
    const size = el.dataset.glassResizable!
    const px = size.endsWith('rem') ? parseFloat(size) * parseFloat(getComputedStyle(document.documentElement).fontSize) : size.endsWith('px') ? parseFloat(size) : null
    return size === '' ? undefined : px === null ? parseFloat(size) : (px / room) * 100
  })
}
/** In a dialog that is still growing UI SDK reads the panels too small, and "240px" would come out as 260. */
const misread = (root: HTMLElement, panels: HTMLElement[]) => Math.abs(root.getBoundingClientRect().width / root.offsetWidth - 1) > 0.002 && panels.some((el) => /(px|rem)$/.test(el.dataset.glassResizable!))
/** All of them as they began: those that say nothing share what the others leave. */
const wholeOf = (sizes: (number | undefined)[]) => {
  const left = Math.max(0, 100 - sizes.reduce<number>((sum, size) => sum + (size ?? 0), 0))
  const share = left / Math.max(1, sizes.filter((size) => size === undefined).length)
  return sizes.map((size) => size ?? share)
}

/** How long a panel that snaps, or a line that is put back, is on its way (ms): `EASE`. */
const GLIDE = 250

export function GlassResizablePanels({ children, storageKey, className = '', controller, onLayoutChange, onLayoutCommit, onDoubleClickCapture, ref, ...rest }: GlassResizablePanelsProps) {
  const { layout, defaultLayout, orientation } = rest
  const upright = orientation === 'vertical'
  const root = useRef<HTMLDivElement>(null)
  useImperativeHandle(ref, () => root.current!, [])
  const [own] = useState(createResizableController)
  const control = controller ?? own
  const written = useWritten()
  const remembers = layout === undefined ? storageKey : undefined

  // A move that no hand makes is seen: for as long as it takes, the panels go to their new sizes instead of having them.
  const gliding = useRef(0)
  const glide = () => {
    const el = root.current!
    el.dataset.glassGliding = ''
    clearTimeout(gliding.current)
    gliding.current = window.setTimeout(() => delete el.dataset.glassGliding, GLIDE + 50)
    followGlass(el)
  }
  useEffect(() => () => clearTimeout(gliding.current), [])

  // What was left under this key, or where they begin. (UI SDK measures the panels in a microtask of its own, asked for before this one: both are before the first paint. It is no change of the visitor's, so nobody is told.)
  const restoring = useRef(false)
  const used = useRef(remembers)
  useLayoutEffect(() => {
    let there = true
    const another = used.current !== remembers
    used.current = remembers
    if (remembers === undefined && another) return
    queueMicrotask(() => {
      if (!there || !root.current) return
      const kept = remembers === undefined ? null : read(remembers, control.getLayout().length)
      const panels = panelsOf(root.current)
      const next = kept ?? (layout ? null : another || (!defaultLayout && misread(root.current, panels)) ? (defaultLayout ?? wholeOf(beginnings(panels, upright))) : null)
      if (!next) return
      restoring.current = true
      control.setLayout(next)
      restoring.current = false
    })
    return () => {
      there = false
    }
    // (Only for another key: the rest is as it is at that moment.)
  }, [remembers])

  // A double press puts the line back, between the two panels it parts; the others stay as they are. (UI SDK would shut a panel.)
  const putBack = (event: MouseEvent<HTMLDivElement>) => {
    onDoubleClickCapture?.(event)
    const handle = (event.target as Element).closest('[role=separator]')
    if (event.defaultPrevented || !root.current || handle?.parentElement !== root.current || handle.hasAttribute('data-disabled')) return
    event.preventDefault()
    const panels = panelsOf(root.current)
    const i = panels.filter((el) => el.compareDocumentPosition(handle) & Node.DOCUMENT_POSITION_FOLLOWING).length - 1
    const now = control.getLayout()
    if (i < 0 || i + 1 >= now.length) return
    const began = defaultLayout ?? beginnings(panels, upright)
    const both = now[i] + now[i + 1]
    const first = began[i] ?? (began[i + 1] === undefined ? both / 2 : both - began[i + 1]!)
    glide()
    control.setLayout(now.map((size, at) => (at === i ? first : at === i + 1 ? both - first : size)))
  }

  return (
    <Resizable
      ref={root}
      data-glass-panels={remembers ?? ''}
      controller={control}
      onLayoutChange={(next, details) => {
        if (restoring.current) return
        // Under the hand it is where the hand is; but a panel that snaps goes there, and so does what a key or a button does.
        const snaps = () => panelsOf(root.current!).some((el, i) => el.hasAttribute('data-collapsed') !== control.isCollapsed(i))
        if (root.current && details.reason !== 'resize') {
          if (details.reason !== 'drag' || snaps()) glide()
          else followGlass(root.current)
        }
        onLayoutChange?.(next, details)
      }}
      onLayoutCommit={(next, details) => {
        if (restoring.current) return
        if (remembers !== undefined) keep(remembers, next)
        onLayoutCommit?.(next, details)
      }}
      onDoubleClickCapture={putBack}
      className={`${fills(className)} ${ownHeight(className) ? '' : 'h-full'} ${upright ? '[container-type:size]' : '[container-type:inline-size]'} ${className}`}
      {...rest}
    >
      {written && remembers !== undefined && (
        // (html-ok: a line of this file's own; the name is read from the element, not written into the script.)
        <script dangerouslySetInnerHTML={{ __html: WAS }} />
      )}
      {children}
    </Resizable>
  )
}

/** One of the panels: a plain box, cut to its size. It has `data-collapsed` while it is shut. */
export function GlassResizablePanel({ children, className = '', defaultSize, minSize, collapsedSize = 0, ...rest }: GlassResizablePanelProps) {
  // On its way shut, what is in it keeps the width it had at its least and fades: nothing wraps anew.
  const goes = rest.collapsible && parseFloat(`${collapsedSize}`) === 0
  const least = typeof minSize === 'number' || /%$/.test(minSize ?? '') ? parseFloat(`${minSize}`) : null
  return (
    <ResizablePanel
      data-glass-resizable={defaultSize ?? ''}
      defaultSize={defaultSize}
      minSize={minSize}
      collapsedSize={collapsedSize}
      className="overflow-clip motion-safe:[[data-glass-gliding]>&]:transition-[flex-basis] motion-safe:[[data-glass-gliding]>&]:duration-[250ms] motion-safe:[[data-glass-gliding]>&]:ease-[cubic-bezier(0.2,0.8,0.2,1)]"
      {...rest}
    >
      <div
        className={`size-full ${goes ? 'transition-opacity duration-150 [[data-collapsed]>&]:opacity-0 [[data-orientation=horizontal]>&]:min-w-(--glass-panel-least-x) [[data-orientation=vertical]>&]:min-h-(--glass-panel-least-y)' : ''} ${className}`}
        style={goes && minSize !== undefined ? ({ '--glass-panel-least-x': least === null ? minSize : `${least}cqi`, '--glass-panel-least-y': least === null ? minSize : `${least}cqb` } as CSSProperties) : undefined}
      >
        {children}
      </div>
    </ResizablePanel>
  )
}

/**
 * 5 × 36 px, and 8 × 42 on the kit's spring under the pointer. Beside a panel that is shut it stands
 * inside the edge, not half out of it. It is glass in a colour of its own: it is seen on any panel, and
 * takes no picture of the page while it moves over it.
 */
const GRABBER =
  'pointer-events-none absolute! top-1/2 left-1/2 rounded-full bg-[#8e8e93] [--long:36px] [--thick:5px] group-data-disabled/handle:hidden group-data-dragging/handle:[--long:42px] group-data-dragging/handle:[--thick:8px] group-data-hovering/handle:[--long:42px] group-data-hovering/handle:[--thick:8px] group-data-[orientation=horizontal]/handle:h-(--long) group-data-[orientation=horizontal]/handle:w-(--thick) group-data-[orientation=vertical]/handle:h-(--thick) group-data-[orientation=vertical]/handle:w-(--long) [translate:calc(-50%+var(--in,0px)*var(--across,0))_calc(-50%+var(--in,0px)*var(--down,0))] group-data-[orientation=horizontal]/handle:[--across:1] group-data-[orientation=horizontal]/handle:rtl:[--across:-1] group-data-[orientation=vertical]/handle:[--down:1] [[inert]+*>&]:[--in:6px] [*:has(+[inert])>&]:[--in:-6px] group-focus-visible/handle:outline-2 group-focus-visible/handle:outline-offset-2 group-focus-visible/handle:outline-[#3291FF] [transition:width_.15s_cubic-bezier(0.23,1,0.32,1),height_.15s_cubic-bezier(0.23,1,0.32,1),translate_.25s_cubic-bezier(0.2,0.8,0.2,1)] group-data-dragging/handle:[transition:width_.6s_var(--spring),height_.6s_var(--spring),translate_.25s_cubic-bezier(0.2,0.8,0.2,1)] group-data-hovering/handle:[transition:width_.6s_var(--spring),height_.6s_var(--spring),translate_.25s_cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:[transition:none]!'

/** The line between two panels. Its reach (10 px for a mouse, 24 for a finger) is UI SDK's, and here also what a double press takes. */
export function GlassResizableHandle({ label = 'Resize', grabber = true, className = '', onPointerDown, ...rest }: GlassResizableHandleProps) {
  return (
    <ResizableHandle
      aria-label={label}
      // (A line is taken hold of and not pressed: no light stays on the panel where the drag began.)
      data-drawer-no-drag=""
      data-carousel-no-drag=""
      onPointerDown={(event) => {
        onPointerDown?.(event)
        getGlassEngine()?.dim(event.pointerId)
      }}
      // With `grabber={false}` the line is all there is to say that it is held, and 15% to 30% is how it says so.
      // (The line is drawn over the handle, not as its ground: the capsule would read its light from that. Beside a panel that is shut it is the edge of the whole, which has one of its own.)
      className={`group/handle relative z-1 after:absolute after:inset-0 after:-z-1 after:bg-current/15 after:transition-[opacity,background-color] after:duration-150 before:absolute data-dragging:after:bg-current/30 data-hovering:after:bg-current/30 has-[+[inert]]:after:opacity-0 [[inert]+&]:after:opacity-0 data-[orientation=horizontal]:w-px data-[orientation=horizontal]:before:-inset-x-[4.5px] data-[orientation=horizontal]:before:inset-y-0 data-[orientation=vertical]:h-px data-[orientation=vertical]:before:inset-x-0 data-[orientation=vertical]:before:-inset-y-[4.5px] pointer-coarse:data-[orientation=horizontal]:before:-inset-x-[11.5px] pointer-coarse:data-[orientation=vertical]:before:-inset-y-[11.5px] ${grabber ? 'outline-none' : FOCUS} ${className}`}
      {...rest}
    >
      {grabber && (
        <span data-glass-host="" onTransitionRun={(event) => followGlass(event.currentTarget)} className={GRABBER} style={{ '--spring': SPRING } as CSSProperties}>
          <GlassLayer material="tinted" swell={false} />
        </span>
      )}
    </ResizableHandle>
  )
}

export default GlassResizablePanels
