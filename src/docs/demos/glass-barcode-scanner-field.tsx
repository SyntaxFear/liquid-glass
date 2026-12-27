import { useEffect, useRef, useState } from 'react'

import { GlassBarcodeScanner, type GlassBarcodeDetector } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassDialog, GlassDialogContent, GlassDialogDescription, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput } from '@/components/liquid-glass/glass-input-group'
import { drawQr, encodeQr } from '@/components/liquid-glass/glass-qr-encoder'

const SERIAL = 'SN-7F3K-2209'

/** This page opens no camera: the label on the back of a device is drawn, and what reads it knows where it is. */
function useLabel(on: boolean) {
  const [stream, setStream] = useState<MediaStream>()
  const began = useRef(0)
  useEffect(() => {
    if (!on) return
    const canvas = Object.assign(document.createElement('canvas'), { width: 960, height: 720 })
    const ctx = canvas.getContext('2d')!
    const qr = encodeQr(SERIAL, 'M')!
    const code = new Path2D(drawQr(qr).join(''))
    const draw = () => {
      ctx.fillStyle = '#3a3d44'
      ctx.fillRect(0, 0, 960, 720)
      ctx.fillStyle = '#e9eaee'
      ctx.beginPath()
      ctx.roundRect(300, 100, 360, 400, 24)
      ctx.fill()
      ctx.fillStyle = '#16171a'
      ctx.font = '600 30px ui-monospace, monospace'
      ctx.fillText(SERIAL, 372, 462)
      ctx.save()
      ctx.translate(380 - (4 * 200) / qr.size, 190 - (4 * 200) / qr.size)
      ctx.scale(200 / qr.size, 200 / qr.size)
      ctx.fill(code, 'evenodd')
      ctx.restore()
    }
    const media = canvas.captureStream()
    draw()
    began.current = performance.now()
    setStream(media)
    const timer = setInterval(draw, 100)
    return () => {
      clearInterval(timer)
      media.getTracks().forEach((track) => track.stop())
      setStream(undefined)
    }
  }, [on])
  const detector: GlassBarcodeDetector = {
    detect: async () => (performance.now() - began.current > 1500 ? [{ rawValue: SERIAL, format: 'qr_code', boundingBox: { x: 380, y: 190, width: 200, height: 200 } }] : []),
  }
  return { stream, detector }
}

// Press Scan: the camera is on as the dialog opens, and the code it finds is in the field. In your app the scanner
// needs neither `stream` nor this `detector`.
export default function Demo() {
  const [open, setOpen] = useState(false)
  const [serial, setSerial] = useState('')
  const { stream, detector } = useLabel(open)
  return (
    <>
      <GlassField className="w-full max-w-sm">
        <GlassFieldLabel>Serial number</GlassFieldLabel>
        <GlassInputGroup className="w-full">
          <GlassInputGroupInput value={serial} onValueChange={setSerial} placeholder="SN-0000-0000" autoComplete="off" spellCheck={false} />
          <GlassInputGroupButton onClick={() => setOpen(true)}>Scan</GlassInputGroupButton>
        </GlassInputGroup>
        <GlassFieldHint>It is on the back, beside a square code.</GlassFieldHint>
      </GlassField>
      <GlassDialog open={open} onOpenChange={setOpen}>
        <GlassDialogContent>
          <GlassDialogTitle>Scan the label</GlassDialogTitle>
          <GlassDialogDescription>Hold the square code in the frame.</GlassDialogDescription>
          {stream && (
            <GlassBarcodeScanner
              defaultActive
              manual={false}
              stream={stream}
              detector={detector}
              className="mt-4"
              onScan={({ value }) => {
                setSerial(value)
                setTimeout(() => setOpen(false), 700)
              }}
            />
          )}
        </GlassDialogContent>
      </GlassDialog>
    </>
  )
}
