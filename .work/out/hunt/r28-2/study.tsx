import { useState } from 'react'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Switch } from '@/components/liquid-glass/controls/Switch'
const w = window as any
const WORDS = [['Saudade', 'A longing for what is far away'], ['Mångata', 'The road of the moon on water'], ['Komorebi', 'Light through leaves'], ['Hygge', 'A quiet comfort'], ['Fernweh', 'The wish to be far away'], ['Shemomedjamo', 'I did not mean to eat it all']].map(([word, means], i) => ({ word, means, hours: 1 + i * 0.7, mark: 40 + ((i * 17) % 50), tongue: i % 2 ? 'North' : 'South' }))
const Face = ({ children, small }: any) => <div className="flex h-full flex-col justify-between"><p className="pe-8 text-[13px] opacity-70">{small}</p><p className="text-2xl font-semibold">{children}</p></div>
export const Study = () => {
  const [left, setLeft] = useState(WORDS), [known, setKnown] = useState<string[]>([]), [at, setAt] = useState(0), [by, setBy] = useState<'all' | 'left'>('all'), [read, setRead] = useState<number | null>(null)
  const [set, setSet] = useState(false), [hard, setHard] = useState(false)
  Object.assign(w, { left, known, at, read })
  const answer = (word: string) => { setKnown((k) => [...k, word]); setLeft((l) => l.filter((x) => x.word !== word)); toast(`${word} is learned`) }
  const data = by === 'all' ? WORDS : left
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-8 px-4 pb-20">
      <GlassPageHeader title="Words without a twin" description={`${left.length} to go, ${known.length} learned`} actions={<GlassSheet side="bottom"><GlassSheetTrigger asChild><GlassSoftButton size="lg">Learned</GlassSoftButton></GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Learned</GlassSheetTitle><GlassSheetBody><GlassCardStack aria-label="Learned words" className="max-w-72" empty="None yet">{known.map((k) => <GlassFlipCard key={k} variant="bare" controls={false} aria-label={k} className="h-40" front={<div className="size-full rounded-[28px] bg-[#0f766e] p-5 text-white">{k}</div>} back={<div className="size-full rounded-[28px] bg-[#134e4a] p-5 text-white">{WORDS.find((x) => x.word === k)!.means}</div>} />)}</GlassCardStack></GlassSheetBody></GlassSheetContent></GlassSheet>} />
      <div className="grid items-start gap-8 md:grid-cols-2">
        <GlassCardStack aria-label="Words" value={at} onValueChange={setAt} className="mx-auto max-w-80" variant="bare" empty={<GlassButton onClick={() => { setLeft(WORDS); setKnown([]); setAt(0) }}>Start again</GlassButton>}>
          {left.map(({ word, means }) => (
            <GlassFlipCard key={word} aria-label={word} className="h-52 p-5" front={<Face small="What does it mean?">{word}</Face>} back={<div className="flex h-full flex-col justify-between"><p className="pe-8 text-[17px]">{means}</p><GlassSoftButton size="lg" variant="solid" onClick={() => answer(word)}>I know it</GlassSoftButton></div>} />
          ))}
        </GlassCardStack>
        <GlassFlipCard aria-label="Today" className="h-52 p-5" flipped={set} onFlippedChange={(f) => setTimeout(() => setSet(f), 90)} pressable={false} toggleLabel="Settings" front={<Face small="Today">{hard ? '20 words' : '6 words'}</Face>} back={<div className="flex h-full flex-col justify-between"><p>Settings</p><Switch label="More words" checked={hard} onChange={setHard} /><GlassSoftButton size="lg" onClick={() => setSet(false)}>Done</GlassSoftButton></div>} />
      </div>
      <GlassPanel className="flex flex-col gap-5 p-5">
        <GlassTabs aria-label="Which" size="sm" value={by} onValueChange={(v) => { setBy(v); setRead(null) }} options={[{ value: 'all', label: 'All' }, { value: 'left', label: 'To go' }]} />
        <GlassScatterPlot aria-label="Marks by hours" data={data} x="hours" xLabel="Hours" y="mark" yLabel="Mark" label="word" group="tongue" active={read} onActiveChange={setRead} empty="All learned" />
        <GlassTable><GlassTableHeader><GlassTableRow><GlassTableHead>Word</GlassTableHead><GlassTableHead numeric>Mark</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{data.map((d, i) => <GlassTableRow key={d.word} selected={i === read}><GlassTableCell>{d.word}</GlassTableCell><GlassTableCell numeric>{d.mark}</GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable>
      </GlassPanel>
      <GlassAccordion variant="tiles"><GlassAccordionItem value="a"><GlassAccordionTrigger>Bonus card</GlassAccordionTrigger><GlassAccordionContent><GlassFlipCard aria-label="Bonus" className="h-40 w-full p-5" front={<div><p>Bonus</p><button id="inner">Inner</button></div>} back={<GlassInput aria-label="Your word" className="w-full" />} /></GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="b"><GlassAccordionTrigger>How it works</GlassAccordionTrigger><GlassAccordionContent>Press a card.</GlassAccordionContent></GlassAccordionItem></GlassAccordion>
      <button id="end">end</button>
      <GlassToaster side="bottom" />
    </main>
  )
}
