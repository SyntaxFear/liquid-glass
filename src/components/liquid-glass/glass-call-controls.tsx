'use client'

// GlassCallControls — what one has at hand in a call: the microphone, the camera, the screen, and the red
// button that ends it.
//
//        ( 12:04 )
//   (mic) (cam) (screen) (hand) ( ☎ )
//
//   <GlassCallControls startedAt={call.startedAt}>
//     <GlassCallControl kind="microphone" pressed={muted} onPressedChange={setMuted} level={voice} />
//     <GlassCallControl kind="camera" pressed={hidden} onPressedChange={setHidden} />
//     <GlassCallControl label="Notes" icon={<NoteIcon />} />       // one of your own
//     <GlassCallAction kind="leave" onAction={hangUp} />
//   </GlassCallControls>
//
// Each is a disc of glass by itself, over the picture of who is there. `kind` brings the icon, the name and the
// colour: what is turned off is red (the microphone, the camera), what is turned on is blue. `kind="answer"` and
// `kind="decline"` are for a call that comes in. It draws the buttons and tells you of a press: the call, the
// microphone and the camera are yours, and nothing here ever listens.
//
// The discs are GlassToggles and GlassButtons, with a GlassTooltip that says the name. `showLabels` writes it under
// them instead. Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion the ring of the voice only gets brighter.
// Without WebGL2 the discs are plain frosted ones. COPY VERBATIM. MIT, see LICENSE.

import { useShortcutHint } from '@ui-sdk/react/shortcuts'
import { createContext, useContext, useEffect, useRef, useState, type HTMLAttributes, type ReactElement, type ReactNode } from 'react'

import { BUTTON_SQUARE, GlassButton, type GlassButtonProps } from './glass-button'
import { useGlassClock } from './glass-media'
import { FROST_PILL } from './glass-marker'
import { INK, PICKED_GREEN, PICKED_RED, noWider } from './glass-parts'
import { useRoving } from './glass-roving'
import { GlassSpinner } from './glass-spinner'
import { GlassToggle, type GlassToggleProps } from './glass-toggle'
import { GlassTooltip, GlassTooltipContent, GlassTooltipShortcut, GlassTooltipTrigger } from './glass-tooltip'

export type GlassCallControlsSize = 'md' | 'lg' | 'xl'

export type GlassCallControlsProps = {
  /** GlassCallControl and GlassCallActions, in order. */
  children?: ReactNode
  /** When the call began: over the buttons stands how long it has been. */
  startedAt?: Date | number | null
  /** Words in place of that time: `Calling…`, `On hold`. */
  status?: ReactNode
  /** Discs of 40, 48 or 64 px. Default `lg`. */
  size?: GlassCallControlsSize
  /** The names are written under the discs; without it they come in a tooltip. Default false. */
  showLabels?: boolean
  /** The language the time is written in. Default: the page's. */
  locale?: string
  /** On the whole of it: its place (`absolute inset-x-0 bottom-6`), its width. */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>

export type GlassCallControlKind = 'microphone' | 'camera' | 'speaker' | 'screen' | 'hand' | 'captions'

export type GlassCallControlProps = {
  /** What it turns on and off: it brings the icon, the name and the colour. */
  kind?: GlassCallControlKind
  /** Its name, which stays the same pressed or not. Default: that of the `kind`, in English. */
  label?: string
  /** The keys that do the same (`mod+d`), written in the tooltip. Bind them yourself. */
  shortcut?: string
  /** For a microphone: how loud the voice is, 0 to 1. A ring round the disc shows that one is heard, and goes while it is pressed. */
  level?: number
} & Omit<GlassToggleProps, 'children' | 'size'>

export type GlassCallActionProps = {
  /** `leave` and `decline` are red, `answer` is green. Default `leave`. */
  kind?: 'leave' | 'decline' | 'answer'
  /** Its name. Default: `Leave`, `Decline` or `Answer`. */
  label?: string
  /** Runs when it is pressed. Return a Promise and it waits, and takes no other press, until that settles. */
  onAction?: () => unknown
  /** Runs when that fails: it can be pressed again. */
  onActionError?: (error: unknown) => void
  /** The keys that do the same, written in the tooltip. */
  shortcut?: string
  /** An icon of yours in place of the handset. */
  icon?: ReactNode
} & Omit<GlassButtonProps, 'children' | 'size' | 'icon' | 'iconPosition' | 'material' | 'asChild'>

const SIGNS = {
  microphone: ['M12 3.5a3 3 0 0 0-3 3V12a3 3 0 0 0 6 0V6.5a3 3 0 0 0-3-3M5.5 11.5V12a6.5 6.5 0 0 0 13 0v-.5M12 18.5V21', 'M9 9.5V12a3 3 0 0 0 4.7 2.5M15 11V6.5a3 3 0 0 0-5.7-1.3M5.5 11.5V12a6.5 6.5 0 0 0 10.3 5.3M18.5 11.5V12c0 .8-.1 1.5-.4 2.2M12 18.5V21M4 4l16 16'],
  camera: ['M5.5 6.5h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2M14.5 10.5l6-3v9l-6-3', 'M9.5 6.5h3a2 2 0 0 1 2 2v2l6-3v9l-3-1.5M14.3 16.3a2 2 0 0 1-1.8 1.2h-7a2 2 0 0 1-2-2v-7a2 2 0 0 1 1.3-1.9M4 4l16 16'],
  speaker: ['M4 9.5v5h3.5l5 4v-13l-5 4zM16 9a4.2 4.2 0 0 1 0 6M18.5 6.5a7.8 7.8 0 0 1 0 11'],
  screen: ['M5 4.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2M9 20h6M12 13.5v-6m-2.7 2.7L12 7.5l2.7 2.7'],
  hand: ['M7.5 12.5V6a1.5 1.5 0 0 1 3 0v5M10.5 10.5V4.5a1.5 1.5 0 0 1 3 0V11M13.5 11V6a1.5 1.5 0 0 1 3 0v6.5M16.5 9.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7c-3 0-4.6-1.3-6-3.7l-2-3.6a1.5 1.5 0 0 1 2.6-1.5l1.4 2'],
  captions: ['M5.5 5h13a2.5 2.5 0 0 1 2.5 2.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5v-9A2.5 2.5 0 0 1 5.5 5M10.5 10.5a2.2 2.2 0 1 0 0 3M17 10.5a2.2 2.2 0 1 0 0 3'],
}
/** A handset. */
const PHONE = 'M7 3.5h2.6a1 1 0 0 1 .9.7l1.1 3.3a1 1 0 0 1-.3 1.1L9.7 10a11 11 0 0 0 4.3 4.3l1.4-1.6a1 1 0 0 1 1.1-.3l3.3 1.1a1 1 0 0 1 .7.9V17a3.5 3.5 0 0 1-3.5 3.5A13.5 13.5 0 0 1 3.5 7 3.5 3.5 0 0 1 7 3.5z'

const KIND: Record<GlassCallControlKind, { label: string; tone: GlassToggleProps['tone'] }> = {
  microphone: { label: 'Mute', tone: 'red' },
  camera: { label: 'Stop video', tone: 'red' },
  speaker: { label: 'Speaker', tone: 'blue' },
  screen: { label: 'Share screen', tone: 'blue' },
  hand: { label: 'Raise hand', tone: 'blue' },
  captions: { label: 'Captions', tone: 'blue' },
}
const ACTION = {
  leave: { label: 'Leave', look: PICKED_RED, turned: true },
  decline: { label: 'Decline', look: PICKED_RED, turned: true },
  answer: { label: 'Answer', look: PICKED_GREEN, turned: false },
}
/** The icon of a disc (px): Button's are for beside a word. */
const MARK: Record<GlassCallControlsSize, string> = { md: '[&_svg]:size-5!', lg: '[&_svg]:size-6!', xl: '[&_svg]:size-7!' }

const Sign = ({ d, off }: { d: string[]; off?: boolean }) => (
  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
    <path d={d[off && d.length > 1 ? 1 : 0]} />
  </svg>
)

const Row = createContext<{ size: GlassCallControlsSize; showLabels: boolean }>({ size: 'lg', showLabels: false })

/** How long it has been, a second at a time. (Not before the page is there: the server has another clock.) */
function useSince(startedAt: Date | number | null | undefined) {
  const from = startedAt === null || startedAt === undefined ? NaN : Number(startedAt)
  const [seconds, setSeconds] = useState<number | null>(null)
  useEffect(() => {
    if (Number.isNaN(from)) return setSeconds(null)
    let timer = 0
    const tick = () => {
      const past = Math.max(0, Date.now() - from)
      setSeconds(Math.floor(past / 1000))
      // (On the second, and a hair after it: a timer may come early.)
      timer = window.setTimeout(tick, 1000 - (past % 1000) + 5)
    }
    tick()
    return () => clearTimeout(timer)
  }, [from])
  return seconds
}

export function GlassCallControls({ children, startedAt, status, size = 'lg', showLabels = false, locale, className = '', 'aria-label': label = 'Call', ...rest }: GlassCallControlsProps) {
  const row = useRef<HTMLDivElement>(null)
  useRoving(row, 'button')
  const seconds = useSince(status ? null : startedAt)
  const clock = useGlassClock(locale)
  const says = status || seconds !== null
  return (
    // (The film beside the discs can still be pressed.)
    <div className={`pointer-events-none flex min-w-0 flex-col items-center gap-4 ${noWider(className)} ${className}`} {...rest}>
      {(says || startedAt != null) && (
        <p role={status ? 'status' : 'timer'} className={`*:pointer-events-auto max-w-full truncate px-3 text-[13px] leading-[26px] font-medium tabular-nums ${FROST_PILL} ${INK} ${says ? '' : 'invisible'}`}>
          {status || clock.show(seconds ?? 0)}
        </p>
      )}
      <Row.Provider value={{ size, showLabels }}>
        <div ref={row} role="toolbar" aria-label={label} className={`flex max-w-full flex-wrap items-start justify-center *:pointer-events-auto ${showLabels ? 'gap-x-4 gap-y-5' : 'gap-3'}`}>
          {children}
        </div>
      </Row.Provider>
    </div>
  )
}

/** What a name lies on: it may be over any film. (Two lines have no round ends.) */
const NAME = FROST_PILL.replace('rounded-full', 'rounded-[10px]')

/** Whether it is seen (`max-sm:hidden`, `hidden sm:flex`): that goes for its name and its place in the row too. */
const seen = (className: string) => className.split(/\s+/).filter((one) => /(^|:)!?(hidden|block|inline-block|flex|inline-flex|grid|inline-grid)!?$/.test(one)).join(' ')

/** A disc, with its name under it or in a tooltip. */
function Disc({ label, children, level, className }: { label: string; children: ReactElement; level?: number; className: string }) {
  const { showLabels } = useContext(Row)
  const loud = Math.min(1, Math.max(0, level || 0))
  return (
    <span className={`[:where(&)]:block ${seen(className)}`}><span className={`group/call flex flex-col items-center gap-1.5 ${showLabels ? 'w-20' : ''}`}>
      <span className="relative inline-flex">
        {children}
        {level !== undefined && (
          <span
            aria-hidden
            data-level=""
            className="pointer-events-none absolute -inset-0.5 rounded-full border-2 border-[#34c759] transition-[opacity,scale] duration-150 ease-out group-has-[[aria-pressed=true]]/call:opacity-0! motion-reduce:scale-100! dark:border-[#30d158]"
            style={{ opacity: loud < 0.05 ? 0 : 0.4 + 0.6 * loud, scale: 1 + 0.12 * loud }}
          />
        )}
      </span>
      {showLabels && (
        // (The disc has the same name: it is read once.)
        <span aria-hidden className={`max-w-24 ${/\S{12}/.test(label) ? 'px-0.5' : 'px-1.5'} py-0.5 text-center text-xs font-medium wrap-break-word ${NAME} ${INK}`}>
          {label}
        </span>
      )}
    </span></span>
  )
}

/** The disc's name in a tooltip, and the keys that do the same. */
function Named({ label, shortcut, children }: { label: string; shortcut?: string; children: ReactElement }) {
  const { showLabels } = useContext(Row)
  // (Any key will do where there is none: it is not written then.)
  const keys = useShortcutHint(shortcut || 'escape')
  if (showLabels) return children
  return (
    <GlassTooltip type="label" shortcut={shortcut}>
      <GlassTooltipTrigger asChild aria-keyshortcuts={shortcut ? keys.ariaKeyshortcuts : undefined}>
        {children}
      </GlassTooltipTrigger>
      <GlassTooltipContent>
        {label}
        {shortcut && <GlassTooltipShortcut />}
      </GlassTooltipContent>
    </GlassTooltip>
  )
}

/** One thing to turn on and off. */
export function GlassCallControl({ kind, label: given, icon, pressedIcon, tone, shortcut, level, disabled, onPressedChange, className = '', ...rest }: GlassCallControlProps) {
  const { size } = useContext(Row)
  const own = kind && KIND[kind]
  const label = given ?? own?.label ?? ''
  const signs = kind && SIGNS[kind]
  return (
    <Disc label={label} level={level} className={className}>
      <Named label={label} shortcut={shortcut}>
        <GlassToggle
          size={size}
          aria-label={label}
          icon={icon ?? (signs && <Sign key="on" d={signs} />)}
          pressedIcon={pressedIcon ?? (icon || !signs ? undefined : <Sign key={signs.length > 1 ? 'off' : 'on'} d={signs} off />)}
          tone={tone ?? own?.tone ?? 'blue'}
          // (Off it can still be reached, as in GlassToolbar: its name is in the tooltip.)
          aria-disabled={disabled || undefined}
          onPressedChange={(pressed, details) => (disabled ? details.cancel() : onPressedChange?.(pressed, details))}
          className={`${MARK[size]} ${className}`}
          {...rest}
        />
      </Named>
    </Disc>
  )
}

/** The button that ends a call, takes one or turns one down. */
export function GlassCallAction({ kind = 'leave', label: given, onAction, onActionError, shortcut, icon, onClick, disabled, className = '', ...rest }: GlassCallActionProps) {
  const { size } = useContext(Row)
  const { label: own, look, turned } = ACTION[kind]
  const label = given ?? own
  const [waits, setWaits] = useState(false)
  const busy = useRef(false)
  const there = useRef(false)
  useEffect(() => {
    there.current = true
    return () => void (there.current = false)
  }, [])
  const press = async () => {
    if (busy.current) return
    busy.current = true
    try {
      const work = onAction?.()
      if (typeof (work as PromiseLike<unknown> | undefined)?.then === 'function') {
        setWaits(true)
        await work
      }
    } catch (error) {
      if (there.current) onActionError?.(error)
    } finally {
      busy.current = false
      if (there.current) setWaits(false)
    }
  }
  return (
    <Disc label={label} className={className}>
      <Named label={label} shortcut={shortcut}>
        <GlassButton
          material="tinted"
          size={size}
          aria-label={label}
          aria-busy={waits || undefined}
          aria-disabled={disabled || undefined}
          onClick={(event, details) => {
            if (disabled) return
            onClick?.(event, details)
            if (!event.defaultPrevented) void press()
          }}
          className={`${/(^|\s)!?w-/.test(className) ? '' : BUTTON_SQUARE[size]} ${MARK[size]} ${look} ${className}`}
          {...rest}
        >
          {waits ? (
            <GlassSpinner key="waits" size="md" label="" />
          ) : (
            (icon ?? (
              <svg key="phone" aria-hidden viewBox="0 0 24 24" fill="currentColor" className={turned ? 'rotate-135' : ''}>
                <path d={PHONE} />
              </svg>
            ))
          )}
        </GlassButton>
      </Named>
    </Disc>
  )
}

export default GlassCallControls
