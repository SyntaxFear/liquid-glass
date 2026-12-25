import { memo, useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react'
import { tiles } from 'virtual:docs/tiles'

import { cn } from '@/lib/utils'

// What the sections of the landing page share: the page's width, its headings, and a component
// that comes to life as it comes near.

/** The page's own width: wider than the docs' column, with no rails. */
export const page = 'mx-auto w-full max-w-[1240px] px-5 sm:px-8'
export const h2 = 'text-[clamp(38px,5.4vw,72px)] leading-[1.02] font-semibold tracking-[-0.045em] text-balance text-foreground'
export const lead = 'text-[17px] leading-[1.5] tracking-[-0.01em] text-pretty text-muted-foreground sm:text-[21px]'

export function Heading({ title, text, className }: { title: string; text?: string; className?: string }) {
  return (
    <div className={cn('rise mx-auto flex max-w-[48rem] flex-col items-center gap-5 px-5 text-center', className)}>
      <h2 className={h2}>{title}</h2>
      {text && <p className={cn(lead, 'max-w-[38rem] text-balance')}>{text}</p>}
    </div>
  )
}

/** True from the first time the element is within `margin` of the view. */
export function useNear<T extends Element>(margin = '60% 0px') {
  const ref = useRef<T>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    if (near) return
    const io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && setNear(true), { rootMargin: margin })
    io.observe(ref.current!)
    return () => io.disconnect()
  }, [near, margin])
  return [ref, near] as const
}

const loaded = new Map<string, ComponentType>()

/**
 * The first example of a component's page, by its slug: the same file. It is fetched and put in the
 * page once `on` says so, and never on the server: the landing page would else bring the whole kit.
 */
export const LiveDemo = memo(function LiveDemo({ slug, on }: { slug: string; on: boolean }) {
  const [Demo, setDemo] = useState<ComponentType | null>(null)
  useEffect(() => {
    if (!on) return
    let live = true
    const show = (demo: ComponentType) => {
      loaded.set(slug, demo)
      if (live) setDemo(() => demo)
    }
    const tile = tiles[slug]
    if (loaded.has(slug)) show(loaded.get(slug)!)
    else if (typeof tile === 'function') tile().then((m) => show(m.default), () => {})
    else show(tile.default)
    return () => {
      live = false
    }
  }, [slug, on])
  // (Fades in with opacity alone: glass is measured where it stands.)
  return Demo && <div className="arrive flex w-full min-w-0 items-center justify-center"><Demo /></div>
})

/** A part of the page that is fetched once it is near: what it is made of is not in the script the page starts with. */
export function Later<P extends object>({ load, props, className }: { load: () => Promise<ComponentType<P>>; props: P; className: string }) {
  const [ref, near] = useNear<HTMLDivElement>('120% 0px')
  const [Part, setPart] = useState<ComponentType<P> | null>(null)
  useEffect(() => {
    if (near) load().then((part) => setPart(() => part), () => {})
  }, [near, load])
  return (
    <div ref={ref} className={className}>
      {Part && <div className="arrive"><Part {...props} /></div>}
    </div>
  )
}

/** Something under or behind glass has moved without a scroll: the glass looks again, for as long as it goes on. */
export function look(box: HTMLElement | null, ms = 0) {
  const start = performance.now()
  const step = () => {
    if (!box?.isConnected) return
    box.dispatchEvent(new Event('scroll'))
    if (performance.now() - start < ms) requestAnimationFrame(step)
  }
  step()
}

/** A stage a component stands on. */
export const Stage = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn('relative overflow-hidden rounded-[28px] bg-stage sm:rounded-[36px]', className)}>{children}</div>
)
