'use client'

// GlassThemeSwitcher — light, dark, or as the system has it.
//
//   <GlassThemeSwitcher />                  // three small signs: the system's, a sun, a moon
//   <GlassThemeSwitcher showLabel />        // with their words
//   <GlassThemeSwitcher compact />          // one round button: a press goes to the other theme
//
// By itself it does all there is to do. The choice is written on <html>, as `data-theme` and as a class
// (`dark` or `light`), so that Tailwind's `dark:` goes by it whichever of the two it looks at; it is kept
// in this browser, told to the other tabs, and `system` follows the system while the page is open.
// GlassThemeScript in the <head> does the same before the first paint, so that no page flashes white:
//
//   <html suppressHydrationWarning><head><GlassThemeScript /></head>
//
// With a `value` of yours it writes nothing and only tells, for a theme that a library keeps (next-themes):
//
//   const { theme, setTheme } = useTheme()
//   <GlassThemeSwitcher value={theme} onValueChange={setTheme} />
//
// `turn` is for a way over of yours, such as the kit's `sweepPage`. `target` themes a part of the page.
//
// The three are GlassTabs, the one a GlassButton. Needs @ui-sdk/core and @ui-sdk/react. The colours of
// the page change at once, without a smear of everything that has a transition.
// COPY VERBATIM. MIT, see LICENSE.

import { createContext, useCallback, useContext, useEffect, useRef, useSyncExternalStore, type ReactNode, type Ref } from 'react'

import { GlassButton, type GlassButtonProps } from './glass-button'
import { inlineFit, useHeld, useWritten } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'
import type { GlassSurface } from './glass-surface'
import { GlassTabs } from './glass-tabs'

export type GlassTheme = 'system' | 'light' | 'dark'
type Seen = 'light' | 'dark'

export type GlassThemeSwitcherProps = {
  /** What is chosen: yours to keep, with `onValueChange`, and yours to write on the page. While it is `undefined` (a library that does not know it yet) none is marked. */
  value?: GlassTheme | null | (string & {})
  /** What is chosen at first, where this browser remembers nothing. Default `system`. */
  defaultValue?: GlassTheme
  /** Runs with what was chosen. */
  onValueChange?: (value: GlassTheme) => void
  /** What can be chosen, in order. Default: `system`, `light`, `dark`. */
  options?: readonly GlassTheme[]
  /** One round button instead of the three: a press goes to the other theme, and where that is what the system has, it follows the system again. Default `false`. */
  compact?: boolean
  /** The words beside the signs (not in `compact`). Default `false`. */
  showLabel?: boolean
  /** The words of the three, and what the button of `compact` does. */
  labels?: Partial<Record<GlassTheme | 'toLight' | 'toDark', string>>
  /** The three together, for a screen reader. Default `Theme`. */
  label?: string
  /** `compact`: 32, 40 or 48 px. The three: 36, 40 or 48 px tall. Default `md`. */
  size?: 'sm' | 'md' | 'lg'
  /** `plain`: no glass of its own, for a bar or a panel that is glass already. Default `glass`. */
  variant?: 'glass' | 'plain'
  /** The name it is remembered by in this browser; `null`: not at all. Default `theme`, with a `target` a name of its own. */
  storageKey?: string | null
  /** CSS selector of what is themed. Default: the page. */
  target?: string
  /** Your own way from one theme to the other: call `change` when the page is to be the new one. `control` is what was pressed. */
  turn?: (change: () => void, control: Element) => void
  disabled?: boolean
  surface?: GlassSurface
  className?: string
  /** On its element: the row of three, or the button. */
  ref?: Ref<HTMLElement>
  id?: string
}

const ALL: readonly GlassTheme[] = ['system', 'light', 'dark']
const WORDS = { system: 'System', light: 'Light', dark: 'Dark', toLight: 'Switch to light', toDark: 'Switch to dark' }
const isTheme = (value: unknown): value is GlassTheme => ALL.includes(value as GlassTheme)

// ── What is chosen, and the page that wears it ──────────────────────────────

const DARK = '(prefers-color-scheme: dark)'
const seenOf = (value: GlassTheme): Seen => (value === 'system' ? (matchMedia(DARK).matches ? 'dark' : 'light') : value)

/** What was in the middle of a transition as the theme turned has the new colours at once, but for the sign in the switch. */
function settle(root: Element) {
  const swap = new ResizeObserver(() => {
    swap.disconnect()
    for (const move of root.getAnimations({ subtree: true })) {
      const on = (move.effect as KeyframeEffect | null)?.target
      if (move instanceof CSSTransition && !on?.closest('[data-glass-theme-sign]')) move.finish()
    }
  })
  // (Its first answer comes after the next style and before its paint.)
  swap.observe(root)
}

/** One for each place and name, for as long as the page is there: every switch on it says the same. */
type Store = { get: () => GlassTheme; set: (value: GlassTheme) => void; write: () => void; listen: (hear: () => void) => () => void }
const stores = new Map<string, Store>()
function storeOf(storageKey: string | null, target: string | undefined, first: GlassTheme): Store {
  const id = JSON.stringify([storageKey, target])
  const known = stores.get(id)
  if (known) return known
  const kept = () => {
    try {
      const was = storageKey === null ? null : localStorage.getItem(storageKey)
      return isTheme(was) ? was : null
    } catch {
      return null
    }
  }
  let value = kept() ?? first
  const hearers = new Set<() => void>()
  const write = () => {
    const root = target ? document.querySelector<HTMLElement>(target) : document.documentElement
    if (!root) return
    const seen = seenOf(value)
    const other = seen === 'dark' ? 'light' : 'dark'
    if (root.getAttribute('data-theme') === seen && root.classList.contains(seen) && !root.classList.contains(other)) return
    root.setAttribute('data-theme', seen)
    root.classList.remove(other)
    root.classList.add(seen)
    root.style.colorScheme = seen
    settle(root)
  }
  const take = (next: GlassTheme) => {
    value = next
    write()
    hearers.forEach((hear) => hear())
  }
  const store: Store = {
    get: () => value,
    set: (next) => {
      try {
        if (storageKey !== null) localStorage.setItem(storageKey, next)
      } catch {
        // (A browser that keeps nothing: it holds for this page.)
      }
      take(next)
    },
    write,
    listen: (hear) => {
      hearers.add(hear)
      return () => void hearers.delete(hear)
    },
  }
  matchMedia(DARK).addEventListener('change', () => value === 'system' && take(value))
  if (storageKey !== null)
    addEventListener('storage', (event) => {
      if (event.key === storageKey || event.key === null) take(kept() ?? first)
    })
  stores.set(id, store)
  return store
}

const onSystem = (hear: () => void) => {
  const media = matchMedia(DARK)
  media.addEventListener('change', hear)
  return () => media.removeEventListener('change', hear)
}
/** Whether the system is dark. `null` on the server. */
const useSystemDark = () => useSyncExternalStore(onSystem, () => matchMedia(DARK).matches, () => null)

/**
 * In the `<head>`: the theme that was chosen is on `<html>` before the first paint. Give it the switcher's `storageKey` and
 * `defaultValue`, and `<html>` a `suppressHydrationWarning`, since the server cannot know what it will say.
 */
export function GlassThemeScript({ storageKey = 'theme', defaultValue = 'system', nonce }: { storageKey?: string; defaultValue?: GlassTheme; nonce?: string }) {
  const said = [storageKey, defaultValue].map((word) => JSON.stringify(word).replace(/</g, '\\u003c')).join()
  // (html-ok: a line of this file's own, and two words of yours written as JSON.)
  return <script nonce={nonce} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: `(${FIRST})(${said})` }} />
}
const FIRST = `function(k,d){var v,h=document.documentElement;try{v=localStorage.getItem(k)}catch(e){}if(v!=='light'&&v!=='dark'&&v!=='system')v=d;if(v==='system')v=matchMedia('${DARK}').matches?'dark':'light';h.setAttribute('data-theme',v);h.classList.remove(v==='dark'?'light':'dark');h.classList.add(v);h.style.colorScheme=v}`

// ── The signs ───────────────────────────────────────────────────────────────

const PATHS = {
  system: 'M4.5 4.5h15a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 15V6a1.5 1.5 0 0 1 1.5-1.5M9 20h6M12 16.5V20',
  light: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4',
  dark: 'M20 14.2A8.4 8.4 0 0 1 9.8 4a8.4 8.4 0 1 0 10.2 10.2',
}
const Sign = ({ of, className = '' }: { of: GlassTheme; className?: string }) => (
  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
    <path d={PATHS[of]} />
  </svg>
)

const Face = createContext<{ seen: Seen | null; words: typeof WORDS }>({ seen: null, words: WORDS })
/**
 * The theme one sees: a sun that turns and shrinks into a moon, and what a press does. (Before the page is alive the server
 * does not know which it is, and `dark:` says it. By context, or the button's GlassSwap would build the signs anew.)
 */
function TheOther() {
  const { seen, words } = useContext(Face)
  const move = 'col-start-1 row-start-1 transition-[opacity,scale,rotate] duration-[250ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-[opacity]'
  const [sun, moon] =
    seen === null
      ? ['dark:scale-50 dark:rotate-90 dark:opacity-0', 'scale-50 -rotate-90 opacity-0 dark:scale-100 dark:rotate-0 dark:opacity-100']
      : seen === 'dark'
        ? ['scale-50 rotate-90 opacity-0', '']
        : ['', 'scale-50 -rotate-90 opacity-0']
  return (
    <>
      <span data-glass-theme-sign="" className="grid">
        <Sign of="light" className={`${move} ${sun}`} />
        <Sign of="dark" className={`${move} ${moon}`} />
      </span>
      {seen !== 'dark' && <span className={`sr-only fixed! ${seen === null ? 'dark:hidden' : ''}`}>{words.toDark}</span>}
      {seen !== 'light' && <span className={`sr-only fixed! ${seen === null ? 'not-dark:hidden' : ''}`}>{words.toLight}</span>}
    </>
  )
}

const SQUARE: Record<'sm' | 'md' | 'lg', string> = { sm: 'size-8 px-0! [&_svg]:size-4!', md: 'size-10 px-0! [&_svg]:size-[18px]!', lg: 'size-12 px-0! [&_svg]:size-5!' }

export function GlassThemeSwitcher(props: GlassThemeSwitcherProps) {
  const { value: given, defaultValue = 'system', onValueChange, options = ALL, compact = false, showLabel = false, labels, label = 'Theme', size = 'md', variant = 'glass', target, storageKey = target && target !== 'html' && target !== ':root' ? `theme ${target}` : 'theme', turn, disabled = false, surface, className = '', ref, id } = props
  // (A `value` that is there and says nothing yet is a value of yours.)
  const yours = 'value' in props
  const written = useWritten()
  const words = { ...WORDS, ...labels }
  const first = useRef(defaultValue)
  const store = useCallback(() => storeOf(storageKey, target, first.current), [storageKey, target])
  const listen = useCallback((hear: () => void) => (yours ? () => {} : store().listen(hear)), [yours, store])
  const own = useSyncExternalStore<GlassTheme | null>(listen, () => (yours ? null : store().get()), () => null)
  const [value, change] = useHeld<GlassTheme | null>(yours ? (!written && isTheme(given) ? given : null) : own, null, (next) => {
    if (!next) return
    if (!yours) store().set(next)
    onValueChange?.(next)
  })
  // (What is themed may be in the page only now.)
  useEffect(() => {
    if (!yours) store().write()
  }, target ? undefined : [yours, store])
  const systemDark = useSystemDark()
  const seen: Seen | null = value === null ? null : value !== 'system' ? value : systemDark === null ? null : systemDark ? 'dark' : 'light'

  const press = (next: GlassTheme, control: Element) => {
    if (disabled || next === value) return
    if (turn) turn(() => change(next), control)
    else change(next)
  }
  const root = useRef<HTMLElement>(null)
  const take = useCallback(
    (el: HTMLElement | null) => {
      root.current = el
      if (typeof ref === 'function') return ref(el)
      if (ref) ref.current = el
    },
    [ref],
  )

  if (compact) {
    const other = (control: Element) => {
      const next: Seen = (seen ?? seenOf('system')) === 'dark' ? 'light' : 'dark'
      // What the system has is the system's again.
      press(options.includes('system') && systemDark === (next === 'dark') ? 'system' : next, control)
    }
    const button = { id, disabled, onClick: () => root.current && other(root.current), className }
    return (
      <Face.Provider value={{ seen, words }}>
        {variant === 'plain' ? (
          <GlassSoftButton {...button} ref={take as Ref<HTMLButtonElement>} size={({ sm: 'md', md: 'lg', lg: 'xl' } as const)[size]} variant="quiet" iconOnly>
            <TheOther />
          </GlassSoftButton>
        ) : (
          <GlassButton {...button} ref={take as GlassButtonProps['ref']} surface={surface} className={`${SQUARE[size]} ${className}`}>
            <TheOther />
          </GlassButton>
        )}
      </Face.Provider>
    )
  }
  const shown: { value: GlassTheme; label: ReactNode; icon?: ReactNode; 'aria-label'?: string }[] = options.filter(isTheme).map((one) => ({ value: one, ...(showLabel ? { label: words[one], icon: <Sign of={one} /> } : { label: <Sign of={one} />, 'aria-label': words[one] }) }))
  return (
    <span ref={take} id={id} className={`${inlineFit(className)} max-w-full ${disabled ? 'pointer-events-none opacity-40' : ''} ${className}`}>
      {/* (Off by the browser's own word, so that it is still read out, as off.) */}
      <fieldset role="none" disabled={disabled} className="contents">
        <GlassTabs aria-label={label} options={shown} value={value === 'system' && !options.includes(value) ? seen : value} onValueChange={(next) => root.current && press(next, root.current)} size={size} surface={variant === 'plain' ? 'liquid' : surface} className="flex-auto" />
      </fieldset>
    </span>
  )
}

export default GlassThemeSwitcher
