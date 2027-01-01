'use client'

// GlassWheelPicker — a list of anything on a wheel that turns through a band, or several wheels under one band.
//
//          Small                     1          15
//        ( Medium )                ( 2  hours   30  min )      ← the band: one quiet fill across every wheel
//          Large                     3          45
//
//   <GlassWheelPicker aria-label="Size" options={['Small', 'Medium', 'Large']} defaultValue="Medium" />
//
//   <GlassWheelPicker aria-label="Cook for">
//     <GlassWheel aria-label="Hours" unit="hours" options={hours} value={hour} onValueChange={setHour} />
//     <GlassWheel aria-label="Minutes" unit="min" loop options={minutes} value={minute} onValueChange={setMinute} />
//   </GlassWheelPicker>
//
// It turns as GlassDateReel does, on the same drum (glass-reels.ts): flick it and it glides on and lands on an
// entry, drag it past its first or last and it stretches and comes back, a tap above or below the band turns that
// entry in, and so does the mouse's wheel. An entry that can't be chosen is fainter, and the wheel comes to rest
// beside it. An option is a word, a number, or `{ value, label, disabled }`; `loop` makes a wheel go round.
//
// Like a native select it always holds something: with no value it begins at its first entry. `null` is nothing
// chosen yet: the entry in the band is quiet, nothing is sent, and a turn, a tap on it or Enter takes it.
//
// To the keyboard and to assistive technology each wheel is a listbox: arrows, Page Up and Down, Home and End, and
// letters go from entry to entry, Left and Right from wheel to wheel. Of a long list only the entries near the band
// are in the page. The band is not glass: a flat fill, no engine, no picture of the page.
// Needs @ui-sdk/core and @ui-sdk/react. COPY VERBATIM. MIT, see LICENSE.

import { createTypeahead, isTypeaheadKey } from '@ui-sdk/core'
import { useFieldControl } from '@ui-sdk/react/field'
import { createContext, useCallback, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type HTMLAttributes, type KeyboardEvent, type PointerEvent, type ReactNode, type Ref } from 'react'

import { tellForm, useReset } from './controls/shared'
import { inlineFit, INK, OFF_AROUND, SHAPED, givesWay, hugs, noWider, still, useAnswers } from './glass-parts'
import { DATE_REEL, NODES, Reels, makeReel, mod, reelFade, wheelPx, type ReelSpec } from './glass-reels'

export type GlassWheelValue = string | number
export type GlassWheelOption<V extends GlassWheelValue = GlassWheelValue> =
  | V
  | {
      value: V
      /** What the wheel shows. Defaults to the value. */
      label?: string
      /** Can't be chosen: it is fainter, and the wheel comes to rest beside it. */
      disabled?: boolean
    }

type WheelOwn<V extends GlassWheelValue> = {
  /** The entries, in order: words, numbers, or `{ value, label, disabled }`. */
  options: readonly GlassWheelOption<V>[]
  /** The value chosen; `null` for none. Pass it to control the wheel. */
  value?: V | null
  /** The value it starts with when uncontrolled. Left out, that is its first entry; `null` for none. */
  defaultValue?: V | null
  /** Runs once a new entry stands in the band, and on every key. */
  onValueChange?: (value: V) => void
  /** The wheel goes round: after the last entry comes the first. */
  loop?: boolean
  /** A word that stands in the band after the entry: `"min"`, `"kg"`. */
  unit?: string
  /** Submits the value under this name. */
  name?: string
  form?: string
  /** With `null`, the form asks for a choice before it is sent. */
  required?: boolean
  disabled?: boolean
  readOnly?: boolean
}

export type GlassWheelProps<V extends GlassWheelValue = GlassWheelValue> = WheelOwn<V> & {
  /** What the wheel is, for a screen reader. */
  'aria-label'?: string
  'aria-labelledby'?: string
  className?: string
  ref?: Ref<HTMLDivElement>
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'defaultValue' | 'role'>

type PickerOwn = {
  /** The wheels turn in, one after another, the first time the picker is seen. Default `true`. */
  intro?: boolean
  /** Turns every wheel in it off. */
  disabled?: boolean
  /** Every wheel in it can be read and not turned. */
  readOnly?: boolean
  'aria-label'?: string
  'aria-labelledby'?: string
  /** On the picker: its width (it is as wide as its wheels by default). */
  className?: string
  ref?: Ref<HTMLDivElement>
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'defaultValue' | 'role'>

/** One wheel (its `options` and all else a GlassWheel takes), or `children`: the GlassWheels under one band. */
export type GlassWheelPickerProps<V extends GlassWheelValue = GlassWheelValue> = PickerOwn & ((WheelOwn<V> & { children?: undefined }) | ({ children: ReactNode } & { [K in Exclude<keyof WheelOwn<V>, 'disabled' | 'readOnly'>]?: undefined }))

type Entry = { value: GlassWheelValue; label: string; disabled: boolean }
const entryOf = (option: GlassWheelOption): Entry =>
  typeof option === 'object' ? { value: option.value, label: option.label ?? String(option.value), disabled: !!option.disabled } : { value: option, label: String(option), disabled: false }
const alike = (a: Entry[], b: Entry[]) => a.length === b.length && a.every((e, i) => Object.is(e.value, b[i].value) && e.label === b[i].label && e.disabled === b[i].disabled)

const HEIGHT = 2 * DATE_REEL.radius * DATE_REEL.row
/** The drum but for the band, where the sharp row stands: that one is heavier, so a long word is wider, and the quiet one would look out beside its letters. (A mask, so it needs no colour of the page behind it. gradient-ok.) */
const BESIDE = `linear-gradient(#000 calc(50% - ${DATE_REEL.row / 2}px),transparent 0 calc(50% + ${DATE_REEL.row / 2}px),#000 0)`
/** More than four wheels (the band is the first `div`) give way where they have to: what is out of the page cannot be reached. */
const MANY = '[&:has(>[data-wheel]:nth-of-type(6))>[data-wheel]]:min-w-0! [&:has(>[data-wheel]:nth-of-type(6))>[data-wheel]]:shrink!'
/** Entries on each side of the band that are in the page for a screen reader: past them a row has turned away. */
const NEAR = 4
/** A list may have thousands of entries: a wheel is as wide as the widest of its longest. */
const MEASURED = 60
/** Entries that Page Up and Down go by. */
const PAGE = 5

type Group = { reels: Reels; turned: Map<string, (index: number) => void>; off: boolean; readOnly: boolean; settling: { count: number } }
const GroupContext = createContext<Group | null>(null)

/** The same function from render to render, or a `ref` of yours would be called on each of them. */
function useHold(own: { current: HTMLDivElement | null }, ref?: Ref<HTMLDivElement>) {
  return useCallback(
    (el: HTMLDivElement | null) => {
      own.current = el
      if (typeof ref === 'function') return ref(el)
      if (ref) ref.current = el
    },
    [own, ref],
  )
}

export function GlassWheelPicker<V extends GlassWheelValue = GlassWheelValue>({
  children,
  options,
  value,
  defaultValue,
  onValueChange,
  loop,
  unit,
  name,
  form,
  required,
  intro = true,
  disabled = false,
  readOnly = false,
  className = '',
  ref,
  id,
  ...rest
}: GlassWheelPickerProps<V>) {
  const field = useFieldControl()
  const off = disabled || !!field?.disabled
  const [reels] = useState(() => new Reels())
  const [turned] = useState(() => new Map<string, (index: number) => void>())
  const [settling] = useState(() => ({ count: 0 }))
  const root = useRef<HTMLDivElement | null>(null)
  const hold = useHold(root, ref)
  const [waits, setWaits] = useState(intro)
  reels.commit = (wheel, index) => turned.get(wheel)?.(index)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const read = () => (reels.reduced = media.matches)
    read()
    media.addEventListener('change', read)
    return () => {
      media.removeEventListener('change', read)
      reels.stop()
    }
  }, [reels])

  // The way in, as the Date Reel's: once half of it is on screen, each wheel fades in and turns to its entry.
  useEffect(() => {
    if (!waits || !root.current) return
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        io.disconnect()
        let order = 0
        for (const reel of reels.reels.values()) reel.el?.style.setProperty('--wheel-i', String(order++))
        // (With less motion they only fade in.)
        if (!still()) reels.enter()
        setWaits(false)
      },
      { threshold: 0.5 },
    )
    io.observe(root.current)
    return () => io.disconnect()
  }, [waits, reels])

  const group = useMemo(() => ({ reels, turned, off, readOnly, settling }), [reels, turned, off, readOnly, settling])
  // (The name, the Field's words and what `aria-*` you say belong to what is focused: the one wheel, or the group of them.)
  const named: Record<string, unknown> = { id }
  const others: Record<string, unknown> = {}
  for (const [key, given] of Object.entries(rest)) (key.startsWith('aria-') ? named : others)[key] = given
  const said = field ? field.props(named) : named
  const one = children === undefined
  return (
    <GroupContext.Provider value={group}>
      <div
        {...others}
        {...(one ? {} : { role: 'group', ...said })}
        ref={hold}
        data-wheels=""
        data-wheel-waits={waits ? '' : undefined}
        className={`[:where(&)]:relative isolate ${inlineFit(className)} min-w-0 shrink-0 ${givesWay(className)} justify-center select-none ${MANY} ${hugs(className)} ${noWider(className)} ${OFF_AROUND} ${off ? 'opacity-40' : ''} ${className}`}
      >
        {/* The band: one flat fill across every wheel, behind the entry each one holds. */}
        <div
          aria-hidden
          // kit-ok: the Date Reel's band, its corners with it
          className={`pointer-events-none relative z-[1] -me-[100%] w-full shrink-0 rounded-xl bg-black/[0.05] dark:bg-white/[0.1] [[data-glass-tone=dark]_&]:bg-white/[0.1] [[data-glass-tone=light]_&]:bg-black/[0.05] ${SHAPED}`}
          style={{ height: DATE_REEL.row, marginBlock: (HEIGHT - DATE_REEL.row) / 2 }}
        />
        {one ? (
          <GlassWheel
            {...said}
            options={options ?? []}
            value={value}
            defaultValue={defaultValue}
            onValueChange={onValueChange as (value: GlassWheelValue) => void}
            loop={loop}
            unit={unit}
            name={name ?? field?.name}
            form={form}
            required={required}
          />
        ) : (
          children
        )}
      </div>
    </GroupContext.Provider>
  )
}

/** One of several wheels under the band of a GlassWheelPicker. */
export function GlassWheel<V extends GlassWheelValue = GlassWheelValue>({
  options,
  value,
  defaultValue,
  onValueChange,
  loop = false,
  unit,
  name,
  form,
  required = false,
  disabled = false,
  readOnly = false,
  className = '',
  ref,
  onKeyDown,
  onBlur,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  ...rest
}: GlassWheelProps<V>) {
  const group = useContext(GroupContext)
  if (!group) throw new Error('GlassWheel stands in a GlassWheelPicker.')
  const { reels, turned, settling } = group
  const key = useId()
  const el = useRef<HTMLDivElement | null>(null)
  const hold = useHold(el, ref)
  const drum = useRef<HTMLSpanElement>(null)
  const lens = useRef<HTMLSpanElement>(null)
  const sent = useRef<HTMLInputElement>(null)
  const [find] = useState(() => createTypeahead())
  // (A fieldset around it turns it off without a word to it.)
  const [shut, setShut] = useState(false)
  useEffect(() => {
    const read = () => setShut(!!sent.current?.matches('fieldset:disabled *'))
    const watch = new MutationObserver(read)
    for (let set = el.current?.closest('fieldset'); set; set = set.parentElement?.closest('fieldset')) watch.observe(set, { attributeFilter: ['disabled'] })
    read()
    return () => watch.disconnect()
  }, [])
  const off = disabled || group.off || shut
  const fixed = off || readOnly || group.readOnly

  // ── The entries ───────────────────────────────────────────────────────────

  // (A list written in the call is a new one at every render: the wheel begins anew only if an entry is another.)
  const given = options.map(entryOf)
  const [kept, setKept] = useState(given)
  const same = kept === given || alike(kept, given)
  if (!same) setKept(given)
  const list = same ? kept : given
  const count = list.length
  const spec = useMemo<ReelSpec>(
    () => ({
      type: key,
      min: 0,
      count,
      step: 1,
      cyclic: loop && count > 1,
      label: (i) => list[i]?.label ?? '',
      off: list.some((e) => e.disabled) ? (i) => !!list[i]?.disabled : undefined,
    }),
    [key, list, count, loop],
  )
  const longest = useMemo(() => list.map((e) => e.label).sort((a, b) => b.length - a.length).slice(0, MEASURED), [list])
  const first = list.find((e) => !e.disabled)?.value ?? null

  // ── The value ─────────────────────────────────────────────────────────────

  // What is shown: yours, but for the moment between a turn and your answer. (`undefined`: nobody has said, so it is the first entry.)
  const [own, setOwn] = useState<GlassWheelValue | null | undefined>(value !== undefined ? value : defaultValue)
  const held = own === undefined ? first : own
  const latest = useRef({ held, value })
  latest.current = { held, value }
  const answers = useAnswers<GlassWheelValue | null>(
    value,
    () => latest.current.held,
    () => latest.current.value !== undefined && setOwn(latest.current.value),
  )
  // (Two entries may have one value: the one that was turned to is the one.)
  const [place, setPlace] = useState(-1)
  const index = held === null ? -1 : place >= 0 && Object.is(list[place]?.value, held) ? place : list.findIndex((e) => Object.is(e.value, held))
  /** Where the wheel stands, also with nothing chosen. */
  const stood = useRef(-1)
  const stands = index >= 0 ? index : count === 0 ? -1 : Math.min(count - 1, stood.current >= 0 ? stood.current : Math.max(0, list.findIndex((e) => !e.disabled)))

  const tells = useRef(false)
  const choose = (i: number) => {
    const entry = list[i]
    if (!entry || entry.disabled || fixed) return
    setPlace(i)
    if (Object.is(entry.value, held)) return
    latest.current.held = entry.value
    tells.current = true
    answers(entry.value)
    setOwn(entry.value)
    onValueChange?.(entry.value as V)
  }
  const chooses = useRef(choose)
  chooses.current = choose

  const fill = () => {
    // (By the browser's own setter: past React's, an `onChange` on the form would hear nothing of it.)
    if (sent.current) Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(sent.current, index < 0 ? '' : String(held))
  }
  useLayoutEffect(() => {
    fill()
    if (tells.current) tellForm(sent.current, 'input', 'change')
    tells.current = false
  }, [held, index])
  // The entry that was chosen has gone from the list, and nobody else keeps the value: the one that stands there now is it.
  const had = useRef(false)
  useLayoutEffect(() => {
    if (value === undefined && had.current && index < 0 && held !== null && count > 0) {
      const near = reels.reels.get(key)
      if (near) chooses.current(mod(reels.land(near, stands), count))
    }
    had.current = index >= 0 || (had.current && count === 0)
  })

  /** The next place the wheel goes to is taken at once: nobody has turned it. */
  const jumps = useRef(true)
  const began = useRef(defaultValue)
  useReset(el, () => {
    // (The browser has emptied the field: it says again what is shown, which may be yours to keep.)
    if (value === undefined) {
      jumps.current = true
      setPlace(-1)
      setOwn(began.current)
      stood.current = -1
    }
    fill()
  })

  // ── The wheel ─────────────────────────────────────────────────────────────

  useLayoutEffect(() => {
    let reel = reels.reels.get(key)
    if (!reel) {
      reel = makeReel(spec, Math.max(0, stands), index < 0 ? null : index)
      reels.reels.set(key, reel)
    } else if (reel.spec !== spec) {
      reel.spec = spec
      // (Other entries: nothing turns to where its own has gone. One the finger is taking somewhere goes on, if that is still there.)
      if (reel.motion !== 'drag' && !(reel.commit && reel.target < count)) jumps.current = true
    }
    reel.el = el.current
    reel.drum = Array.from(drum.current?.children ?? []) as HTMLElement[]
    reel.lens = Array.from(lens.current?.children ?? []) as HTMLElement[]
    reel.shown = []
    reels.draw(reel)
  }, [reels, key, spec])
  useLayoutEffect(() => {
    const go = (i: number) => chooses.current(i)
    turned.set(key, go)
    return () => {
      turned.delete(key)
      reels.reels.delete(key)
    }
  }, [reels, turned, key])

  // Wherever the value comes from (a key, your code, a parent that said no) the wheel turns to it, the shorter way round.
  useLayoutEffect(() => {
    const reel = reels.reels.get(key)
    if (!reel) return
    stood.current = stands
    const now = index < 0 ? null : index
    const news = reel.value !== now
    reel.value = now
    if (jumps.current) {
      jumps.current = false
      reel.motion = 'rest'
      reel.commit = false
      reel.drag = null
      reel.spring.v = 0
      reel.pos = reel.target = reel.spring.x = Math.max(0, stands)
      reels.draw(reel)
      return
    }
    if (stands < 0) return
    const current = spec.cyclic ? mod(reel.target, count) : reel.target
    if (stands === current) return
    // (On its way to where the finger sent it, it goes on.)
    if (reel.motion === 'drag' || reel.motion === 'wheel' || (reel.commit && !news)) return
    let to = stands
    if (spec.cyclic) {
      let way = mod(stands - current, count)
      if (way > count / 2) way -= count
      to = reel.target + way
    }
    reels.settle(reel, to, { wait: settling.count++ * DATE_REEL.stagger, pace: performance.now() - reels.keyAt < 250 ? DATE_REEL.spring : DATE_REEL.set })
    queueMicrotask(() => (settling.count = 0))
  })

  /** Lets go of it where it is: turned off in the middle of a drag, or Escape. */
  const drop = () => {
    const reel = reels.reels.get(key)
    if (!reel?.drag) return
    reel.drag = null
    reel.spring.v = 0
    el.current?.removeAttribute('data-dragging')
    reels.settle(reel, spec.cyclic ? Math.round((reel.pos - stands) / count) * count + stands : Math.max(0, stands))
  }
  useLayoutEffect(() => {
    if (fixed) drop()
  }, [fixed])

  useEffect(() => {
    const node = el.current
    if (!node || fixed || !count) return
    const onWheel = (e: WheelEvent) => {
      const reel = reels.reels.get(key)
      // (Ctrl and the wheel is the page's zoom.)
      if (!reel || reel.drag || e.ctrlKey || !e.deltaY) return
      e.preventDefault()
      reels.roll(reel, wheelPx(e, node.clientHeight))
    }
    node.addEventListener('wheel', onWheel, { passive: false })
    return () => node.removeEventListener('wheel', onWheel)
  }, [reels, key, fixed, count])

  const down = (e: PointerEvent<HTMLDivElement>) => {
    onPointerDown?.(e)
    const reel = reels.reels.get(key)
    if (e.defaultPrevented || !reel || off || e.button !== 0 || reel.drag) return
    // The press focuses the wheel for the keyboard, without the ring: that waits for a key (`data-pressed`).
    e.preventDefault()
    e.currentTarget.dataset.pressed = ''
    e.currentTarget.focus({ preventScroll: true })
    if (fixed || !count) return
    e.currentTarget.setPointerCapture(e.pointerId)
    reels.grab(reel, e.clientY, e.pointerId)
    e.currentTarget.setAttribute('data-dragging', '')
  }
  const move = (e: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e)
    const reel = reels.reels.get(key)
    if (reel?.drag?.pointer === e.pointerId) reels.pull(reel, e.clientY)
  }
  const up = (e: PointerEvent<HTMLDivElement>) => {
    const reel = reels.reels.get(key)
    if (reel?.drag?.pointer !== e.pointerId) return
    e.currentTarget.removeAttribute('data-dragging')
    const box = e.currentTarget.getBoundingClientRect()
    reels.letGo(reel, e.type === 'pointerup' ? e.clientY - (box.top + box.height / 2) : undefined)
  }

  /** The nearest entry that can be chosen from `at` on, `way` first, or none. */
  const seek = (at: number, way: 1 | -1, back = true): number | null => {
    for (let far = 0; far < count; far++) {
      const to = at + far * way
      if (!spec.cyclic && (to < 0 || to >= count)) break
      if (!list[mod(to, count)].disabled) return to
    }
    return back ? seek(at - way, way === 1 ? -1 : 1, false) : null
  }
  const go = (to: number | null) => {
    const reel = reels.reels.get(key)
    if (!reel || to === null) return
    reels.keyAt = performance.now()
    const i = mod(to, count)
    if (to !== reel.target) reels.settle(reel, to)
    reel.commit = false
    reel.value = i
    choose(i)
  }
  const keyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e)
    if (e.key !== 'Shift') delete e.currentTarget.dataset.pressed
    if (e.defaultPrevented || e.target !== e.currentTarget || e.ctrlKey || e.metaKey || e.altKey || off) return
    const reel = reels.reels.get(key)
    if (!reel) return
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const wheels = [...(e.currentTarget.closest('[data-wheels]')?.querySelectorAll<HTMLElement>('[data-wheel][tabindex="0"]') ?? [])]
      const way = (e.key === 'ArrowRight') === (getComputedStyle(e.currentTarget).direction !== 'rtl') ? 1 : -1
      const next = wheels[wheels.indexOf(e.currentTarget) + way]
      if (wheels.length > 1) e.preventDefault()
      return next?.focus({ preventScroll: true })
    }
    if (reel.drag && e.key === 'Escape') {
      // (What it stands in, a dialog, stays open.)
      e.preventDefault()
      e.stopPropagation()
      return drop()
    }
    if (fixed || !count || reel.drag) return
    // (From where it is going, or a second key while it turns would count from behind.)
    const at = reel.motion === 'wheel' ? reels.land(reel, reel.wheelTarget) : reel.target
    const last = count - 1
    const by = { ArrowDown: 1, ArrowUp: -1, PageDown: PAGE, PageUp: -PAGE }[e.key]
    if (by) {
      const to = spec.cyclic ? at + by : Math.max(0, Math.min(last, at + by))
      e.preventDefault()
      return go(Math.abs(by) === 1 ? (to === at ? at : (seek(to, by as 1 | -1, false) ?? at)) : seek(to, by > 0 ? 1 : -1))
    }
    if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault()
      return go(spec.cyclic ? at - mod(at, count) + (seek(e.key === 'Home' ? 0 : last, e.key === 'Home' ? 1 : -1) ?? 0) : seek(e.key === 'Home' ? 0 : last, e.key === 'Home' ? 1 : -1))
    }
    if (isTypeaheadKey(e.nativeEvent)) {
      const digit = /\d/.test(e.key)
      const type = () => {
        const whole = find.active() ? -1 : list.findIndex((entry) => !entry.disabled && (entry.label === e.key || (digit && entry.label[0] === e.key && !/\d/.test(entry.label[1]))))
        const next = find(e.key, list.map((entry) => (entry.disabled ? '' : entry.label)), mod(at, count))
        return whole < 0 ? next : whole
      }
      let to = type()
      // (05 is five, also where the wheel says 5.)
      if (to < 0 && digit) {
        find.reset()
        to = type()
      }
      if (to === undefined || to < 0) return
      e.preventDefault()
      let way = to - mod(at, count)
      if (spec.cyclic && Math.abs(way) > count / 2) way -= Math.sign(way) * count
      return go(at + way)
    }
    if (e.key === ' ' || e.key === 'Enter') {
      if (e.key === ' ') e.preventDefault()
      if (index < 0) {
        e.preventDefault()
        go(reels.land(reel, at))
      }
    }
  }

  /** A flick and then Save: what it is about to land on is told now, before the press on Save is one. */
  const hurry = useCallback(() => {
    const reel = reels.reels.get(key)
    if (!reel?.commit) return
    if (reel.motion === 'wheel') reel.target = reels.land(reel, reel.wheelTarget)
    reels.tell(reel)
  }, [reels, key])
  // (Turned with a mouse's wheel it never had the focus, and has none to lose.)
  useEffect(() => {
    const press = (event: Event) => {
      if (!el.current?.contains(event.target as Node)) hurry()
    }
    addEventListener('pointerdown', press, true)
    return () => removeEventListener('pointerdown', press, true)
  }, [hurry])

  // ── What is drawn ─────────────────────────────────────────────────────────

  // (Going round, none twice: with five entries that is two on each side.)
  const [before, after] = spec.cyclic ? [Math.min(NEAR, Math.ceil(count / 2) - 1), Math.min(NEAR, Math.floor(count / 2))] : [Math.min(NEAR, stands), Math.min(NEAR, count - 1 - stands)]
  const near = stands < 0 ? [] : Array.from({ length: before + after + 1 }, (_, k) => ({ i: mod(stands - before + k, count), off: k - before }))
  const row = 'absolute inset-x-0 top-1/2 truncate text-center will-change-transform'
  const rowStyle: CSSProperties = { height: DATE_REEL.row, marginTop: -DATE_REEL.row / 2, lineHeight: `${DATE_REEL.row}px`, opacity: 0 }
  const fade: CSSProperties = { transition: reelFade('var(--wheel-i,0)') }
  const nodes = (style: CSSProperties) => Array.from({ length: NODES }, (_, i) => <span key={i} dir="auto" className={row} style={style} />)
  return (
    <div
      {...rest}
      id={rest.id ?? key}
      aria-labelledby={rest['aria-labelledby'] ?? (rest['aria-label'] ? (rest.id ?? key) : undefined)}
      ref={hold}
      role="listbox"
      tabIndex={off ? -1 : 0}
      aria-activedescendant={stands < 0 ? undefined : `${key}${stands}`}
      aria-disabled={off || undefined}
      aria-readonly={(!off && fixed) || undefined}
      aria-required={required || undefined}
      data-wheel=""
      data-drawer-no-drag=""
      data-carousel-no-drag=""
      onKeyDown={keyDown}
      onBlur={(e) => {
        onBlur?.(e)
        delete e.currentTarget.dataset.pressed
        hurry()
      }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={(e) => {
        onPointerUp?.(e)
        up(e)
      }}
      onPointerCancel={(e) => {
        onPointerCancel?.(e)
        up(e)
      }}
      // kit-ok: the focus ring is the Date Reel's, its corners with it
      className={`[:where(&)]:relative flex min-w-11 grow justify-center overflow-y-clip rounded-xl px-1 text-lg before:w-1 before:shrink-[9999999] after:w-1 after:shrink-[9999999] ${unit || longest.some((label) => label.length > 4) ? '' : 'shrink-0'} tabular-nums outline-none focus-visible:not-data-pressed:outline-2 focus-visible:not-data-pressed:outline-solid focus-visible:not-data-pressed:outline-[#3291FF] ${fixed ? 'cursor-default' : 'cursor-grab touch-none data-dragging:cursor-grabbing'} ${disabled && !group.off ? 'opacity-40' : ''} ${className}`}
      style={{ height: HEIGHT, ...rest.style }}
    >
      <span aria-hidden className="relative block h-full min-w-0">
        {/* As wide as its widest entry. */}
        <span className="invisible grid grid-cols-[minmax(0,auto)] font-medium" style={{ height: DATE_REEL.row, lineHeight: `${DATE_REEL.row}px`, marginTop: HEIGHT / 2 - DATE_REEL.row / 2 }}>
          {longest.map((label, i) => (
            <span key={i} className="col-start-1 row-start-1 truncate px-px">
              {label}
            </span>
          ))}
        </span>
        {/* The drum: every row, faint, under the band. */}
        <span ref={drum} className="pointer-events-none absolute inset-0 z-0 text-neutral-500 in-data-[glass-tone]:text-current/70! in-data-[wheel-waits]:opacity-0 in-aria-invalid:[mask-image:var(--beside)]! dark:text-neutral-400" style={{ ...fade, ...(index < 0 ? { '--beside': BESIDE } : { maskImage: BESIDE }) } as CSSProperties}>
          {nodes(rowStyle)}
        </span>
        {/* What the band holds, sharp, over it. (Nothing chosen: the quiet one of the drum is all there is.) */}
        <span
          ref={lens}
          data-wheel-window=""
          className={`pointer-events-none absolute inset-x-0 z-[2] overflow-hidden font-medium in-data-[wheel-waits]:opacity-0 ${INK} ${index < 0 ? 'opacity-0 in-aria-invalid:opacity-100' : ''} in-aria-invalid:text-[#FF3B30]! dark:in-aria-invalid:text-[#FF453A]! [[data-glass-tone=dark]_[aria-invalid=true]_&]:text-[#FF453A]! [[data-glass-tone=light]_[aria-invalid=true]_&]:text-[#FF3B30]!`}
          style={{ top: HEIGHT / 2 - DATE_REEL.row / 2, height: DATE_REEL.row, ...fade }}
        >
          {nodes({ ...rowStyle, top: DATE_REEL.row / 2 })}
        </span>
      </span>
      {unit && (
        // With too little room the unit gives way whole, before the entry loses a figure
        <span aria-hidden data-wheel-unit="" className={`pointer-events-none relative z-[2] flex h-9 min-w-0 shrink-[9999] flex-wrap self-center overflow-hidden text-[15px] leading-9 font-medium transition-opacity duration-150 in-data-[wheel-waits]:opacity-0 ${INK}`}>
          {/* (Its words go under the edge, onto a line that is not seen, as soon as they do not fit.) */}
          <i className="h-9 w-px" />
          <span className="ps-[5px] whitespace-nowrap">{unit}</span>
        </span>
      )}
      {/* The entries near the band, for a screen reader, each where its row is. */}
      {near.map(({ i, off: far }) => (
        <span
          key={i}
          id={`${key}${i}`}
          role="option"
          aria-selected={i === index}
          aria-disabled={list[i].disabled || undefined}
          aria-setsize={count}
          aria-posinset={i + 1}
          onClick={() => go(reels.reels.get(key)!.target + far)}
          className="pointer-events-none absolute inset-x-0 truncate opacity-0!"
          style={{ top: HEIGHT / 2 + DATE_REEL.radius * DATE_REEL.row * Math.sin(far * DATE_REEL.angle) - DATE_REEL.row / 2, height: DATE_REEL.row }}
        >
          {unit ? `${list[i].label} ${unit}` : list[i].label}
        </span>
      ))}
      {/* What a form reads and checks, and where the browser points if nothing is chosen. */}
      <input
        ref={sent}
        type="text"
        name={index < 0 ? undefined : name}
        form={form}
        required={required}
        disabled={off}
        defaultValue={index < 0 ? '' : String(held)}
        aria-hidden
        tabIndex={-1}
        onFocus={() => el.current?.focus({ preventScroll: true })}
        className="pointer-events-none absolute bottom-0 left-1/2 size-px opacity-0"
      />
    </div>
  )
}

export default GlassWheelPicker
