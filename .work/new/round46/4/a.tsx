'use client'
import { useEffect, useRef, useState } from 'react'
import { GlassAppSwitcher, type GlassApp } from '@/components/liquid-glass/glass-app-switcher'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
const w = globalThis as any; w.L = []; const log = (...a: any[]) => { w.L.push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' ')) }
const useHash = () => { const [h, set] = useState(''); useEffect(() => { const f = () => set(location.hash.slice(2)); f(); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, []); return h }
const SUITE: GlassApp[] = [
  { value: 'rota', label: 'Rota', color: '#1e6ef4', href: '#/rota' }, { value: 'pay', label: 'Pay slips', color: '#168529', href: '#/pay' },
  { value: 'leave', label: 'Holidays and leave', color: '#b45309', href: '#/leave' }, { value: 'docs', label: 'Handbook', href: 'about:blank#hb', target: '_blank' },
  { value: 'admin', label: 'Administration', href: '#/admin', disabled: true }, { value: 'train', label: 'Training', color: '#7c3aed', href: '#/train' }, { value: 'help', label: 'Help', color: '#df2530', href: '#/help' },
]
export function Intranet() {
  const at = useHash() || 'rota'; const [apps, set] = useState<GlassApp[]>([]); w.apps = set; w.SUITE = SUITE
  useEffect(() => { const t = setTimeout(() => set(SUITE), 500); return () => clearTimeout(t) }, [])
  const [lang, sl] = useState('en')
  return <div><GlassNavbar><GlassNavbarBrand href="#">Clinic</GlassNavbarBrand><GlassNavbarActions><GlassAppSwitcher variant="plain" align="end" label="Clinic apps" apps={apps} value={at} onValueChange={(v) => log('app', v)} onOpenChange={(o) => log('open', o)}><GlassSoftButton asChild><a href="#/all">All apps</a></GlassSoftButton></GlassAppSwitcher><GlassLanguageSwitcher variant="plain" display="code" languages={['en', 'de', 'ar', 'ka', 'pt-BR', 'pt-PT', 'tr']} value={lang} onValueChange={(v) => { log('lang', v); sl(v); document.documentElement.lang = v; document.documentElement.dir = v === 'ar' ? 'rtl' : 'ltr' }} /><GlassNavbarAction>Me</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <h1 id="at" className="p-6 text-2xl">{at}</h1><p id="lang">{lang}</p>{Array.from({ length: 30 }, (_, i) => <p key={i} className="p-3">Shift {i} <a href={'#/x' + i}>open</a></p>)}</div>
}
export const Many = () => <div className="flex justify-end p-4"><GlassAppSwitcher align="end" columns={5} apps={Array.from({ length: 40 }, (_, i) => ({ value: 'a' + i, label: 'App ' + i, color: '#168529' }))} defaultValue="a33" onValueChange={(v) => log('app', v)} /></div>
export const Settings = () => { const [l, set] = useState('fr'); return <form onSubmit={(e) => { e.preventDefault(); log('sent') }} className="grid max-w-sm gap-4 p-4"><GlassInput aria-label="Name" /><GlassLanguageSwitcher aria-label="Mails in" className="w-full justify-between" value={l} onValueChange={(v) => { log('lang', v); set(v) }} languages={['af', 'ar', 'az', 'bg', 'cs', 'da', 'de', 'el', 'en-GB', 'en-US', 'es', 'es-419', 'et', 'fa', 'fi', 'fr', 'he', 'hi', 'hu', 'it', 'ja', 'ka', 'ko', 'lt', 'nl', 'pl', 'pt', 'ro', 'ru', 'sv', 'tr', 'uk', 'zh-CN', 'zh-TW']} /><p lang={l}>{l}</p><GlassButton type="submit">Save</GlassButton></form> }
export const Plain = () => <div className="p-4"><GlassLanguageSwitcher languages={['en', 'de', 'zh-Hant']} onValueChange={(v) => log('lang', v)} /><GlassLanguageSwitcher disabled languages={['en', 'de']} /></div>
export function Rooms() {
  const [n, set] = useState(0), [k, sk] = useState(0); w.L.r = k
  return <div className="grid gap-6 p-4 sm:grid-cols-2">{['Lake room', 'Attic', 'Garden house', 'Loft'].map((t, i) => <GlassTiltCard key={t} id={'c' + i} className="flex min-h-48 flex-col justify-between p-5"><GlassTiltLayer depth={40}><h3 className="text-xl">{t}</h3></GlassTiltLayer><div className="flex gap-2"><GlassInput aria-label={'Nights ' + t} className="w-24" onChange={() => sk(k + 1)} /><GlassSoftButton onClick={() => { log('book', t); set(n + 1) }}>Book</GlassSoftButton></div></GlassTiltCard>)}<a id="link" href="#room" className="block rounded-[28px]"><GlassTiltCard variant="bare" className="h-48 bg-[#c8553d] p-5 text-white">Terrace</GlassTiltCard></a><p id="n">{n}</p>{Array.from({ length: 20 }, (_, i) => <p key={i}>line {i}</p>)}</div>
}
const wav = (s: number) => { const r = 8000, n = s * r, v = new DataView(new ArrayBuffer(44 + n));[0x52494646, 36 + n, 0x57415645, 0x666d7420, 16, 0x10001, r, r, 0x80001, 0x64617461, n].forEach((x, i) => v.setUint32(i * 4, x, x < 0x50000000)); for (let i = 0; i < n; i++) v.setUint8(44 + i, 128); return URL.createObjectURL(new Blob([v], { type: 'audio/wav' })) }
export function Course({ late = 0, many = 5 }: any) {
  const [ls] = useState(() => Array.from({ length: many }, (_, i) => ({ id: 'l' + i, title: ['Greetings', 'At the market', 'Numbers', 'The train', 'Weather'][i] ?? 'Lesson ' + i, artist: 'Nino', src: wav(3 + (i % 3)), duration: 3 + (i % 3), disabled: i === 3 })))
  const [at, set] = useState<string | null>(null), [done, sd] = useState<string[]>([]), a = useRef<HTMLAudioElement>(null); w.audio = a
  const list = ls.filter((l) => !done.includes(l.id))
  return <main className="mx-auto max-w-sm p-4"><button id="before">before</button><GlassPlaylist ref={a} tracks={list} title="Georgian for travellers" value={at} speeds={[1, 1.5, 2]} onValueChange={(v) => { log('on', v); late ? setTimeout(() => set(v), late) : set(v) }} onRepeatChange={(r) => log('repeat', r)} onShuffleChange={(s) => log('shuffle', s)} trackActions={(t) => [{ label: 'Learned', onSelect: () => { log('learned', t.id); sd((d) => [...d, t.id]) } }]} className="w-full" /><button id="after">after</button></main>
}
export const CourseLate = () => <Course late={150} />
export const CourseLong = () => <Course many={70} />
