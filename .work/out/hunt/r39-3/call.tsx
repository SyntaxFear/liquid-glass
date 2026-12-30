import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'
import { later, pic, seed } from './kit'
const P = [pic('#f6b38b', '#fff1c9', '#2f6f8f'), pic('#24304f', '#ffd98a', '#111a30'), pic('#e9e2d3', '#d98841', '#3f7a62'), pic('#bfe0ea', '#ffffff', '#5f8f5a')]
const PEOPLE = [
  { id: 'nino', name: 'Nino', stories: [{ id: 'n1', alt: 'A bay', caption: 'Batumi', when: '2h', src: P[0] }, { id: 'n2', alt: 'A street', when: '1h', src: P[1] }] },
  { id: 'mateo', name: 'Mateo', stories: [{ id: 'm1', alt: 'A sofa', caption: 'Home', when: '5h', src: P[2] }] },
  { id: 'ines', name: 'Inès', stories: [{ id: 'i1', alt: 'A mountain', when: '8h', src: P[3] }, { id: 'i2', alt: 'Broken', when: '7h', src: '/nothing-here.png' }] },
]
/** People's stories, and a call with the one whose story it is. */
export function Call() {
  const [seen, setSeen] = useState<string[]>(seed.seen ?? [])
  const [on, setOn] = useState<null | 'rings' | number>(seed.on === 'now' ? Date.now() : (seed.on ?? null))
  const [cam, setCam] = useState<boolean>(seed.cam ?? false)
  const [said, setSaid] = useState<string[]>(seed.said ?? [])
  const [replied, setReplied] = useState<string[]>([])
  const [more, setMore] = useState(seed.more ?? false)
  const people = (more ? [...PEOPLE, { id: 'zed', name: 'Zed', stories: [{ id: 'z1', alt: 'Zed', when: '1m', src: P[1] }] }] : PEOPLE).map((p) => ({ ...p, stories: p.stories.map((s) => ({ ...s, seen: seen.includes(s.id) })) }))
  return (
    <main className="min-h-dvh bg-white px-4 py-6 text-neutral-900 dark:bg-[#111214] dark:text-white">
      <div className="mx-auto grid max-w-4xl gap-6">
        <GlassStoryViewer people={people} duration={Infinity} onSeen={(s) => setSeen((was) => (was.includes(s.id) ? was : [...was, s.id]))}
          actions={(person) => <form className="flex w-full gap-2" onSubmit={(e) => { e.preventDefault(); const f = e.currentTarget; const t = String(new FormData(f).get('reply')); setReplied((r) => [...r, `${person.name}: ${t}`]); f.reset() }}><GlassInput name="reply" aria-label="Reply" placeholder={`Reply to ${person.name}`} className="min-w-0 flex-1" /><GlassButton type="submit">Send</GlassButton></form>} />
        <p data-replied>{replied.join(', ')}</p>
        <section data-film className="relative isolate h-[34rem] overflow-clip rounded-[28px] bg-cover bg-center" style={{ backgroundImage: `url("${cam ? P[1] : P[0]}")` }}>
          <div className="absolute inset-x-0 top-5 flex justify-center"><GlassPanel className="flex items-center gap-2 px-4 py-2"><GlassStatusDot tone={on ? 'green' : undefined} />{on ? (on === 'rings' ? 'Calling' : 'In a call') : 'Nobody'}</GlassPanel></div>
          {on === null ? (
            <GlassCallControls className="absolute inset-x-0 bottom-6" size="xl" showLabels status="Nino is there"><GlassCallAction kind="answer" label="Call" onAction={async () => { await later(0, 700); setOn(Date.now()) }} /></GlassCallControls>
          ) : (
            <GlassCallControls key="in" className="absolute inset-x-0 bottom-6" startedAt={on === 'rings' ? null : on}>
              <GlassCallControl kind="microphone" shortcut="mod+d" autoFocus />
              <GlassCallControl kind="camera" pressed={cam} onPressedChange={setCam} />
              <GlassCallControl kind="hand" onPressedChange={(h) => setSaid((s) => [...s, h ? 'Hand up' : 'Hand down'])} />
              <GlassCallAction onAction={() => { setOn(null); setSaid((s) => [...s, 'Left']) }} />
            </GlassCallControls>
          )}
        </section>
        {said.map((s, i) => <GlassPanel key={i} data-said className="flex items-center justify-between p-3">{s}<GlassSoftButton size="sm" onClick={() => setSaid((all) => all.filter((_, k) => k !== i))}>Remove</GlassSoftButton></GlassPanel>)}
        <GlassButton className="w-fit" onClick={() => setMore((m: boolean) => !m)}>{more ? 'Unfollow Zed' : 'Follow Zed'}</GlassButton>
        <GlassCoupon variant="glass" offer="1 hour" title="Calls abroad" code="CALL60" onApply={() => later(true, 400)} />
      </div>
    </main>
  )
}
