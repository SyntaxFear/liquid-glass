import { useEffect, useState } from 'react'
import { Everywhere, LaterTab } from './kit'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
const L: any = { de: ['Stummschalten', 'Kamera ausschalten', 'Bildschirm freigeben', 'Untertitel anzeigen', 'Verlassen'], ka: ['ხმის გამორთვა', 'კამერის გამორთვა', 'ეკრანის გაზიარება', 'სუბტიტრები', 'დატოვება'], ar: ['كتم', 'إيقاف الفيديو', 'مشاركة الشاشة', 'الترجمة', 'مغادرة'], en: [] }
const One = ({ c = '', s = false, size = 'lg' as any }) => { const l = L[document.documentElement.lang]; return <GlassCallControls className={c} showLabels={s} size={size} startedAt={Date.now() - 3 * 3600e3}><GlassCallControl kind="microphone" label={l[0]} level={0.7} shortcut="mod+d" /><GlassCallControl kind="camera" label={l[1]} /><GlassCallControl kind="screen" label={l[2]} disabled /><GlassCallControl kind="captions" label={l[3]} /><GlassCallAction label={l[4]} /></GlassCallControls> }
export const Places = () => <Everywhere of={(c, i) => <One key={i} c={c} s={i % 2 === 1} size={['lg', 'md', 'xl'][i % 3]} />} />
export const Labels = () => <One s size="xl" />
export const Later = () => <LaterTab><One /></LaterTab>
export const Corner = () => <div className="fixed right-0 bottom-0"><One size="md" /></div>
// A meeting: the host mutes everybody, the camera has to be allowed first (refused once), leaving takes a while and fails once
export function Meeting() {
  const [m, setM] = useState(false), [cam, setCam] = useState(true), [why, setWhy] = useState(''), [n, setN] = useState(0), [on, setOn] = useState(true)
  useEffect(() => { const t = setTimeout(() => setM(true), 1500); return () => clearTimeout(t) }, [])
  return on ? <div><GlassCallControls startedAt={new Date()} status={why}><GlassCallControl kind="microphone" pressed={m} onPressedChange={setM} level={0.5} /><GlassCallControl kind="camera" pressed={cam} onPressedChange={(p) => setTimeout(() => { if (n || p) setCam(p); else setWhy('No camera allowed'); setN(1) }, 100)} /><GlassCallAction onAction={() => new Promise<void>((r, j) => setTimeout(() => (why === 'Failed' ? (setOn(false), r()) : j(new Error('x'))), 300))} onActionError={() => setWhy('Failed')} /></GlassCallControls></div> : <p>left</p>
}
export const Labels2 = () => <GlassCallControls showLabels size="xl" startedAt={0}><GlassCallControl kind="microphone" label="Stummschalten" /><GlassCallControl kind="speaker" label="Lautsprecher" /><GlassCallAction label="Auflegen" /></GlassCallControls>
