import { HugeiconsIcon } from '@hugeicons/react'
import { DicesIcon, Undo02Icon } from '@hugeicons/core-free-icons'
import { useEffect, useId, useRef, useState, type PointerEvent, type ReactNode } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassButton, type GlassButtonSize } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

import type { Locale } from '../i18n'
import { LANDING } from './copy'
import { Stage, look } from './parts'

type Piece = 'button' | 'card'
type Look = 'clear' | 'frosted' | 'tinted'
type Glass = { piece: Piece; look: Look; colour: string; size: GlassButtonSize; corners: number; words: string }

/** How little of its own colour a clear button has: enough to be seen on nothing. */
const CLEAR = 0.15
const FIRST: Glass = { piece: 'card', look: 'clear', colour: '#0071e3', size: 'lg', corners: 0.8, words: '' }
const COLOURS = ['#0071e3', '#ff375f', '#ff9f0a', '#30b158', '#6155f5', '#1c1c1e']
const SIZES: GlassButtonSize[] = ['sm', 'md', 'lg', 'xl']
/** The roundest a piece can be, in px: half a button's height, and a card's good measure. */
const ROUND: Record<Piece, Record<GlassButtonSize, number>> = { button: { sm: 16, md: 20, lg: 24, xl: 32 }, card: { sm: 40, md: 40, lg: 40, xl: 40 } }
const CARD: Record<GlassButtonSize, [box: string, title: string]> = { sm: ['w-44 p-4', 'text-base'], md: ['w-56 p-5', 'text-xl'], lg: ['w-64 p-6', 'text-2xl'], xl: ['w-72 p-7', 'text-3xl'] }

/** Black or white, whichever reads better on a colour. */
function inkOn(colour: string) {
  const [r, g, b] = [1, 3, 5].map((at) => {
    const v = parseInt(colour.slice(at, at + 2), 16) / 255
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.183 ? 'black' : 'white'
}

/** Words as JSX has to have them. */
const jsx = (words: string) => (/[{}<>&]/.test(words) ? `{${JSON.stringify(words)}}` : words)

function codeOf({ piece, look, colour, size }: Glass, words: string, radius: number, note: string) {
  const round = radius >= ROUND[piece][size]
  if (piece === 'button') {
    const classes = [round ? '' : `rounded-[${radius}px]`, look === 'tinted' ? `bg-[${colour}] text-${inkOn(colour)}` : ''].filter(Boolean).join(' ')
    const props = [`size="${size}"`, look === 'tinted' ? 'material="tinted"' : look === 'frosted' ? 'surface="frosted"' : `tint={${CLEAR}}`, classes && `className="${classes}"`].filter(Boolean)
    return `import { GlassButton } from '@/components/liquid-glass/glass-button'\n\n<GlassButton\n${props.map((p) => `  ${p}`).join('\n')}\n>\n  ${jsx(words)}\n</GlassButton>`
  }
  const [box, title] = CARD[size]
  const props = [look === 'clear' ? 'surface="clear"' : look === 'tinted' ? `tintColor="${colour}b3"` : '', `className="${box} rounded-[${radius}px]"`].filter(Boolean)
  return `import { GlassCard } from '@/components/liquid-glass/glass-card'\n\n<GlassCard\n${props.map((p) => `  ${p}`).join('\n')}\n>\n  <h3 className="${title} font-semibold">${jsx(words)}</h3>\n  <p className="mt-1">${note}</p>\n</GlassCard>`
}

/** Flat shapes under the glass. They can be pulled about: what the glass does to them is what there is to see. */
const SHAPES = [
  'top-[16%] left-[17%] size-36 rounded-full bg-[#ff9f0a] sm:size-60',
  'top-[25%] right-[17%] size-36 rounded-[28px] bg-[#64b5ff] sm:size-56 sm:rounded-[40px]',
  'bottom-[17%] left-[25%] h-28 w-48 rounded-full bg-[#5fd47e] sm:h-44 sm:w-80',
]

function Shapes() {
  const held = useRef<{ x: number; y: number; id: number } | null>(null)
  const take = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.button || held.current) return
    const el = event.currentTarget
    const [x = 0, y = 0] = el.style.translate ? el.style.translate.split(' ').map(parseFloat) : []
    el.setPointerCapture(event.pointerId)
    held.current = { x: event.clientX - x, y: event.clientY - y, id: event.pointerId }
  }
  const pull = (event: PointerEvent<HTMLSpanElement>) => {
    if (held.current?.id !== event.pointerId) return
    const el = event.currentTarget
    const box = el.parentElement!
    // At least half of a shape stays on the stage.
    const within = (v: number, at: number, own: number, room: number) => Math.min(room - own / 2 - at, Math.max(-own / 2 - at, v))
    const x = within(event.clientX - held.current.x, el.offsetLeft, el.offsetWidth, box.offsetWidth)
    const y = within(event.clientY - held.current.y, el.offsetTop, el.offsetHeight, box.offsetHeight)
    el.style.translate = `${x}px ${y}px`
    look(box)
  }
  const letGo = (event: PointerEvent) => {
    if (held.current?.id === event.pointerId) held.current = null
  }
  return SHAPES.map((shape) => (
    <span key={shape} aria-hidden data-shape="" onPointerDown={take} onPointerMove={pull} onPointerUp={letGo} onPointerCancel={letGo} className={`absolute cursor-grab touch-none select-none active:cursor-grabbing ${shape}`} />
  ))
}

const Row = ({ label, id, children }: { label: string; id?: string; children: ReactNode }) => (
  <div className="flex min-h-12 items-center justify-between gap-5">
    <span id={id} className="shrink-0 text-[17px] font-medium text-foreground">
      {label}
    </span>
    {children}
  </div>
)

/** One piece of glass that is changed by hand, and the code that makes it. */
export function Make({ locale }: { locale: Locale }) {
  const t = LANDING[locale].make
  const [glass, setGlass] = useState(FIRST)
  const change = (to: Partial<Glass>) => setGlass((now) => ({ ...now, ...to }))
  const stage = useRef<HTMLDivElement>(null)
  const wordsId = useId()
  const { piece, look: kind, colour, size } = glass
  const words = glass.words.trim() || t.fallback[piece]
  const radius = Math.round(glass.corners * ROUND[piece][size])
  // (Its colour and its corners are written on the host itself: the glass is told to read them again.)
  useEffect(() => look(stage.current), [glass])

  const surprise = () => {
    const other = <T,>(from: readonly T[], now: T) => {
      const rest = from.filter((one) => one !== now)
      return rest[Math.floor(Math.random() * rest.length)]
    }
    change({ look: other(['clear', 'frosted', 'tinted'], kind), colour: other(COLOURS, colour), size: other(SIZES, size), corners: other([0.25, 0.5, 0.75, 1], glass.corners) })
  }

  const style = { borderRadius: radius >= ROUND.button[size] && piece === 'button' ? undefined : radius }
  return (
    <div className="grid items-stretch gap-5 lg:grid-cols-[7fr_5fr]">
      <Stage className="min-h-[420px] sm:min-h-[520px]">
        <div ref={stage} role="group" aria-label={t.stage} className="absolute inset-0 isolate flex items-center justify-center overflow-hidden">
          <Shapes />
          {piece === 'button' ? (
            <GlassButton
              key={kind}
              size={size}
              material={kind === 'tinted' ? 'tinted' : 'clear'}
              surface={kind === 'frosted' ? 'frosted' : undefined}
              tint={kind === 'clear' ? CLEAR : undefined}
              style={kind === 'tinted' ? { ...style, backgroundColor: colour, color: inkOn(colour) } : style}
              className="relative max-w-[calc(100%-2.5rem)]"
            >
              <span className="truncate">{words}</span>
            </GlassButton>
          ) : (
            <GlassCard
              key={kind}
              surface={kind === 'clear' ? 'clear' : undefined}
              tintColor={kind === 'tinted' ? `${colour}b3` : undefined}
              style={style}
              className={`pointer-events-none relative max-w-[calc(100%-2.5rem)] ${CARD[size][0]}`}
            >
              <h3 className={`font-semibold wrap-anywhere ${CARD[size][1]}`}>{words}</h3>
              <p className="mt-1">{t.note}</p>
            </GlassCard>
          )}
        </div>
      </Stage>
      <div className="flex min-w-0 flex-col justify-center gap-3 sm:px-4 lg:px-6">
        <Row label={t.piece}>
          <GlassTabs aria-label={t.piece} value={piece} onValueChange={(to) => change({ piece: to })} options={(['button', 'card'] as const).map((value) => ({ value, label: t.pieces[value] }))} />
        </Row>
        <Row label={t.look}>
          <GlassTabs aria-label={t.look} value={kind} onValueChange={(to) => change({ look: to })} options={(['clear', 'frosted', 'tinted'] as const).map((value) => ({ value, label: t.looks[value] }))} />
        </Row>
        <Row label={t.colour}>
          <GlassColorPicker value={colour} onValueChange={(to) => change({ colour: to ?? FIRST.colour, look: 'tinted' })} swatches={COLOURS} chooseLabel={t.choose} aria-label={t.colour} className="w-36" />
        </Row>
        <Row label={t.size}>
          <GlassTabs aria-label={t.size} value={size} onValueChange={(to) => change({ size: to })} options={SIZES.map((value) => ({ value, label: value.toUpperCase() }))} />
        </Row>
        <Row label={t.corners}>
          <div className="w-40 sm:w-52">
            <RangeSlider label="" ariaLabel={t.corners} size="md" min={0} max={1} step={0.05} value={glass.corners} onChange={(corners) => change({ corners })} showValue={false} format={{ style: 'percent' }} />
          </div>
        </Row>
        <Row label={t.words} id={wordsId}>
          <GlassInput aria-labelledby={wordsId} value={glass.words} onValueChange={(to) => change({ words: to })} placeholder={t.fallback[piece]} maxLength={24} autoComplete="off" clearLabel={LANDING[locale].set.clear} className="w-40 sm:w-52" />
        </Row>
        <div className="mt-4 flex flex-wrap gap-3">
          <GlassButton size="lg" material="tinted" className="bg-foreground text-background" icon={<HugeiconsIcon icon={DicesIcon} />} iconPosition="start" onClick={surprise}>
            {t.surprise}
          </GlassButton>
          <GlassButton size="lg" icon={<HugeiconsIcon icon={Undo02Icon} />} iconPosition="start" onClick={() => setGlass(FIRST)}>
            {t.reset}
          </GlassButton>
        </div>
      </div>
      <div className="min-w-0 lg:col-span-2">
        <GlassCodeBlock lang="tsx" title={t.code} copyLabel={LANDING[locale].agents.copy} code={codeOf(glass, words, radius, t.note)} />
      </div>
    </div>
  )
}
