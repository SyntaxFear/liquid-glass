import { useEffect, useRef, useState } from 'react'

import { GlassBarcodeScanner, type GlassBarcodeDetector } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const GOODS = [
  { code: '4006381333931', name: 'Black tea', color: '#c8553d' },
  { code: '5901234123457', name: 'Olive oil', color: '#6a8d3b' },
  { code: '9780201379624', name: 'Sea salt', color: '#3d7ea6' },
]
const [W, H] = [960, 720]
/** From one box to the next on the belt (px), how fast it goes (px a second), and how large a code is. */
const BELT = { step: 760, speed: 330, wide: 285, tall: 120 }

const LEFT = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011']
const SIDES = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL']
const turned = (bits: string) => bits.replace(/./g, (bit) => (bit === '1' ? '0' : '1'))
/** The 95 bars of an EAN-13. */
function bars(code: string) {
  const [first, ...rest] = [...code].map(Number)
  const left = rest.slice(0, 6).map((digit, i) => (SIDES[first][i] === 'L' ? LEFT[digit] : [...turned(LEFT[digit])].reverse().join('')))
  return ['101', ...left, '01010', ...rest.slice(6).map((digit) => turned(LEFT[digit])), '101'].join('')
}

/** This page opens no camera: boxes go by in a drawn picture, and what reads them knows where they are. */
function useBelt(on: boolean) {
  const [stream, setStream] = useState<MediaStream>()
  const canvas = useRef<HTMLCanvasElement>(null)
  const seen = useRef<{ code: string; x: number }[]>([])
  useEffect(() => {
    canvas.current = Object.assign(document.createElement('canvas'), { width: W, height: H })
    canvas.current.getContext('2d')
    setStream(canvas.current.captureStream())
  }, [])
  useEffect(() => {
    const ctx = canvas.current?.getContext('2d')
    if (!ctx || !on) return
    const began = performance.now()
    // (Under reduced motion they do not go by: one stands there after the other.)
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const draw = () => {
      const time = (performance.now() - began) / 1000
      const gone = still ? Math.floor(time / 2.5) * BELT.step + W / 2 + 200 : time * BELT.speed
      ctx.fillStyle = '#5a6068'
      ctx.fillRect(0, 0, W, H)
      ctx.fillStyle = '#3b4047'
      ctx.fillRect(0, 90, W, 480)
      seen.current = []
      const first = Math.max(0, Math.floor((gone - W - 400) / BELT.step))
      for (let i = first; i < first + 4; i++) {
        const { code, name, color } = GOODS[i % GOODS.length]
        const x = W + 40 + i * BELT.step - gone
        if (x > W || x < -400) continue
        ctx.fillStyle = color
        ctx.beginPath()
        ctx.roundRect(x, 130, 400, 400, 24)
        ctx.fill()
        ctx.fillStyle = '#ffffff'
        ctx.font = '600 44px system-ui, sans-serif'
        ctx.fillText(name, x + 36, 205)
        ctx.fillRect(x + 36, 330, BELT.wide + 43, BELT.tall + 40)
        ctx.fillStyle = '#111111'
        ;[...bars(code)].forEach((bar, k) => bar === '1' && ctx.fillRect(x + 57 + k * 3, 350, 3, BELT.tall))
        seen.current.push({ code, x: x + 57 })
      }
    }
    draw()
    const timer = setInterval(draw, 33)
    return () => clearInterval(timer)
  }, [on])
  const detector: GlassBarcodeDetector = {
    detect: async () => seen.current.filter(({ x }) => x > 0 && x + BELT.wide < W).map(({ code, x }) => ({ rawValue: code, format: 'ean_13', boundingBox: { x, y: 350, width: BELT.wide, height: BELT.tall } })),
  }
  return { stream, detector }
}

// Press Start: three things go by and are counted one after the other, and the camera stays on until you stop it.
// Type 4006381333931 and there is one tea more. The picture is drawn for this page.
export default function Demo() {
  const [on, setOn] = useState(false)
  const { stream, detector } = useBelt(on)
  const [count, setCount] = useState<Record<string, number>>({})
  const [other, setOther] = useState('')
  const add = (value: string) => {
    const known = GOODS.some(({ code }) => code === value)
    setOther(known ? '' : value)
    if (known) setCount((all) => ({ ...all, [value]: (all[value] ?? 0) + 1 }))
  }
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <GlassBarcodeScanner continuous active={on} onActiveChange={setOn} stream={stream} detector={detector} formats={['ean_13']} onScan={({ value }) => add(value)} />
      <GlassPanel className="w-full px-4 py-2">
        <ul className="divide-y divide-current/10 text-sm">
          {GOODS.map(({ code, name }) => (
            <li key={code} className="flex min-h-10 items-center justify-between gap-4">
              <span>{name}</span>
              <span className="font-medium tabular-nums">{count[code] ?? 0}</span>
            </li>
          ))}
        </ul>
      </GlassPanel>
      <p role="status" className="min-h-5 px-4 text-center text-[13px] wrap-anywhere text-neutral-600 dark:text-neutral-400">
        {other && `Nothing here has the code ${other}.`}
      </p>
    </div>
  )
}
