import { useEffect, useRef, useState } from 'react'

import { GlassBarcodeScanner, type GlassBarcodeDetector } from '@/components/liquid-glass/glass-barcode-scanner'
import { drawQr, encodeQr } from '@/components/liquid-glass/glass-qr-encoder'

const TICKET = 'FERRY-0412-SEAT-18'
const [W, H] = [960, 720]

/** This page opens no camera: a ticket that is held into a drawn picture stands in for it, and what reads it knows where it is. */
function useStandIn(on: boolean) {
  const [stream, setStream] = useState<MediaStream>()
  const canvas = useRef<HTMLCanvasElement>(null)
  const place = useRef({ x: 0, y: 0, there: false })
  useEffect(() => {
    canvas.current = Object.assign(document.createElement('canvas'), { width: W, height: H })
    canvas.current.getContext('2d')
    setStream(canvas.current.captureStream())
  }, [])
  useEffect(() => {
    const ctx = canvas.current?.getContext('2d')
    if (!ctx || !on) return
    const qr = encodeQr(TICKET, 'M')!
    const code = new Path2D(drawQr(qr).join(''))
    const began = performance.now()
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const draw = () => {
      const time = (performance.now() - began) / 1000
      // It comes in from below, and is never quite still in the hand.
      const come = still ? 1 : 1 - (1 - Math.min(1, Math.max(0, (time - 0.8) / 1.2))) ** 3
      const sway = still ? 0 : Math.sin(time * 1.7) * 10
      const [x, y] = [330 + sway, 760 - come * 590]
      place.current = { x: x + 70, y: y + 90, there: come > 0.97 }
      const table = ctx.createLinearGradient(0, 0, W, H)
      table.addColorStop(0, '#8a7461')
      table.addColorStop(1, '#4f4238')
      ctx.fillStyle = table
      ctx.fillRect(0, 0, W, H)
      ctx.fillStyle = '#fbfaf7'
      ctx.shadowColor = 'rgb(0 0 0 / 0.4)'
      ctx.shadowBlur = 40
      ctx.beginPath()
      ctx.roundRect(x, y, 340, 500, 28)
      ctx.fill()
      ctx.shadowBlur = 0
      ctx.fillStyle = '#1b1b1f'
      ctx.font = '600 32px system-ui, sans-serif'
      ctx.fillText('Pier 4 · 18:20', x + 60, y + 62)
      ctx.save()
      // (The code has four squares of light around it, which are not a part of it.)
      const square = 200 / qr.size
      ctx.translate(x + 70 - 4 * square, y + 90 - 4 * square)
      ctx.scale(square, square)
      ctx.fill(code, 'evenodd')
      ctx.restore()
    }
    draw()
    const timer = setInterval(draw, 33)
    return () => clearInterval(timer)
  }, [on])
  const detector: GlassBarcodeDetector = {
    detect: async () => (place.current.there ? [{ rawValue: TICKET, format: 'qr_code', boundingBox: { ...place.current, width: 200, height: 200 } }] : []),
  }
  return { stream, detector }
}

// Press Start: a ticket comes into the picture, the frame goes to its code, and the camera is off again. Or type a
// code under it. The picture is drawn for this page; your camera stays off.
export default function Demo() {
  const [on, setOn] = useState(false)
  const { stream, detector } = useStandIn(on)
  const [code, setCode] = useState('')
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <GlassBarcodeScanner active={on} onActiveChange={setOn} stream={stream} detector={detector} onScan={({ value }) => setCode(value)} />
      <p className="px-4 text-center text-[13px] text-neutral-600 dark:text-neutral-400">{code ? `Read: ${code}` : 'The picture here is drawn. Your camera stays off.'}</p>
    </div>
  )
}
