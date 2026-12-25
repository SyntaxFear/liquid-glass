import { useEffect, useRef, useState } from 'react'

import { GlassScrollProgress, type GlassScrollProgressProps } from '@/components/liquid-glass/glass-scroll-progress'

type W = Window & { el?: unknown; set?: (o: Partial<{ high: number; article: boolean; more: GlassScrollProgressProps }>) => void }
const w = () => window as W

const Block = ({ high, colour = '#0f3d86' }: { high: number; colour?: string }) => <div style={{ height: high, minWidth: 40, background: colour }} />

export const Basic = () => (
  <>
    <GlassScrollProgress />
    <Block high={1600} />
  </>
)
export const Still = () => <GlassScrollProgress />
/** `set` says how high the page is, whether there is an article in it, and gives other props. */
export function Page() {
  const [{ high, article, more }, put] = useState<{ high: number; article: boolean; more: GlassScrollProgressProps }>({ high: 2000, article: true, more: {} })
  useEffect(() => void (w().set = (o) => put((was) => ({ ...was, ...o }))), [])
  return (
    <>
      <GlassScrollProgress ref={(el) => void (w().el = el)} id="mine" data-mine="" style={{ marginTop: 0 }} {...more} />
      <Block high={400} />
      {article && (
        <article>
          <Block high={high} colour="#ddd" />
        </article>
      )}
      <Block high={400} />
    </>
  )
}
export function Boxes() {
  const text = useRef<HTMLElement>(null)
  return (
    <>
      <div className="relative" id="beside">
        <GlassScrollProgress className="absolute" />
        <div className="h-60 overflow-y-auto">
          <Block high={900} />
        </div>
      </div>
      <div className="h-60 overflow-y-auto" id="inside">
        <GlassScrollProgress className="sticky top-0" />
        <Block high={900} />
      </div>
      <div className="relative" id="text">
        <GlassScrollProgress className="absolute" from={text} color="rgb(200 0 0)" />
        <div className="h-60 overflow-y-auto">
          <article ref={text}>
            <Block high={500} />
          </article>
          <Block high={900} />
        </div>
      </div>
      <div className="relative mt-[1200px]" id="low">
        <GlassScrollProgress className="absolute" />
        <div ref={(el) => void (el && (el.scrollTop = 330))} className="h-60 overflow-y-auto">
          <Block high={900} />
        </div>
      </div>
    </>
  )
}
/** An app: the page stands still, and a part of it scrolls. */
export const App = () => (
  <div className="fixed inset-0 flex flex-col">
    <GlassScrollProgress />
    <main className="min-h-0 flex-1 overflow-y-auto" id="app">
      <Block high={3000} />
    </main>
  </div>
)
