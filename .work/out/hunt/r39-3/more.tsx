import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { pic, seed } from './kit'
const G = [pic('#f6b38b', '#fff1c9', '#2f6f8f'), pic('#24304f', '#ffd98a', '#c8402f')]
const W = ['sea', 'boat', 'harbour', 'evening', 'wind', 'salt'].map((label, i) => ({ label, value: 30 - i * 4 }))
const I = ['a', 'b', 'c'].map((name, i) => ({ name, icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx={12} cy={12} r={4 + i * 2} /></svg> }))
/** A page that lives: a photo that becomes another, a notice that comes over it, a part that was hidden. */
export function Trip() {
  const [photo, setPhoto] = useState(seed.photo ?? 0)
  const [notice, setNotice] = useState(seed.notice ?? false)
  const [part, setPart] = useState<string>(seed.part ?? 'plan')
  const [took, setTook] = useState(seed.took ?? false)
  const [time, setTime] = useState<number | null>(seed.time ?? 5400000)
  return (
    <main className="min-h-dvh bg-cover bg-center px-4 py-6" style={{ backgroundImage: `url("${G[photo]}")` }}>
      <div className="mx-auto grid max-w-4xl gap-5">
        {notice && <GlassPanel className="p-4">The boat leaves an hour later today.</GlassPanel>}
        <div className="flex flex-wrap items-center gap-3">
          <GlassWorkspaceSwitcher workspaces={[{ value: 'a', name: 'Harbour' }, { value: 'b', name: 'Lake' }]} />
          <GlassIconPicker icons={I} defaultValue="b" />
          <GlassThemeSwitcher storageKey={null} />
          <GlassDownloadButton filename="t.txt" onDownload={() => new Promise<void>((d) => setTimeout(d, 700))} />
          <GlassButton onClick={() => setPhoto(1 - photo)}>Photo</GlassButton>
          <GlassButton onClick={() => setNotice(!notice)}>Notice</GlassButton>
          <GlassButton onClick={() => setPart(part === 'plan' ? 'say' : 'plan')}>Part</GlassButton>
        </div>
        <section className={part === 'plan' ? 'grid gap-5 md:grid-cols-2' : 'hidden'}>
          <GlassPanel className="p-4"><GlassDurationPicker aria-label="On the way" value={time} onValueChange={setTime} className="w-full" /></GlassPanel>
          <GlassNumberKeypad letters type="phone" />
          <GlassMonthPicker defaultValue="2026-09" today="2026-10-16" className="w-full" />
          <GlassCoupon variant="glass" offer="$5 off" title="The boat" code="BOAT5" applied={took} onAppliedChange={setTook} onApply={() => true} />
        </section>
        <section className={part === 'say' ? 'grid gap-5 md:grid-cols-2' : 'hidden'}>
          <GlassPanel className="p-4"><GlassWordCloud aria-label="Said" data={W} /></GlassPanel>
          <GlassCallControls showLabels startedAt={null} status="Ready"><GlassCallControl kind="microphone" /><GlassCallControl kind="camera" /></GlassCallControls>
        </section>
      </div>
    </main>
  )
}
