'use client'

// GlassAvatar — a person or a team as a small round picture. Without a picture it is their initials
// on a colour of their own, and without a name a figure.
//
//   <GlassAvatar name="Ana Beridze" src="/people/ana.jpg" />
//   <GlassAvatar name="Mateo Silva" status="online" />                   // initials, and a dot on the edge
//   <GlassAvatar name="Design" shape="rounded"><PenIcon /></GlassAvatar>  // your own mark
//   <GlassAvatar name="Ana Beridze" src="/people/ana.jpg" size="2xl" variant="glass" />
//
// `name` is who it is: the initials, the colour behind them (always the same one for a name) and
// what a screen reader says. Beside that name in print, say it once: give the avatar `aria-hidden`.
// `status` and `badge` stand on the edge, in a notch cut out of the picture: the page shows through
// it, so it is right on any ground. It is read, not touched, so it is plain: a line inside the
// edge, no engine, and a list of hundreds costs nothing. `variant="glass"` sets one, large, in a rim of glass.
//
// The picture fades in once it is there; the initials wait a moment for it, so one that comes at
// once never shows them first. UI SDK's Avatar owns that (whether the picture is on its way, there
// or missing); the rest is the kit's. Needs @ui-sdk/core and @ui-sdk/react. Without WebGL2 the rim
// of `glass` is a plain frosted one. COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { Avatar, AvatarImage } from '@ui-sdk/react/avatar'
import { createContext, useContext, type ComponentProps, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'

import { GlassLayer, type GlassOptics } from './glass-layer'
import { ownHeight, ownWidth } from './glass-parts'

export type GlassAvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
export type GlassAvatarShape = 'circle' | 'rounded'
export type GlassAvatarStatus = 'online' | 'away' | 'busy' | 'offline'

export type GlassAvatarProps = {
  /** Who or what it is: the initials, the colour behind them, and what a screen reader says. Without it, a figure. */
  name?: string
  /** The picture. Until it is there, and where it cannot be loaded, the initials stand in for it. */
  src?: string
  /** 20, 24, 32, 40, 56 or 80 px. Default `md` (32). In a GlassAvatarGroup, the group's. */
  size?: GlassAvatarSize
  /** `circle` for a person, `rounded` for a team, a place or an app. Default `circle`. */
  shape?: GlassAvatarShape
  /** A dot on the edge. Each has a form of its own besides its colour. */
  status?: GlassAvatarStatus
  /** What a screen reader says for `status`. Default: `Online`, `Away`, `Busy` or `Offline`. */
  statusLabel?: string
  /** A small round thing on the edge: a check, the mark of an app, another picture. It takes the dot's corner, or the one above where there is a dot. */
  badge?: ReactNode
  /** What a screen reader says for `badge`. */
  badgeLabel?: string
  /** The colour behind the initials, any CSS colour that carries white. Default: one of eight, chosen by the name. */
  color?: string
  /** `glass`: a rim of clear glass round the picture, drawn by the engine, for one large avatar, not for a list (in a GlassAvatarGroup it has none). Default `plain`. */
  variant?: 'plain' | 'glass'
  /** On the `<img>`: `srcSet`, `loading`, `crossOrigin`, `referrerPolicy`… */
  imageProps?: Omit<ComponentProps<typeof AvatarImage>, 'src' | 'alt' | 'className' | 'render'>
  /** In place of the initials: an icon, an emoji, letters of your own. */
  children?: ReactNode
  /** On the avatar: its place, or a size and corners of your own (`size-9`, `rounded-xl`). */
  className?: string
} & Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'className' | 'color'>

/** Each size: the avatar, its dot, its badge, the gap of a notch round them and the rim of `glass`, in px; and its classes. */
export const AVATAR: Record<GlassAvatarSize, { px: number; dot: number; badge: number; gap: number; rim: number; box: string; text: string }> = {
  // Initials in 20 and 24 px have no room for 12.
  xs: { px: 20, dot: 6, badge: 10, gap: 1.5, rim: 2, box: 'size-5', text: 'text-[10px]' },
  sm: { px: 24, dot: 7, badge: 12, gap: 1.5, rim: 2, box: 'size-6', text: 'text-[11px]' },
  md: { px: 32, dot: 10, badge: 14, gap: 2, rim: 3, box: 'size-8', text: 'text-xs' },
  lg: { px: 40, dot: 12, badge: 18, gap: 2, rim: 3, box: 'size-10', text: 'text-sm' },
  xl: { px: 56, dot: 14, badge: 22, gap: 2.5, rim: 4, box: 'size-14', text: 'text-xl' },
  '2xl': { px: 80, dot: 18, badge: 28, gap: 3, rim: 5, box: 'size-20', text: 'text-[28px]' },
}
/** The corners of `rounded`, as a share of the size. */
export const AVATAR_CORNER = 0.22

/**
 * Behind white initials: eight hues of one lightness, each 4.7:1 with white. (Apple's system
 * colours are lighter than that: they carry a mark, not small letters.)
 */
const GROUNDS = ['#ba5600', '#976a13', '#168529', '#178076', '#177ba8', '#5c68d8', '#9755c2', '#be4587']

/** The same colour for the same name, on every page (FNV-1a, folded: names that differ by a letter part). */
function groundOf(name: string) {
  let hash = 2166136261
  for (const char of name) hash = Math.imul(hash ^ char.codePointAt(0)!, 16777619)
  return GROUNDS[((hash ^ (hash >>> 15)) >>> 0) % GROUNDS.length]
}

/** The first letter of the first word and of the last; only the first where there is no room for two. */
function initialsOf(name: string, one: boolean) {
  const letters = name.split(/\s+/).flatMap((word) => word.match(/[\p{L}\p{N}]\p{M}*/u)?.[0] ?? [])
  const picked = letters.length > 1 && !one ? letters[0] + (/\p{Script=Arabic}/u.test(letters[0]) ? '\u200c' : '') + letters[letters.length - 1] : (letters[0] ?? '')
  // (Georgian has no capitals in running text, and few fonts have the ones Unicode gives it.)
  return /\p{Script=Georgian}/u.test(picked) ? picked : picked.toUpperCase()
}

/** Nobody in particular. */
const FIGURE = (
  <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="size-full! opacity-70">
    <circle cx="12" cy="9.6" r="4.1" />
    <ellipse cx="12" cy="22.4" rx="8" ry="7" />
  </svg>
)

// ── The notch ───────────────────────────────────────────────────────────────

/** A round hole, as one layer of a mask: its radius, and where its centre is. (gradient-ok: masks, all of them in this file.) */
export const roundHole = (radius: string, at: string) => `radial-gradient(${radius} at ${at},#0000 calc(100% - .5px),#000) intersect`

/** Where the edge is at the corner, as a share of the size from each side: on the circle at 45°, a little inside a rounded corner. */
export const AVATAR_EDGE: Record<GlassAvatarShape, number> = { circle: 0.146, rounded: 0.09 }

/** The room round a rim of glass inside its mask, for its shadow, as a share of the size. */
const ROOM = 0.25
const percent = (share: number) => `${+(share * 100).toFixed(3)}%`

/**
 * A round thing of `across` px on the edge, at the end's corner: its box, and the hole it stands in.
 * All in shares of the avatar, so a size of your own (`size-9`) keeps them in place. (`room`: how
 * much larger than the avatar the masked box is, on every side.)
 */
function onEdge(across: number, { px, gap }: { px: number; gap: number }, shape: GlassAvatarShape, side: 'top' | 'bottom', room: number) {
  const at = AVATAR_EDGE[shape]
  const radius = across / 2 / px
  const wide = percent((radius + gap / px) / (1 + 2 * room))
  const place = percent((room + at) / (1 + 2 * room))
  return {
    box: { width: percent(2 * radius), height: percent(2 * radius), insetInlineEnd: percent(at - radius), [side]: percent(at - radius) } as CSSProperties,
    hole: roundHole(`${wide} ${wide}`, `var(--glass-end) ${place} ${side} ${place}`),
  }
}

/** Clearer than a button's glass, since nothing is written on it, and lit along its edge as thin glass is. */
const RIM: GlassOptics = { bendMode: 'bezel', bendDepth: 0.3, rimShine: 1 }

/** What a GlassAvatarGroup says to an avatar in it: the size and shape of them all, and what the one before cuts out of this one. */
export const GlassAvatarContext = createContext<{ size: GlassAvatarSize; shape: GlassAvatarShape; holes: string[] } | null>(null)

// ── The status ──────────────────────────────────────────────────────────────

// Apple's system colours on a dark page; on a light one a shade deeper, 3:1 on the page and on a
// grey ground. Colour is not all there is to tell them apart by: away is a crescent, busy has a bar
// across it and offline is a ring.
const STATUS: Record<GlassAvatarStatus, { word: string; look: string; mask?: string }> = {
  online: { word: 'Online', look: 'bg-[#1f9d45] dark:bg-[#30d158]' },
  away: { word: 'Away', look: 'bg-[#d96a00] dark:bg-[#ff9230]', mask: 'radial-gradient(38% 38% at 28% 28%,#0000 calc(100% - .5px),#000)' },
  // White is the bar across the red dot, a mark and no ground.
  busy: { word: 'Busy', look: 'bg-[#ff383c] after:absolute after:inset-x-[22%] after:inset-y-[40%] after:rounded-full after:bg-white dark:bg-[#ff4245]' },
  offline: { word: 'Offline', look: 'bg-[#86868b] dark:bg-[#8e8e93]', mask: 'radial-gradient(closest-side,#0000 calc(48% - .5px),#000 48%)' },
}

export function GlassAvatar({
  name: written = '',
  src,
  size: ownSize = 'md',
  shape: ownShape = 'circle',
  status,
  statusLabel = status && STATUS[status].word,
  badge,
  badgeLabel,
  color,
  variant = 'plain',
  imageProps,
  children,
  className = '',
  ...rest
}: GlassAvatarProps) {
  const group = useContext(GlassAvatarContext)
  const { size, shape } = group ?? { size: ownSize, shape: ownShape }
  const s = AVATAR[size]
  const name = written.trim()
  const ground = color ?? (name ? groundOf(name) : undefined)
  const label = [name, statusLabel, badgeLabel].filter(Boolean).join(', ')

  const rim = variant === 'glass' && !group ? s.rim : 0
  const room = rim && ROOM
  const dot = status && onEdge(s.dot, s, shape, 'bottom', room)
  const mark = badge != null && onEdge(s.badge, s, shape, dot ? 'top' : 'bottom', room)
  const holes = [...(dot ? [dot.hole] : []), ...(mark ? [mark.hole] : []), ...(group?.holes ?? [])]
  const notches: CSSProperties | undefined = holes.length ? { mask: holes.join() } : undefined
  // Yours, where you bring them; `rounded` keeps its corners concentric inside a rim of glass.
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : shape === 'circle' ? 'rounded-full' : 'rounded-[22%]'
  // (One side of yours is enough: it is as wide as it is high.)
  const box = ownWidth(className) || ownHeight(className) ? 'aspect-square' : s.box
  const place = /(^|\s)!?(absolute|fixed|sticky)(\s|$)/.test(className) ? '' : 'relative'
  const inner: CSSProperties | undefined = rim ? { inset: rim, borderRadius: corners === 'rounded-[22%]' ? AVATAR_CORNER * s.px - rim : undefined } : notches

  const picture = (
    // The ground under a picture on its way goes once it is there: it may be a mark with nothing behind it.
    // (Told by the `<img>` in it, not by the avatar around it: an avatar may stand in the badge of another.)
    <span
      className="absolute inset-0 overflow-hidden rounded-[inherit] bg-neutral-200 text-neutral-600 transition-colors duration-200 has-[>img[data-loading-status=loaded]]:bg-transparent after:absolute after:inset-0 after:rounded-[inherit] after:inset-ring after:inset-ring-black/10 dark:bg-neutral-700 dark:text-neutral-200 dark:after:inset-ring-white/15"
      style={inner}
    >
      {/*
        The initials, or the figure. With a picture on its way they wait 300 ms for it, and once it
        is there they stay under it until it has faded in. (UI SDK's own fallback leaves at once, and
        the bare ground would show between the two.)
      */}
      <span
        // (In a group they are in the middle of what the notch leaves of them: `--glass-avatar-cut`.)
        className={`absolute inset-0 grid place-items-center ps-(--glass-avatar-cut,0px) font-semibold transition-opacity duration-150 has-[+img[data-loading-status=loaded]]:opacity-0 has-[+img[data-loading-status=loaded]]:delay-200 has-[+img[data-loading-status=loaded]]:duration-0 [&>svg]:size-[55%] ${s.text} ${ground ? 'text-white' : ''} ${src ? 'delay-300 has-[+img[data-loading-status=error]]:delay-0 starting:opacity-0' : ''}`}
        style={{ backgroundColor: ground }}
      >
        {children ?? (initialsOf(name, s.px < 32) || FIGURE)}
      </span>
      {src && <AvatarImage draggable={false} {...imageProps} src={src} alt="" className="absolute inset-0 size-full object-cover transition-opacity duration-200" />}
    </span>
  )
  return (
    <Avatar
      data-glass-avatar=""
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      className={`not-prose isolate inline-block shrink-0 align-middle leading-none select-none [--glass-end:right] rtl:[--glass-end:left] ${place} ${box} ${corners} ${className}`}
      {...rest}
    >
      {rim ? (
        // (With room around it: a mask ends at its box, and the shadow of the glass does not.)
        <span className="absolute grid place-items-center rounded-[inherit]" style={{ inset: percent(-ROOM), ...notches }}>
          <span className="relative rounded-[inherit]" style={{ width: percent(1 / (1 + 2 * ROOM)), height: percent(1 / (1 + 2 * ROOM)) }}>
            <span data-glass-host="" className="absolute! inset-0 rounded-[inherit] border border-black/10 bg-white/60 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10">
              <GlassLayer surface="liquid" tint={0.12} swell={false} optics={RIM} except="[data-glass-avatar]" />
            </span>
            {picture}
          </span>
        </span>
      ) : (
        picture
      )}
      {dot && <span className={`absolute rounded-full ${STATUS[status].look}`} style={{ ...dot.box, mask: STATUS[status].mask }} />}
      {mark && (
        // Letters in a badge of 10 to 28 px have no room for 12.
        <span className="absolute grid place-items-center overflow-hidden rounded-full text-[10px] font-semibold [&>*]:size-full" style={mark.box}>
          {/* (An avatar in it is not one of the group around this one.) */}
          <GlassAvatarContext.Provider value={null}>{badge}</GlassAvatarContext.Provider>
        </span>
      )}
    </Avatar>
  )
}

export default GlassAvatar
