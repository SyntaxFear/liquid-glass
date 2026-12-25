'use client'

// GlassSignaturePad — a name written by hand: a sheet of glass with a line to sign on.
//
//   (                                                     )
//   (          𝒜𝓃𝒶 ℬ𝑒𝓇𝒾𝒹𝓏𝑒                               )      ink that is thick where the hand
//   (  ×  _____________________________________________   )      is slow and thin where it is quick
//   (  [ Type instead ]                   [ ↶ ] [ Clear ] )      Undo runs the last stroke backwards
//
//   <GlassSignaturePad name="signature" required />
//   <GlassSignaturePad value={signature} onValueChange={setSignature} />
//   const file = signatureToPng(signature)                  // or signatureToSvg
//
// Sign with a finger, a pen or a mouse. The line takes its width from the speed of the hand, and from
// the pressure of a pen that has one. Undo takes the last stroke away, from its end to its beginning,
// Clear all of them; ⌘ or Ctrl with Z does what Undo does. Whoever cannot draw, or has only a keyboard,
// presses "Type instead" and writes the name in a script of the system's own.
//
// The value is plain data (the strokes and the size of the pad, or the typed name), so it can be kept, shown
// again on a pad of another size, and made into a picture: signatureToPng and signatureToSvg (in
// glass-signature-ink.ts, with the line itself) cut it to the ink and make it black, also where the page is
// dark and the ink on it white. The form gets the PNG as a data URL under `name`. A GlassField around it
// gives it a label and errors.
//
// The sheet is Input's glass and still under the hand; what stands in it is soft. Needs @ui-sdk/core and
// @ui-sdk/react, for the Field it is in. Under reduced motion strokes are gone at once. Without WebGL2 it is
// a plain frosted sheet. COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { useFieldControl } from '@ui-sdk/react/field'
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type HTMLAttributes, type KeyboardEvent, type PointerEvent } from 'react'

import { tellForm } from './controls/shared'
import { getGlassEngine } from './engine'
import { INPUT_GLASS, useInputShake } from './glass-input'
import { GlassLayer } from './glass-layer'
import { AUTOFILL, Glyph, LINE, noContent, ownHeight, upTo, useValue } from './glass-parts'
import { SCRIPT, createPen, inkPath, signatureToPng, type GlassSignature, type GlassSignatureStroke } from './glass-signature-ink'
import { GlassSoftButton } from './glass-soft-button'
import { DEFAULT_SURFACE, useGlassSurface, type GlassSurface } from './glass-surface'

export { signatureToPng, signatureToSvg, type GlassSignature, type GlassSignatureExport, type GlassSignatureStroke } from './glass-signature-ink'

/** Every word it brings itself. */
export type GlassSignaturePadLabels = {
  /** The pad, where no GlassField names it. `Signature` */
  pad: string
  /** On the empty sheet. `Sign here` */
  hint: string
  /** What a screen reader hears of the ink. `Signed`, `Not signed yet` */
  signed: string
  unsigned: string
  /** The button that takes the last stroke away. `Undo` */
  undo: string
  /** The one that takes them all. `Clear` */
  clear: string
  /** The way out for whoever cannot draw, and the way back. `Type instead`, `Draw instead` */
  type: string
  draw: string
  /** The field for the name. `Your name` */
  name: string
}

const LABELS: GlassSignaturePadLabels = {
  pad: 'Signature',
  hint: 'Sign here',
  signed: 'Signed',
  unsigned: 'Not signed yet',
  undo: 'Undo',
  clear: 'Clear',
  type: 'Type instead',
  draw: 'Draw instead',
  name: 'Your name',
}

export type GlassSignaturePadProps = {
  /** The signature, when it is yours to keep: what `onValueChange` gave, also from a pad of another size. `null`: none. */
  value?: GlassSignature | null
  /** What is there at first, and again when its form resets. */
  defaultValue?: GlassSignature | null
  /** Runs after each stroke, letter, Undo and Clear, with the signature or `null`. */
  onValueChange?: (value: GlassSignature | null) => void
  /** The form gets it under this name, as a PNG in a data URL. Default: the name of the GlassField around it. */
  name?: string
  /** The id of a form elsewhere on the page. */
  form?: string
  /** The form is not sent without it. Default false. */
  required?: boolean
  /** Nothing can be done with it, and it is not sent. Default false. */
  disabled?: boolean
  /** It is shown and not changed: no buttons. Default false. */
  readOnly?: boolean
  /** Whether a name can be typed in place of drawing. Default true. */
  typing?: boolean
  /** Which glass the sheet is: `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** Its own words, in your language: those you give replace the English ones. */
  labels?: Partial<GlassSignaturePadLabels>
  /** On the sheet: its width (24rem by default), its height (`h-*`, 12rem), its corners (`rounded-*`). */
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'defaultValue' | 'onChange'>

/** The line to sign on stands this far from the foot of the sheet (px): over the buttons, and lower where there are none. On a low sheet it is no higher than this share of it. */
const BASE = { px: 60, share: 0.4 }
const BARE = { px: 28, share: 0.3 }
const lineOn = (height: number, { px, share }: typeof BASE) => Math.min(px, height * share)
/** The glass of a small field, on a sheet this large: its rim and its shadow do not grow with it. */
const SHADE = 80
/** How long the ink takes to run back (seconds): the last stroke, or all of them one after another. */
const BACK = { undo: 0.25, clear: 0.45 }
/** A typed name is this large (px), or as large as fits. */
const TYPED = 46
/** What stays free after ink that makes its pad wider (px). */
const ROOM = 12

/** Turned off, the whole sheet dims, and its buttons not once more. */
const ONCE = 'disabled:opacity-100!'

const paths = new WeakMap<GlassSignatureStroke, Path2D>()
/** The outline of a stroke, made once. */
function pathOf(stroke: GlassSignatureStroke) {
  const path = paths.get(stroke) ?? new Path2D(inkPath([stroke]))
  paths.set(stroke, path)
  return path
}

const strokesOf = (value: GlassSignature | null) => (value && 'strokes' in value ? value.strokes : [])

type Pen = { id: number; pen: ReturnType<typeof createPen>; now: GlassSignatureStroke }

export function GlassSignaturePad({
  value: given,
  defaultValue = null,
  onValueChange,
  name,
  form,
  required = false,
  disabled = false,
  readOnly = false,
  typing = true,
  surface,
  labels: own,
  className = '',
  onKeyDown,
  ...rest
}: GlassSignaturePadProps) {
  const labels = { ...LABELS, ...own }
  const id = useId()
  const [value, setValue] = useValue(given, defaultValue, onValueChange)
  const field = useFieldControl()
  const off = disabled || !!field?.disabled
  const base = readOnly ? BARE : BASE
  const foot = `min(${base.px}px, ${base.share * 100}%)`
  const made = useGlassSurface(surface, DEFAULT_SURFACE)
  const host = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const sent = useRef<HTMLTextAreaElement>(null)
  const input = useRef<HTMLInputElement>(null)
  useInputShake(host, true)

  // Which of the two it is: what the value says, or, with none, what was chosen.
  const [chosen, setChosen] = useState<'draw' | 'type'>('draw')
  const types = value ? 'text' in value : chosen === 'type'
  const text = value && 'text' in value ? value.text : ''
  const drawn = strokesOf(value)
  /** What the other way had, for whoever goes back to it. */
  const other = useRef<GlassSignature | null>(null)

  // A long name is written smaller, not cut, on a low pad too.
  const fit = useCallback(() => {
    const el = input.current
    const ctx = el && document.createElement('canvas').getContext('2d')
    if (!el || !ctx) return
    ctx.font = `${TYPED}px ${SCRIPT}`
    const wide = ctx.measureText(el.value).width * 1.08
    const tall = canvas.current?.clientHeight ?? 0
    const high = (tall - lineOn(tall, base)) * 0.4
    el.style.fontSize = `${Math.max(16, Math.min(TYPED, high, (TYPED * el.clientWidth) / Math.max(1, wide))).toFixed(1)}px`
  }, [base])
  useLayoutEffect(fit, [fit, text, types])

  // ── The ink ───────────────────────────────────────────────────────────────

  const latest = useRef(value)
  latest.current = value
  /** The stroke under the hand. */
  const held = useRef<Pen | null>(null)
  /** Ink that is running back: the signature it was in, its strokes, and how many of their points are left; and what stops it. */
  const leaving = useRef<{ was: GlassSignature | null; strokes: GlassSignatureStroke[]; left: number }[]>([])
  const stops = useRef(new Set<() => void>())

  /** The pad's own size, and how a signature from a pad of another one lies on it: on the same line, smaller where it has to be. */
  const place = useCallback((signature: GlassSignature | null) => {
    const el = canvas.current
    const [width, height] = [el?.clientWidth ?? 0, el?.clientHeight ?? 0]
    if (!signature || !('strokes' in signature)) return { width, height, k: 1, down: 0 }
    const over = signature.height - lineOn(signature.height, BASE)
    const line = height - lineOn(height, base)
    const k = Math.min(1, width / signature.width, line / over)
    return { width, height, k, down: line - over * k }
  }, [base])

  const draw = useCallback(() => {
    const el = canvas.current
    const ctx = el?.getContext('2d')
    if (!el || !ctx || !el.clientWidth) return
    const { width, height } = place(null)
    const dpr = devicePixelRatio || 1
    const lay = (signature: GlassSignature | null) => {
      const { k, down } = place(signature)
      ctx.setTransform(dpr * k, 0, 0, dpr * k, 0, dpr * down)
    }
    const [w, h] = [Math.round(width * dpr), Math.round(height * dpr)]
    if (el.width !== w || el.height !== h) Object.assign(el, { width: w, height: h })
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, w, h)
    lay(latest.current)
    for (const stroke of strokesOf(latest.current)) ctx.fill(pathOf(stroke))
    if (held.current) ctx.fill(new Path2D(inkPath([held.current.now])))
    for (const { was, strokes, left } of leaving.current) {
      lay(was)
      let more = left
      for (const stroke of strokes) {
        const part = Math.min(stroke.length, Math.ceil(more))
        if (part > 0) ctx.fill(part === stroke.length ? pathOf(stroke) : new Path2D(inkPath([stroke.slice(0, part)])))
        more -= stroke.length
      }
    }
  }, [place])

  useLayoutEffect(draw, [draw, value])
  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const size = new ResizeObserver(() => {
      draw()
      fit()
    })
    size.observe(el)
    const { current: running } = stops
    return () => {
      size.disconnect()
      for (const stop of running) stop()
      running.clear()
      leaving.current = []
    }
  }, [draw, fit])

  /** The ink of these runs back into where it began. */
  const runBack = (strokes: GlassSignatureStroke[], seconds: number) => {
    const engine = getGlassEngine()
    if (!engine || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const all = strokes.reduce((sum, stroke) => sum + stroke.length, 0)
    const ink = { was: latest.current, strokes, left: all }
    leaving.current.push(ink)
    let t = 0
    const stop = engine.drive((dt) => {
      t = Math.min(1, t + dt / seconds)
      ink.left = all * (1 - t) ** 2
      if (t === 1) {
        leaving.current = leaving.current.filter((one) => one !== ink)
        stops.current.delete(stop)
      }
      draw()
      return t < 1
    })
    stops.current.add(stop)
  }

  // ── The hand ──────────────────────────────────────────────────────────────

  /** Where each step of the pointer is on the signature's own pad. (The browser joins the steps of a frame into one event; all of them count.) */
  const steps = (event: PointerEvent<HTMLCanvasElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const { width, k, down } = place(latest.current)
    const zoom = width / box.width
    const joined = event.nativeEvent.getCoalescedEvents?.() ?? []
    return (joined.length ? joined : [event.nativeEvent]).map((one) => ({
      x: ((one.clientX - box.left) * zoom) / k,
      y: ((one.clientY - box.top) * zoom - down) / k,
      time: one.timeStamp,
      pressure: one.pointerType === 'pen' && one.pressure ? one.pressure : null,
    }))
  }
  const still = off || readOnly
  const down = (event: PointerEvent<HTMLCanvasElement>) => {
    // (A fieldset around it turns it off without a word to it: the form's own field knows.)
    if (still || held.current || event.button > 0 || sent.current?.matches(':disabled')) return
    const at = steps(event).at(-1)!
    const pen = createPen(at.x, at.y, at.time, at.pressure)
    held.current = { id: event.pointerId, pen, now: pen.soFar() }
    event.currentTarget.setPointerCapture(event.pointerId)
    host.current?.toggleAttribute('data-signing', true)
    draw()
  }
  const move = (event: PointerEvent<HTMLCanvasElement>) => {
    const hand = held.current
    if (hand?.id !== event.pointerId) return
    for (const { x, y, time, pressure } of steps(event)) hand.pen.move(x, y, time, pressure)
    hand.now = hand.pen.soFar()
    draw()
  }
  const lift = (event: PointerEvent<HTMLCanvasElement>, keep: boolean) => {
    const hand = held.current
    if (hand?.id !== event.pointerId) return
    held.current = null
    host.current?.toggleAttribute('data-signing', false)
    if (keep && !still) {
      const was = latest.current && 'strokes' in latest.current ? latest.current : null
      const { width, height, k } = place(was)
      const stroke = hand.pen.end()
      // (Signed on where the pad has got wider: its own is then as wide as the ink, or that would be out of sight on the old one.)
      const far = Math.max(...stroke.map(([x]) => x)) + ROOM
      take({ width: was ? Math.max(was.width, Math.min(width / k, far)) : width, height: was?.height ?? height, strokes: [...strokesOf(was), stroke] })
    }
    draw()
  }

  // Turned off in the middle of a stroke: it ends there, and is not kept.
  useEffect(() => {
    if (!still || !held.current) return
    held.current = null
    host.current?.toggleAttribute('data-signing', false)
    draw()
  }, [still, draw])

  /** A change the visitor made. */
  const take = (next: GlassSignature | null) => {
    const was = latest.current
    setValue(next)
    // (Once it is on the page. A value of yours that did not take the change: the ink is what the value says.)
    setTimeout(() => {
      draw()
      if (latest.current !== was) tellForm(sent.current, 'input', 'change')
    })
  }
  const undo = () => {
    if (!value || !('strokes' in value) || !value.strokes.length) return
    const rest = value.strokes.slice(0, -1)
    runBack(value.strokes.slice(-1), BACK.undo)
    take(rest.length ? { ...value, strokes: rest } : null)
  }
  const clear = () => {
    if (types) input.current?.focus()
    else runBack(drawn, BACK.clear)
    if (types) setChosen('type')
    take(null)
  }
  // The buttons go with the ink: the focus one of them had stays on the pad.
  const some = types ? !!text : drawn.length > 0
  const tools = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    if (!some && tools.current?.contains(document.activeElement)) host.current?.focus({ preventScroll: true })
  }, [some])

  const asked = useRef(false)
  useLayoutEffect(() => {
    if (types && asked.current) input.current?.focus()
    asked.current = false
  }, [types])
  const swap = () => {
    const now = value
    asked.current = !types
    setChosen(types ? 'draw' : 'type')
    if (now || other.current) take(other.current)
    other.current = now
  }

  // ── The form ──────────────────────────────────────────────────────────────

  const posts = name ?? field?.name
  const fill = () => {
    // (Without a name nothing is sent, but it can still be missing.)
    if (sent.current) sent.current.value = !value ? '' : posts ? signatureToPng(value) : ' '
  }
  useLayoutEffect(fill, [value, posts])
  const first = useRef(defaultValue)
  const reset = useRef(() => {})
  reset.current = () => {
    // (The browser has emptied it: it says again what is shown, which may be yours to keep, or as it was at first.)
    fill()
    if (given === undefined && value !== first.current) setValue(first.current)
    setChosen('draw')
    other.current = null
  }
  useEffect(() => {
    const onReset = (event: Event) => {
      if (event.target !== sent.current?.form) return
      // (Somebody may still stop it.)
      setTimeout(() => event.defaultPrevented || reset.current())
    }
    document.addEventListener('reset', onReset, true)
    return () => document.removeEventListener('reset', onReset, true)
  }, [])

  // (An id of its own: the Field's goes to the text area a form reads, and its label leads there.)
  const props: Record<string, unknown> = field ? field.props({ id, ...rest }) : rest
  // (A pad has nothing in it that has a width: asked for that of its content, it is as wide as its place.)
  const width = `${upTo(className, 'w-96', 'w-full')} ${noContent(className, '[--glass-own:100%]')}`
  const height = ownHeight(className) ? '' : `h-48 ${/(^|\s)!?max-h-/.test(className) ? '' : 'min-h-48'}`
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[28px]'
  return (
    <div
      role="group"
      tabIndex={-1}
      aria-label={props['aria-labelledby'] ? undefined : labels.pad}
      {...props}
      ref={host}
      data-glass-host=""
      data-glass-signature=""
      onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
        onKeyDown?.(event)
        if (event.defaultPrevented || types || still || event.key.toLowerCase() !== 'z' || event.shiftKey || !(event.metaKey || event.ctrlKey)) return
        event.preventDefault()
        undo()
      }}
      className={`group/glass relative min-w-0 overflow-visible outline-none select-none has-[textarea:disabled]:opacity-40 ${width} ${height} ${corners} ${INPUT_GLASS.fallback.clear} ${className}`}
    >
      {/* The glass layer must be the host's first child. Still under the hand, as a field is. */}
      <GlassLayer surface={made} tint={INPUT_GLASS.tint} blur={INPUT_GLASS.blur} swell={false} optics={INPUT_GLASS.optics} restHeight={SHADE} />
      <span aria-hidden className={`pointer-events-none absolute inset-x-5 h-px ${LINE}`} style={{ bottom: foot }} />
      {!readOnly && (
        <span aria-hidden className="pointer-events-none absolute start-5 opacity-60" style={{ bottom: `calc(${foot} + 7px)` }}>
          <Glyph name="close" />
        </span>
      )}
      {/* (Gone with the first touch; after Clear it waits until the ink is back.) */}
      <p aria-hidden className={`pointer-events-none absolute inset-x-0 text-center text-[15px] leading-6 transition-opacity duration-150 in-data-signing:opacity-0! in-data-signing:delay-0! ${types || some || readOnly ? 'opacity-0' : 'opacity-60 delay-300'}`} style={{ bottom: `calc(${foot} + 3px)` }}>
        {labels.hint}
      </p>
      {/* (The ink is black, turned to white by CSS where the glass is dark: what is exported is always black.) */}
      <canvas
        ref={canvas}
        role="img"
        aria-label={drawn.length ? labels.signed : labels.unsigned}
        aria-hidden={types || undefined}
        data-drawer-no-drag=""
        data-carousel-no-drag=""
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={(event) => lift(event, true)}
        onPointerCancel={(event) => lift(event, false)}
        className={`absolute inset-0 size-full touch-none rounded-[inherit] dark:invert in-data-[glass-tone=dark]:invert in-data-[glass-tone=light]:invert-0 ${types ? 'pointer-events-none' : ''} ${still ? 'touch-auto!' : 'cursor-crosshair'}`}
      />
      {types && (
        <input
          ref={input}
          type="text"
          aria-label={labels.name}
          placeholder={labels.name}
          value={text}
          disabled={off}
          readOnly={readOnly}
          autoComplete="name"
          autoCapitalize="words"
          spellCheck={false}
          enterKeyHint="done"
          onChange={({ target }) => {
            setChosen('type')
            take(target.value ? { text: target.value } : null)
          }}
          // (Its letters stand 8 px over the line, whatever their size.)
          style={{ bottom: `calc(${foot} + 8px - 0.4em)`, fontFamily: SCRIPT, fontSize: TYPED }}
          className={`absolute inset-x-11 h-[1.7em] w-auto min-w-0 bg-transparent text-center text-ellipsis outline-none transition-opacity duration-150 placeholder:text-current/50 disabled:cursor-not-allowed starting:opacity-0 ${AUTOFILL}`}
        />
      )}
      {!readOnly && (
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 *:pointer-events-auto">
          {typing ? (
            <GlassSoftButton disabled={off} onClick={swap} className={ONCE}>
              {types ? labels.draw : labels.type}
            </GlassSoftButton>
          ) : (
            <span />
          )}
          <span ref={tools} className={`flex gap-1.5 transition-[opacity,visibility] duration-150 ${some ? '' : 'invisible opacity-0'}`}>
            {!types && (
              <GlassSoftButton iconOnly aria-label={labels.undo} disabled={off} onClick={undo} className={ONCE}>
                <Glyph name="undo" />
              </GlassSoftButton>
            )}
            <GlassSoftButton disabled={off} onClick={clear} className={ONCE}>
              {labels.clear}
            </GlassSoftButton>
          </span>
        </div>
      )}
      {/* What a form reads and checks, and where the browser points if it is missing. */}
      <textarea
        ref={sent}
        name={posts}
        form={form}
        required={required}
        disabled={off}
        aria-invalid={props['aria-invalid'] as boolean | undefined}
        aria-hidden
        tabIndex={-1}
        onFocus={() => host.current?.focus({ preventScroll: true })}
        className="pointer-events-none absolute bottom-0 left-1/2 size-px resize-none opacity-0"
      />
    </div>
  )
}

export default GlassSignaturePad
