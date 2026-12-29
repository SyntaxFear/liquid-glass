import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
const wav = (sec: number) => { const n = 8000 * sec, v = new DataView(new ArrayBuffer(44 + n)); [0x52494646, 36 + n, 0x57415645, 0x666d7420, 16, 0x10001, 8000, 8000, 0x80001, 0x64617461, n].forEach((w, i) => v.setUint32(i * 4, w, w < 0x50000000)); for (let i = 0; i < n; i++) v.setUint8(44 + i, 128); return URL.createObjectURL(new Blob([v], { type: 'audio/wav' })) }
const NAMES = ['One', 'Two', 'Three', 'Four', 'Five', 'Six']
const useSongs = (sec = 2) => { const [s, set] = useState<string[]>([]); useEffect(() => set(NAMES.map(() => wav(sec))), []); return NAMES.map((t, i) => ({ id: t, title: t, artist: 'A', src: s[i] ?? '', duration: sec })) }
export function Play() {
  const all = useSongs()
  const [gone, setGone] = useState<string[]>([])
  const [log, setLog] = useState<string[]>([])
  return <div className="flex flex-col gap-3"><GlassPlaylist tracks={all.filter((t) => !gone.includes(t.id))} onValueChange={(v) => setLog((l) => [...l, v])} trackActions={(t) => [{ label: 'Remove', icon: <b>x</b>, onSelect: () => setGone((g) => [...g, t.id]) }]} className="w-80" />
    <GlassAudioPlayer src={all[0].src} title="Alone" /><output data-log>{log.join()}</output></div>
}
export function Cookies() {
  const { choice, ask, forget } = useCookieConsent()
  return <div className="flex flex-col items-start gap-3"><GlassCookieConsent policy={<a href="#p">Privacy</a>} categories={[{ id: 'necessary', label: 'Necessary', description: 'Basket.', required: true }, { id: 'stats', label: 'Statistics', description: 'Pages.' }, { id: 'maps', label: 'Maps' }]} />
    <output data-c>{JSON.stringify(choice)}</output><GlassButton onClick={ask}>Cookies</GlassButton><GlassButton onClick={forget}>Forget</GlassButton>
    <GlassDialog><GlassDialogTrigger>Dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Hi</GlassDialogTitle><input aria-label="mail" /></GlassDialogContent></GlassDialog></div>
}
export function Stick() {
  const [v, setV] = useState({ x: 0, y: 0 }); const [n, setN] = useState(0); const [off, setOff] = useState(false)
  return <div className="flex flex-wrap items-start gap-6"><GlassJoystick label="Move" onValueChange={setV} onHold={() => setN((k) => k + 1)} disabled={off} /><GlassJoystick label="Four" size="sm" directions={4} axis="both" /><GlassKnob aria-label="Knob" defaultValue={30} /><output data-v>{v.x},{v.y}</output><output data-n>{n}</output><button data-off onClick={() => setOff(!off)}>off</button></div>
}
