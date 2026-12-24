import { useRef, useState } from 'react'
import { GlassSignaturePad, signatureToPng, signatureToSvg } from '@/components/liquid-glass/glass-signature-pad'
import { GlassImageCropper, createImageCropperController } from '@/components/liquid-glass/glass-image-cropper'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
const W: any = typeof window === 'undefined' ? {} : window
W.png = signatureToPng; W.svg = signatureToSvg
const F = ({ children, ...p }: any) => <form className="w-full" {...p} onSubmit={(e) => { e.preventDefault(); W.sent = Object.fromEntries(new FormData(e.currentTarget)) }}>{children}<button type="submit" id="send">Send</button><button type="reset" id="reset">Reset</button></form>
// a picture whose colour says where it is: red = x, green = y, 64 cells
const chart = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d')!; const im = x.createImageData(w, h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = (j * w + i) * 4; im.data[k] = Math.round(i / (w - 1) * 255); im.data[k + 1] = Math.round(j / (h - 1) * 255); im.data[k + 2] = 128; im.data[k + 3] = 255 } x.putImageData(im, 0, 0); return c.toDataURL() }
const Crop = ({ w = 800, h = 600, ...p }: any) => { const r = useRef<any>(null); const [s] = useState(() => chart(w, h)); W.crop = r; return <GlassImageCropper id="crop" ref={r} src={s} onCropChange={(c: any) => { W.c = c; W.cn = (W.cn ?? 0) + 1 }} {...p} /> }
const all: any = {
  sig: () => { const [w, s] = useState(''); W.wide = s; return <F><div id="box" className={w || 'w-96'}><GlassSignaturePad id="pad" className="w-full" name="s" required onValueChange={(v) => { W.v = v; W.n = (W.n ?? 0) + 1 }} /></div></F> },
  sigc: () => { const [v, s] = useState<any>(null); W.v = v; W.setV = s; return <F><GlassSignaturePad id="pad" name="s" value={v} onValueChange={s} /></F> },
  sigd: () => <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Sign</GlassDialogTitle><GlassSignaturePad id="pad" className="w-full" onValueChange={(v) => { W.v = v }} /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog>,
  crop1: () => <Crop aspect={1} />, cropf: () => <Crop />, cropr: () => <Crop shape="round" w={500} h={900} />, crop43: () => <Crop aspect={4 / 3} />,
  cropd: () => { const [n, s] = useState(0); return <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Crop</GlassDialogTitle><Crop aspect={1} className="w-full" /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog> },
  cropa: () => { const [a, s] = useState<any>(1); W.aspect = s; return <Crop aspect={a} /> },
  cropc: () => { const [c, s] = useState<any>({ x: 100, y: 50, width: 300, height: 200, rotation: 90, flipX: true }); W.setC = s; return <Crop crop={c} onCropChange={(n: any) => { W.c = n; s(n) }} /> },
}
export default all
