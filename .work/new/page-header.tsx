import { useEffect, useState, type ReactNode } from 'react'

import { GlassPageHeader, GlassPageHeaderBack, type GlassPageHeaderProps } from '@/components/liquid-glass/glass-page-header'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

type W = Window & { el?: unknown; use?: (o: Partial<GlassPageHeaderProps>) => void; calls?: number; pressed?: string[] }
const w = () => window as W

const Rest = ({ colour = '#0f3d86', high = 2400 }) => <div className="rounded-2xl" style={{ height: high, background: colour }} />

export const Basic = () => (
  <GlassPageHeader title="Svaneti" description="Six days on foot." back={<GlassPageHeaderBack href="#trips">Trips</GlassPageHeaderBack>} actions={<GlassSoftButton size="lg">Book</GlassSoftButton>} />
)
export const Empty = () => <GlassPageHeader title="Settings" />
const LONG = 'Donaudampfschifffahrtsgesellschaftskapitänskajütentürschlüsselloch'
export const Long = () => (
  <GlassPageHeader
    title={`${LONG} and a good deal more to say`}
    description={LONG}
    back={<GlassPageHeaderBack href="#trips">{LONG}</GlassPageHeaderBack>}
    actions={<GlassSoftButton size="lg">Book</GlassSoftButton>}
  >
    {LONG.slice(0, 20)} مدينة
  </GlassPageHeader>
)
const Mine = ({ children, ...rest }: { children?: ReactNode; href?: string }) => (
  <a data-router="" {...rest}>
    {children}
  </a>
)
/** `use` gives it other props. */
export function Page() {
  const [more, use] = useState<Partial<GlassPageHeaderProps>>({})
  useEffect(() => void Object.assign(w(), { use, pressed: [] }), [])
  const press = (what: string) => () => void w().pressed?.push(what)
  return (
    <main className="px-4">
      <GlassPageHeader
        ref={(el) => void (w().el = el)}
        id="mine"
        data-mine=""
        style={{ marginTop: 7 }}
        title="Svaneti"
        description="Six days on foot."
        back={
          <GlassPageHeaderBack asChild onClick={press('back')}>
            <Mine href="#router">Trips</Mine>
          </GlassPageHeaderBack>
        }
        actions={<GlassSoftButton size="lg" onClick={press('book')}>Book</GlassSoftButton>}
        {...more}
      >
        <button onClick={press('chip')}>A chip</button>
      </GlassPageHeader>
      <button onClick={press('page')}>On the page</button>
      <Rest />
    </main>
  )
}
export const Bare = () => (
  <main>
    <GlassPageHeader title="Settings" />
    <Rest />
  </main>
)
export const InBox = () => (
  <div className="h-80 overflow-y-auto" id="box">
    <div className="px-4 pt-3">
      <Basic />
      <Rest colour="#111" />
    </div>
  </div>
)
export const Sections = () => (
  <>
    {['One', 'Two'].map((title) => (
      <section key={title} id={title}>
        <GlassPageHeader level={2} title={title} />
        <Rest high={900} />
      </section>
    ))}
  </>
)
/** Little room between the way back and two buttons with words. */
export const Tight = () => (
  <>
    <GlassPageHeader
      title="Svaneti"
      back={<GlassPageHeaderBack href="#back">Trips</GlassPageHeaderBack>}
      actions={
        <>
          <GlassSoftButton size="lg">Share it</GlassSoftButton>
          <GlassSoftButton size="lg">Save it</GlassSoftButton>
        </>
      }
    />
    <div className="h-[1600px]" />
  </>
)
