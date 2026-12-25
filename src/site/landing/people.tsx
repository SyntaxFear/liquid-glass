import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight02Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'

import { PACKAGE_MANAGERS, installCommand, type Locale } from '../i18n'
import { LANDING, type Who } from './copy'
import { Heading, LiveDemo, Stage, page, useNear } from './parts'
import { Pick, section } from './sections'

const WHO: Who[] = ['look', 'design', 'build', 'ai']
const NEXT: Record<Who, string> = { look: '#make', design: '#components', build: '#start', ai: '#agents' }
/** What stands beside the words, live. (For who builds, it is the command.) */
const SHOWS: Record<Who, string | null> = { look: 'card', design: 'compare-slider', build: null, ai: 'prompt-input' }

/** What it is, said to whoever is asking. */
export function People({ locale }: { locale: Locale }) {
  const t = LANDING[locale].people
  const [who, setWho] = useState<Who>('look')
  const [ref, near] = useNear<HTMLDivElement>()
  const [title, points, next] = t[who]
  const shows = SHOWS[who]
  return (
    <section className={section}>
      <Heading title={t.title} text={t.lead} />
      <div ref={ref} className={`${page} mt-12 flex flex-col items-center gap-8 sm:mt-16`}>
        <Pick label={t.label} value={who} onChange={(to) => setWho(to as Who)} options={WHO.map((value) => ({ value, label: t.tabs[value] }))} className="md:hidden" wide="max-md:hidden" />
        <div className="grid w-full items-center gap-10 lg:grid-cols-[5fr_7fr] lg:gap-14">
          <div key={who} aria-live="polite" className="arrive">
            <h3 className="text-[clamp(28px,3vw,40px)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance text-foreground">{title}</h3>
            <ul className="mt-6 flex flex-col gap-4 text-[17px] leading-[1.45] text-muted-foreground lg:min-h-[11.5rem]">
              {points.map((point) => (
                <li key={point} className="flex gap-3">
                  <HugeiconsIcon icon={Tick02Icon} aria-hidden strokeWidth={2.2} className="mt-0.5 size-5 shrink-0 text-foreground" />
                  <span className="text-pretty">{point}</span>
                </li>
              ))}
            </ul>
            <GlassButton asChild size="lg" material="tinted" className="mt-8 bg-[#0071e3] text-white" icon={<HugeiconsIcon icon={ArrowRight02Icon} />}>
              <a href={NEXT[who]}>{next}</a>
            </GlassButton>
          </div>
          <Stage className="@container flex min-h-[460px] min-w-0 items-center justify-center px-5 py-8 sm:min-h-[540px] sm:px-10">
            {shows ? (
              <LiveDemo key={shows} slug={shows} on={near} />
            ) : (
              <div className="arrive w-full max-w-xl">
                <GlassCodeBlock lang="bash" wrap copyLabel={LANDING[locale].agents.copy} filesLabel={LANDING[locale].start.steps[0][0]} defaultValue="npm" files={PACKAGE_MANAGERS.map((name) => ({ name, code: `$ ${installCommand('button', name)}` }))} />
              </div>
            )}
          </Stage>
        </div>
      </div>
    </section>
  )
}
