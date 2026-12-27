'use client'

// GlassCookieConsent — asks once what may be kept in this browser, and remembers the answer.
//
//   <GlassCookieConsent
//     categories={[
//       { id: 'necessary', label: 'Necessary', description: 'Your basket, and that you are signed in.', required: true },
//       { id: 'statistics', label: 'Statistics', description: 'Which pages are read, without your name.' },
//     ]}
//     policy={<a href="/privacy">Privacy</a>}
//   />
//
//   const { choice, ask } = useCookieConsent()
//   {choice?.statistics && <Statistics />}
//   <button onClick={ask}>Cookies</button>
//
// IT ASKS AND REMEMBERS: IT STOPS NOTHING BY ITSELF. What needs a yes is loaded by you, and only where `choice`
// says so. Until somebody answers, `choice` is `null`: that is no yes.
// Yes and no are two buttons of the same weight side by side, nothing is switched on beforehand, and neither
// Escape nor a press beside it is an answer. It does not hold the page: one can read on under it.
// Put it first in the page, so that the keyboard comes to it first. `ask()` brings it back with what was chosen.
// It asks again after 180 days (`days`), where a category is new, or where you count up `version` (give the
// hook the same one). `choice` and `onConsent` keep the answer somewhere of your own, in a cookie for example.
//
// The card is GlassCard, the rows GlassField with the Switch; UI SDK's Dialog, not modal, owns the coming and going,
// the focus and the ARIA. It needs @ui-sdk/core and @ui-sdk/react. Under reduced motion it fades.
// Without WebGL2 it is a plain frosted card. COPY VERBATIM. MIT, see LICENSE.

import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@ui-sdk/react/dialog'
import { useCallback, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'

import { Switch } from './controls/Switch'
import { GlassCard } from './glass-card'
import { GlassField, GlassFieldHint, GlassFieldLabel } from './glass-field'
import { useGrow } from './glass-grow'
import { Glyph, noWider, ownWidth, QUIET_ON_GLASS, SURFACE_INK, usePageBody } from './glass-parts'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'
import { GlassSoftButton } from './glass-soft-button'
import { SURFACE_CARD } from './glass-surface'

export type GlassCookieCategory = {
  id: string
  label: string
  /** What it is for, in a line. */
  description?: ReactNode
  /** The page does not work without it: it is always on, and cannot be switched off. */
  required?: boolean
}
/** What may be kept, by the `id` of the category. */
export type GlassCookieChoice = Record<string, boolean>

export type GlassCookieConsentLabels = {
  title: string
  accept: string
  reject: string
  /** Opens the categories. */
  choose: string
  /** In its place, once they are open. */
  save: string
  /** The one button where there is nothing to choose. */
  ok: string
  /** The cross, where it was asked for again. */
  close: string
}
const LABELS: GlassCookieConsentLabels = { title: 'Cookies', accept: 'Accept all', reject: 'Only necessary', choose: 'Choose', save: 'Save choice', ok: 'Got it', close: 'Close' }

export type GlassCookieConsentProps = {
  /** What there is to choose from. */
  categories: readonly GlassCookieCategory[]
  /** What it says, in place of its own two sentences. */
  children?: ReactNode
  /** After that: a link to the page that has it all. */
  policy?: ReactNode
  /** Runs with the answer, each time there is one. */
  onConsent?: (choice: GlassCookieChoice) => void
  /** The answer, where you keep it yourself: `null` is none yet. Nothing is written in the browser then. */
  choice?: GlassCookieChoice | null
  /** Under which name the browser remembers it. Default `cookie-consent`. */
  storageKey?: string
  /** Count it up when what is asked has changed: everybody is asked again. Default 1. */
  version?: number
  /** After how many days it asks again. Default 180. */
  days?: number
  /** At which corner of the window's foot it stands; on a phone it is as wide as the window. Default `start`. */
  align?: 'start' | 'center' | 'end'
  labels?: Partial<GlassCookieConsentLabels>
  /** On the card: its width (`max-w-*`; 26rem by default). */
  className?: string
}

// ── What is remembered ──────────────────────────────────────────────────────

const KEY = 'cookie-consent'
const DAY = 86_400_000
/** Where nothing can be kept (a private window), the answer holds for this page. */
const here = new Map<string, string>()
/** Asked for again, by name. */
const asking = new Set<string>()
const heard = new Set<() => void>()
const tell = () => heard.forEach((hear) => hear())
const listen = (hear: () => void) => {
  heard.add(hear)
  // (Answered in another tab.)
  addEventListener('storage', hear)
  return () => {
    heard.delete(hear)
    removeEventListener('storage', hear)
  }
}
const read = (key: string) => {
  try {
    return localStorage.getItem(key) ?? here.get(key) ?? ''
  } catch {
    return here.get(key) ?? ''
  }
}
const write = (key: string, value: string | null) => {
  if (value === null) here.delete(key)
  else here.set(key, value)
  try {
    if (value === null) localStorage.removeItem(key)
    else localStorage.setItem(key, value)
    here.delete(key)
  } catch {}
}
/** What was written under the name, if it still holds. (Anybody can write there: what does not read as an answer is none.) */
const answerIn = (raw: string | null, version: number): GlassCookieChoice | null => {
  if (!raw) return null
  try {
    const { choice, until, version: of } = JSON.parse(raw)
    if (of !== version || !(until > Date.now()) || !choice || typeof choice !== 'object') return null
    return Object.fromEntries(Object.entries(choice).map(([id, on]) => [id, on === true]))
  } catch {
    return null
  }
}
/** `null` on the server, which does not know yet; otherwise what is written, or an empty string. */
const useRaw = (key: string) => useSyncExternalStore<string | null>(listen, () => read(key), () => null)

/** What was allowed (`null`: no answer yet), `ask()` to bring the card back, and `forget()` to take the answer back. The same `storageKey` and `version` as the card's. */
export function useCookieConsent({ storageKey = KEY, version = 1 }: { storageKey?: string; version?: number } = {}) {
  const raw = useRaw(storageKey)
  const choice = useMemo(() => answerIn(raw, version), [raw, version])
  const ask = useCallback(() => {
    asking.add(storageKey)
    tell()
  }, [storageKey])
  const forget = useCallback(() => {
    write(storageKey, null)
    tell()
  }, [storageKey])
  return { choice, ask, forget }
}

// ── The card ────────────────────────────────────────────────────────────────

const PLACE = { start: 'sm:start-4', center: 'sm:start-1/2 sm:-translate-x-1/2 rtl:sm:translate-x-1/2', end: 'sm:end-4' }
/** Up from below as it fades in, and back. */
const COMES =
  '[transition:opacity_.2s_ease-out,transform_.32s_cubic-bezier(0.2,0.8,0.2,1)] data-[starting-style]:[transform:translateY(16px)] data-[starting-style]:opacity-0 data-[ending-style]:[transform:translateY(8px)] data-[ending-style]:opacity-0 data-[ending-style]:[transition:opacity_.15s_ease-out,transform_.2s_ease-out] motion-reduce:[transform:none]!'

export function GlassCookieConsent({ categories, children, policy, onConsent, choice: yours, storageKey = KEY, version = 1, days = 180, align = 'start', labels, className = '' }: GlassCookieConsentProps) {
  const raw = useRaw(storageKey)
  const again = useSyncExternalStore(listen, () => asking.has(storageKey), () => false)
  const kept = useMemo(() => answerIn(raw, version), [raw, version])
  const choice = yours === undefined ? kept : yours
  // (What came with a new category was never asked.)
  const answered = !!choice && categories.every(({ id, required }) => required || id in choice)
  const known = yours !== undefined || raw !== null
  const body = usePageBody()
  const leave = () => {
    asking.delete(storageKey)
    tell()
  }
  const answer = (allows: (category: GlassCookieCategory) => boolean) => {
    const next: GlassCookieChoice = Object.fromEntries(categories.map((one) => [one.id, !!one.required || allows(one)]))
    if (yours === undefined) write(storageKey, JSON.stringify({ choice: next, version, until: Date.now() + days * DAY }))
    leave()
    onConsent?.(next)
  }
  const open = known && (again || !answered)
  return (
    <Dialog
      open={open}
      modal={false}
      dismissible={answered}
      onOpenChange={(open, details) => {
        if (open) return
        // (One reads on beside it.)
        if (/outside|focus/.test(details.reason)) details.cancel()
        else leave()
      }}
    >
      <DialogContent
        container={body}
        data-glass-skip=""
        data-glass-cookies=""
        initialFocus={again ? 'content' : 'none'}
        render={
          <GlassCard
            {...SURFACE_CARD}
            className={`group/glass fixed inset-auto start-2 end-2 bottom-[max(.5rem,env(safe-area-inset-bottom))] z-50 m-0 h-auto max-h-[calc(100dvh-1rem)] w-auto overflow-visible! rounded-[34px] p-0 text-start text-[15px] leading-5 wrap-break-word outline-none sm:bottom-4 ${align === 'end' ? 'sm:start-auto' : 'sm:end-auto'} ${PLACE[align]} ${ownWidth(className) ? '' : 'sm:w-[calc(100vw-2rem)]'} ${noWider(className, 'sm:max-w-[26rem]')} ${SURFACE_INK} ${COMES} ${className}`}
          />
        }
      >
        <Inside {...{ categories, policy, choice, answer, leave }} again={again && answered} words={{ ...LABELS, ...labels }}>
          {children}
        </Inside>
      </DialogContent>
    </Dialog>
  )
}

type InsideProps = Pick<GlassCookieConsentProps, 'categories' | 'children' | 'policy'> & {
  choice: GlassCookieChoice | null
  answer: (allows: (category: GlassCookieCategory) => boolean) => void
  leave: () => void
  again: boolean
  words: GlassCookieConsentLabels
}

/** What is on it: new each time it comes. */
function Inside({ categories, children, policy, choice, answer, leave, again, words }: InsideProps) {
  const card = useRef<HTMLElement>(null)
  const inside = useRef<HTMLDivElement>(null)
  const rows = useRef<HTMLDivElement>(null)
  useGrow(card, inside)
  // (Whoever asks for it again wants to change something.)
  const [chooses, setChooses] = useState(again)
  const [draft, setDraft] = useState<GlassCookieChoice>(choice ?? {})
  const first = useRef(true)
  const since = useRef(-Infinity)
  useLayoutEffect(() => {
    if (!first.current && chooses) rows.current?.querySelector<HTMLElement>('input:not(:disabled),[role=switch]:not(:disabled)')?.focus()
    first.current = false
  }, [chooses])
  const optional = categories.some(({ required }) => !required)
  return (
    <>
      <div
        ref={(el) => {
          card.current = el?.parentElement ?? null
        }}
        // (As it opens, everything moves under the pointer: the second half of a double click on Choose is no answer.)
        onClickCapture={(event) => {
          if (event.detail && performance.now() - since.current < 400) {
            event.preventDefault()
            event.stopPropagation()
          }
        }}
        className={`h-full overflow-x-hidden overflow-y-auto overscroll-contain rounded-[inherit] ${NO_BARS}`}
      >
        <div ref={inside} className="flex flex-col gap-4 p-5">
          <div className="flex flex-col gap-1">
            <div className="flex items-start justify-between gap-3">
              <DialogTitle className="text-[17px] leading-[22px] font-semibold">{words.title}</DialogTitle>
              {again && (
                <GlassSoftButton size="md" variant="bare" iconOnly aria-label={words.close} onClick={leave} className="-me-1.5 -mt-1.5">
                  <Glyph name="close" />
                </GlassSoftButton>
              )}
            </div>
            <DialogDescription render={<div />} className={`text-sm leading-5 ${QUIET_ON_GLASS} [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-4`}>
              {children ?? 'We keep what this page needs to work. The rest is up to you, and you can change it at any time.'} {policy}
            </DialogDescription>
          </div>
          {chooses && (
            <div ref={rows} className="flex flex-col divide-y divide-current/15 border-y border-current/15 opacity-100 transition-opacity duration-200 starting:opacity-0">
              {categories.map(({ id, label, description, required }) => (
                <GlassField key={id} orientation="horizontal" className="py-3">
                  <GlassFieldLabel>{label}</GlassFieldLabel>
                  {description && <GlassFieldHint>{description}</GlassFieldHint>}
                  <Switch size="sm" checked={!!required || !!draft[id]} disabled={required} onChange={(on) => setDraft((now) => ({ ...now, [id]: on }))} />
                </GlassField>
              ))}
            </div>
          )}
          {/* (Yes and no weigh the same. 14 px from the edge, so that their corners and the card’s are of one centre.) */}
          <div className="-mx-1.5 -mb-1.5 flex flex-wrap gap-2 *:h-auto *:min-h-10 *:max-w-full *:grow *:py-1.5 *:whitespace-normal">
            {optional ? (
              <>
                <GlassSoftButton size="lg" className="basis-[calc(50%-.25rem)]" onClick={() => answer(() => false)}>
                  {words.reject}
                </GlassSoftButton>
                <GlassSoftButton size="lg" className="basis-[calc(50%-.25rem)]" onClick={() => answer(() => true)}>
                  {words.accept}
                </GlassSoftButton>
                <GlassSoftButton size="lg" variant={chooses ? 'quiet' : 'bare'} className="basis-full" onClick={() => (chooses ? answer(({ id }) => !!draft[id]) : ((since.current = performance.now()), setChooses(true)))}>
                  {chooses ? words.save : words.choose}
                </GlassSoftButton>
              </>
            ) : (
              <GlassSoftButton size="lg" className="basis-full" onClick={() => answer(() => false)}>
                {words.ok}
              </GlassSoftButton>
            )}
          </div>
        </div>
      </div>
      <GlassScrollBar />
    </>
  )
}

export default GlassCookieConsent
