'use client'
import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
const W = globalThis as any, log = (s: string) => (W.L ??= []).push(s)
const wav = (sec: number) => { const r = 8000, n = r * sec, v = new DataView(new ArrayBuffer(44 + n)); [0x52494646, 36 + n, 0x57415645, 0x666d7420, 16, 0x10001, r, r, 0x80001, 0x64617461, n].forEach((w, i) => v.setUint32(i * 4, w, w < 0x50000000)); for (let i = 0; i < n; i++) v.setUint8(44 + i, 128); return URL.createObjectURL(new Blob([v], { type: 'audio/wav' })) }
const DAYS = (m: number) => Array.from({ length: [31, 28, 31, 30][m - 1]! }, (_, i) => i + 1)
export const Wheels = () => {
  const [m, setM] = useState(1), [d, setD] = useState(31), [late, setLate] = useState<string[]>([]), [room, setRoom] = useState<any>(null), [tab, setTab] = useState('a')
  useEffect(() => { const t = setTimeout(() => setLate(['Attic', 'Cellar', 'Garden', 'Roof']), 800); return () => clearTimeout(t) }, [])
  return <div className="space-y-6 p-6"><GlassTabs aria-label="t" value={tab} onValueChange={setTab} options={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]} /><div hidden={tab !== 'a'}><GlassWheelPicker aria-label="Day"><GlassWheel aria-label="Month" options={[1, 2, 3, 4].map((v) => ({ value: v, label: ['January', 'February', 'March', 'April'][v - 1]! }))} value={m} onValueChange={(v: any) => { log('m ' + v); setM(v); setD((x) => Math.min(x, DAYS(v).length)) }} /><GlassWheel aria-label="Day" options={DAYS(m)} value={d} onValueChange={(v: any) => { log('d ' + v); setD(v) }} /></GlassWheelPicker></div><div hidden={tab !== 'b'}><GlassField><GlassFieldLabel>Room</GlassFieldLabel><GlassWheelPicker options={late} value={room} onValueChange={(v) => { log('room ' + v); setRoom(v) }} /></GlassField><GlassWordCloud aria-label="Words" data={late.map((label, i) => ({ label, value: 9 - i }))} /></div><p id="o">{m}/{d} {room}</p><div className="h-[1200px]" /></div>
}
export const Phone = () => {
  const [v, setV] = useState([0, 0, 0]), [n, setN] = useState(3), [icons, setIcons] = useState<any[]>([]), [icon, setIcon] = useState<string | null>('roof'), [a, setA] = useState<string[]>([]), [sum, setSum] = useState<number | null>(4)
  useEffect(() => { const t = setTimeout(() => setIcons(['attic', 'roof', 'garden'].map((name) => ({ name, icon: <b>{name[0]}</b> }))), 1500); setA([wav(4), wav(4)]); return () => clearTimeout(t) }, [])
  const bands = ['Low', 'Mid', 'High', 'Air'].slice(0, n)
  return <div className="space-y-6 p-4"><GlassSheet><GlassSheetTrigger>Tune</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Tune</GlassSheetTitle><GlassSheetBody className="space-y-5"><GlassEqualizer aria-label="Tune" className="w-full" bands={bands} value={v} onValueChange={setV} onValueCommit={(x) => log('commit ' + x)} /><GlassButton onClick={() => setN(n === 3 ? 4 : 3)}>Bands</GlassButton><GlassIconPicker aria-label="Mark" icons={icons} value={icon} onValueChange={(i) => { log('icon ' + i); setIcon(i) }} /><GlassCalculator className="w-full" value={sum} onValueChange={setSum} /><GlassReceipt className="w-full" variant="bare" title="Bill" items={Array.from({ length: 14 }, (_, i) => ({ id: `${i}`, title: `Thing ${i}`, price: (sum ?? 0) + i }))} /></GlassSheetBody></GlassSheetContent></GlassSheet>
    <p id="o">{v.join()} {icon} {sum}</p><GlassPlaylist title="First" tracks={[{ id: 'a', title: 'Alpha', src: a[0] ?? '' }]} onValueChange={(s) => log('1 ' + s)} /><GlassPlaylist title="Second" tracks={[{ id: 'b', title: 'Beta', src: a[1] ?? '' }, { id: 'c', title: 'Gamma', src: a[0] ?? '' }]} onValueChange={(s) => log('2 ' + s)} /></div>
}
