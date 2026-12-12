'use client'

// GlassQrCode — a link for a phone's camera, its squares run together like drops of ink.
//
//   <GlassQrCode value="https://tide.app/i/7QK2" />
//   <GlassQrCode value={link} mark={<Logo />} color="#1e6ef4" />        // something of yours in the middle
//   <GlassQrCode value={link} download="tide.png" />                    // a button under it that saves it
//
//   const code = useRef<HTMLDivElement>(null)
//   <GlassQrCode ref={code} value={link} />
//   <button onClick={() => saveQrCode(code.current, 'tide.svg')}>…      // the same from a button of your own
//
// Whatever it is given, a camera reads it: the code is always dark on light, on a dark page too, with the
// four squares of quiet around it that the standard asks for. A `color` that is too pale is drawn darker and
// a `background` that is too dark lighter, as far as it takes. A `mark` raises the code to its highest level,
// where three tenths of it may be missing, and stands in a hole no larger than leaves some of that for a
// thumb or a scratch. A code can say any text: a link, a Wi-Fi network, a contact. The shorter the text, the
// larger its squares, and the further off it is read.
// Whoever has the page open on their phone cannot scan it: write the link beside it too.
// The code itself is glass-qr-encoder.ts, which needs nothing and runs on a server. It is read, not touched,
// so nothing of it is glass but the button, a GlassButton, which needs UI SDK's packages. It comes in from
// its middle outwards, once, when it is first seen; under reduced motion it only fades in.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { useLayoutEffect, useMemo, useRef, type ComponentProps, type CSSProperties, type ReactNode } from 'react'

import { drawDom } from './dom-snapshot'
import { GlassButton } from './glass-button'
import { Glyph } from './glass-parts'
import { QUIET_ZONE, drawQr, encodeQr, qrDamage, type GlassQr, type GlassQrLevel } from './glass-qr-encoder'

export { type GlassQrLevel } from './glass-qr-encoder'

export type GlassQrCodeProps = {
  /** What the code says: a link, or any other text. */
  value: string
  /** 128, 192 or 256 px wide. A width of yours (`w-full`) replaces it. Default `md`. */
  size?: 'sm' | 'md' | 'lg'
  /** How much of it may be lost and it is still read: about 7, 15, 25 or 30%. It has more where that costs nothing, and with a `mark` always `H`. Default `M`. */
  level?: GlassQrLevel
  /** Something in the middle of it: an icon or a small picture. */
  mark?: ReactNode
  /** The colour of the code, in any CSS colour. One that is too pale for a camera is drawn darker. Default black. */
  color?: string
  /** What it lies on. One that is too dark is drawn lighter. Default white. */
  background?: string
  /** What a screen reader says for it. Default `QR code`. */
  label?: string
  /** The name of a file: gives it a button that saves it, as a picture 1024 px wide or, where the name ends in `.svg`, one for print. */
  download?: string
  /** What that button says. Default `Download`. */
  downloadLabel?: string
  /** What stands in its place when the text is longer than any code holds. Default `Too long for a QR code`. */
  errorLabel?: string
  /** On the whole of it: its width, its corners (`rounded-*`). */
  className?: string
} & Omit<ComponentProps<'div'>, 'children' | 'className' | 'color'>

const sizes = { sm: 'w-32', md: 'w-48', lg: 'w-64' }

/**
 * The two colours, as far apart as a camera needs: 4.5:1 for any pair. A colour's light (its Y) is brought down
 * to `dark`, or up to `light` by mixing in white, and no further, so one that will do is left as it is. In CSS
 * alone: a colour from a variable is right too, and the server's page already is. (A browser that cannot do
 * sums with a colour shows the one it was given.)
 */
const Y = { dark: 0.137, darkOnWhite: 0.181, light: 0.803 }
const darkened = (color: string, most: number) => {
  const part = (axis: string) => `calc(${axis} * min(1, ${most} / max(y, 0.0001)))`
  return `color(from ${color} xyz-d65 ${part('x')} ${part('y')} ${part('z')} / 1)`
}
const lightened = (color: string) => {
  const part = (axis: string, white: number) => `calc(${axis} + (${white} - ${axis}) * max(0, (${Y.light} - y) / max(1 - y, 0.0001)))`
  return `color(from ${color} xyz-d65 ${part('x', 0.9505)} ${part('y', 1)} ${part('z', 1.089)} / 1)`
}

/** The hole for a mark: how much of the side it may take, and how much of what the code can put right (qrDamage). */
const HOLE = { side: 0.3, damage: 0.65 }
/** With a mark a code is at least of version 3: in a smaller one the hole would be too small to show anything. */
const LEAST = 3

function holeOf(qr: GlassQr) {
  let hole = 0
  for (let wide = 3; wide / qr.size <= HOLE.side; wide += 2) if (qrDamage(qr, wide) <= HOLE.damage) hole = wide
  return hole
}

/** Each ring sets off this long after the one inside it (ms). */
const STEP = 30
/** It swells up to its size as POP does, about the middle of the code. (`transform`, not `scale`: on a shape in an SVG only the first is the same everywhere.) */
const RIPPLE =
  'origin-center [transform-box:view-box] [transition:opacity_.2s_ease-out_var(--glass-qr-at),transform_.6s_linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1)_var(--glass-qr-at)] motion-reduce:[transition:opacity_.2s_ease-out] starting:opacity-0 motion-safe:starting:[transform:scale(0.92)] [[data-glass-qr-unseen]>*>&]:opacity-0 [[data-glass-qr-unseen]>*>&]:[transition:none]! motion-safe:[[data-glass-qr-unseen]>*>&]:[transform:scale(0.92)] print:opacity-100! print:[transform:none]!'

export function GlassQrCode({
  value,
  size = 'md',
  level = 'M',
  mark,
  color,
  background,
  label = 'QR code',
  download,
  downloadLabel = 'Download',
  errorLabel = 'Too long for a QR code',
  className = '',
  style,
  ref,
  ...rest
}: GlassQrCodeProps) {
  const marked = mark !== undefined && mark !== null && mark !== false
  const { qr, hole, rings } = useMemo(() => {
    const qr = marked ? encodeQr(value, 'H', LEAST) : encodeQr(value, level)
    const hole = qr && marked ? holeOf(qr) : 0
    return { qr, hole, rings: qr ? drawQr(qr, hole) : [] }
  }, [value, level, marked])
  const wide = (qr?.size ?? 21) + 2 * QUIET_ZONE

  // In sight from the start, it comes in with the page, by CSS alone. Further down it waits until it is seen.
  const sheet = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const el = sheet.current
    if (!el) return
    const { top, bottom } = el.getBoundingClientRect()
    if (bottom > 0 && top < innerHeight) return
    el.setAttribute('data-glass-qr-unseen', '')
    const watch = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        el.removeAttribute('data-glass-qr-unseen')
        watch.disconnect()
      },
      { threshold: 0.25 },
    )
    watch.observe(el)
    return () => {
      watch.disconnect()
      el.removeAttribute('data-glass-qr-unseen')
    }
  }, [])

  const width = /(^|\s)!?(w-|size-|flex-1)/.test(className) ? '' : sizes[size]
  const corners = /(^|\s)!?rounded-/.test(className)
  const ink = color ? darkened(color, background ? Y.dark : Y.darkOnWhite) : '#000'
  return (
    <div
      ref={ref}
      className={`inline-flex shrink-0 flex-col items-center gap-3 align-top ${width} ${className}`}
      // Its corners run alongside the eyes', so that the quiet around the code is as wide there as at its sides.
      style={{ borderRadius: corners ? undefined : `${((QUIET_ZONE + 2.25) / wide) * 100}%`, ...style }}
      {...rest}
    >
      <span
        ref={sheet}
        data-glass-qr=""
        {...(qr && value ? { role: 'img', 'aria-label': label } : {})}
        // kit-ok: a camera reads it, and needs dark on light on every page.
        className="relative grid aspect-square w-full place-items-center overflow-clip rounded-[inherit] bg-white text-black shadow-[inset_0_0_0_1px_rgb(0_0_0/0.08)] forced-color-adjust-none [print-color-adjust:exact]"
        style={{ backgroundColor: background ? lightened(background) : '#fff' }}
      >
        {qr ? (
          // (Without a text there is nothing to scan: its place, and where the eyes will be.)
          <svg aria-hidden={value ? undefined : true} viewBox={`0 0 ${wide} ${wide}`} className="block w-full">
            {(value ? rings : rings.slice(-1)).map((d, i) => (
              <path key={value ? i : 'none'} d={d} fill={color ?? '#000'} fillOpacity={value ? undefined : 0.12} style={{ fill: ink, '--glass-qr-at': `${i * STEP}ms` } as CSSProperties} className={RIPPLE} />
            ))}
          </svg>
        ) : (
          <span className="p-4 text-center text-[13px] leading-[18px] font-medium text-pretty text-neutral-600">{errorLabel}</span>
        )}
        {hole > 0 && value && (
          <span
            data-glass-qr-mark=""
            className="absolute grid aspect-square place-items-center overflow-clip [transition:opacity_.2s_ease-out,scale_.6s_linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1)] starting:opacity-0 motion-safe:starting:scale-[0.92] [[data-glass-qr-unseen]>&]:opacity-0 [[data-glass-qr-unseen]>&]:[transition:none]! motion-safe:[[data-glass-qr-unseen]>&]:scale-[0.92] motion-reduce:[transition:opacity_.2s_ease-out] print:scale-100! print:opacity-100! [&>:is(svg,img)]:size-full [&>img]:object-contain"
            // (Half a square of room between it and the code.)
            style={{ width: `${((hole - 1) / wide) * 100}%`, color: ink }}
          >
            {mark}
          </span>
        )}
      </span>
      {download !== undefined && qr && value && (
        <GlassButton size="sm" icon={<Glyph name="download" />} iconPosition="start" onClick={() => saveQrCode(sheet.current, download)}>
          {downloadLabel}
        </GlassButton>
      )}
    </div>
  )
}

// ── A file of it ────────────────────────────────────────────────────────────

/** The picture is at least this wide (px): every square of the code is a whole number of them. */
const PICTURE = 1024
/** The mark, in a file for print (px). */
const MARK = 1024

/** A colour as the page shows it, in the one way every program knows. */
function hexOf(color: string) {
  const ctx = document.createElement('canvas').getContext('2d')
  if (!ctx) return '#000000'
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 1, 1)
  return `#${Array.from(ctx.getImageData(0, 0, 1, 1).data.slice(0, 3), (part) => part.toString(16).padStart(2, '0')).join('')}`
}

function canvasOf(width: number, height: number) {
  const canvas = Object.assign(document.createElement('canvas'), { width, height })
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('No canvas here.')
  return { canvas, ctx }
}

/** The mark as a picture, drawn again until every picture in it has come. (One from another site is left out unless that site allows it: a canvas could not be saved after.) */
async function pictureOf(mark: Element, box: DOMRect) {
  const { canvas, ctx } = canvasOf(MARK, Math.round((MARK * box.height) / box.width))
  let late = true
  while (late) {
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.scale(MARK / box.width, MARK / box.width)
    late = await new Promise<boolean>((done) => {
      drawDom(ctx, mark, { origin: box, onStale: () => done(true) })
      setTimeout(done, 200, false)
    })
  }
  return canvas
}

/**
 * Saves the code drawn in this element, as the visitor sees it: with its colours and its mark, square, its
 * quiet zone around it. The end of the name says what it is: a picture (`.png`), or an `.svg` for print.
 */
export async function saveQrCode(code: Element | null, file = 'qr-code.png') {
  const sheet = code?.matches('[data-glass-qr]') ? code : code?.querySelector('[data-glass-qr]')
  const paths = Array.from(sheet?.querySelectorAll<SVGPathElement>(':scope > svg > path') ?? [])
  const svg = paths[0]?.ownerSVGElement
  if (!sheet || !svg) throw new Error('There is no QR code in this element.')
  const wide = svg.viewBox.baseVal.width
  const d = paths.map((path) => path.getAttribute('d')).join('')
  const ground = hexOf(getComputedStyle(sheet).backgroundColor)
  const ink = hexOf(getComputedStyle(paths[0]).fill)

  // Where the mark is, in squares of the code.
  const mark = sheet.querySelector('[data-glass-qr-mark]')
  const box = mark?.getBoundingClientRect()
  const around = sheet.getBoundingClientRect()
  const unit = around.width / wide
  const seen = mark && box?.width ? { picture: await pictureOf(mark, box), at: [(box.left - around.left) / unit, (box.top - around.top) / unit, box.width / unit, box.height / unit] as const } : null

  let blob: Blob | null
  if (/\.svg$/i.test(file)) {
    const [x, y, w, h] = seen?.at ?? []
    const image = seen ? `<image x="${x}" y="${y}" width="${w}" height="${h}" href="${seen.picture.toDataURL('image/png')}"/>` : ''
    blob = new Blob([`<svg xmlns="http://www.w3.org/2000/svg" width="${PICTURE}" height="${PICTURE}" viewBox="0 0 ${wide} ${wide}"><path fill="${ground}" d="M0 0h${wide}v${wide}H0z"/><path fill="${ink}" d="${d}"/>${image}</svg>`], { type: 'image/svg+xml' })
  } else {
    const scale = Math.ceil(PICTURE / wide)
    const { canvas, ctx } = canvasOf(wide * scale, wide * scale)
    ctx.scale(scale, scale)
    ctx.fillStyle = ground
    ctx.fillRect(0, 0, wide, wide)
    ctx.fillStyle = ink
    ctx.fill(new Path2D(d))
    if (seen) ctx.drawImage(seen.picture, ...seen.at)
    blob = await new Promise<Blob | null>((done) => canvas.toBlob(done))
  }
  if (!blob) throw new Error('The browser did not make the picture.')
  const link = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: file })
  link.click()
  // (Safari takes its time to begin.)
  setTimeout(() => URL.revokeObjectURL(link.href), 60_000)
}

export default GlassQrCode
