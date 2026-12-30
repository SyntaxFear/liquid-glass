import { useState } from 'react'
import { GlassShareSheet, GlassShareSheetTrigger, GlassShareSheetContent, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetActions, GlassShareSheetAction, GlassShareSheetCopy, GlassShareSheetMore } from '@/components/liquid-glass/glass-share-sheet'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const w = () => window as any
const log = (...a: unknown[]) => (w().log ??= []).push(a.map((x) => JSON.stringify(x)).join(' '))
const hang = (o: object) => typeof window !== 'undefined' && Object.assign(w(), o)
const I = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="8" /></svg>
const wait = (ms: number, fail = false) => new Promise((ok, no) => setTimeout(() => (fail ? no(new Error('x')) : ok(0)), ms))
export const Share = () => {
  const [n, setN] = useState(3), [there, put] = useState(true), [open, setO] = useState(false), [title, setT] = useState('Harbour walk'); hang({ setN, put, setO, setT })
  const inside = (k: string) => <GlassShareSheetContent title={title} url="/walks/harbour">
    <GlassShareSheetRow label="People">{Array.from({ length: n }, (_, i) => <GlassShareSheetTarget key={i} label={`P${i}`} shape="circle" onSelect={() => { log(k, 'P' + i); return i === 1 ? wait(600) : i === 2 ? wait(400, true) : undefined }} />)}<GlassShareSheetMore /></GlassShareSheetRow>
    <GlassShareSheetActions><GlassShareSheetCopy onCopied={(t) => log(k, 'copied', t)} /><GlassShareSheetAction icon={<I />} label="Print" onSelect={() => log(k, 'print')} /><GlassShareSheetAction icon={<I />} label="Leave" onSelect={() => put(false)} /></GlassShareSheetActions></GlassShareSheetContent>
  return <div className="flex gap-4 p-10"><ul className="cursor-pointer text-center text-3xl tracking-widest uppercase italic" onClick={() => log('card')}>{there && <GlassShareSheet onOpenChange={(o) => log('one', o)}><GlassShareSheetTrigger>One</GlassShareSheetTrigger>{inside('one')}</GlassShareSheet>}</ul>
    <GlassShareSheet open={open} onOpenChange={(o) => { log('held', o); setO(o) }}><GlassShareSheetTrigger>Held</GlassShareSheetTrigger>{inside('held')}</GlassShareSheet></div>
}
export const Cookies = () => {
  const { choice, ask, forget } = useCookieConsent(), [there, put] = useState(true), [more, setMore] = useState(false); hang({ put, setMore, forget })
  return <div className="p-10 text-center text-3xl uppercase"><GlassButton onClick={ask}>Cookies</GlassButton><GlassButton onClick={forget}>Forget</GlassButton><p data-choice="">{JSON.stringify(choice)}</p>
    {there && <GlassCookieConsent onConsent={(c) => log(c)} policy={<a href="/privacy">Privacy</a>} categories={[{ id: 'n', label: 'Necessary', description: 'Your basket', required: true }, { id: 's', label: 'Statistics', description: 'Pages read' }, ...(more ? [{ id: 'm', label: 'Marketing' }] : [])]} />}</div>
}
