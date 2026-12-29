import { useEffect, useRef, useState } from 'react'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const L = Array.from({ length: 16 }, (_, i) => ({ time: i * 2.4 + 0.4, text: i % 5 === 4 ? '' : `Line ${i} of the song that is sung` }))
function wav(sec: number) { const n = 8000 * sec, d = new DataView(new ArrayBuffer(44 + n)); [0x52494646, 36 + n, 0x57415645, 0x666d7420, 16, 0x10001, 8000, 8000, 0x80001, 0x64617461, n].forEach((x, i) => d.setUint32(i * 4, x, x < 0x50000000)); for (let i = 0; i < n; i++) d.setUint8(44 + i, 128); return URL.createObjectURL(new Blob([d], { type: 'audio/wav' })) }
const Words = ({ m, v }: any) => <GlassLyrics media={m} value={v} lines={L} onValueChange={() => {}} className="h-72" />
function Page({ own }: { own?: boolean }) {
  const audio = useRef<HTMLAudioElement>(null); const [src, setSrc] = useState(''); const [on, set] = useState(false)
  useEffect(() => { setSrc(wav(40)) }, [])
  const w = own ? <Words v={27.5} /> : <Words m={audio} />
  return <div className="flex flex-col gap-3"><GlassAudioPlayer ref={audio} src={src} label="Song" />
    <GlassSheet><GlassSheetTrigger>Sheet</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Words</GlassSheetTitle>{w}</GlassSheetContent></GlassSheet>
    <GlassDialog><GlassDialogTrigger>Dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Words</GlassDialogTitle>{w}</GlassDialogContent></GlassDialog>
    <GlassButton onClick={() => set(true)}>Here</GlassButton>{on && <div role="dialog">{w}</div>}</div>
}
export const Media = () => <Page />
export const Own = () => <Page own />
