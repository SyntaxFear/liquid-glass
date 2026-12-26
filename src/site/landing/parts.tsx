import { memo, useEffect, useRef, useState, type ComponentType } from 'react'
import { tiles } from 'virtual:docs/tiles'

import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { cn } from '@/lib/utils'

import { renewed } from '../fresh'
import { LANDING } from './copy'

// What the sections of the landing page share: the page's width, its headings, and a component
// that comes to life as it comes near.

export const section = '-scroll-mt-10 py-28 sm:py-44'
export const more = 'inline-flex items-center gap-1 text-[17px] font-medium text-[#0066cc] underline-offset-4 hover:underline dark:text-[#4da3ff]'

/** The page's own width: wider than the docs' column, with no rails. */
export const page = 'mx-auto w-full max-w-[1240px] px-5 sm:px-8'
export const h2 = 'text-[clamp(40px,5.8vw,80px)] leading-[1] font-semibold tracking-[-0.05em] text-balance text-foreground'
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
/** Fetches the first example of a component's page; it is there at once the second time. */
export async function loadDemo(slug: string) {
  const tile = tiles[slug]
  if (!loaded.has(slug)) loaded.set(slug, (typeof tile === 'function' ? await tile() : tile).default)
  return loaded.get(slug)!
}

/**
 * The first example of a component's page, by its slug: the same file. It is fetched and put in the
 * page once `on` says so, and never on the server: the landing page would else bring the whole kit.
 * Its place is never left empty: what cannot be fetched says so, and can be asked for again.
 */
export const LiveDemo = memo(function LiveDemo({ slug, on }: { slug: string; on: boolean }) {
  const [Demo, setDemo] = useState<ComponentType | null>(() => (on && loaded.get(slug)) || null)
  // (One that is there already comes with what it stands in; one that had to be fetched fades in.)
  const [late] = useState(!Demo)
  const [lost, setLost] = useState(false)
  const [tries, setTries] = useState(0)
  useEffect(() => {
    if (!on) return
    let live = true
    loadDemo(slug).then(
      (demo) => live && (setLost(false), setDemo(() => demo)),
      () => live && renewed().then(() => live && setLost(true)),
    )
    return () => {
      live = false
    }
  }, [slug, on, tries])
  useEffect(() => {
    if (!lost) return
    const again = () => setTries((n) => n + 1)
    addEventListener('online', again)
    return () => removeEventListener('online', again)
  }, [lost])
  if (lost && !Demo) {
    const t = LANDING.pieces
    return (
      <GlassEmptyState size="sm" kind="offline" title={t.lost} actions={<GlassEmptyStateAction onClick={() => setTries((n) => n + 1)}>{t.again}</GlassEmptyStateAction>}>
        {t.lostText}
      </GlassEmptyState>
    )
  }
  // (Fades in with opacity alone: glass is measured where it stands.)
  return Demo && <div data-live="" className={cn('flex w-full min-w-0 items-center justify-center', late && 'arrive')}><Demo /></div>
})
