import { useState } from 'react'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
type S = Record<string, any>
const init = (): S => JSON.parse(new URLSearchParams(location.search).get('d')!.split('/').slice(2).join('/') || '{}')
const pic = (a: string, b: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160"><path fill="${a}" d="M0 0h90v160H0z"/><circle cx="74" cy="14" r="11" fill="#fff"/><path fill="${b}" d="M0 88 60 60 90 100v60H0z"/></svg>`)}`
const st = (id: string, a: string, b: string, caption?: string) => ({ id, alt: id, src: pic(a, b), caption, when: '2h' })
const nino = { id: 'nino', name: 'Nino', stories: [st('bay', '#f6b38b', '#2f6f8f', 'Batumi'), st('lamp', '#24304f', '#ffd98a')] }
const mateo = { id: 'mateo', name: 'Mateo', stories: [st('pass', '#bfe0ea', '#5f8f5a', 'Four hours up'), st('tent', '#1c2447', '#f2b93b')] }
const ines = { id: 'ines', name: 'Inès', stories: [st('cups', '#c96f4a', '#f3e6d0', 'You are late')] }
const PEOPLE: S = { a: [nino, mateo, ines], less: [nino, ines], one: [{ ...nino, stories: nino.stories.slice(1) }], turned: [ines, mateo, nino], none: [] }
export const SV = () => { const [s, set] = useState<S>(init); const put = (p: S) => set((w) => ({ ...w, ...p })); (window as any).put = put
  return <div style={{ padding: 20, minHeight: 380, background: 'linear-gradient(120deg,#ffb457,#5b7bff)' }}><GlassStoryViewer people={PEOPLE[s.data ?? 'a']} duration={Infinity} open={s.open} onOpenChange={(open) => put({ open })} person={s.person ?? 'nino'} onPersonChange={(person) => put({ person })} actions={s.actions ? <GlassSoftButton>Reply</GlassSoftButton> : undefined} /></div> }
const W = [['quiet', 64], ['breakfast', 41], ['garden', 27], ['sea', 22]]
export const WT = () => { const [s, set] = useState<S>(init); (window as any).put = (p: S) => set((w) => ({ ...w, ...p })); return <GlassWordCloud aria-label="Words" active={0} data={W.map(([label, value]: any) => ({ label, value, tone: label === 'quiet' ? s.tone : undefined }))} /> }
export const FT = () => { const [s, set] = useState<S>(init); (window as any).put = (p: S) => set((w) => ({ ...w, ...p })); return <GlassFlowDiagram aria-label="Order" active="Pack" data={[{ from: 'Order', to: 'Pack' }, { from: 'Pack', to: 'Send' }]} nodes={[{ id: 'Pack', tone: s.tone, label: s.label, description: s.text ?? 'By hand', icon: s.icon ? <b>*</b> : undefined }]} /> }
