'use client'

// GlassShareSheet — hands something on: what it is at the top, then the people and the places it can go
// to in rows one draws sideways, then what else can be done with it.
//
//   <GlassShareSheet>
//     <GlassShareSheetTrigger>Share</GlassShareSheetTrigger>
//     <GlassShareSheetContent title="Harbour walk" url="/walks/harbour" image="/walks/harbour.jpg">
//       <GlassShareSheetRow label="People">
//         <GlassShareSheetTarget label="Ana Beridze" src="/people/ana.jpg" shape="circle" onSelect={() => send('ana')} />
//       </GlassShareSheetRow>
//       <GlassShareSheetRow label="Apps">
//         <GlassShareSheetTarget label="Mail" icon={<MailIcon />} color="#0a6cff" href="mailto:?body=…" />
//         <GlassShareSheetMore />
//       </GlassShareSheetRow>
//       <GlassShareSheetActions>
//         <GlassShareSheetCopy />
//         <GlassShareSheetAction icon={<PrinterIcon />} label="Print" onSelect={print} />
//       </GlassShareSheetActions>
//     </GlassShareSheetContent>
//   </GlassShareSheet>
//
// `title`, `text`, `url` and `files` are what is shared. GlassShareSheetCopy copies the address, and
// GlassShareSheetMore hands all of it to the device's own share sheet; where a device has none it is
// not there. Everything else is yours: a target leads somewhere (`href`) or runs `onSelect`, and the
// sheet closes with the press. Return a Promise and it waits for that: the target says that it is busy,
// the others hold still, and one that fails stays and says so. `event.preventDefault()` in `onSelect`
// keeps the sheet open.
// It is a GlassSheet, with its props, its pane and its drag. The pane is the glass: what lies on it is
// soft, so a row may be long. Each row is one stop for Tab, and the arrow keys go along it.
// UI SDK owns the sheet's behaviour and the pictures; it needs @ui-sdk/core and @ui-sdk/react. Under
// reduced motion it fades. Without WebGL2 it is a plain frosted pane. COPY VERBATIM. MIT, see LICENSE.

import { createDrawerController, DrawerClose, DrawerDescription } from '@ui-sdk/react/drawer'
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type HTMLAttributes, type MouseEvent, type ReactNode, type Ref } from 'react'

import { GlassAvatar, type GlassAvatarProps } from './glass-avatar'
import { copy } from './glass-copy-button'
import { GlassFileThumb } from './glass-file'
import { GlassItem, GlassItemGroup, type GlassItemGroupProps } from './glass-item'
import { GlassStyles, GlassSwap } from './glass-layer'
import { FOCUS_INSIDE, Glyph, PRESS, QUIET, SOFT, softButton, TONE } from './glass-parts'
import { useRoving } from './glass-roving'
import { GlassScrollBar, NO_BARS } from './glass-scroll-bar'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger, type GlassSheetContentProps, type GlassSheetProps, type GlassSheetTriggerProps } from './glass-sheet'
import { useSideFade } from './glass-side-fade'
import { GlassSpinner } from './glass-spinner'

export { createDrawerController }

export type GlassShareSheetProps = GlassSheetProps
export type GlassShareSheetTriggerProps = GlassSheetTriggerProps

export type GlassShareSheetContentProps = {
  /** What is shared, by its name. It names the sheet, too. */
  title: string
  /** A line under it. Default: the address, without its `https://`. */
  description?: ReactNode
  /** A small picture of it. */
  image?: string
  /** In place of `image`: a mark or a picture of your own, 48 px. */
  preview?: ReactNode
  /** Its address, also one that begins at your own site (`/walks/harbour`). Default: the page's. */
  url?: string
  /** Words that go along with it to the device's own share sheet. */
  text?: string
  /** Files that go along with it there. */
  files?: File[]
  /** What the cross in the corner is called. Default `Close`. */
  closeLabel?: string
  /** GlassShareSheetRow and GlassShareSheetActions, in the order they are to stand. */
  children?: ReactNode
} & Omit<GlassSheetContentProps, 'children' | 'title'>

export type GlassShareSheetRowProps = {
  /** What the row holds, for a screen reader. */
  label: string
  /** GlassShareSheetTargets, and a GlassShareSheetMore at the end. */
  children?: ReactNode
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

type Choice = {
  /** Its name. */
  label: string
  /** Where it leads: it is a link then, and opens beside your page. */
  href?: string
  /** Runs as it is chosen, and the sheet closes. Return a Promise and it closes once that is done, or stays and says that it failed. `event.preventDefault()` keeps it open, and a link from opening. */
  onSelect?: (event: MouseEvent<HTMLElement>) => unknown
  /** What it says when that fails. Default `Not sent`. */
  errorLabel?: string
  /** What a screen reader hears while it runs. Default `Sending`. */
  pendingLabel?: string
  /** Default false. */
  disabled?: boolean
  className?: string
  ref?: Ref<HTMLElement>
} & Omit<HTMLAttributes<HTMLElement>, 'onSelect' | 'onClick' | 'children' | 'className' | 'color' | 'title'>

export type GlassShareSheetTargetProps = Choice & {
  /** Its picture: a face, the icon of an app. Until it is there, and without one, its initials. */
  src?: string
  /** In place of a picture: a mark, on a soft ground or on `color`. */
  icon?: ReactNode
  /** The ground of `icon`, any CSS colour that carries white. */
  color?: string
  /** `rounded` for an app or a place, `circle` for a person. Default `rounded`. */
  shape?: GlassAvatarProps['shape']
  /** A small round mark on its corner: the app a person is reached through. */
  badge?: ReactNode
}

export type GlassShareSheetMoreProps = Omit<Choice, 'label' | 'href' | 'onSelect' | 'disabled'> & {
  /** Default `More`. */
  label?: string
}

export type GlassShareSheetActionsProps = GlassItemGroupProps

export type GlassShareSheetActionProps = Omit<Choice, 'ref'> & {
  /** Its mark, before the words. */
  icon?: ReactNode
  /** A quieter line under the name. */
  description?: ReactNode
}

export type GlassShareSheetCopyProps = {
  /** What it says. Default `Copy link`. */
  label?: string
  /** What it says once the address is copied. Default `Copied`. */
  successLabel?: string
  /** And when it could not be. Default `Not copied`. */
  errorLabel?: string
  /** A text to copy in place of the address. */
  value?: string
  /** Runs with the text once it is copied. */
  onCopied?: (text: string) => void
  className?: string
} & Omit<HTMLAttributes<HTMLElement>, 'children' | 'className' | 'onClick' | 'title'>

/** Work that takes longer than this (ms) shows that it runs. */
const PATIENCE = 200
/** How long the sheet takes to go (ms). */
const LEAVES = 500
/** How long something that has happened is said (ms), as on Copy Button. */
const SAID = 2000

const isPromise = (work: unknown): work is PromiseLike<unknown> => typeof (work as PromiseLike<unknown> | null)?.then === 'function'

// ── The sheet ───────────────────────────────────────────────────────────────

/** `close` closes the sheet. `turn` counts how often it was closed: what was asked before that is not to close it again. */
const Root = createContext<{ close: () => void; turn: { current: number } } | null>(null)

export function GlassShareSheet({ children, controller: given, onOpenChange, open, ...rest }: GlassShareSheetProps) {
  const [own] = useState(createDrawerController)
  const controller = given ?? own
  const turn = useRef(0)
  // (One whose `open` is yours may be shut without a word.)
  useLayoutEffect(() => void (open === false && turn.current++), [open])
  const root = useMemo(() => ({ close: () => void controller.close(), turn }), [controller])
  return (
    <GlassSheet
      controller={controller}
      onOpenChange={(next, details) => {
        onOpenChange?.(next, details)
        if (!next && !details.canceled) turn.current++
      }}
      {...(open === undefined ? null : { open })}
      {...rest}
    >
      <Root.Provider value={root}>{children}</Root.Provider>
    </GlassSheet>
  )
}

/** The button that opens it: a GlassButton, with its props, or your own element with `asChild`. */
export function GlassShareSheetTrigger(props: GlassShareSheetTriggerProps) {
  return <GlassSheetTrigger {...props} />
}

type Shared = { title: string; text?: string; url?: string; files?: File[] }
type Inside = {
  shared: Shared
  /** Something is under way: a press on anything else does nothing, and after a moment that is seen. */
  held: { current: boolean }
  busy: boolean
  setBusy: (busy: boolean) => void
  /** Says it to a screen reader, once. */
  say: (words: string) => void
}
const Pane = createContext<Inside | null>(null)

function useInside() {
  const root = useContext(Root)
  const pane = useContext(Pane)
  if (!root || !pane) throw new Error('The parts of a GlassShareSheet go in its GlassShareSheetContent.')
  return { ...root, ...pane }
}

/** The whole address, also of one that begins at this site. */
const wholeUrl = (url?: string) => {
  try {
    return new URL(url ?? location.href, document.baseURI).href
  } catch {
    return url ?? ''
  }
}

/** It is never what one prints, and a row may well be Print, which holds the page while it is open. */
const PRINT = '@media print{[data-slot=drawer-viewport]:has([data-share-sheet]),:has(+[data-slot=drawer-viewport] [data-share-sheet]){display:none!important}}'

type InsideProps = Omit<GlassShareSheetContentProps, keyof Omit<GlassSheetContentProps, 'children' | 'title'>>

/** What the pane holds. (It keeps what is under way, and is new each time the sheet opens.) */
function Held({ title, description, image, preview, url, text, files, closeLabel = 'Close', children }: InsideProps) {
  const [busy, setBusy] = useState(false)
  const [words, setWords] = useState('')
  const held = useRef(false)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const say = useCallback((words: string) => {
    clearTimeout(timer.current)
    setWords(words)
    timer.current = window.setTimeout(() => setWords(''), SAID)
  }, [])
  const inside = useMemo<Inside>(() => ({ shared: { title, text, url, files }, held, busy, setBusy, say }), [title, text, url, files, busy, say])
  // (An address is written from the left on every page.)
  const about = description ?? (url && <bdi dir="ltr">{url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</bdi>)
  const thumb = preview ?? (image && <GlassFileThumb file={{ name: title, type: 'image/*' }} src={image} className="size-12" />)
  return (
    <>
      <style href="glass-share-sheet" precedence="default">
        {PRINT}
      </style>
      <div data-share-sheet="" className="flex min-h-10 shrink-0 items-center gap-3 pe-9">
        {thumb && <span className="grid size-12 shrink-0 place-items-center">{thumb}</span>}
        <div className="min-w-0 flex-1">
          <GlassSheetTitle className="line-clamp-2">{title}</GlassSheetTitle>
          {about && <DrawerDescription className={`line-clamp-2 text-[13px] leading-[18px] wrap-anywhere ${QUIET}`}>{about}</DrawerDescription>}
        </div>
      </div>
      <GlassSheetBody className="flex flex-col gap-2">
        <Pane.Provider value={inside}>{children}</Pane.Provider>
      </GlassSheetBody>
      {/* (After the rows: whoever comes with the keyboard comes to those first.) */}
      <DrawerClose data-glass-pick="" aria-label={closeLabel} className={`${softButton('lg', 'bare', true)} absolute! end-3 ${thumb ? 'top-[27px]' : 'top-[23px]'}`}>
        <Glyph name="close" />
      </DrawerClose>
      <span role="status" className="sr-only fixed!">
        {words}
      </span>
    </>
  )
}

/** The pane: what is shared at its top, and under it the rows, which scroll where the screen is low. */
export function GlassShareSheetContent({ title, description, image, preview, url, text, files, closeLabel, children, ...rest }: GlassShareSheetContentProps) {
  return (
    <GlassSheetContent {...rest}>
      <Held {...{ title, description, image, preview, url, text, files, closeLabel }}>{children}</Held>
    </GlassSheetContent>
  )
}

// ── What is chosen ──────────────────────────────────────────────────────────

type State = 'idle' | 'busy' | 'failed'

/** A press on something in the sheet: it runs, and the sheet closes with it, or once its Promise is done. */
function useChoice({ onSelect, errorLabel = 'Not sent', pendingLabel = 'Sending', disabled }: Pick<Choice, 'onSelect' | 'errorLabel' | 'pendingLabel' | 'disabled'>) {
  const { close, turn, held, busy, setBusy, say } = useInside()
  const [state, setState] = useState<State>('idle')
  const press = (event: MouseEvent<HTMLElement>) => {
    if (disabled || held.current) return event.preventDefault()
    setState('idle')
    const work = onSelect?.(event)
    if (!isPromise(work)) return event.defaultPrevented ? undefined : close()
    const at = turn.current
    held.current = true
    const timer = window.setTimeout(() => {
      setState('busy')
      setBusy(true)
      say(pendingLabel)
    }, PATIENCE)
    const done = (state: State) => {
      clearTimeout(timer)
      held.current = false
      setBusy(false)
      setState(state)
    }
    work.then(
      () => {
        // (Shut by hand meanwhile, and perhaps opened again: that one is not this one's to close.)
        if (turn.current !== at || event.defaultPrevented) return done('idle')
        clearTimeout(timer)
        close()
        // (It goes with its spinner. Where your code has it stay, it can be pressed again.)
        window.setTimeout(done, LEAVES, 'idle')
      },
      () => {
        done('failed')
        if (turn.current === at) say(errorLabel)
      },
    )
  }
  return { state, press, off: disabled || (busy && state !== 'busy') }
}

/** For a link: it opens beside your page. (Not a mail or a call, which opens an app and would leave an empty tab.) */
const beside = (href: string) => (/^(https?:)?\/\//.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : undefined)

/** A row of people or places. Where there are more than fit it is drawn sideways, and fades where it goes on. */
export function GlassShareSheetRow({ label, children, className = '', ...rest }: GlassShareSheetRowProps) {
  const box = useRef<HTMLDivElement>(null)
  useSideFade(box)
  useRoving(box, '[data-share-target]')
  return (
    <div className="relative -mx-[22px] shrink-0">
      <div ref={box} role="group" aria-label={label} className={`scroll-px-8 overflow-x-auto overscroll-x-contain px-3 pt-1 pb-3 ${NO_BARS} ${className}`} {...rest}>
        <div className="flex w-max gap-1">{children}</div>
      </div>
      <GlassScrollBar axis="x" />
    </div>
  )
}

/** A person or a place it can go to: a picture or a mark, and its name under it. */
export function GlassShareSheetTarget({ label, src, icon, color, shape = 'rounded', badge, href, onSelect, errorLabel = 'Not sent', pendingLabel, disabled = false, className = '', ref, ...rest }: GlassShareSheetTargetProps) {
  const { state, press, off } = useChoice({ onSelect, errorLabel, pendingLabel, disabled })
  const face =
    icon != null && !color && !src ? (
      // (A mark without a colour is no picture: it lies on the soft ground of a button.)
      <span className={`grid size-14 place-items-center transition-[background-color] duration-150 group-hover/target:bg-current/15 [&_svg]:size-6 ${SOFT} ${shape === 'circle' ? 'rounded-full' : 'rounded-[22%]'}`}>{icon}</span>
    ) : (
      <GlassAvatar aria-hidden name={label} src={src} size="xl" shape={shape} color={color} badge={badge} className="transition-[filter] duration-150 group-hover/target:brightness-95 dark:group-hover/target:brightness-110">
        {icon}
      </GlassAvatar>
    )
  const inside = (
    <>
      <span className="relative grid shrink-0 place-items-center">
        {/* kit-ok: at 40% its initials are still read through the spinner */}
        <span className={`grid transition-opacity duration-150 ${state === 'busy' ? 'opacity-15' : ''}`}>{face}</span>
        {state === 'busy' && <GlassSpinner label="" className="absolute" />}
      </span>
      <span className="w-full">
        {state === 'failed' && <span className="sr-only fixed!">{label}, </span>}
        <span dir="auto" aria-hidden={state === 'failed' || undefined} className={state === 'failed' ? 'block truncate' : 'line-clamp-2 hyphens-auto'}>
          {label}
        </span>
        {state === 'failed' && <span className={`block truncate ${TONE.red.text}`}>{errorLabel}</span>}
      </span>
    </>
  )
  const own = {
    ...rest,
    'data-share-target': '',
    'data-glass-pick': '',
    'aria-busy': state === 'busy' || undefined,
    'aria-disabled': off || undefined,
    onClick: press,
    className: `group/target [:where(&)]:relative flex w-19 shrink-0 cursor-pointer flex-col items-center gap-1.5 rounded-2xl px-0.5 py-1.5 text-center text-xs leading-4 wrap-break-word select-none aria-disabled:cursor-not-allowed aria-disabled:opacity-40 ${off ? '' : PRESS} ${FOCUS_INSIDE} ${className}`,
  }
  // (A link that is off leads nowhere.)
  if (href !== undefined)
    return (
      <a ref={ref as Ref<HTMLAnchorElement>} draggable={false} {...(disabled ? { role: 'link', tabIndex: -1 } : { href, ...beside(href) })} {...own}>
        {inside}
      </a>
    )
  return (
    // kit-ok: a picture over its name, which no button of the kit is
    <button ref={ref as Ref<HTMLButtonElement>} type="button" {...own}>
      {inside}
    </button>
  )
}

const never = () => () => {}

/** Hands what is shared to the device's own share sheet. Where a device has none, or cannot take it, this is not there. */
export function GlassShareSheetMore({ label = 'More', ...rest }: GlassShareSheetMoreProps) {
  const { shared } = useInside()
  const data = (): ShareData => {
    const { title, text, url, files } = shared
    // (Files go by themselves, unless an address was given with them.)
    return { title, ...(text ? { text } : null), ...(files?.length ? { files } : null), ...(url !== undefined || !files?.length ? { url: wholeUrl(url) } : null) }
  }
  const can = useSyncExternalStore(
    never,
    () => typeof navigator.share === 'function' && (navigator.canShare?.(data()) ?? !shared.files?.length),
    () => false,
  )
  if (!can) return null
  return (
    <GlassShareSheetTarget
      label={label}
      icon={<Glyph name="more" />}
      onSelect={async (event) => {
        // (Closed there without sending it, this one stays: that is no failure.)
        await navigator.share(data()).catch((error: unknown) => {
          if ((error as Error | null)?.name !== 'AbortError') throw error
          event.preventDefault()
        })
      }}
      {...rest}
    />
  )
}

/** What else can be done with it: rows on one quiet ground. */
export function GlassShareSheetActions({ className = '', ...rest }: GlassShareSheetActionsProps) {
  return <GlassItemGroup className={`-mx-2 ${/(^|\s)!?(w|size)-/.test(className) ? '' : 'w-[calc(100%+1rem)]'} mt-1 shrink-0 ${/(^|\s)!?rounded-/.test(className) ? '' : 'rounded-3xl'} ${className}`} {...rest} />
}

export function GlassShareSheetAction({ label, icon, description, href, onSelect, errorLabel = 'Not done', pendingLabel = 'Working', disabled = false, className, ...rest }: GlassShareSheetActionProps) {
  const { state, press, off } = useChoice({ onSelect, errorLabel, pendingLabel, disabled })
  return (
    <GlassItem
      {...rest}
      title={label}
      media={icon}
      description={state === 'failed' ? <span className={TONE.red.text}>{errorLabel}</span> : description}
      meta={state === 'busy' ? <GlassSpinner size="sm" label="" /> : undefined}
      aria-busy={state === 'busy' || undefined}
      disabled={off}
      onClick={press}
      {...(href === undefined ? null : { href, ...beside(href) })}
      className={className}
    />
  )
}

/** Copies the address of what is shared, and says so on itself. The sheet stays: one may want to send it, too. */
export function GlassShareSheetCopy({ label = 'Copy link', successLabel = 'Copied', errorLabel = 'Not copied', value, onCopied, className, ...rest }: GlassShareSheetCopyProps) {
  const { shared, held, busy, say } = useInside()
  const [said, setSaid] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const press = async (event: MouseEvent<HTMLElement>) => {
    if (held.current) return
    const button = event.currentTarget
    const text = value ?? wholeUrl(shared.url)
    const done = await copy(text, button).then(
      () => true,
      () => false,
    )
    if (!button.isConnected) return
    setSaid(done ? 'copied' : 'failed')
    say(done ? successLabel : errorLabel)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setSaid('idle'), SAID)
    if (done) onCopied?.(text)
  }
  const words = said === 'idle' ? label : said === 'copied' ? successLabel : errorLabel
  return (
    <GlassItem
      {...rest}
      disabled={busy}
      onClick={press}
      media={
        <span className="grid size-5 place-items-center [&_svg]:size-5">
          <GlassStyles />
          <GlassSwap>
            {said === 'copied' ? (
              <span data-glass-draw="" className="inline-flex">
                <Glyph name="check" />
              </span>
            ) : (
              <Glyph name={said === 'failed' ? 'error' : 'copy'} />
            )}
          </GlassSwap>
        </span>
      }
      // (Its name stays: what has happened is said once, by the status.)
      title={
        <>
          <span aria-hidden>
            <GlassSwap>{words}</GlassSwap>
          </span>
          <span className="sr-only fixed!">{label}</span>
        </>
      }
      className={className}
    />
  )
}

export default GlassShareSheet
