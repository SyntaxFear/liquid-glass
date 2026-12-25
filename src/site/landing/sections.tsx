import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight02Icon } from '@hugeicons/core-free-icons'
import { Link } from '@tanstack/react-router'

import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'
import { cn } from '@/lib/utils'

import { PACKAGE_MANAGERS, installCommand, localeParam, type Locale } from '../i18n'
import { LANDING } from './copy'
import { Heading, more, page, section } from './parts'

const Arrow = () => <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden className="size-4" />

/** What it is, in one breath, for whoever asks. */
export function What({ locale }: { locale: Locale }) {
  const t = LANDING[locale].what
  return (
    <section className={cn(section, 'px-5')}>
      <p className="rise mx-auto max-w-[60rem] text-[clamp(30px,4.4vw,60px)] leading-[1.12] font-semibold tracking-[-0.045em] text-balance text-muted-foreground">
        <strong className="font-semibold text-foreground">{t.first}</strong> {t.rest}
      </p>
    </section>
  )
}

/** The quiet parts: words and hairlines. */
export function Details({ locale }: { locale: Locale }) {
  const t = LANDING[locale].details
  return (
    <section className={section}>
      <Heading title={t.title} />
      <dl className={cn(page, 'mt-16 grid max-w-[1040px] gap-x-14 sm:mt-24 sm:grid-cols-2')}>
        {t.items.map(([title, text]) => (
          <div key={title} className="rise border-t border-border-strong py-8">
            <dt className="text-[21px] font-semibold tracking-[-0.025em] text-foreground">{title}</dt>
            <dd className="mt-1.5 max-w-[40ch] text-[17px] leading-[1.5] text-pretty text-muted-foreground">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

// ── How a person starts ──

const USE = `import { GlassButton } from '@/components/liquid-glass/glass-button'

export function Save() {
  return <GlassButton>Save</GlassButton>
}`
export function Start({ locale }: { locale: Locale }) {
  const t = LANDING[locale].start
  const copy = LANDING[locale].agents.copy
  return (
    <section id="start" className={section}>
      <Heading title={t.title} text={t.lead} />
      <ol className={cn(page, 'mt-16 grid max-w-[1040px] gap-12 sm:mt-24 lg:grid-cols-2 lg:gap-8')}>
        {t.steps.map(([title, text], i) => (
          <li key={title} className="rise flex min-w-0 flex-col gap-5">
            <div>
              <h3 className="text-[24px] leading-tight font-semibold tracking-[-0.03em] text-foreground">
                <span className="text-muted-foreground">{i + 1}.</span> {title}
              </h3>
              <p className="mt-1 text-[17px] leading-[1.5] text-muted-foreground">{text}</p>
            </div>
            {i ? (
              <GlassCodeBlock lang="tsx" title="save.tsx" copyLabel={copy} code={USE} />
            ) : (
              <GlassCodeBlock lang="bash" wrap copyLabel={copy} filesLabel={title} defaultValue="npm" files={PACKAGE_MANAGERS.map((name) => ({ name, code: `$ ${installCommand('button', name)}` }))} />
            )}
          </li>
        ))}
      </ol>
      <p className="mt-14 text-center">
        <Link to="/{-$locale}/docs/$slug" params={{ locale: localeParam(locale), slug: 'installation' }} className={more}>
          {t.guide}
          <Arrow />
        </Link>
      </p>
    </section>
  )
}

// ── Questions ──

export function Questions({ locale }: { locale: Locale }) {
  const t = LANDING[locale].questions
  return (
    <section className={section}>
      <Heading title={t.title} />
      <div className="mx-auto mt-14 flex max-w-[760px] justify-center px-5">
        <GlassAccordion variant="tiles" className="w-full max-w-none">
          {t.items.map(([question, answer], i) => (
            <GlassAccordionItem key={question} value={String(i)}>
              <GlassAccordionTrigger>{question}</GlassAccordionTrigger>
              <GlassAccordionContent>{answer}</GlassAccordionContent>
            </GlassAccordionItem>
          ))}
        </GlassAccordion>
      </div>
    </section>
  )
}
