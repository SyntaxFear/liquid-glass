'use client'

// GlassAspectRatio — a frame that keeps its shape, whatever is in it and before it is there: a picture,
// a video, a map. The page under it never jumps.
//
//   <GlassAspectRatio ratio={3 / 2} caption="Batumi, in the evening">
//     <GlassImage src="/bay.jpg" alt="A boat in a bay" placeholder="#f6b38b" />
//   </GlassAspectRatio>
//
//   <GlassAspectRatio ratio={16 / 9}>
//     <iframe title="Where we are" src="https://…" />
//   </GlassAspectRatio>
//
// It is as wide as its place, and `ratio` gives the height. Its child fills it: any element of yours, or
// GlassImage, which also does the waiting. Until the picture has come there is a skeleton in its place,
// or its main colour, or a tiny copy of it, out of focus (`placeholder`); then it fades in over that. One
// that does not come says so. `fit` and `position` are for a picture or a video of another shape.
// `caption` lies at the foot, on a strip of frosted glass: for a picture or two, not for a wall of them,
// since each strip is a glass of its own.
// The shape is the browser's own `aspect-ratio`; the glass is a GlassCard. What is said of a
// picture that does not come is a GlassEmptyState, which needs UI SDK's packages.
// Under reduced motion it is the same: nothing travels. Without WebGL2 the strip is a plain frosted
// panel. COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { useEffect, useImperativeHandle, useLayoutEffect, useRef, useState, type ComponentProps, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'

import { getGlassEngine } from './engine'
import { GlassCard } from './glass-card'
import { GlassEmptyState } from './glass-empty-state'
import { INK, fills, ownHeight, ownWidth } from './glass-parts'
import { GlassSkeleton } from './glass-skeleton'

export type GlassAspectRatioProps = {
  /** The width for each 1 of height: `16 / 9`, `1`, or as CSS writes it (`"4 / 5"`). Default `16 / 9`. */
  ratio?: number | string
  /** How a picture or a video of another shape fills it: `cover` cuts what is over, `contain` shows all of it. Default `cover`. */
  fit?: 'cover' | 'contain'
  /** Which part of it stays in sight, as CSS writes `object-position` (`"top"`, `"30% 50%"`). Default `center`. */
  position?: string
  /** Words at the foot, on a strip of frosted glass. */
  caption?: ReactNode
  /** What is in the frame: one element, which fills it. */
  children?: ReactNode
  /** On the frame: its width, its corners (`rounded-3xl` by default), or a shape for each size of the page (`aspect-square sm:aspect-video`). */
  className?: string
} & Omit<HTMLAttributes<HTMLElement>, 'children' | 'className'>

export type GlassImageProps = {
  /** The picture. While it is not known yet, the placeholder waits for it. */
  src?: string
  /** What it shows, for who does not see it; `""` for one that says nothing. */
  alt: string
  /** What is there until it has come: a colour, or the address of a tiny copy of it (a data URL of 20 px or so), which is shown out of focus. Default: a skeleton. */
  placeholder?: string
  /** What is said when it does not come. Default `Not loaded`. */
  errorLabel?: string
  /** On the box of the picture: its size and its corners, where it stands without a frame. */
  className?: string
} & Omit<ComponentProps<'img'>, 'src' | 'alt' | 'placeholder' | 'className' | 'children'>

/** How long a picture takes to come in, and what waited for it to go (ms): `duration-200`, below. */
const FADE = 200

/** `fit` and `position`, for whatever in the frame can have them. (`--glass-foot` is the room a strip of one line takes.) */
const FITS = '[object-fit:var(--glass-fit,cover)] [object-position:var(--glass-position,center)]'
/** The one child fills the frame, and so does the picture in a `<picture>`. */
const FILLS = '*:block *:size-full *:border-0 *:[object-fit:var(--glass-fit)] *:[object-position:var(--glass-position)] [&>picture>img]:size-full [&>picture>img]:[object-fit:var(--glass-fit)] [&>picture>img]:[object-position:var(--glass-position)]'

/** The strip's glass, over a picture that nobody has seen yet: frosted, and heavy enough for its words on a white one and on a black one (4.5:1). */
const STRIP = { surface: 'liquid', tint: 0.68, blur: 8 } as const

export function GlassAspectRatio({ ratio = 16 / 9, fit = 'cover', position = 'center', caption, children, className = '', style, ...rest }: GlassAspectRatioProps) {
  const has = (what: string) => new RegExp(`(^|\\s)!?${what}-`).test(className)
  // (`{note && …}` may leave a `false`: those are no words.)
  const words = caption != null && typeof caption !== 'boolean' && caption !== ''
  const Frame = words ? 'figure' : 'div'
  // (`width / height` of a picture that is not known yet is no number: the frame would have no height.)
  const shape = typeof ratio === 'number' && !(ratio > 0 && ratio < Infinity) ? 16 / 9 : ratio

  // What fades in under the strip does so in the glass too: it looks anew for as long as that takes.
  const strip = useRef<HTMLElement>(null)
  const looks = useRef(0)
  const look = () => {
    const card = strip.current?.firstElementChild
    if (!card) return
    const already = looks.current > 0
    looks.current = FADE / 1000 + 0.1
    if (already) return
    getGlassEngine()?.drive((dt) => {
      card.dispatchEvent(new Event('glass-measure'))
      looks.current = card.isConnected ? looks.current - dt : 0
      return looks.current > 0
    })
  }
  return (
    <Frame
      className={`not-prose relative isolate overflow-clip ${fills(className)} ${has('rounded') ? '' : 'rounded-3xl'} ${className}`}
      style={{ ...(has('aspect') ? undefined : { aspectRatio: shape }), '--glass-fit': fit, '--glass-position': position, '--glass-foot': words ? '54px' : undefined, ...style } as CSSProperties}
      {...rest}
    >
      {/* (Its quiet ground is here, not on the frame: the strip of glass would read its tone from that.) */}
      <div className={`absolute inset-0 rounded-[inherit] bg-current/5 ${FILLS}`} onTransitionRun={look}>
        {children}
      </div>
      {/* A line just inside the edge: a pale picture has one on a pale page too. */}
      <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.1)] dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.15)]" />
      {words && (
        // (8 px in from a corner of 24, so its own are 16.)
        <figcaption ref={strip} className="absolute inset-x-2 bottom-2">
          <GlassCard {...STRIP} className="rounded-[16px] px-3.5 py-2.5 text-[13px] leading-[18px] font-medium text-pretty wrap-anywhere">{caption}</GlassCard>
        </figcaption>
      )}
    </Frame>
  )
}

/** A picture that keeps its place while it loads: what waits for it, how it comes, and what is said when it does not. */
export function GlassImage(props: GlassImageProps) {
  // (Another picture is another wait.)
  return <Loading key={`${props.src} ${props.srcSet}`} {...props} />
}

function Loading({ src, alt, placeholder, errorLabel = 'Not loaded', className = '', onLoad, onError, ref, ...rest }: GlassImageProps) {
  const image = useRef<HTMLImageElement>(null)
  useImperativeHandle(ref, () => image.current!, [])
  // `written`: as the server wrote it, or not looked at yet. The picture is then not hidden: it may be there already, or no script may ever come.
  const [phase, setPhase] = useState<'written' | 'waiting' | 'there' | 'failed'>('written')
  const known = !!src || !!rest.srcSet
  useLayoutEffect(() => {
    const el = image.current!
    if (!known || !el.complete) return setPhase('waiting')
    if (el.naturalWidth) return setPhase('there')
    // (It came or failed before React did. A drawing with no size of its own has no width either.)
    let on = true
    el.decode().then(
      () => on && setPhase('there'),
      () => on && setPhase('failed'),
    )
    return () => {
      on = false
    }
  }, [known])

  const done = phase === 'there' || phase === 'failed'
  const [waits, setWaits] = useState(true)
  useEffect(() => {
    if (!done) return
    const timer = setTimeout(() => setWaits(false), FADE)
    return () => clearTimeout(timer)
  }, [done])

  return (
    // (Where nothing gives it a height, what is said of a picture that did not come gives it one: the row is as tall as the words there, and as the frame where there is one.)
    <span data-glass-image="" className={`not-prose relative ${fills(className)} ${ownHeight(className) ? '' : 'h-full'} ${ownWidth(className) && ownHeight(className) ? 'shrink-0' : ''} overflow-clip ${phase === 'failed' ? '@container [contain-intrinsic-inline-size:8rem] grid! grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)]' : 'block'} ${className}`}>
      {waits && (
        // (What waited goes late and the picture comes early, so that nothing shines through between them.)
        <span aria-hidden className={`absolute inset-0 transition-opacity duration-200 ease-in ${done ? 'opacity-0' : ''}`}>
          {placeholder === undefined ? (
            <GlassSkeleton shape="block" label="" className="size-full rounded-none" />
          ) : /^(data:|blob:|https?:|\.*\/)/.test(placeholder) ? (
            // (40 px larger all round than its frame, which cuts it: a blur is half clear at its own edges. A frost over it would leave its last px sharp.)
            <img src={placeholder} alt="" className={`absolute -inset-10 size-[calc(100%+5rem)] max-w-none blur-[20px] ${FITS}`} />
          ) : (
            <span className="block size-full" style={{ background: placeholder }} />
          )}
        </span>
      )}
      <img
        {...rest}
        ref={image}
        src={src}
        alt={alt}
        onLoad={(event) => {
          setPhase('there')
          onLoad?.(event)
        }}
        onError={(event) => {
          setPhase('failed')
          onError?.(event)
        }}
        // (It fades in, never out: on its way out Firefox would show its `alt` over what waits.)
        className={`relative block size-full ${FITS} ${phase === 'waiting' ? 'opacity-0' : 'transition-opacity duration-200 ease-out'} ${phase === 'failed' ? 'col-start-1 row-start-1 min-h-0 opacity-0' : ''}`}
      />
      {phase === 'failed' && (
        // (No alert, though it is an error: a page of pictures would interrupt its reader for each. In a small frame the mark says it alone.)
        <GlassEmptyState
          size="sm"
          kind="error"
          role={undefined}
          title={errorLabel}
          className={`relative col-start-1 row-start-1 min-h-0 p-4 @max-[200px]:px-2 pb-[var(--glass-foot,1rem)] transition-opacity duration-200 starting:opacity-0 @max-[120px]:[&>div:first-of-type]:sr-only @max-[200px]:[&>div:nth-of-type(2)]:hidden ${INK}`}
        >
          {alt && (
            <span aria-hidden className="line-clamp-2">
              {alt}
            </span>
          )}
        </GlassEmptyState>
      )}
    </span>
  )
}

export default GlassAspectRatio
