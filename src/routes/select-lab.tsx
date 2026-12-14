import { createFileRoute, notFound } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

import { GLOW, GLOW_SMALL, GOOEY } from '@/components/liquid-glass/engine'
import { HugeiconsIcon } from '@hugeicons/react'
import { EllipsisIcon } from '@hugeicons/core-free-icons'

import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassSelect } from '@/components/liquid-glass/glass-select'

// The kit's own values, kept apart from what the sliders change.
const GLASS_SELECT_TUNING = GOOEY
const GLASS_SELECT_DEFAULTS = { ...GOOEY }
const GLOW_DEFAULTS = { ...GLOW }
const GLOW_SMALL_DEFAULTS = { ...GLOW_SMALL }

// Development only (a 404 in production): the GlassSelect prototype on UI SDK.
export const Route = createFileRoute('/select-lab')({
  beforeLoad: () => {
    if (!import.meta.env.DEV) throw notFound()
  },
  head: () => ({ meta: [{ title: 'GlassSelect lab — Liquid Glass UI' }, { name: 'robots', content: 'noindex' }] }),
  component: SelectLab,
})

// `?pump`: frames advance only when `__pump(n)` is called, so the motion can be stepped and
// inspected frame by frame (and tested in a hidden tab, where real frames never fire).
if (import.meta.env.DEV && typeof window !== 'undefined' && window.location.search.includes('pump')) {
  const w = window as unknown as { __pump: (n: number) => void; requestAnimationFrame: (cb: FrameRequestCallback) => number; cancelAnimationFrame: (id: number) => void }
  let queue: FrameRequestCallback[] = []
  let now = performance.now()
  w.requestAnimationFrame = (cb) => queue.push(cb)
  w.cancelAnimationFrame = () => {}
  // A hidden tab never reports intersections either: everything observed counts as on screen.
  window.IntersectionObserver = class {
    private cb: IntersectionObserverCallback
    constructor(cb: IntersectionObserverCallback) {
      this.cb = cb
    }
    observe(target: Element) {
      queueMicrotask(() => this.cb([{ isIntersecting: true, target } as IntersectionObserverEntry], this as unknown as IntersectionObserver))
    }
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return []
    }
  } as unknown as typeof IntersectionObserver
  w.__pump = (n) => {
    for (let i = 0; i < n; i++) {
      now += 1000 / 60
      const run = queue
      queue = []
      for (const cb of run) cb(now)
    }
  }
}

const COPY = {
  label: 'Roast',
  placeholder: 'Pick a roast',
  selected: 'Selected',
  none: 'nothing yet',
  options: ['Light', 'Medium', 'Dark', 'Espresso', 'Decaf (sold out)'],
}

const VALUES = ['light', 'medium', 'dark', 'espresso', 'decaf']

type Key = keyof typeof GLASS_SELECT_TUNING

// Each knob: its range and what it does.
const KNOBS: { key: Key; min: number; max: number; step: number; label: string; hint: string; }[] = [
  { key: 'weight', min: 0.3, max: 6, step: 0.1, label: 'Weight', hint: 'Heavier: thrown less, swings slower' },
  { key: 'kick', min: 0, max: 80, step: 1, label: 'Snap jolt', hint: 'Strength of the jolt when the neck breaks' },
  { key: 'recoilDamping', min: 0.05, max: 1, step: 0.01, label: 'Settling', hint: 'Higher: the wobble dies out sooner' },
  { key: 'recoilSpeed', min: 4, max: 40, step: 0.5, label: 'Wobble speed', hint: 'How fast it swings back and forth' },
  { key: 'panelJolt', min: 0, max: 16, step: 0.5, label: 'Panel throw (px)', hint: 'How far the list is thrown' },
  { key: 'triggerJolt', min: 0, max: 12, step: 0.5, label: 'Button throw (px)', hint: 'How far the button is thrown' },
  { key: 'snapSpeed', min: 1, max: 12, step: 0.1, label: 'Snap speed', hint: 'Lower: the neck thins more slowly' },
  { key: 'detachAt', min: 0.1, max: 0.95, step: 0.01, label: 'Lets go at', hint: 'How far open before the neck starts to thin' },
  { key: 'neckSoftness', min: 14, max: 90, step: 1, label: 'Neck softness (px)', hint: 'How thick and gooey the bridge is' },
  { key: 'neckPull', min: 0, max: 11, step: 0.5, label: 'Neck pull (px)', hint: 'How far the list leans back to the button' },
  { key: 'triggerSag', min: 0, max: 6, step: 0.1, label: 'Button sag (px)', hint: 'How far the button sags while attached' },
  { key: 'openSpeed', min: 3, max: 24, step: 0.5, label: 'Open speed', hint: 'How fast the list opens' },
  { key: 'openDamping', min: 0.3, max: 1, step: 0.01, label: 'Open settling', hint: 'Below 1 the list overshoots as it lands' },
  { key: 'closeSpeed', min: 4, max: 30, step: 0.5, label: 'Close speed', hint: 'The opening plays backwards; equal to Open speed = the same pace' },
  { key: 'itemsAt', min: 0.3, max: 0.99, step: 0.01, label: 'List starts at', hint: 'How far open the panel is when the first option appears' },
  { key: 'itemsGap', min: 0, max: 0.25, step: 0.005, label: 'Delay between options (s)', hint: 'Wait before each next option' },
  { key: 'itemsFade', min: 0.02, max: 0.6, step: 0.01, label: 'Option fade (s)', hint: 'How long one option takes to appear' },
]

// The light a press lets in.
const GLOW_KNOBS: { key: keyof typeof GLOW; min: number; max: number; step: number; label: string; hint: string; }[] = [
  { key: 'amount', min: 0, max: 6, step: 0.05, label: 'Strength', hint: 'How much one press brightens the glass' },
  { key: 'stack', min: 1, max: 6, step: 0.5, label: 'Presses that add up', hint: 'Quick presses add up, to this many at most' },
  { key: 'select', min: 0, max: 1.5, step: 0.05, label: 'Choice in the list', hint: 'A choice lights the list this much of a press (0 = none)' },
  { key: 'selectReach', min: 0.1, max: 3, step: 0.05, label: 'Choice: reach', hint: 'Size of a choice\'s light at first (× the button\'s height)' },
  { key: 'selectSpread', min: 0, max: 3, step: 0.05, label: 'Choice: spread', hint: 'How much wider a choice\'s light gets as it fades (× the height)' },
  { key: 'selectLeave', min: 0, max: 0.95, step: 0.05, label: 'Choice: leaves at', hint: 'The light is gone once the list is this far back in (higher = sooner)' },
  { key: 'reach', min: 0.1, max: 3, step: 0.05, label: 'Reach', hint: 'Size of the light at first (× the button\'s height)' },
  { key: 'spread', min: 0, max: 3, step: 0.05, label: 'Spread', hint: 'How much wider it gets as it fades (× the height)' },
  { key: 'spreadSpeed', min: 1, max: 30, step: 0.5, label: 'Spread speed', hint: 'How fast it widens' },
  { key: 'hold', min: 0, max: 1, step: 0.01, label: 'Hold (s)', hint: 'A quick tap stays lit at least this long' },
  { key: 'riseSpeed', min: 2, max: 60, step: 1, label: 'Rise speed', hint: 'How fast the light comes up' },
  { key: 'fadeSpeed', min: 1, max: 30, step: 0.5, label: 'Fade speed', hint: 'How fast a press fades (lower = a longer tail)' },
  { key: 'cover', min: 0, max: 2, step: 0.05, label: 'Opening: cover', hint: 'The opening light ends this wide (× the list\'s diagonal); 0 keeps it at the press' },
  { key: 'coverUntil', min: 0, max: 1, step: 0.01, label: 'Opening: lets go at', hint: 'The light stays on until the list is this far open' },
  { key: 'coverFadeSpeed', min: 1, max: 40, step: 0.5, label: 'Opening: fade speed', hint: 'How fast the opening light fades (higher = a shorter flash)' },
  { key: 'halo', min: 0, max: 1, step: 0.05, label: 'Spill past the list', hint: 'How much light shows outside the list\'s edge (0 = none)' },
]

// Small controls only (an icon button): the bridge to the list there.
const SMALL_KNOBS: typeof KNOBS = [
  { key: 'smallNeckSoftness', min: 4, max: 90, step: 1, label: 'Neck softness (px)', hint: 'How thick and gooey the bridge is, on small buttons' },
  { key: 'smallEdgeFade', min: 0, max: 1, step: 0.01, label: 'Far edge fade', hint: '0: the far edge swells with the bridge (a ridge). 1: it keeps its own line' },
  { key: 'smallEdgeReach', min: 0.05, max: 1, step: 0.01, label: 'Fade reach', hint: 'How far in from the far edge the softness comes back (× the height)' },
  { key: 'smallNeck', min: 0, max: 2, step: 0.05, label: 'Neck width, at first', hint: 'The neck is no thinner than this × the height' },
  { key: 'smallNeckWide', min: 0, max: 3, step: 0.05, label: 'Neck width, gathered', hint: 'The same floor once the bridge has gathered' },
]

const PANEL = { title: 'Motion', glow: 'Light · wide buttons', glowNote: 'The light a press lets in, on the select. Press the button, pick an option, press again quickly.', glowSmall: 'Light · small buttons', glowSmallNote: 'The same light on a single icon or a label of about five letters: the three dots.', fromWide: 'Copy the wide buttons\' light', small: 'Small buttons', smallNote: 'Only for a single icon or a label of about five letters. Open the three dots to see them.', copy: 'Copy values', copied: 'Copied', reset: 'Reset', note: 'Changes apply at once. Open the select to see them.' }

// Bumped when the set of values changes, so stale saved ones do not override the kit's.
const STORE = 'glass-select-tuning-2'
const GLOW_STORE = 'glass-glow-tuning-7'

type Knob<K extends string> = { key: K; min: number; max: number; step: number; label: string; hint: string; }

/** One group of sliders over one set of values. */
function Knobs<K extends string>({ knobs, values, onChange }: { knobs: Knob<K>[]; values: Record<K, number>; onChange: (key: K, value: number) => void }) {
  return knobs.map((k) => (
    <label key={k.key} className="flex flex-col gap-1" title={k.hint}>
      <span className="flex items-baseline justify-between">
        <span>{k.label}</span>
        <span className="font-mono text-caption text-muted-foreground tabular-nums">{values[k.key]}</span>
      </span>
      <input type="range" min={k.min} max={k.max} step={k.step} value={values[k.key]} onChange={(e) => onChange(k.key, Number(e.target.value))} className="w-full" />
      <span className="text-micro text-muted-foreground">{k.hint}</span>
    </label>
  ))
}

function Tuner() {
  const t = PANEL
  const [values, setValues] = useState({ ...GLASS_SELECT_DEFAULTS })
  const [glow, setGlow] = useState({ ...GLOW_DEFAULTS })
  const [glowSmall, setGlowSmall] = useState({ ...GLOW_SMALL_DEFAULTS })
  const [copied, setCopied] = useState(false)

  // Values survive a reload, so tuning can go on across sessions.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) ?? 'null')
      if (saved) setValues((v) => ({ ...v, ...saved }))
      const light = JSON.parse(localStorage.getItem(GLOW_STORE) ?? 'null')
      if (light?.wide) setGlow((v) => ({ ...v, ...light.wide }))
      if (light?.small) setGlowSmall((v) => ({ ...v, ...light.small }))
    } catch {
      // Nothing saved, or storage is unavailable: the defaults stand.
    }
  }, [])
  useEffect(() => {
    Object.assign(GLASS_SELECT_TUNING, values)
    try {
      localStorage.setItem(STORE, JSON.stringify(values))
    } catch {
      // Storage is unavailable: the values still apply for this visit.
    }
  }, [values])
  useEffect(() => {
    Object.assign(GLOW, glow)
    Object.assign(GLOW_SMALL, glowSmall)
    try {
      localStorage.setItem(GLOW_STORE, JSON.stringify({ wide: glow, small: glowSmall }))
    } catch {
      // Storage is unavailable: the values still apply for this visit.
    }
  }, [glow, glowSmall])

  const text = JSON.stringify({ GOOEY: values, GLOW: glow, GLOW_SMALL: glowSmall }, null, 2)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      // No clipboard access: the values are in the box below, ready to select.
    }
  }
  // Each panel resets its own groups.
  const pick = (keys: Key[]) => Object.fromEntries(keys.map((k) => [k, GLASS_SELECT_DEFAULTS[k]]))
  const resetSmall = () => {
    setGlowSmall({ ...GLOW_SMALL_DEFAULTS })
    setValues((v) => ({ ...v, ...pick(SMALL_KNOBS.map((k) => k.key)) }))
  }
  const resetWide = () => {
    setGlow({ ...GLOW_DEFAULTS })
    setValues((v) => ({ ...v, ...pick(KNOBS.map((k) => k.key)) }))
  }
  // Narrower below a wide screen, so the select still fits between the two; stacked under it on a phone.
  const panel = 'fixed top-24 bottom-4 z-10 flex w-56 flex-col gap-3 overflow-y-auto rounded-xl border border-border bg-background p-4 text-ui text-foreground xl:w-72 max-md:static max-md:mt-6 max-md:w-[calc(100%-2rem)]'
  const resetButton = 'press rounded-md px-2 py-1 text-caption text-muted-foreground hover:bg-accent'

  return (
    <>
      {/* Small buttons, on the left: their light and their bridge. */}
      <aside data-glass-skip="" className={`${panel} left-4`}>
        <div className="flex items-center justify-between">
          <h2 className="text-body-sm font-semibold">{t.glowSmall}</h2>
          <button type="button" onClick={resetSmall} className={resetButton}>
            {t.reset}
          </button>
        </div>
        <p className="text-caption text-muted-foreground">{t.glowSmallNote}</p>
        {/* The wide buttons' light as it stands in the other panel, onto the small ones. */}
        <button type="button" onClick={() => setGlowSmall({ ...glow })} className="press rounded-md border border-border px-3 py-1.5 text-caption hover:bg-accent">
          {t.fromWide}
        </button>
        <Knobs knobs={GLOW_KNOBS} values={glowSmall} onChange={(key, value) => setGlowSmall((v) => ({ ...v, [key]: value }))} />
        <hr className="border-border" />
        <h2 className="text-body-sm font-semibold">{t.small}</h2>
        <p className="text-caption text-muted-foreground">{t.smallNote}</p>
        <Knobs knobs={SMALL_KNOBS} values={values} onChange={(key, value) => setValues((v) => ({ ...v, [key]: value }))} />
      </aside>
      {/* Wide buttons and the motion every size shares, on the right. */}
      <aside data-glass-skip="" className={`${panel} right-4`}>
        <div className="flex items-center justify-between">
          <h2 className="text-body-sm font-semibold">{t.glow}</h2>
          <button type="button" onClick={resetWide} className={resetButton}>
            {t.reset}
          </button>
        </div>
        <p className="text-caption text-muted-foreground">{t.glowNote}</p>
        <Knobs knobs={GLOW_KNOBS} values={glow} onChange={(key, value) => setGlow((v) => ({ ...v, [key]: value }))} />
        <hr className="border-border" />
        <h2 className="text-body-sm font-semibold">{t.title}</h2>
        <p className="text-caption text-muted-foreground">{t.note}</p>
        <Knobs knobs={KNOBS} values={values} onChange={(key, value) => setValues((v) => ({ ...v, [key]: value }))} />
        <button type="button" onClick={copy} className="press mt-1 rounded-md bg-foreground px-3 py-2 text-ui font-medium text-background">
          {copied ? t.copied : t.copy}
        </button>
        <textarea readOnly value={text} rows={8} onFocus={(e) => e.currentTarget.select()} className="rounded-md border border-border bg-background p-2 font-mono text-micro" />
      </aside>
    </>
  )
}

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

function SelectLab() {
  const t = COPY
  const [value, setValue] = useState<string | null>(null)
  const options = VALUES.map((v, i) => ({ value: v, label: t.options[i], disabled: v === 'decaf' }))
  const picked = options.find((o) => o.value === value)?.label ?? t.none

  return (
    <main className="relative isolate flex min-h-dvh items-start justify-center overflow-hidden bg-stage pt-40 max-md:flex-col max-md:items-center max-md:justify-start max-md:pb-6">
      {/* The Press demo's fine grid, centred on the button (28px of label above it, 24px to its middle). */}
      <div aria-hidden className="absolute top-[212px] left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      {/* A small control: the three dots of a toolbar, white and clear. Beside the select on a wide
          screen; above it where the panels leave no room at its side. */}
      <div className="absolute top-[96px] left-1/2 flex -translate-x-1/2 gap-3 xl:top-[188px] xl:-translate-x-[calc(50%+220px)] max-md:top-[84px]">
        {(['tinted', 'clear'] as const).map((material) => (
          <GlassDropdownMenu key={material}>
            <GlassButtonGroup material={material} size="lg">
              <GlassDropdownMenuTrigger asChild>
                <GlassButtonGroupItem aria-label={material} className="px-0">
                  <HugeiconsIcon icon={EllipsisIcon} />
                </GlassButtonGroupItem>
              </GlassDropdownMenuTrigger>
            </GlassButtonGroup>
            <GlassDropdownMenuContent>
              {t.options.slice(0, 4).map((label) => (
                <GlassDropdownMenuItem key={label}>{label}</GlassDropdownMenuItem>
              ))}
            </GlassDropdownMenuContent>
          </GlassDropdownMenu>
        ))}
      </div>
      <div className="relative flex flex-col gap-4">
        <GlassSelect label={t.label} placeholder={t.placeholder} options={options} value={value} onValueChange={setValue} name="roast" />
        <p className="text-sm text-neutral-700 dark:text-neutral-300" data-testid="picked">
          {t.selected}: {picked}
        </p>
      </div>
      <Tuner />
    </main>
  )
}
