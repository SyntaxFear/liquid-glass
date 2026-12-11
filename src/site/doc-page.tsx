import { Link, ScriptOnce, useLocation } from '@tanstack/react-router'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft02Icon, ArrowRight02Icon, ArrowUp02Icon, ArrowUpRight01Icon, CheckIcon, CopyIcon, FileTextIcon, MinusIcon } from '@hugeicons/core-free-icons'
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { KINDS, PAGES, SOON, START, pageBySlug, type NavPage } from '@/docs/nav'
import type { SiteBlock, SitePage, SiteRow } from '@/docs/site-data'
import { cn } from '@/lib/utils'

import { GitHubMark, Inline, Stage, column } from './chrome'
import { CodeBlock, Commands, InstallCommand } from './code'
import { markdownPath } from './doc-head'
import { FrameworkRows, Frameworks } from './frameworks'
import { REPO_URL, SITE_ORIGIN, localeParam, needsCommand, type Locale } from './i18n'
import { DocLink, exactActive } from './links'
import { pageNow, type Demo, type PageParts } from './pages'
import { BadgePill, ComponentNews, WhatsNewCard } from './release'
import { DocSponsors, SponsorRail } from './sponsors'
import { UI } from './ui'

const isCurrent = (pathname: string, slug: string) => {
  const last = pathname.replace(/\/$/, '').split('/').pop()
  return slug === 'introduction' ? last === 'docs' : last === slug
}

// ── Sidebar ──

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

// The focus ring sits inside the row: the scrolling list would clip one drawn outside it.
const row = (active: boolean) =>
  `relative flex h-8 items-center gap-2 rounded-lg pr-2 pl-3 transition-colors duration-150 focus-visible:outline-offset-[-2px] ${
    active ? 'bg-muted font-medium text-foreground' : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
  }`

/** A name over a list of the sidebar, and the list. */
function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5">
      <p className="pb-2 pl-3 text-caption font-medium text-muted-foreground">{title}</p>
      {children}
    </div>
  )
}

// The list is longer than the screen, so it opens at the page it is on, when that is not on its first
// screen. The server's page does that itself, as soon as the list has been read and before it is
// drawn. (`data-at` is the row of the page.)
const TO_ROW = `(function(n){var r=n.querySelector("[data-at]"),t=r?r.offsetTop-n.offsetTop:0;if(r&&t+r.offsetHeight>n.clientHeight)n.scrollTop=t-(n.clientHeight-r.offsetHeight)/2})(document.currentScript.previousElementSibling)`

/** Keeps the row of the page in sight as one goes from page to page; one that is in sight stays where it is. */
function useRowInSight(pathname: string) {
  const list = useRef<HTMLElement>(null)
  useIsoLayoutEffect(() => {
    const nav = list.current
    const at = nav?.querySelector<HTMLElement>('[data-at]')
    if (!nav || !at) return
    const top = at.offsetTop - nav.offsetTop
    if (top < nav.scrollTop || top + at.offsetHeight > nav.scrollTop + nav.clientHeight) nav.scrollTop = top - (nav.clientHeight - at.offsetHeight) / 2
  }, [pathname])
  return list
}

export function DocsSidebar({ locale }: { locale: Locale }) {
  const pathname = useLocation({ select: (l) => l.pathname })
  const onChangelog = /\/changelog\/?$/.test(pathname)
  const onSponsors = /\/sponsors\/?$/.test(pathname)
  const list = useRowInSight(pathname)
  const link = (p: NavPage) => {
    const active = !onChangelog && !onSponsors && isCurrent(pathname, p.slug)
    return (
      <DocLink key={p.slug} page={p} locale={locale} data-at={active || undefined} className={row(active)}>
        <span className="truncate">{p.title[locale]}</span>
        {p.badge && (
          <span className="ml-auto">
            <BadgePill locale={locale} kind={p.badge} />
          </span>
        )}
      </DocLink>
    )
  }
  return (
    <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-[248px] shrink-0 flex-col py-8 pr-4 pl-4 lg:flex">
      <nav ref={list} aria-label={UI[locale].nav.docs} className="flex min-h-0 flex-1 flex-col gap-7 overflow-y-auto overscroll-contain text-ui thin-bar">
        <FrameworkRows locale={locale} />
        <Group title={START.title[locale]}>{START.pages.map(link)}</Group>
        {KINDS.map((k, i) => (
          <Group key={k.id} title={k.title[locale]}>
            {k.pages.map(link)}
            {/* Held back: a name and "Soon", faint, and nothing to press. */}
            {i === KINDS.length - 1 &&
              SOON.map((p) => (
                <p key={p.slug} className="flex h-8 items-center gap-2 pr-2 pl-3 text-faint">
                  <span className="truncate">{p.title[locale]}</span>
                  <span className="ml-auto text-micro">{UI[locale].docs.soon}</span>
                </p>
              ))}
          </Group>
        ))}
        <Group title={UI[locale].docs.resources}>
          <Link to="/{-$locale}/changelog" params={{ locale: localeParam(locale) }} activeOptions={exactActive} data-at={onChangelog || undefined} className={row(onChangelog)}>
            {UI[locale].changelog.title}
          </Link>
          <Link to="/{-$locale}/sponsors" params={{ locale: localeParam(locale) }} activeOptions={exactActive} data-at={onSponsors || undefined} className={row(onSponsors)}>
            {UI[locale].sponsors.title}
          </Link>
          <a href={`${SITE_ORIGIN}/llms.txt`} className={row(false)}>
            <span className="font-mono text-caption">llms.txt</span>
          </a>
        </Group>
      </nav>
      <ScriptOnce>{TO_ROW}</ScriptOnce>
      <div className="pt-4">
        <WhatsNewCard locale={locale} />
      </div>
    </aside>
  )
}

/** Sidebar + page, the frame every docs page and the changelog share. */
export function DocsShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <div className={`${column} flex min-h-[calc(100dvh-4rem)] gap-10 px-4 sm:px-6 lg:pl-0 xl:gap-14`}>
      <DocsSidebar locale={locale} />
      <main id="content" className="flex min-w-0 flex-1">{children}</main>
    </div>
  )
}

// ── Blocks ──

/**
 * A demo's code as it reads with the Quick switch on: `tempo="quick"` on the first glass component
 * the demo renders, which is the one that takes it. The switch itself sets the page's tempo; the
 * code shows what to write to get the same.
 */
const quickSource = (source: string) => {
  const body = source.indexOf('export default function')
  return source.slice(0, body) + source.slice(body).replace(/<Glass[A-Za-z]+/, '$& tempo="quick"')
}

/** A live demo with a Preview / Code switch (shadcn Tabs). The code is the demo file itself (scripts/shown.ts). */
export function Preview({ id, demo, locale, title, tempo: Tempo, className }: { id: string; demo?: Demo; locale: Locale; title?: string; tempo?: PageParts['tempo']; className?: string }) {
  if (!demo) throw new Error(`Unknown demo "${id}"`)
  const frame = (quick: boolean, control?: ReactNode) => <PreviewFrame id={id} demo={demo} locale={locale} title={title} quick={quick} control={control} className={className} />
  return Tempo ? <Tempo locale={locale}>{frame}</Tempo> : frame(false)
}

function PreviewFrame({ id, demo: { Component, source }, locale, title, quick, control, className = '' }: { id: string; demo: Demo; locale: Locale; title?: string; quick: boolean; control?: ReactNode; className?: string }) {
  const t = UI[locale].code
  return (
    <Tabs defaultValue="preview" className={cn('overflow-hidden rounded-2xl border border-border bg-background', className)}>
      <div className="flex h-11 items-center gap-1 border-b border-border px-2">
        <TabsList aria-label={title ?? t.example}>
          <TabsTrigger value="preview">{t.preview}</TabsTrigger>
          <TabsTrigger value="code">{t.code}</TabsTrigger>
        </TabsList>
        <span className={cn('ml-auto truncate pr-2 font-mono text-micro text-muted-foreground', control && 'max-sm:hidden')}>{id}.tsx</span>
        {control && <div className="max-sm:ml-auto">{control}</div>}
      </div>
      {/* The preview stays mounted so the glass keeps its state when you peek at the code. */}
      <TabsContent value="preview" forceMount className="data-[state=inactive]:hidden">
        {/* A demo marked data-bleed runs from one side of the stage to the other: no padding at the sides. Marked data-bleed="y" it runs from the top to the bottom instead. */}
        <Stage className="min-h-[340px] p-6 sm:p-12 has-[>[data-bleed]:not([data-bleed=y])]:px-0! has-[>[data-bleed=y]]:py-0!">
          <Component />
        </Stage>
      </TabsContent>
      <TabsContent value="code">
        <CodeBlock code={quick ? quickSource(source) : source} locale={locale} bare />
      </TabsContent>
    </Tabs>
  )
}

function Install({ item, needs, more, locale }: Omit<Extract<SiteBlock, { type: 'install' }>, 'type'> & { locale: Locale }) {
  const t = UI[locale].docs
  const manual = pageBySlug('installation')!
  return (
    <div className="flex flex-col gap-3">
      <InstallCommand item={item} locale={locale} />
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-ui text-muted-foreground">
        <Badge size="lg" className="font-mono">
          {needs ? '@ui-sdk/core · @ui-sdk/react' : t.noDeps}
        </Badge>
        {item !== 'liquid-glass' && (
          <DocLink page={manual} locale={locale} className="underline-offset-4 hover:text-foreground hover:underline">
            {t.manualLink} →
          </DocLink>
        )}
      </div>
      {more && (
        <div className="flex flex-col gap-3 pt-2">
          <p className="text-ui text-muted-foreground">{UI[locale].code.pageNeeds(more.names)}</p>
          <Commands of={(pm) => needsCommand(more, pm)} locale={locale} />
        </div>
      )}
    </div>
  )
}

function When({ use, avoid, locale }: { use: string[]; avoid: string[]; locale: Locale }) {
  const t = UI[locale].docs
  const column = (title: string, items: string[], good: boolean) => (
    <div className="flex flex-col gap-3 bg-background p-5">
      <p className="text-ui font-medium text-foreground">{title}</p>
      <ul className="flex flex-col gap-2.5">
        {items.map((i, n) => (
          <li key={n} className="flex gap-2.5 text-body-sm leading-relaxed text-muted-foreground">
            {good ? <HugeiconsIcon icon={CheckIcon} aria-hidden className="mt-1 size-3.5 shrink-0 text-kind-new" /> : <HugeiconsIcon icon={MinusIcon} aria-hidden className="mt-1 size-3.5 shrink-0 text-faint" />}
            <span>
              <Inline text={i} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
  return (
    <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
      {column(t.use, use, true)}
      {column(t.avoid, avoid, false)}
    </div>
  )
}

export function PropsTable({ rows, locale }: { rows: SiteRow[]; locale: Locale }) {
  const t = UI[locale].docs
  return (
    <Table className="min-w-[560px]">
      <TableHeader>
        <TableRow>
          <TableHead className="w-[38%]">{t.prop}</TableHead>
          <TableHead className="w-[32%]">{t.type}</TableHead>
          <TableHead>{t.default}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((r) => (
          <TableRow key={r.name}>
            <TableCell>
              <code className="font-mono text-ui font-medium text-foreground">{r.name}</code>
              <p className="mt-1 leading-relaxed text-muted-foreground">
                <Inline text={r.description} />
              </p>
            </TableCell>
            <TableCell className="font-mono text-caption text-(--tok-tag)">{r.type}</TableCell>
            {/* A long default (a class list) wraps instead of squeezing the type column. */}
            <TableCell className="font-mono text-caption text-muted-foreground [overflow-wrap:anywhere]">{r.default ?? '—'}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

const h2 = 'scroll-mt-24 pt-10 text-title font-semibold tracking-[-0.02em] text-foreground'

function BlockView({ block, demos, parts, locale }: { block: SiteBlock; demos: Record<string, Demo>; parts: PageParts; locale: Locale }) {
  switch (block.type) {
    case 'p':
      return (
        <p className="text-body text-muted-foreground">
          <Inline text={block.text} />
        </p>
      )
    case 'h':
      return (
        <h2 id={block.id} className={h2}>
          {block.text}
        </h2>
      )
    case 'list':
      return (
        <ul className="flex list-disc flex-col gap-2 pl-5 text-body text-muted-foreground marker:text-border-strong">
          {block.items.map((i, n) => (
            <li key={n}>
              <Inline text={i} />
            </li>
          ))}
        </ul>
      )
    case 'note':
      return (
        <p className="mt-4 border-l-2 border-border-strong pl-4 text-ui leading-relaxed text-muted-foreground">
          <Inline text={block.text} />
        </p>
      )
    case 'demo':
      return (
        <figure className="flex flex-col gap-3">
          {block.title && <figcaption className="text-body-sm font-medium text-foreground">{block.title}</figcaption>}
          <Preview id={block.id} demo={demos[block.id]} locale={locale} title={block.title} />
        </figure>
      )
    case 'code':
      return <CodeBlock code={block.code} title={block.title} locale={locale} />
    case 'install':
      return (
        <>
          <h2 id="installation" className={h2}>
            {UI[locale].docs.install}
          </h2>
          <Install item={block.item} needs={block.needs} more={block.more} locale={locale} />
        </>
      )
    case 'prompt':
      return (
        <>
          <h2 id="prompt" className={h2}>
            {UI[locale].docs.prompt}
          </h2>
          {parts.prompt && <parts.prompt locale={locale} code={block.code} />}
        </>
      )
    case 'when':
      return <When use={block.use} avoid={block.avoid} locale={locale} />
    case 'props':
      return <PropsTable rows={block.rows} locale={locale} />
    case 'index':
      return parts.index ? <parts.index locale={locale} kinds={block.kinds} /> : null
    case 'all':
    case 'link': {
      const page = pageBySlug(block.type === 'link' ? block.page : 'components')!
      return (
        <p className="text-body">
          <DocLink page={page} locale={locale} className="group inline-flex items-center gap-1 text-foreground">
            {page.title[locale]}
            <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden className="size-4 motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5" />
          </DocLink>
        </p>
      )
    }
    case 'frameworks':
      return <Frameworks locale={locale} />
    case 'playground':
      return parts.playground ? <parts.playground locale={locale} /> : null
  }
}

// ── Table of contents ──

function tocOf(page: SitePage, locale: Locale) {
  return page.blocks.flatMap((b) =>
    b.type === 'h'
      ? [{ id: b.id, label: b.text }]
      : b.type === 'install'
        ? [{ id: 'installation', label: UI[locale].docs.install }]
        : b.type === 'prompt'
          ? [{ id: 'prompt', label: UI[locale].docs.prompt }]
        : b.type === 'index'
          ? b.kinds.map((k) => ({ id: k.id, label: k.title }))
          : [],
  )
}

/** The page and its table of contents. The column of the second is kept free from the start: a long page
 * is drawn before the end of it has come, and the article would move over when the list did. */
export const besideToc = 'flex min-w-0 flex-1 gap-12 xl:grid xl:grid-cols-[minmax(0,1fr)_200px]'

/** "On this page": one marker slides along the rail to the section in view. `after` stays
 * under it as the page scrolls (the sponsor panel of a docs page). */
export function Toc({ items, locale, after }: { items: { id: string; label: string }[]; locale: Locale; after?: ReactNode }) {
  const [active, setActive] = useState<string | null>(null)
  const [mark, setMark] = useState<{ y: number; h: number } | null>(null)
  const list = useRef<HTMLUListElement>(null)
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e)
    if (!els.length) return
    setActive((a) => a ?? els[0].id)
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting && e.boundingClientRect.top >= 88).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        // No heading has come into view, but one has gone out below or been jumped over (a section can be
        // many screens long): the one read is the last above.
        const at = hit?.target ?? els.filter((e) => e.getBoundingClientRect().top < innerHeight * 0.4).at(-1) ?? els[0]
        setActive(at.id)
      },
      { rootMargin: '99999px 0px -60% 0px' },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [items])
  useIsoLayoutEffect(() => {
    const a = list.current?.querySelector<HTMLElement>(`[data-toc="${active}"]`)
    setMark(a ? { y: a.offsetTop, h: a.offsetHeight } : null)
  }, [active, items])
  if (items.length < 2) return null
  const t = UI[locale].docs
  return (
    // No taller than the screen under the header: a long list (the changelog's releases) scrolls inside it. The 4px at each side keep the focus ring clear of that clip.
    <aside className="sticky top-16 -mx-1 hidden h-fit max-h-[calc(100dvh-4rem)] thin-bar w-[208px] shrink-0 overflow-y-auto overscroll-contain px-1 py-10 md:py-14 xl:block">
      <p className="pb-3 text-caption font-medium text-faint">{t.onThisPage}</p>
      <ul ref={list} className="relative flex flex-col border-l border-border text-ui">
        {mark && (
          <span
            aria-hidden
            className="absolute -left-px w-px bg-foreground transition-[translate,height] duration-200 ease-(--ease-out) motion-reduce:transition-none"
            style={{ translate: `0 ${mark.y}px`, height: mark.h, top: 0 }}
          />
        )}
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              data-toc={i.id}
              aria-current={active === i.id ? 'location' : undefined}
              className={`block py-1 pl-3 transition-colors duration-150 ${active === i.id ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
      <a href="#content" className="mt-5 inline-flex items-center gap-1.5 text-caption text-faint transition-colors hover:text-foreground">
        <HugeiconsIcon icon={ArrowUp02Icon} aria-hidden className="size-3" />
        {t.backToTop}
      </a>
      {after}
    </aside>
  )
}

// ── Article ──

const meta = 'text-muted-foreground hover:text-foreground'

/** Copies the page's Markdown (the same file agents read) to the clipboard. */
function CopyPage({ page, locale }: { page: SitePage; locale: Locale }) {
  const t = UI[locale].docs
  const [done, setDone] = useState(false)
  const copy = async () => {
    const text = fetch(markdownPath(page.slug, locale)).then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
    try {
      // A ClipboardItem with a pending blob keeps the click's permission across the fetch (Safari).
      await navigator.clipboard.write([new ClipboardItem({ 'text/plain': text.then((s) => new Blob([s], { type: 'text/plain' })) })])
    } catch {
      try {
        await navigator.clipboard.writeText(await text)
      } catch {
        return
      }
    }
    setDone(true)
    setTimeout(() => setDone(false), 1400)
  }
  return (
    <>
      <Button variant="outline" size="xs" onClick={copy} className={meta}>
        <span aria-hidden className="icon-swap">
          <HugeiconsIcon icon={CopyIcon} data-shown={!done} />
          <HugeiconsIcon icon={CheckIcon} data-shown={done} />
        </span>
        {t.copyPage}
      </Button>
      <span role="status" className="sr-only">
        {done ? t.copied : ''}
      </span>
    </>
  )
}

export function DocArticle({ slug, locale }: { slug: string; locale: Locale }) {
  const { page, demos, parts } = pageNow(slug, locale)!
  const t = UI[locale].docs
  const i = PAGES.findIndex((p) => p.slug === slug)
  const prev = PAGES[i - 1]
  const next = PAGES[i + 1]
  const toc = useMemo(() => tocOf(page, locale), [page, locale])
  const badge = PAGES[i].badge
  return (
    <div className={toc.length > 1 ? besideToc : 'flex min-w-0 flex-1 gap-12'}>
      <article className="mx-auto flex w-full max-w-[760px] min-w-0 flex-col gap-5 py-10 md:py-14">
        <header className="flex flex-col gap-3 pb-3">
          <div className="flex items-center justify-between gap-4">
            <p className="flex items-center gap-2 font-mono text-caption text-faint">
              {page.under}
            </p>
            <div className="flex items-center gap-1.5">
              {prev && (
                <Button asChild variant="outline" size="icon-sm" className={meta}>
                  <DocLink page={prev} locale={locale} aria-label={`${t.prev}: ${prev.title[locale]}`}>
                    <HugeiconsIcon icon={ArrowLeft02Icon} aria-hidden />
                  </DocLink>
                </Button>
              )}
              {next && (
                <Button asChild variant="outline" size="icon-sm" className={meta}>
                  <DocLink page={next} locale={locale} aria-label={`${t.next}: ${next.title[locale]}`}>
                    <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden />
                  </DocLink>
                </Button>
              )}
            </div>
          </div>
          <h1 className="flex flex-wrap items-center gap-3 font-display text-[40px] leading-[1.05] tracking-[-0.01em] text-foreground">
            {page.title}
            {badge && <BadgePill locale={locale} kind={badge} />}
          </h1>
          <p className="max-w-[60ch] text-lead text-muted-foreground">{page.description}</p>
          <div className="flex flex-wrap gap-2 pt-1">
            <CopyPage page={page} locale={locale} />
            <Button asChild variant="outline" size="xs" className={meta}>
              <a href={markdownPath(slug, locale)}>
                <HugeiconsIcon icon={FileTextIcon} aria-hidden />
                {t.markdown}
              </a>
            </Button>
            {page.source && (
              <Button asChild variant="outline" size="xs" className={meta}>
                <a href={`${REPO_URL}/blob/main/${page.source}`} target="_blank" rel="noreferrer">
                  <GitHubMark className="size-3.5" />
                  {t.source}
                  <HugeiconsIcon icon={ArrowUpRight01Icon} aria-hidden className="size-3" />
                </a>
              </Button>
            )}
          </div>
        </header>
        <ComponentNews slug={slug} news={page.news} locale={locale} />
        {page.hero && <Preview key={page.hero} id={page.hero} demo={demos[page.hero]} locale={locale} tempo={parts.tempo} />}
        {page.blocks.map((b, k) => (
          <BlockView key={k} block={b} demos={demos} parts={parts} locale={locale} />
        ))}
        <DocSponsors locale={locale} />
        <nav aria-label={t.pagination} className="mt-7 grid grid-cols-2 gap-3 text-ui">
          {prev ? (
            <DocLink page={prev} locale={locale} className="flex flex-col gap-1 rounded-xl border border-border p-4 transition-colors hover:bg-muted">
              <span className="flex items-center gap-1 text-muted-foreground">
                <HugeiconsIcon icon={ArrowLeft02Icon} aria-hidden className="size-3.5" />
                {t.prev}
              </span>
              <span className="font-medium text-foreground">{prev.title[locale]}</span>
            </DocLink>
          ) : (
            <span />
          )}
          {next && (
            <DocLink page={next} locale={locale} className="flex flex-col items-end gap-1 rounded-xl border border-border p-4 text-right transition-colors hover:bg-muted">
              <span className="flex items-center gap-1 text-muted-foreground">
                {t.next}
                <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden className="size-3.5" />
              </span>
              <span className="font-medium text-foreground">{next.title[locale]}</span>
            </DocLink>
          )}
        </nav>
      </article>
      <Toc items={toc} locale={locale} after={<SponsorRail locale={locale} />} />
    </div>
  )
}
