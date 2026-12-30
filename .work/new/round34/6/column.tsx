import type { ReactNode } from 'react'

import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassPdfViewer } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassTopLoadingBar } from '@/components/liquid-glass/glass-top-loading-bar'

const never = () => new Promise<never>(() => {})
/** A column that scrolls, with more in it than fits. */
const Column = ({ children }: { children: ReactNode }) => (
  <div className="flex h-96 w-96 flex-col gap-4 overflow-y-auto">
    <GlassTopLoadingBar loading className="sticky top-0" id="bar" />
    {children}
    {Array.from({ length: 30 }, (_, i) => <p key={i}>A line of the page, number {i}</p>)}
  </div>
)
export const All = () => (
  <div className="flex gap-4">
    <Column><div id="slide" className="contents"><GlassSlideToConfirm onConfirm={() => {}}>Slide to pay</GlassSlideToConfirm></div></Column>
    <Column><div id="map" className="contents"><GlassMap aria-label="A map" tiles={() => null} /></div></Column>
  </div>
)
export const Paper = () => <Column><div id="pdf" className="contents"><GlassPdfViewer src="/x.pdf" load={never} aria-label="Paper" /></div></Column>
/** Told how to give way, they still do. */
export const Fill = () => <div className="flex h-60 w-96 flex-col"><p>Above</p><div id="map" className="contents"><GlassMap aria-label="A map" tiles={() => null} className="min-h-0 flex-1" /></div></div>
