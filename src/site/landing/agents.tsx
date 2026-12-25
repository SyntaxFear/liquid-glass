import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight02Icon } from '@hugeicons/core-free-icons'
import { Link } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTrace, type GlassTraceStep } from '@/components/liquid-glass/glass-trace'
import { HARNESSES } from '@/docs/agents'
import { cn } from '@/lib/utils'

import { Inline } from '../chrome'
import { SITE_ORIGIN } from '../config'
import { LANDING } from './copy'
import { Liquid, LiquidHome, still } from './liquid.tsx'
import { Heading, LiveDemo, loadDemo, page, useNear } from './parts'
import { Swap } from './swap'

/** The tools of the MCP server the example calls, and how long each is at it (ms). */
const CALLS = [
  ['find_component', 1100],
  ['get_component', 1300],
  ['get_install', 800],
  ['check_code', 1200],
] as const

/** An agent at work: what is asked, what it calls, and the piece that comes of it. It plays once it is seen, and for whatever is asked of it. */
function Example({ busy }: { busy: { current: boolean } }) {
  const t = LANDING.agents
  const [ref, near] = useNear<HTMLDivElement>('-20% 0px')
  const [{ which, turn }, setAsk] = useState({ which: 0, turn: 0 })
  /** 0: nothing yet. 1 to 4: at that call. 5: done, and the answer. */
  const [at, setAt] = useState(0)
  const ask = t.asks[which]
  const done = at > CALLS.length
  // (What will be shown is fetched while the agent is at work.)
  useEffect(() => {
    if (near) loadDemo(ask.slug).catch(() => {})
  }, [near, ask.slug])
  useEffect(() => {
    if (!near) return
    if (still()) return setAt(CALLS.length + 1)
    setAt(0)
    busy.current = true
    let ms = 500
    const timers = [setTimeout(() => setAt(1), ms)]
    CALLS.forEach(([, takes], i) =>
      timers.push(
        setTimeout(
          () => {
            setAt(i + 2)
            if (i === CALLS.length - 1) busy.current = false
          },
          (ms += takes),
        ),
      ),
    )
    return () => {
      timers.forEach(clearTimeout)
      busy.current = false
    }
  }, [near, turn])
  const steps: GlassTraceStep[] = CALLS.slice(0, at).map(([tool, duration], i) => ({
    id: tool,
    kind: 'tool',
    title: t.steps[i],
    ...(i < at - 1 || done ? { duration } : { status: 'running' as const }),
  }))
  return (
    <div ref={ref} className={cn(page, 'mt-12 flex flex-col items-center')}>
      <div role="group" aria-label={t.label} className="flex flex-wrap justify-center gap-3">
        {t.asks.map((a, i) => (
          <GlassButton key={a.slug} size="lg" aria-pressed={i === which} onClick={() => setAsk({ which: i, turn: turn + 1 })} {...(i === which ? { material: 'tinted' as const, className: 'bg-foreground text-background' } : {})}>
            {a.short}
          </GlassButton>
        ))}
      </div>
      <div className="mt-14 grid w-full max-w-[1040px] items-center gap-10 text-[17px] leading-7 text-foreground lg:min-h-[440px] lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        {/* (Both sides have their room from the start: what comes pushes nothing.) */}
        <Swap at={String(turn)} className="min-h-[360px]">
          <GlassMessage from="me">{ask.ask}</GlassMessage>
          <div className="mt-6">{at > 0 && <GlassTrace key={turn} open steps={steps} running={!done} labels={{ working: t.working, worked: t.worked }} {...(done ? { duration: CALLS.reduce((all, [, ms]) => all + ms, 0) } : {})} />}</div>
          {done && <p className="arrive mt-6 max-w-[42ch]">{ask.answer}</p>}
        </Swap>
        <Swap at={done ? `${turn}` : 'at work'} className="min-w-0" layerClassName="min-h-[460px]">
          <div data-result={done ? ask.slug : undefined} className="flex min-h-[460px] items-center justify-center">
          {ask.slug !== 'slide-to-confirm' ? (
            <LiveDemo slug={ask.slug} on={done} />
          ) : (
            done && (
              <div className="w-full max-w-sm">
                <GlassSlideToConfirm size="xl" pendingLabel={t.paying} successLabel={t.paid} resetAfter={2600} onConfirm={() => new Promise((paid) => setTimeout(paid, 1200))}>
                  {t.slide}
                </GlassSlideToConfirm>
              </div>
            )
          )}
          </div>
        </Swap>
      </div>
    </div>
  )
}

/** The page's dark chapter, whatever its theme. */
export function Agents() {
  const t = LANDING.agents
  const [id, setId] = useState(HARNESSES[0].id)
  const harness = HARNESSES.find((h) => h.id === id)!
  // (The name before a bracket is enough on a tab: the older name is in the questions.)
  const tools = HARNESSES.map((h) => ({ value: h.id, label: h.name.replace(/ \(.*/, '') }))
  // While the agent works, the liquid does.
  const busy = useRef(false)
  const drive = () => ({ wild: busy.current ? 0.6 : 0, size: busy.current ? 1.1 : 1 })
  const card = 'group flex flex-col gap-1 rounded-[24px] bg-stage p-6 transition-colors duration-150 hover:bg-muted sm:p-7'
  return (
    <section id="agents" data-theme="dark" data-landing-dark="" className="relative isolate overflow-x-clip bg-black pt-20 pb-28 text-foreground [--background:#000] [--stage:#161618] sm:pt-28 sm:pb-40">
      <Liquid dark drive={drive} className="-z-10 h-[max(480px,70svh)]" />
      <LiquidHome shape="one" className="mx-auto h-[clamp(200px,34svh,320px)] w-full" />
      <Heading title={t.title} text={t.lead} className="mt-6" />
      <Example busy={busy} />

      <Heading title={t.setup} text={t.setupLead} className="mt-28 sm:mt-40 [&_h2]:text-[clamp(30px,3.6vw,48px)]" />
      <div className={cn(page, 'mt-10 flex max-w-[1040px] flex-col items-center gap-8')}>
        <div className="max-lg:hidden">
          <GlassTabs aria-label={t.tool} size="lg" value={id} onValueChange={setId} options={tools} />
        </div>
        <GlassNativeSelect aria-label={t.tool} value={id} onChange={(event) => setId(event.currentTarget.value)} className="w-full max-w-xs lg:hidden">
          {tools.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </GlassNativeSelect>
        <Swap at={id} className="w-full">
        <ol className="grid w-full gap-8 lg:grid-cols-2 lg:gap-5">
          {harness.setup.map((step, i) => (
            <li key={`${id}${i}`} className="flex min-w-0 flex-col gap-4">
              <h3 className="text-[19px] font-semibold tracking-[-0.02em]">
                <span className="text-muted-foreground">{i + 1}.</span> {step.title}
              </h3>
              <GlassCodeBlock lang={step.lang} wrap={step.lang === 'bash'} copyLabel={t.copy} {...(step.file ? { title: step.file } : {})} code={step.lang === 'bash' ? `$ ${step.code}` : step.code} />
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-8 max-w-[60ch] text-center text-[15px] leading-relaxed text-muted-foreground">
          <Inline text={harness.check} />
        </p>
        </Swap>
      </div>

      <div className={cn(page, 'mt-24 sm:mt-32')}>
        <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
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
              <Link key={to} to="/docs/$slug" params={{ slug: to }} className={card}>
                {inside}
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
