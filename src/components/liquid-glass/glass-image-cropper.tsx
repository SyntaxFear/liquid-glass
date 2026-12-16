'use client'

// GlassImageCropper — a picture moved and zoomed under a frame of clear glass. What lies outside the
// frame goes dark and frosts over; what lies in it is what you get.
//
//   const cropper = useRef<GlassImageCropperHandle>(null)
//   <GlassImageCropper ref={cropper} src={file} aspect={1} shape="round" />
//   const blob = await cropper.current?.getCropped({ type: 'image/webp', width: 512 })
//
// Drag the picture, zoom it with two fingers, the wheel or the slider, turn and mirror it with the two
// buttons. (The wheel zooms once the cropper has the focus, or with Ctrl or Cmd; until then the page
// scrolls on under the pointer. In a dialog it always zooms.) Pulled past its edge it gives like a rubber band and comes back when it is let go, so the
// frame is never left empty. A grid of thirds is there while something moves. `aspect` is the frame's
// (`1`, `4 / 3`, `16 / 9`); `free` gives it edges to pull, and the frame then fills the stage again.
// From the keyboard: the arrow keys move the picture (Shift: ten times as far), + and − zoom, R turns.
//
// `src` is a File as a GlassFileUpload hands it over, or an address. A picture from another site must be
// allowed to be read (CORS), or no browser lets it be cut.
// UI SDK's Image Cropper owns the state (the crop, in the picture's own pixels), the keys and the ARIA;
// the motion is the kit's, and so is the frame: a lens of the engine's that bends the picture in its rim
// alone. Needs @ui-sdk/core and @ui-sdk/react. Under reduced motion everything is in its new place at
// once. Without WebGL2 the frame is a plain pale rim. COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { cropImage } from '@ui-sdk/react/image'
import { ImageCropper, ImageCropperImage, ImageCropperSelection, ImageCropperViewport, createImageCropperController, type ImageCrop, type ImageCropperOptions } from '@ui-sdk/react/image-cropper'
import { TooltipTrigger } from '@ui-sdk/react/tooltip'
import { useImperativeHandle, useLayoutEffect, useRef, useState, type ComponentProps, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent, type Ref, type RefObject } from 'react'

import { RangeSlider } from './controls/RangeSlider'
import { PULL, SPRINGS, clamp, getGlassEngine, rgbCss, rubberBand, stepSpring, surfaceColorOf, type GlassView, type Rgb, type Spring } from './engine'
import { GlassButtonGroup, GlassButtonGroupItem } from './glass-button-group'
import { GlassEmptyState } from './glass-empty-state'
import { useFileUrl } from './glass-file'
import { GlassStyles } from './glass-layer'
import { Glyph, upTo } from './glass-parts'
import { GlassSpinner } from './glass-spinner'
import { GlassTooltip, GlassTooltipContent, createTooltipController } from './glass-tooltip'

export { createImageCropperController } from '@ui-sdk/react/image-cropper'

export type GlassImageCrop = Required<ImageCrop>
type Edge = 'top' | 'right' | 'bottom' | 'left'

export type GlassImageCropperHandle = {
  /** What is in the frame, as a file of its own: `type` (`image/png` by default, `image/jpeg`, `image/webp`), `quality` (0 to 1, for the last two) and `width` in px (by default as many as the picture has there). A round one is clear at its corners; a JPEG has none that are clear and keeps the square. Rejects while there is no picture. */
  getCropped: (options?: { type?: string; quality?: number; width?: number }) => Promise<File>
}

export type GlassImageCropperProps = {
  /** The picture: a File or a Blob, or its address. */
  src?: string | Blob
  /** What it shows, for a screen reader. Default none. */
  alt?: string
  /** The frame's width over its height (`1`, `4 / 3`, `16 / 9`), or `free`: then its edges can be pulled. A round one is always 1. Default `free`. */
  aspect?: number | 'free'
  /** `rect`, or `round` for an avatar. Default `rect`. */
  shape?: 'rect' | 'round'
  /** The crop, in the picture's own pixels, when it is yours to keep: `x`, `y`, `width`, `height`, `rotation`, `flipX`, `flipY`. */
  crop?: ImageCrop
  /** The crop at first. Default: as much of the picture as the frame can hold, from its middle. */
  defaultCrop?: ImageCrop
  /** Runs with the crop on every step it changes by, and once the picture is there. */
  onCropChange?: ImageCropperOptions['onCropChange']
  /** How far it zooms in: 1 is the most of the picture that the frame can hold. Default 4. */
  maxZoom?: number
  /** The fewest pixels of the picture that may fill the frame's width, so a small one is not blown up. Default 1. */
  minWidth?: number
  /** Turns, mirrors, zooms and moves it from elsewhere. Make one with `createImageCropperController()`. */
  controller?: ImageCropperOptions['controller']
  /** The slider and the two buttons at the foot of the stage. Default true. */
  controls?: boolean
  /** Nothing can be changed. Default false. */
  disabled?: boolean
  /** What a screen reader says for the frame. Write it in the page's language. Default `Crop`. */
  cropLabel?: string
  /** What it says of where the frame is. Default `600 by 600 pixels, at 120, 40`. */
  positionLabel?: (crop: GlassImageCrop) => string
  /** The same for an edge of a free frame. Default `Top edge`, `Right edge`, `Bottom edge`, `Left edge`. */
  edgeLabel?: (edge: Edge) => string
  /** The slider's name. Default `Zoom`. */
  zoomLabel?: string
  /** The button that turns the picture a quarter to the right. Default `Rotate`. */
  rotateLabel?: string
  /** The button that mirrors it. Default `Flip`. */
  flipLabel?: string
  /** While the picture is on its way. Default `Loading`. */
  loadingLabel?: string
  /** In place of a picture that cannot be shown. Default `This picture cannot be shown`. */
  errorLabel?: string
  /** On the whole of it: its width (24rem by default). */
  className?: string
  /** On the stage: its height (`aspect-square` by default, less in a low window: a title and a row of buttons, as in a GlassDialog, keep their room) and its corners (`rounded-*`). */
  stageClassName?: string
  ref?: Ref<GlassImageCropperHandle>
} & Omit<ComponentProps<typeof ImageCropper>, keyof ImageCropperOptions | 'children' | 'className' | 'ref' | 'render'>

// ── Where things are ────────────────────────────────────────────────────────

type Size = { width: number; height: number }

/** The frame's rim, and the corners inside it (px): the picture that comes out has square ones. */
const RIM = 10
const CORNER = 2
/** Room round the rim in its canvas (px). */
const ROOM = 4
/** The smallest a free frame can be pulled to (px). */
const LEAST = 48
/** Going to a new place (a turn, a new frame), following a control, and coming back from past an edge. */
const MOVE = { land: SPRINGS.slide, follow: SPRINGS.drag, back: { omega: SPRINGS.slide.omega, zeta: 1 } }
/** How far it gives past its edges, as a share of the frame, and past its zooms, as a power of e. */
const GIVE = { move: 0.5, zoom: 0.35 }
/** The rim's glass: how fine its light is, how far it bends the picture in at its edge (px) and parts the colours, its line of light, its softness at the edge and a breath of white. */
const GLASS = { unit: 0.5, bend: 9, split: 0.18, shine: 1, blur: 0.6, frost: 0.12 }
/** The picture that the rim bends is no longer than this (px). */
const COPY = 1200
/** The glass on the stage pictures it again this often while it moves (ms). */
const TELL = 120
/** How long the grid stays once all is still (ms). */
const GRID = 350

/** A stage nobody gave a height is square, and less tall in a low window: a GlassDialog's title, its row of buttons and the edges round them (11.75rem) are then in sight too. Under 12rem there is nothing left to crop in. */
const FITS = 'max-h-[max(12rem,calc(100dvh-11.75rem))]'

/** The rubber band the other way round: how far a pull went that shows as this much. */
const slack = (shown: number, limit: number) => {
  const share = Math.min(0.98, Math.abs(shown) / limit)
  return (Math.sign(shown) * limit * (1 / (1 - share) - 1)) / PULL.resistance
}
/** The picture as it lies: a quarter turn changes its sides over. */
const lying = (natural: Size, rotation: number): Size => (rotation % 180 ? { width: natural.height, height: natural.width } : natural)
/** The widest crop there is at a ratio: zoom 1. */
const widest = (all: Size, ratio: number) => Math.min(all.width, all.height * ratio)

/**
 * What is seen: the frame (`w`, `h`, and `fx`, `fy` from the middle of the stage), the picture's middle
 * from the frame's (`x`, `y`) and its natural width as shown (`size`), all in px. `spin`, `gx` and `gy`
 * are what is left of a turn (degrees) and of a flip, about the middle of the frame.
 */
type Place = Record<'w' | 'h' | 'fx' | 'fy' | 'x' | 'y' | 'size' | 'spin' | 'gx' | 'gy', number>
const REST: Place = { w: 0, h: 0, fx: 0, fy: 0, x: 0, y: 0, size: 0, spin: 0, gx: 1, gy: 1 }
const KEYS = Object.keys(REST) as (keyof Place)[]

/** A box with round corners, as a path. */
const boxPath = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}z`

type Parts = {
  stage: HTMLElement
  /** The picture twice, placed alike: dark and out of focus on the whole stage, and as it is in the frame. */
  around: HTMLElement
  inside: HTMLElement
  frame: HTMLElement
  canvas: HTMLCanvasElement
  /** The glass that lies on the stage and pictures what is under it. */
  tools: () => Element | null | undefined
}
type Rules = { aspect?: number; round: boolean; maxZoom: number; minWidth: number }

/**
 * The stage: it shows a crop, and moves to the next one. The crop itself is not kept here: a drag asks
 * for one (`ask`), and what is shown at the end is what was made of it (`show`).
 */
function createStage({ stage, around, inside, frame, canvas, tools }: Parts, rules: () => Rules, ask: (crop: GlassImageCrop, event: Event) => void) {
  const seen = Object.fromEntries(KEYS.map((key) => [key, { x: REST[key], v: 0 }])) as Record<keyof Place, Spring>
  const at = (key: keyof Place) => seen[key].x
  let natural: Size = { width: 0, height: 0 }
  let crop: GlassImageCrop | null = null
  let goal = REST
  let pace: { omega: number; zeta: number } = MOVE.land
  let release: (() => void) | null = null
  let still = 0
  /** The room the frame has: the stage inside its padding. */
  let room = { x: 0, y: 0, w: 0, h: 0 }

  const all = () => lying(natural, crop?.rotation ?? 0)
  const scale = () => at('size') / natural.width
  /** The frame's middle on the stage. */
  const middle = () => ({ x: room.x + room.w / 2 + at('fx'), y: room.y + room.h / 2 + at('fy') })
  const cornerOf = (w: number) => (rules().round ? w / 2 : CORNER)

  /** Where a crop belongs: the frame as large as there is room for, with that part of the picture in it. */
  const placeOf = (next: GlassImageCrop): Place => {
    const { width, height } = lying(natural, next.rotation)
    const ratio = rules().aspect ?? next.width / next.height
    const w = Math.min(room.w, room.h * ratio)
    const s = w / next.width
    return { ...REST, w, h: w / ratio, x: (width / 2 - next.x - next.width / 2) * s, y: (height / 2 - next.y - next.height / 2) * s, size: natural.width * s }
  }

  // ── The glass ──
  /** A small copy of the picture for the rim to bend: the whole of a photograph on every frame would be too much. */
  const copy = document.createElement('canvas')
  let ground: Rgb = [0, 0, 0]
  const pad = RIM + ROOM
  const engine = getGlassEngine()
  const ctx = canvas.getContext('2d')
  const view: GlassView | null = engine && ctx && {
    canvas,
    ctx,
    dirty: true,
    visible: false,
    step: () => false,
    lens: (refresh) => {
      if (refresh) {
        const [r, g, b] = engine.resolveColor(surfaceColorOf(stage))
        ground = [r, g, b]
      }
      const w = at('w')
      const h = at('h')
      if (w < 2 || h < 2) return null
      const box = frame.getBoundingClientRect()
      return {
        left: -pad,
        top: -pad,
        width: w + 2 * pad,
        height: h + 2 * pad,
        unit: GLASS.unit,
        cx: pad + w / 2,
        cy: pad + h / 2,
        hx: w / 2 + RIM,
        hy: h / 2 + RIM,
        radius: cornerOf(w) + RIM,
        bodyX: 0,
        bevel: RIM / GLASS.unit,
        shadow: 0,
        shadowSoftness: 0,
        shadowOffset: 0,
        strength: 1,
        color: [1, 1, 1],
        surface: ground,
        edgeClear: 0,
        cursorLight: true,
        refraction: {
          paint: (back) => {
            back.fillStyle = rgbCss(ground)
            back.fillRect(0, 0, w + 2 * pad, h + 2 * pad)
            if (!crop || !copy.width) return
            back.translate(pad + w / 2, pad + h / 2)
            back.rotate((at('spin') * Math.PI) / 180)
            back.scale(at('gx'), at('gy'))
            back.translate(at('x'), at('y'))
            back.scale(crop.flipX ? -1 : 1, crop.flipY ? -1 : 1)
            back.rotate((crop.rotation * Math.PI) / 180)
            const s = scale()
            back.drawImage(copy, (-natural.width * s) / 2, (-natural.height * s) / 2, natural.width * s, natural.height * s)
          },
          refract: 0,
          magnify: 0,
          dispersion: 0,
          blurCenter: 0,
          blurEdge: GLASS.blur,
          frost: GLASS.frost,
          bezel: { depth: RIM, bend: GLASS.bend, split: GLASS.split, shine: GLASS.shine },
        },
        screenX: box.left + box.width / 2,
        screenY: box.top + box.height / 2,
      }
    },
    drawn: () => void (frame.dataset.glassReady = ''),
    lost: () => void delete frame.dataset.glassReady,
  }
  const inSight = new IntersectionObserver((entries) => {
    const entry = entries[entries.length - 1]
    if (!view) return
    view.visible = entry.isIntersecting
    engine?.wake()
  })
  inSight.observe(frame)
  if (view) engine?.add(view)

  // ── What is written ──
  /** How large the picture's element is, for one of its own px. (As the stage, and scaled from there: a photograph would be a layer of its full size.) */
  let base = 1
  let told = 0
  const tellTools = () => {
    told = performance.now()
    tools()?.dispatchEvent(new Event('glass-measure'))
  }
  const write = (transition = 'none') => {
    if (!crop) return
    const w = at('w')
    const h = at('h')
    const { x, y } = middle()
    const f = (value: number) => value.toFixed(3)
    const pose = `rotate(${f(at('spin'))}deg) scale(${f(at('gx'))}, ${f(at('gy'))}) translate(${f(at('x'))}px, ${f(at('y'))}px) scale(${crop.flipX ? -1 : 1}, ${crop.flipY ? -1 : 1}) rotate(${crop.rotation}deg) scale(${(scale() / base).toFixed(5)}) translate(-50%, -50%)`
    around.style.transform = `translate(${f(x)}px, ${f(y)}px) ${pose}`
    inside.style.transform = `translate(${f(w / 2)}px, ${f(h / 2)}px) ${pose}`
    frame.style.width = `${f(w)}px`
    frame.style.height = `${f(h)}px`
    frame.style.transform = `translate(${f(x - w / 2)}px, ${f(y - h / 2)}px)`
    // (The glass is the rim alone: what is in the frame is the picture itself.)
    canvas.style.clipPath = `path(evenodd, "M0 0h${w + 2 * pad}v${h + 2 * pad}h${-w - 2 * pad}z${boxPath(pad, pad, w, h, cornerOf(w))}")`
    for (const el of [around, inside, frame]) el.style.transition = transition
    if (performance.now() - told > TELL) tellTools()
    if (view) view.repaint = true
    engine?.wake()
  }

  /** The grid is there while something is seen to move, and a moment more. */
  let calm = true
  const stir = () => {
    calm = false
    clearTimeout(still)
    frame.dataset.moving = ''
  }
  const settle = () => {
    if (calm) return
    calm = true
    still = window.setTimeout(() => {
      delete frame.dataset.moving
      tellTools()
    }, GRID)
  }
  const land = () => {
    for (const key of KEYS) seen[key] = { x: goal[key], v: 0 }
  }
  const step = (dt: number) => {
    let moving = false
    for (const key of KEYS) if (stepSpring(seen[key], goal[key], pace, Math.min(dt, 1 / 30))) moving = true
    write()
    // (The last hundredths of a spring's way take as long as the rest of it.)
    if (KEYS.every((key) => Math.abs(at(key) - goal[key]) < (key === 'gx' || key === 'gy' ? 0.01 : 0.5))) settle()
    if (!moving) release = null
    return moving
  }
  const jump = () => {
    land()
    release = null
    write()
    settle()
    return false
  }
  const stop = () => {
    release?.()
    release = null
  }
  const go = (next: Place, how: typeof pace) => {
    goal = next
    pace = how
    if (KEYS.every((key) => at(key) === goal[key] && !seen[key].v)) return write()
    stir()
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    // (At once is on the engine's frame too, or the rim would be a frame behind its frame.)
    if (engine) return void (release ??= engine.drive(reduced ? jump : step))
    // Without the engine CSS takes it there, from where it is seen now.
    write()
    void frame.offsetWidth
    land()
    write(reduced ? 'none' : ['transform', 'width', 'height'].map((what) => `${what} .25s cubic-bezier(0.2,0.8,0.2,1)`).join())
    settle()
  }

  // ── What is shown ──
  const measure = () => {
    const { paddingLeft, paddingRight, paddingTop, paddingBottom } = getComputedStyle(stage)
    const [x, y] = [parseFloat(paddingLeft), parseFloat(paddingTop)]
    const next = { x, y, w: stage.clientWidth - x - parseFloat(paddingRight), h: stage.clientHeight - y - parseFloat(paddingBottom) }
    if (!(next.w > 0 && next.h > 0)) return
    room = next
    if (!natural.width) return
    base = Math.min(1, Math.max(stage.clientWidth, stage.clientHeight) / Math.max(natural.width, natural.height))
    for (const el of [around, inside]) {
      el.style.width = `${natural.width * base}px`
      el.style.height = `${natural.height * base}px`
    }
    if (!crop) return
    stop()
    goal = placeOf(crop)
    land()
    write()
  }
  const size = new ResizeObserver(measure)
  size.observe(stage)

  /** A picture that has come, and that has no crop yet. */
  const load = (image: HTMLImageElement) => {
    natural = { width: image.naturalWidth, height: image.naturalHeight }
    crop = null
    const k = Math.min(1, COPY / Math.max(natural.width, natural.height))
    copy.width = Math.max(1, Math.round(natural.width * k))
    copy.height = Math.max(1, Math.round(natural.height * k))
    copy.getContext('2d')?.drawImage(image, 0, 0, copy.width, copy.height)
    measure()
  }

  /** The pose it is in, told from the next crop's: a quarter turn less of `spin`, and a flip that is still to come. */
  const turnTo = (next: GlassImageCrop) => {
    if (!crop) return false
    const quarters = ((next.rotation - crop.rotation + 360) % 360) / 90
    const way = quarters === 3 ? -1 : 1
    let { flipX, flipY } = crop
    for (let i = 0; i < (way < 0 ? 1 : quarters); i++) {
      seen.spin.x -= 90 * way
      ;[seen.x, seen.y] = [
        { x: -way * seen.y.x, v: -way * seen.y.v },
        { x: way * seen.x.x, v: way * seen.x.v },
      ]
      ;[seen.gx, seen.gy] = [seen.gy, seen.gx]
      ;[flipX, flipY] = [flipY, flipX]
    }
    const mirror = (key: 'gx' | 'gy' | 'x' | 'y') => (seen[key] = { x: -seen[key].x, v: -seen[key].v })
    if (next.flipX !== flipX) [mirror('gx'), mirror('x')]
    if (next.flipY !== flipY) [mirror('gy'), mirror('y')]
    return quarters > 0 || next.flipX !== flipX || next.flipY !== flipY
  }

  const show = (next: GlassImageCrop) => {
    if (!natural.width) return
    if (fingers.size && crop) {
      // Under a finger it is where the finger has it. (Turned by a key meanwhile, it is let go.)
      if (next.rotation === crop.rotation && next.flipX === crop.flipX && next.flipY === crop.flipY) return void (crop = next)
      letGo()
    }
    const first = !crop
    const turned = turnTo(next)
    crop = next
    const to = placeOf(next)
    if (first) {
      goal = to
      land()
      return write()
    }
    const framed = Math.abs(to.w - goal.w) > 1 || Math.abs(to.h - goal.h) > 1
    go(to, turned || framed ? MOVE.land : MOVE.follow)
  }

  // ── A drag ──
  type Point = { x: number; y: number }
  const fingers = new Map<number, Point>()
  /** The sides of the frame that are pulled, in place of the picture. */
  let sides: Sides | null = null
  /** Where everything was as the fingers came down, or as one of them came or went. */
  let from: (Pick<Place, 'x' | 'y' | 'w' | 'h' | 'fx' | 'fy'> & { crop: GlassImageCrop; s: number; mid: Point; apart: number }) | null = null
  /** The crop that Escape goes back to. */
  let before: GlassImageCrop | null = null

  const gather = () => {
    const box = stage.getBoundingClientRect()
    const points = [...fingers.values()]
    const mid = { x: 0, y: 0 }
    for (const { x, y } of points) {
      mid.x += (x - box.left) / points.length
      mid.y += (y - box.top) / points.length
    }
    return { mid, apart: points.length > 1 ? Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y) : 0 }
  }
  /** How far a picture may be from the middle of the frame. */
  const reach = (length: number, side: number) => Math.max(0, (length - side) / 2)
  const zooms = (w: number, h: number) => {
    const first = w / widest(all(), w / h)
    return [first, Math.max(first, w / least())] as const
  }
  const grab = () => {
    if (!crop) return
    const { width, height } = all()
    const [w, h, shown] = [at('w'), at('h'), scale()]
    // Caught past an edge, it is as far past it as it took to get there: it goes on from where it is seen.
    const past = (value: number, held: number, limit: number) => held + slack(value - held, limit)
    const kept = clamp(shown, ...zooms(w, h))
    const [mx, my] = [reach(width * shown, w), reach(height * shown, h)]
    from = { crop, w, h, fx: at('fx'), fy: at('fy'), s: kept * Math.exp(slack(Math.log(shown / kept), GIVE.zoom)), x: past(at('x'), clamp(at('x'), -mx, mx), w * GIVE.move), y: past(at('y'), clamp(at('y'), -my, my), h * GIVE.move), ...gather() }
  }
  const put = (place: Partial<Place>) => {
    for (const key of KEYS) if (place[key] !== undefined) seen[key] = { x: place[key], v: 0 }
    write()
  }
  /** The least of the picture that a frame may hold, in its own px. */
  const least = () => Math.max(1, rules().minWidth, widest(lying(natural, crop?.rotation ?? 0), rules().aspect ?? Infinity) / rules().maxZoom)
  /** What is in a frame, in whole px of the picture. */
  const cropAt = ({ x, y, w, h }: Pick<Place, 'x' | 'y' | 'w' | 'h'>, s: number): GlassImageCrop => {
    const { width, height } = all()
    const across = Math.min(width, Math.max(1, Math.round(w / s)))
    const down = Math.min(height, Math.max(1, Math.round(h / s)))
    return { ...crop!, width: across, height: down, x: clamp(Math.round(width / 2 - x / s - across / 2), 0, width - across), y: clamp(Math.round(height / 2 - y / s - down / 2), 0, height - down) }
  }

  const movePicture = (event: Event, { crop: was, x, y, w, h, s: k, mid, apart }: NonNullable<typeof from>) => {
    const now = gather()
    const { width, height } = all()
    const want = apart && now.apart ? k * (now.apart / apart) : k
    const s = clamp(want, ...zooms(w, h))
    // Past its first or its last zoom it gives a little. The point under the fingers stays under them.
    const shown = s * Math.exp(rubberBand(Math.log(want / s), GIVE.zoom, PULL.resistance))
    const { x: cx, y: cy } = middle()
    const under = (to: number) => ({ x: now.mid.x - cx - ((mid.x - cx - x) / k) * to, y: now.mid.y - cy - ((mid.y - cy - y) / k) * to })
    const within = (value: number, length: number, side: number) => clamp(value, -reach(length, side), reach(length, side))
    const free = under(shown)
    const held = { x: within(free.x, width * shown, w), y: within(free.y, height * shown, h) }
    put({ x: held.x + rubberBand(free.x - held.x, w * GIVE.move, PULL.resistance), y: held.y + rubberBand(free.y - held.y, h * GIVE.move, PULL.resistance), size: natural.width * shown })
    const next = cropAt({ ...under(s), w, h }, s)
    // (Only moved, it keeps its size to the pixel.)
    if (want === k) {
      next.x = Math.min(Math.round(width / 2 - under(s).x / s - was.width / 2), width - was.width)
      next.y = Math.min(Math.round(height / 2 - under(s).y / s - was.height / 2), height - was.height)
      Object.assign(next, { width: was.width, height: was.height, x: Math.max(0, next.x), y: Math.max(0, next.y) })
    }
    ask(next, event)
  }

  /** The picture holds still, and the sides stop where it ends. */
  const pullFrame = (event: Event, { x, y, w, h, fx, fy, s, mid }: NonNullable<typeof from>, { across, down }: Sides) => {
    const now = gather().mid
    const { width, height } = all()
    const min = Math.max(LEAST, least() * s)
    const pull = (side: number, by: number, length: number, middle: number, picture: number, whole: number, limit: number) => {
      let [a, b] = [middle - length / 2, middle + length / 2]
      const [low, high] = [Math.max(picture - whole / 2, -limit / 2), Math.min(picture + whole / 2, limit / 2)]
      if (side < 0) a = Math.max(Math.min(a + by, b - min), Math.min(low, a))
      if (side > 0) b = Math.min(Math.max(b + by, a + min), Math.max(high, b))
      return { length: b - a, middle: (a + b) / 2 }
    }
    const wide = pull(across, now.x - mid.x, w, fx, fx + x, width * s, room.w)
    const tall = pull(down, now.y - mid.y, h, fy, fy + y, height * s, room.h)
    const place = { w: wide.length, h: tall.length, fx: wide.middle, fy: tall.middle, x: fx + x - wide.middle, y: fy + y - tall.middle }
    put(place)
    ask(cropAt(place, s), event)
  }

  const letGo = () => {
    fingers.clear()
    from = before = sides = null
    document.removeEventListener('keydown', escape, true)
  }
  const finish = () => {
    const how = sides ? MOVE.land : MOVE.back
    letGo()
    if (crop) go(placeOf(crop), how)
    if (!release) settle()
  }
  /** The fingers come down on the picture, or on a side of the frame. */
  const down = (event: PointerEvent, pulled: Sides | null = null) => {
    if (!crop || (event.pointerType === 'mouse' && event.button !== 0) || (fingers.size && (sides || pulled))) return
    if (!fingers.size) {
      before = crop
      sides = pulled
      document.addEventListener('keydown', escape, true)
    }
    // A turn, or a frame on its way, is over at once; a picture on its way back is caught where it is.
    stop()
    if (pace === MOVE.land) land()
    try {
      stage.setPointerCapture(event.pointerId)
    } catch {
      // (The pointer has left already.)
    }
    fingers.set(event.pointerId, { x: event.clientX, y: event.clientY })
    // (Held by hand it shows no ring: the next key brings it.)
    frame.dataset.hand = ''
    stir()
    write()
    grab()
  }
  const move = (event: PointerEvent) => {
    if (!from || !fingers.has(event.pointerId)) return
    fingers.set(event.pointerId, { x: event.clientX, y: event.clientY })
    if (sides) pullFrame(event, from, sides)
    else movePicture(event, from)
  }
  const up = (event: PointerEvent) => {
    if (!fingers.delete(event.pointerId)) return
    if (fingers.size) return grab()
    if (event.type === 'pointercancel' && before) ask(before, event)
    finish()
  }
  const escape = (event: KeyboardEvent) => {
    if (event.key !== 'Escape' || !before) return
    // (Not the dialog around it.)
    event.preventDefault()
    event.stopPropagation()
    ask(before, event)
    finish()
  }
  const byKey = () => void delete frame.dataset.hand
  // Safari on a Mac tells of a trackpad's pinch in events of its own (and would zoom the page): here it is the wheel, as in other browsers. (On a phone they come with the fingers, which are heard already.)
  let pinched = 1
  const pinch = (event: Event) => {
    event.preventDefault()
    const { scale, clientX, clientY } = event as UIEvent & { scale: number; clientX: number; clientY: number }
    if (event.type === 'gesturechange' && !fingers.size) stage.dispatchEvent(new WheelEvent('wheel', { deltaY: -100 * Math.log(scale / pinched), ctrlKey: true, clientX, clientY, bubbles: true, cancelable: true }))
    pinched = scale
  }
  for (const type of ['gesturestart', 'gesturechange', 'gestureend']) stage.addEventListener(type, pinch)
  // The wheel belongs to the page until somebody works here: UI SDK, which would take every turn of it, does not hear of it.
  // (With Ctrl it is a trackpad's pinch, and over a dialog there is no page to scroll.)
  const wheel = (event: WheelEvent) => {
    const zooms = event.ctrlKey || event.metaKey || stage.closest('[data-glass-stage]:focus-within, dialog, [role=dialog], [role=alertdialog]')
    if (!zooms) event.stopPropagation()
  }
  stage.addEventListener('wheel', wheel, { capture: true, passive: true })
  stage.addEventListener('keydown', byKey)
  stage.addEventListener('pointermove', move)
  stage.addEventListener('pointerup', up)
  stage.addEventListener('pointercancel', up)

  return {
    load,
    show,
    down,
    /** Turned off while it is held: it goes back to where it belongs. */
    drop: () => {
      if (fingers.size) finish()
    },
    /** One side of a free frame, by keys: `by` px on the stage. */
    nudge: ({ across, down }: Sides, by: number, event: Event) => {
      if (!crop) return
      const { width, height } = all()
      const step = Math.sign(by) * Math.max(1, Math.round(Math.abs(by) / scale()))
      const min = Math.ceil(least())
      const pull = (side: number, from: number, length: number, whole: number) => {
        if (side < 0) {
          const start = clamp(from + step, 0, Math.max(0, from + length - min))
          return [start, from + length - start]
        }
        return [from, side > 0 ? clamp(length + step, Math.min(min, length), whole - from) : length]
      }
      const [x, w] = pull(across, crop.x, crop.width, width)
      const [y, h] = pull(down, crop.y, crop.height, height)
      ask({ ...crop, x, y, width: w, height: h }, event)
    },
    /** No picture: a new one is on its way. (A finger that is still down held the old one.) */
    clear: () => {
      letGo()
      stop()
      crop = null
      natural = { width: 0, height: 0 }
    },
    destroy: () => {
      stop()
      clearTimeout(still)
      size.disconnect()
      inSight.disconnect()
      document.removeEventListener('keydown', escape, true)
      for (const type of ['gesturestart', 'gesturechange', 'gestureend']) stage.removeEventListener(type, pinch)
      stage.removeEventListener('wheel', wheel, true)
      stage.removeEventListener('keydown', byKey)
      stage.removeEventListener('pointermove', move)
      stage.removeEventListener('pointerup', up)
      stage.removeEventListener('pointercancel', up)
      if (view) engine?.remove(view)
      delete frame.dataset.glassReady
    },
  }
}

/** Which side of a free frame: -1 the left one or the top, 1 the right one or the foot, 0 neither. */
type Sides = { across: -1 | 0 | 1; down: -1 | 0 | 1 }
const EDGES: { edge?: Edge; sides: Sides; place: string; mark: string }[] = [
  { edge: 'top', sides: { across: 0, down: -1 }, place: 'inset-x-4 -top-5 h-8 cursor-ns-resize', mark: 'h-1 w-6' },
  { edge: 'right', sides: { across: 1, down: 0 }, place: 'inset-y-4 -right-5 w-8 cursor-ew-resize', mark: 'h-6 w-1' },
  { edge: 'bottom', sides: { across: 0, down: 1 }, place: 'inset-x-4 -bottom-5 h-8 cursor-ns-resize', mark: 'h-1 w-6' },
  { edge: 'left', sides: { across: -1, down: 0 }, place: 'inset-y-4 -left-5 w-8 cursor-ew-resize', mark: 'h-6 w-1' },
  { sides: { across: -1, down: -1 }, place: '-top-5 -left-5 size-9 cursor-nwse-resize', mark: '' },
  { sides: { across: 1, down: -1 }, place: '-top-5 -right-5 size-9 cursor-nesw-resize', mark: '' },
  { sides: { across: 1, down: 1 }, place: '-right-5 -bottom-5 size-9 cursor-nwse-resize', mark: '' },
  { sides: { across: -1, down: 1 }, place: '-bottom-5 -left-5 size-9 cursor-nesw-resize', mark: '' },
]
const EDGE_NAME: Record<Edge, string> = { top: 'Top edge', right: 'Right edge', bottom: 'Bottom edge', left: 'Left edge' }
/** How far a key moves an edge (px); with Shift ten times that. */
const KEY_STEP: Record<string, [axis: keyof Sides, by: number]> = { ArrowLeft: ['across', -1], ArrowRight: ['across', 1], ArrowUp: ['down', -1], ArrowDown: ['down', 1] }

/** The kit has no such mark: a picture and its mirror image. */
const Flip = () => (
  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3.5v17M8.5 7.5 3.5 17h5zM15.5 7.5l5 9.5h-5z" />
  </svg>
)

/** A button that turns or flips, with its name in the tooltip the two share. */
function Turn({ label, tips, ...rest }: { label: string; tips: ReturnType<typeof createTooltipController> } & Pick<ComponentProps<'button'>, 'children' | 'onClick'>) {
  // (The tooltip shows the name the button already has: a screen reader is not told it twice.)
  return <TooltipTrigger controller={tips} payload={label} aria-label={label} {...rest} render={({ 'aria-describedby': _, ...props }: ComponentProps<'button'>) => <GlassButtonGroupItem {...props} className="px-0" />} />
}

function Tip({ controller }: { controller: ReturnType<typeof createTooltipController> }) {
  const [words, setWords] = useState<unknown>()
  return (
    <GlassTooltip controller={controller} type="description" onPayloadChange={setWords}>
      <GlassTooltipContent>{words as string}</GlassTooltipContent>
    </GlassTooltip>
  )
}

type InsideProps = Required<Pick<GlassImageCropperProps, 'alt' | 'maxZoom' | 'minWidth' | 'controls' | 'disabled' | 'cropLabel' | 'edgeLabel' | 'zoomLabel' | 'rotateLabel' | 'flipLabel' | 'loadingLabel' | 'errorLabel' | 'stageClassName'>> &
  Pick<GlassImageCropperProps, 'positionLabel'> & {
    ratio?: number
    round: boolean
    control: NonNullable<GlassImageCropperProps['controller']>
    url?: string
    crop: GlassImageCrop | null
    zoom: number
    loading: boolean
    error: boolean
  }

function Inside({ alt, maxZoom, minWidth, controls, disabled, cropLabel, positionLabel, edgeLabel, zoomLabel, rotateLabel, flipLabel, loadingLabel, errorLabel, stageClassName, ratio, round, url, control, crop, zoom, loading, error }: InsideProps) {
  const stage = useRef<HTMLDivElement>(null)
  const around = useRef<HTMLDivElement>(null)
  const inside = useRef<HTMLDivElement>(null)
  const image = useRef<HTMLImageElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const tools = useRef<HTMLDivElement>(null)
  const selection = useRef<HTMLDivElement>(null)
  const view = useRef<ReturnType<typeof createStage>>(null)
  const latest = useRef({ rules: { aspect: ratio, round, maxZoom, minWidth }, control })
  latest.current = { rules: { aspect: ratio, round, maxZoom, minWidth }, control }
  const free = ratio === undefined
  const [tips] = useState(createTooltipController)
  const [natural, setNatural] = useState<Size>({ width: 0, height: 0 })
  const there = !!crop && !loading && !error

  useLayoutEffect(() => {
    if (!stage.current || !around.current || !inside.current || !frame.current || !canvas.current) return
    const parts = { stage: stage.current, around: around.current, inside: inside.current, frame: frame.current, canvas: canvas.current, tools: () => tools.current?.querySelector('[data-glass-host]') }
    const made = createStage(
      parts,
      () => latest.current.rules,
      (next, event) => void latest.current.control.setCrop(next, { reason: 'drag', event }),
    )
    view.current = made
    return () => {
      made.destroy()
      view.current = null
    }
  }, [])
  useLayoutEffect(() => {
    if (!there || !image.current) return
    view.current?.load(image.current)
    setNatural({ width: image.current.naturalWidth, height: image.current.naturalHeight })
    return () => view.current?.clear()
  }, [there])
  useLayoutEffect(() => {
    if (there && crop) view.current?.show(crop)
  }, [there, crop, ratio, round])

  useLayoutEffect(() => {
    if (disabled) view.current?.drop()
  }, [disabled])

  const most = crop ? Math.max(1, Math.min(maxZoom, (crop.width * zoom) / minWidth)) : maxZoom
  const text = crop && (positionLabel?.(crop) ?? `${crop.width} by ${crop.height} pixels, at ${crop.x}, ${crop.y}`)
  const has = (what: string) => new RegExp(`(^|\\s)!?(${what})-`).test(stageClassName)
  const corners = round ? 'rounded-full' : 'rounded-[2px]'
  return (
    // (Dark whatever the page is, and so is what lies on it.)
    <div data-glass-stage="" data-theme="dark" className={`relative bg-[#1c1d20] text-white ${has('rounded') ? '' : 'rounded-[28px]'} ${stageClassName}`}>
      <ImageCropperViewport
        ref={stage}
        data-drawer-no-drag=""
        data-carousel-no-drag=""
        onPointerDown={(event: ReactPointerEvent<HTMLDivElement>) => {
          // (Ours, in place of UI SDK's own, which stops at the picture's edge.)
          event.preventDefault()
          if (disabled || !there) return
          view.current?.down(event.nativeEvent)
          selection.current?.focus({ preventScroll: true })
        }}
        className={`w-full touch-none rounded-[inherit] px-6 pt-6 ${controls ? 'pb-[68px]' : 'pb-6'} ${has('h|aspect') ? 'h-full' : `aspect-square ${FITS}`} ${disabled ? 'opacity-40' : ''}`}
      >
        {/* What is outside the frame: out of focus, and dark. */}
        <div aria-hidden className={`absolute inset-0 blur-[6px] transition-opacity duration-200 ${there ? '' : 'opacity-0'}`}>
          <div ref={around} className="absolute top-0 left-0 origin-top-left">
            {url && <img src={url} alt="" crossOrigin="anonymous" draggable={false} className="pointer-events-none size-full max-w-none" />}
          </div>
        </div>
        {/* (With a thin line, or the stage has no edge on a dark page.) */}
        <div aria-hidden className="absolute inset-0 rounded-[inherit] bg-black/50 inset-ring inset-ring-white/8" />
        <div ref={frame} className={`group/frame absolute top-0 left-0 ${there ? '' : 'invisible'}`}>
          <GlassStyles />
          {/* The rim, before the glass draws and for good without WebGL2. */}
          <span aria-hidden className={`absolute -inset-[10px] border-10 border-white/35 group-data-[glass-ready]/frame:hidden ${round ? 'rounded-full' : 'rounded-[12px]'}`} />
          <canvas ref={canvas} aria-hidden className="pointer-events-none absolute max-w-none" style={{ width: 0, height: 0, maxWidth: 'none' }} />
          <div className={`absolute inset-0 overflow-hidden ${corners}`}>
            <div ref={inside} className="absolute top-0 left-0 origin-top-left">
              {/* (UI SDK places it for a frame of its own: here it fills the box that is moved.) */}
              <ImageCropperImage ref={image} alt={alt} crossOrigin="anonymous" className="inset-0! size-full! transform-none!" />
            </div>
          </div>
          {/* A grid of thirds while something moves, and the edge of what comes out. */}
          <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-150 group-data-[moving]/frame:opacity-100 ${corners}`}>
            {['inset-y-0 left-1/3 w-px', 'inset-y-0 left-2/3 w-px', 'inset-x-0 top-1/3 h-px', 'inset-x-0 top-2/3 h-px'].map((line) => (
              <span key={line} className={`absolute bg-white/70 shadow-[0_0_2px_rgb(0_0_0/0.5)] ${line}`} />
            ))}
          </div>
          <span aria-hidden className={`pointer-events-none absolute inset-0 inset-ring inset-ring-white/60 ${corners}`} />
          <ImageCropperSelection ref={selection} aria-label={cropLabel} aria-valuetext={text ?? undefined} className={`inset-0! size-full! outline-none focus-visible:outline-2 focus-visible:outline-offset-[12px] focus-visible:outline-solid focus-visible:outline-[#3291FF] group-data-hand/frame:outline-none! ${corners}`} />
          {free && !disabled && crop && EDGES.map(({ edge, sides, place, mark }) => <Pull key={place} {...{ edge, sides, place, mark, crop, natural, text }} label={edge && edgeLabel(edge)} view={view} />)}
        </div>
        {url && loading && !error && (
          <div className="absolute inset-0 grid place-items-center">
            <GlassSpinner size="lg" label={loadingLabel} delay={300} />
          </div>
        )}
        {error && (
          <div className="absolute inset-0 grid place-items-center">
            <GlassEmptyState size="sm" kind="error" title={errorLabel} />
          </div>
        )}
      </ImageCropperViewport>
      {controls && (
        <div ref={tools} className={`absolute inset-x-2 bottom-2 flex items-center gap-4 transition-opacity duration-200 ${there ? '' : 'invisible opacity-0'}`}>
          <div dir="ltr" className="flex min-w-0 flex-1 items-center gap-3 pl-2 *:last:shrink-0 rtl:pr-2 rtl:pl-0">
            <Glyph name="minus" className={disabled ? 'opacity-40' : 'opacity-60'} />
            <RangeSlider label="" ariaLabel={zoomLabel} disabled={disabled} theme="dark" min={1} max={most} step={0.01} value={zoom} onChange={(value) => void control.setZoom(value)} showValue={false} />
            <Glyph name="plus" className={disabled ? 'opacity-40' : 'opacity-60'} />
          </div>
          {/* (It pictures the stage it lies on, and that alone: in a dialog the page's own picture leaves the dialog out.) */}
          <GlassButtonGroup aria-label={`${rotateLabel}, ${flipLabel}`} disabled={disabled} backdrop="[data-glass-stage]">
            <Turn tips={tips} label={rotateLabel} onClick={() => void control.rotate(1)}>
              <Glyph name="rotate" />
            </Turn>
            <Turn tips={tips} label={flipLabel} onClick={() => void control.flip()}>
              <Flip />
            </Turn>
          </GlassButtonGroup>
          <Tip controller={tips} />
        </div>
      )}
    </div>
  )
}

/** A side or a corner of a free frame. A side is a slider to the keyboard and to a screen reader; a corner is two of them, for the pointer. */
function Pull({ edge, sides, place, mark, label, crop, natural, text, view }: (typeof EDGES)[number] & { label?: string; crop: GlassImageCrop; natural: Size; text: string | null; view: RefObject<ReturnType<typeof createStage> | null> }) {
  const upright = sides.across === 0
  const keys = (event: ReactKeyboardEvent) => {
    const [axis, by] = KEY_STEP[event.key] ?? []
    if (!axis || !by || event.altKey || event.ctrlKey || event.metaKey || !sides[axis]) return
    event.preventDefault()
    view.current?.nudge(sides, by * (event.shiftKey ? 10 : 1), event.nativeEvent)
  }
  const all = lying(natural, crop.rotation)
  const value = upright ? crop.height : crop.width
  const most = { top: crop.y + crop.height, left: crop.x + crop.width, right: all.width - crop.x, bottom: all.height - crop.y }
  return (
    <div
      {...(edge
        ? { role: 'slider', tabIndex: 0, 'aria-label': label, 'aria-orientation': upright ? 'vertical' : 'horizontal', 'aria-valuenow': value, 'aria-valuemin': 1, 'aria-valuemax': most[edge], 'aria-valuetext': text ?? undefined, onKeyDown: keys }
        : { 'aria-hidden': true })}
      onPointerDown={(event) => {
        event.preventDefault()
        event.stopPropagation()
        view.current?.down(event.nativeEvent, sides)
      }}
      className={`group/pull absolute grid touch-none place-items-center outline-none transition-opacity duration-150 starting:opacity-0 ${place}`}
    >
      {/* A handle over a picture, white as Slider's thumb is, or it is not seen on every one. */}
      {edge && <span className={`rounded-full bg-white shadow-[0_0_3px_rgb(0_0_0/0.45)] group-focus-visible/pull:outline-2 group-focus-visible/pull:outline-offset-2 group-focus-visible/pull:outline-solid group-focus-visible/pull:outline-[#3291FF] forced-colors:group-focus-visible/pull:bg-[Highlight]! ${mark}`} />}
    </div>
  )
}

export function GlassImageCropper({
  src,
  alt = '',
  aspect = 'free',
  shape = 'rect',
  maxZoom = 4,
  minWidth = 1,
  controller,
  controls = true,
  disabled = false,
  cropLabel = 'Crop',
  positionLabel,
  edgeLabel = (edge) => EDGE_NAME[edge],
  zoomLabel = 'Zoom',
  rotateLabel = 'Rotate',
  flipLabel = 'Flip',
  loadingLabel = 'Loading',
  errorLabel = 'This picture cannot be shown',
  className = '',
  stageClassName = '',
  ref,
  ...rest
}: GlassImageCropperProps) {
  const [own] = useState(createImageCropperController)
  const control = controller ?? own
  const held = useFileUrl(src)
  const url = typeof src === 'string' ? src : held
  const round = shape === 'round'
  const ratio = round ? 1 : aspect === 'free' ? undefined : aspect
  useImperativeHandle(
    ref,
    () => ({
      getCropped: async ({ type = 'image/png', quality, width } = {}) => {
        const crop = control.getCrop()
        if (!url || !crop) throw new Error('There is no picture to crop.')
        // (By its address, also a File's: what the page can show is then what can be cut, an SVG too.)
        const cut = await cropImage(url, crop, { type, quality, width, shape: round && type !== 'image/jpeg' ? 'circle' : 'rectangle' })
        return src instanceof File ? new File([cut], cut.name.replace('image', src.name.replace(/\.[^.]*$/, '')), { type: cut.type }) : cut
      },
    }),
    [control, src, url, round],
  )
  const width = upTo(className, 'w-96')
  return (
    <ImageCropper {...rest} src={url} mode="frame" aspectRatio={ratio} shape={round ? 'circle' : 'rectangle'} maxZoom={maxZoom} minWidth={minWidth} disabled={disabled} controller={control} className={`not-prose ${width} ${className}`}>
      {({ crop, zoom, loading, error }) => (
        <Inside {...{ alt, maxZoom, minWidth, controls, disabled, cropLabel, positionLabel, edgeLabel, zoomLabel, rotateLabel, flipLabel, loadingLabel, errorLabel, stageClassName, ratio, round, control, crop, zoom, loading, error }} url={url} />
      )}
    </ImageCropper>
  )
}

export default GlassImageCropper
