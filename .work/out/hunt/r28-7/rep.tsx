// What rounds 22 to 27 repaired, once more in uses of a page.
import { useEffect, useState } from 'react'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
export const Rep = () => {
  const [tabs, setTabs] = useState<GlassBrowserTab[]>([]), [tab, setTab] = useState<string | null>('f7'), [part, setPart] = useState<'a' | 'b'>('a')
  useEffect(() => { const t = setTimeout(() => setTabs(Array.from({ length: 9 }, (_, i) => ({ value: 'f' + i, label: `Chapter ${i + 1}` }))), 500); return () => clearTimeout(t) }, [])
  return <main className="p-4"><GlassTabs aria-label="Part" value={part} onValueChange={setPart} options={[{ value: 'a', label: 'Book' }, { value: 'b', label: 'Votes' }]} />
    <div className="mt-4" hidden={part === 'b'}><GlassBrowserTabs aria-label="Chapters" items={tabs} onItemsChange={setTabs} value={tab} onValueChange={setTab}>{tabs.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value} className="mt-3"><GlassCodeEditor aria-label="Text" maxRows={12} defaultValue={Array.from({ length: 80 }, (_, i) => `${t.label} line ${i}`).join('\n')} /></GlassBrowserTabsPanel>)}</GlassBrowserTabs></div>
    <div className="mt-4 grid gap-3" hidden={part === 'a'}><div className="grid grid-cols-2 gap-3"><GlassPoll question="Wohin geht der Ausflug?" results="always" options={[{ value: 'a', label: 'Gemeinschaftsdachterrasse', votes: 4 }, { value: 'b', label: 'Naturschutzgebiet', votes: 9 }]} /><GlassPoll question="When?" results="always" options={[{ value: 'a', label: 'Wednesday', votes: 4 }, { value: 'b', label: 'Saturday', votes: 9 }]} /></div>
      <GlassTicket title="Night train" description="Coach 7" details={[{ label: 'Date', value: 'Wednesday' }, { label: 'Doors', value: '19:30' }, { label: 'Row', value: 'C' }, { label: 'Platzkategorie', value: '12' }]} code="https://t.example/1" number="N-1" /></div></main>
}
