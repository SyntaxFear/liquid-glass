import { Link } from '@tanstack/react-router'
import { useRef, type ReactNode } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { CATALOG, pageBySlug } from '@/docs/nav'


import { DocLink } from '../links'
import { turnTheme, useTheme, warmTheme } from '../theme'
import { LANDING } from './copy'
import { colours, css, type Shape } from './liquid'
import { FIRST, Liquid, LiquidHome, moodNow, setMood, splash, useMood } from './liquid.tsx'
import { h2, lead, page } from './parts'

const SHAPES: Shape[] = ['one', 'many', 'ring', 'wave']

/** One control, and the piece it is. */
function Row({ name, slug, children }: { name: string; slug: string; children: ReactNode }) {
  const piece = pageBySlug(slug)!
  return (
    <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-5 gap-y-3">
      <div className="shrink-0">
        <p className="text-[17px] leading-tight font-semibold tracking-[-0.02em] text-foreground">{name}</p>
        <DocLink page={piece} className="text-[13px] text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
          {piece.title}
        </DocLink>
      </div>
      {children}
    </div>
  )
}

// (Each control is rendered for what it shows alone: the knob is turned through hundreds of values.)
function ShapeTabs() {
  const t = LANDING.play
  return <GlassTabs aria-label={t.shape} size="md" value={useMood('shape')} onValueChange={toShape} options={OPTIONS} className="-mx-1" />
}
const OPTIONS = SHAPES.map((value) => ({ value, label: LANDING.play.shapes[value] }))
const toShape = (shape: Shape) => setMood({ shape })

function HueKnob() {
  const hue = useMood('hue')
  return <GlassKnob aria-label={LANDING.play.colour} min={0} max={360} step={1} value={hue} defaultValue={FIRST.hue} onValueChange={(to) => setMood({ hue: to })} color={css(colours(hue)[1])} showValue={false} />
}

function MoodSlider() {
  return <RangeSlider label="" ariaLabel={LANDING.play.mood} min={0} max={100} value={Math.round(useMood('wild') * 100)} onChange={(to) => setMood({ wild: to / 100 })} showValue={false} color={css(colours(useMood('hue'))[1])} />
}

const surprise = () => {
  const { shape, hue } = moodNow()
  const others = SHAPES.filter((s) => s !== shape)
  setMood({ shape: others[Math.floor(Math.random() * others.length)], hue: Math.round((hue + 60 + Math.random() * 240) % 360), wild: Math.round(Math.random() * 90) / 100 })
}

function Controls() {
  const t = LANDING.play
  const [theme] = useTheme()
  const dark = useRef<HTMLDivElement>(null)
  return (
    <div className="flex w-full max-w-[25rem] flex-col gap-7">
      <Row name={t.shape} slug="tabs">
        <ShapeTabs />
      </Row>
      <Row name={t.colour} slug="knob">
        <HueKnob />
      </Row>
      <Row name={t.mood} slug="slider">
        <div className="w-full max-w-[13.5rem]">
          <MoodSlider />
        </div>
      </Row>
      <Row name={t.dark} slug="switch">
        {/* (Switch takes its name from its label alone, and here that stands at the start of the row.) */}
        <div ref={dark} onPointerEnter={warmTheme}>
          <label className="flex">
            <span className="sr-only">{t.dark}</span>
            <Switch label="" checked={theme === 'dark'} onChange={(on) => turnTheme(on ? 'dark' : 'light', dark.current!)} />
          </label>
        </div>
      </Row>
      <div className="mt-2 flex flex-wrap gap-3">
        <GlassButton size="lg" material="tinted" className="bg-foreground text-background" onClick={splash}>
          {t.splash}
        </GlassButton>
        <GlassButton size="lg" onClick={surprise}>
          {t.surprise}
        </GlassButton>
      </div>
    </div>
  )
}

/** The first two screens share one body of liquid: it is met in the first, and played with in the second. */
export function Opening() {
  const t = LANDING
  return (
    <div className="relative isolate">
      {/* (It stays while the two go by. `lvh`: a phone's own bar comes and goes over it.) */}
      <Liquid glass className="sticky inset-auto top-0 -z-10 -mb-[100lvh] h-lvh w-full" />
      <section className="relative flex min-h-[max(660px,100svh)] flex-col items-center px-5 pt-[clamp(104px,15svh,160px)] pb-8 text-center">
        <h1 className="text-[clamp(52px,9vw,124px)] leading-[0.95] font-semibold tracking-[-0.06em] text-balance text-foreground">{t.hero.title}</h1>
        <p className={`${lead} mt-6 max-w-[33rem] text-balance`}>{t.hero.lead(CATALOG.length)}</p>
        <LiquidHome shape="one" className="mt-1 -mb-24 min-h-[340px] w-full max-w-[760px] flex-1 sm:-mb-28" />
        <div className="relative flex flex-wrap items-center justify-center gap-3">
          <GlassButton asChild size="lg" material="tinted" className="bg-foreground text-background">
            <Link to="/docs/$slug" params={{ slug: 'installation' }}>
              {t.hero.start}
            </Link>
          </GlassButton>
          <GlassButton asChild size="lg">
            <a href="#play">{t.hero.play}</a>
          </GlassButton>
        </div>
        <p className="mt-5 text-[15px] text-muted-foreground in-data-flat:invisible">{t.hero.hint}</p>
      </section>

      <section id="play" className="relative flex min-h-svh items-center py-24">
        {/* (On a phone the liquid stands right over its controls, so that both are in sight.) */}
        <div className={`${page} grid grid-cols-[minmax(0,1fr)] justify-items-center gap-y-8 lg:grid-cols-[1fr_25rem] lg:grid-rows-[1fr_auto_auto_1fr] lg:justify-items-start lg:gap-x-16 lg:gap-y-0`}>
          <div className="text-center lg:col-start-2 lg:row-start-2 lg:text-start">
            <h2 className={h2}>{t.play.title}</h2>
            <p className={`${lead} mt-5 max-w-[25rem] text-balance`}>{t.play.lead}</p>
          </div>
          <LiquidHome className="h-[36svh] min-h-[250px] w-full lg:col-start-1 lg:row-span-4 lg:row-start-1 lg:h-[78svh]" />
          <div className="flex w-full max-w-[25rem] lg:col-start-2 lg:row-start-3 lg:mt-11">
            <Controls />
          </div>
        </div>
      </section>
    </div>
  )
}
