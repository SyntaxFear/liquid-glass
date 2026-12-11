import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight02Icon, RotateCcwIcon } from '@hugeicons/core-free-icons'
import { Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTrace, type GlassTraceStep } from '@/components/liquid-glass/glass-trace'
import { HARNESSES, MCP } from '@/docs/agents'
import { cn } from '@/lib/utils'

import { Inline } from '../chrome'
import { SITE_ORIGIN, localeParam, type Locale } from '../i18n'
import { LANDING } from './copy'
import { Heading, page, useNear } from './parts'
import { Pick } from './sections'

/** The tools of the MCP server the example calls, and how long each is at it (ms). */
const CALLS = [
  ['find_component', 1100],
  ['get_component', 1300],
  ['get_install', 800],
  ['check_code', 1200],
] as const
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** An agent at work, played once it is seen: what is asked, what it calls, and what comes of it. */
function Example({ locale }: { locale: Locale }) {
  const t = LANDING[locale].agents
  const [ref, near] = useNear<HTMLDivElement>('-25% 0px')
  const [turn, setTurn] = useState(0)
  /** 0: nothing yet. 1 to 4: at that call. 5: done, and the answer. */
  const [at, setAt] = useState(0)
  const done = at > CALLS.length
  useEffect(() => {
    if (!near) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setAt(CALLS.length + 1)
    setAt(0)
    let ms = 700
    const timers = [setTimeout(() => setAt(1), ms)]
    CALLS.forEach(([, takes], i) => timers.push(setTimeout(() => setAt(i + 2), (ms += takes))))
    return () => timers.forEach(clearTimeout)
  }, [near, turn])
  const steps: GlassTraceStep[] = CALLS.slice(0, at).map(([tool, duration], i) => ({
    id: tool,
    kind: 'tool',
    title: (
      <>
        <span className="font-mono text-[13px]">{tool}</span> <span className="opacity-70">{t.steps[i]}</span>
      </>
    ),
    ...(i < at - 1 || done ? { duration } : { status: 'running' as const }),
  }))
  return (
    <div ref={ref} className={cn(page, 'mt-14 grid gap-4 sm:mt-20 sm:gap-5 lg:grid-cols-2')}>
      <div className="flex min-h-[460px] flex-col rounded-[28px] bg-stage p-6 text-[16px] leading-6 text-foreground sm:rounded-[36px] sm:p-9">
        <div className="mb-7 flex items-center justify-between text-[13px] text-muted-foreground">
          <span>{t.example}</span>
          <GlassSoftButton size="sm" variant="bare" disabled={!done} onClick={() => setTurn((n) => n + 1)}>
            <HugeiconsIcon icon={RotateCcwIcon} aria-hidden className="size-3.5" />
            {t.again}
          </GlassSoftButton>
        </div>
        <GlassMessage from="me">{t.ask}</GlassMessage>
        <div className="mt-6">{at > 0 && <GlassTrace key={turn} open steps={steps} running={!done} locale={locale} labels={{ working: t.working, worked: t.worked }} {...(done ? { duration: CALLS.reduce((all, [, ms]) => all + ms, 0) } : {})} />}</div>
        {done && <p className="arrive mt-6 max-w-[42ch]">{t.answer}</p>}
      </div>
      <div className="flex min-h-[320px] flex-col rounded-[28px] bg-stage p-6 sm:rounded-[36px] sm:p-9">
        <p className="text-[13px] leading-7 text-muted-foreground">{t.result}</p>
        <div className="flex flex-1 items-center justify-center">
          {done && (
            <div className="arrive w-full max-w-sm">
              <GlassSlideToConfirm size="xl" pendingLabel={t.paying} successLabel={t.paid} resetAfter={2600} onConfirm={() => wait(1200)}>
                {t.slide}
              </GlassSlideToConfirm>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/** The page's dark chapter, whatever its theme. */
export function Agents({ locale }: { locale: Locale }) {
  const t = LANDING[locale].agents
  const [id, setId] = useState(HARNESSES[0].id)
  const harness = HARNESSES.find((h) => h.id === id)!
  const p = { locale: localeParam(locale) }
  const card = 'group flex flex-col gap-1 rounded-[24px] bg-stage p-6 transition-colors duration-150 hover:bg-muted sm:p-7'
  return (
    <section id="agents" data-theme="dark" data-landing-dark="" className="-scroll-mt-20 bg-black py-28 text-foreground [--background:#000] [--stage:#161618] sm:py-40">
      <Heading title={t.title} text={t.lead} />
      <Example locale={locale} />

      <Heading title={t.setup} text={t.setupLead} className="mt-28 sm:mt-40 [&_h2]:text-[clamp(30px,3.6vw,48px)]" />
      <div className={cn(page, 'mt-10 flex max-w-[1040px] flex-col items-center gap-8')}>
        {/* (The name before a bracket is enough on a tab: the older name is in the questions.) */}
        <Pick label={t.tool} value={id} onChange={setId} options={HARNESSES.map((h) => ({ value: h.id, label: h.name.replace(/ \(.*/, '') }))} className="lg:hidden" wide="max-lg:hidden" />
        <ol className="grid w-full gap-8 lg:grid-cols-2 lg:gap-5">
          {harness.setup.map((step, i) => (
            <li key={`${id}${i}`} className="arrive flex min-w-0 flex-col gap-4">
              <h3 className="text-[19px] font-semibold tracking-[-0.02em]">
                <span className="text-muted-foreground">{i + 1}.</span> {step.title[locale]}
              </h3>
              <GlassCodeBlock lang={step.lang} wrap={step.lang === 'bash'} copyLabel={t.copy} {...(step.file ? { title: step.file } : {})} code={step.lang === 'bash' ? `$ ${step.code}` : step.code} />
            </li>
          ))}
        </ol>
        <p className="max-w-[60ch] text-center text-[15px] leading-relaxed text-muted-foreground">
          <Inline text={harness.check[locale]} />
        </p>
      </div>

      <div className={cn(page, 'mt-28 sm:mt-36')}>
        <h3 className="text-[24px] font-semibold tracking-[-0.03em] sm:text-[28px]">{t.tools}</h3>
        <dl className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {MCP.tools.map((tool) => (
            <div key={tool.name} className="border-t border-border-strong pt-4">
              <dt className="font-mono text-[15px]">{tool.name}</dt>
              <dd className="mt-1.5 text-[15px] leading-relaxed text-pretty text-muted-foreground">{tool.what[locale]}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-16 grid gap-4 sm:gap-5 md:grid-cols-3">
          {t.files.map(([title, to, text]) => {
            const inside = (
              <>
                <span className="flex items-center justify-between text-[19px] font-semibold tracking-[-0.02em]">
                  {title}
                  <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden className="size-5 opacity-60 motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5" />
                </span>
                <span className="text-[15px] leading-relaxed text-muted-foreground">{text}</span>
              </>
            )
            return to === 'llms' ? (
              <a key={to} href={`${SITE_ORIGIN}/llms.txt`} className={card}>
                {inside}
              </a>
            ) : (
              <Link key={to} to="/{-$locale}/docs/$slug" params={{ ...p, slug: to }} className={card}>
                {inside}
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
