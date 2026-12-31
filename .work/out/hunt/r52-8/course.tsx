'use client'
// A language course with a tutor: the lesson as a page, a placement test, words to sort, a talk with the tutor, settings.
import { Fragment, useEffect, useRef, useState } from 'react'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionList, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassAttachment } from '@/components/liquid-glass/glass-attachment'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger, GlassReadMore } from '@/components/liquid-glass/glass-collapsible'
import { GlassDropdownMenu } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'
import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassNavigationMenu, GlassNavigationMenuContent, GlassNavigationMenuItem, GlassNavigationMenuLink, GlassNavigationMenuTrigger } from '@/components/liquid-glass/glass-navigation-menu'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassQuestionnaire } from '@/components/liquid-glass/glass-questionnaire'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassTrace, type GlassTraceStep } from '@/components/liquid-glass/glass-trace'
void GlassDropdownMenu
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const right = ['me', 'var', 'studenti']
const PARTS = ['Hello', 'Verbs', 'Cases', 'Numbers', 'Practice']
type Line = { id: number; me: boolean; text: string; steps?: GlassTraceStep[]; running?: boolean; file?: string; mood?: string }
export function App() {
  const [page, setPage] = useState('lesson')
  const [level, setLevel] = useState<string | null>(null)
  const [words, setWords] = useState([{ value: 'studenti', label: 'studenti' }, { value: 'me', label: 'me' }, { value: 'var', label: 'var' }])
  const [points, setPoints] = useState(120)
  const [lines, setLines] = useState<Line[]>([{ id: 0, me: false, text: 'Gamarjoba! What shall we do today?' }])
  const [busy, setBusy] = useState(false)
  const [slow, setSlow] = useState(false)
  const [size, setSize] = useState<string | null>('m')
  const [done, setDone] = useState<string[]>([])
  const [stars, setStars] = useState<number | null>(null)
  const stop = useRef(0)
  const n = useRef(0)
  useEffect(() => () => { stop.current++ }, [])
  const ask = async (text: string, file?: string) => {
    const turn = ++stop.current, id = (n.current += 2)
    setLines((l) => [...l, { id: id - 1, me: true, text, file }, { id, me: false, text: '', running: true, steps: [{ id: 'a', title: 'Looking it up', status: 'running' }] }]); setBusy(true)
    const now = (x: Partial<Line>) => setLines((l) => l.map((y) => (y.id === id ? { ...y, ...x } : y)))
    await wait(900); if (turn !== stop.current) return
    if (text.includes('fail')) { now({ running: false, steps: [{ id: 'a', title: 'Looking it up', status: 'failed' }], text: 'That did not work.' }); setBusy(false); return }
    for (let i = 1; i <= 24; i++) { await wait(60); if (turn !== stop.current) return; now({ running: false, steps: [{ id: 'a', title: 'Looked it up', status: 'done' }], text: Array(i).fill('A verb goes to the end here.').join(' ') }) }
    setBusy(false)
  }
  const go = (p: string) => (e?: any) => { e?.preventDefault?.(); setPage(p) }
  return <>
    <GlassNavbar><GlassNavbarBrand href="#">Deda Ena</GlassNavbarBrand><span className="ms-auto text-sm"><GlassNumberTicker value={points} /> points</span></GlassNavbar>
    <div className="flex justify-center p-3"><GlassNavigationMenu aria-label="Course">
      <GlassNavigationMenuItem><GlassNavigationMenuTrigger>Learn</GlassNavigationMenuTrigger><GlassNavigationMenuContent className="w-72"><GlassNavigationMenuLink href="#" onClick={go('lesson')} description="Read it">Lesson</GlassNavigationMenuLink><GlassNavigationMenuLink href="#" onClick={go('sort')} description="Put words in order">Sentences</GlassNavigationMenuLink></GlassNavigationMenuContent></GlassNavigationMenuItem>
      <GlassNavigationMenuItem><GlassNavigationMenuLink href="#" onClick={go('test')} current={page === 'test'}>Test</GlassNavigationMenuLink></GlassNavigationMenuItem>
      <GlassNavigationMenuItem><GlassNavigationMenuLink href="#" onClick={go('tutor')} current={page === 'tutor'}>Tutor</GlassNavigationMenuLink></GlassNavigationMenuItem>
    </GlassNavigationMenu></div>
    <main className="mx-auto max-w-3xl p-4 pb-24">
      {page === 'lesson' && <div className="flex gap-8"><article id="lesson" className={`min-w-0 flex-1 ${size === 'l' ? 'text-lg' : ''}`}>
        <div className="flex flex-wrap items-center gap-3"><GlassToggleGroup aria-label="Size of the words" value={size} onValueChange={setSize}><GlassToggleGroupItem value="m">A</GlassToggleGroupItem><GlassToggleGroupItem value="l">Aa</GlassToggleGroupItem></GlassToggleGroup><Switch label="Slowly" checked={slow} onChange={setSlow} /><GlassTooltip><GlassTooltipTrigger><GlassButton size="sm">Hint</GlassButton></GlassTooltipTrigger><GlassTooltipContent>Press <GlassKbd keys="mod+k" size="sm" /></GlassTooltipContent></GlassTooltip></div>
        <Progress label="Read" value={(done.length / PARTS.length) * 100} />
        {PARTS.map((t) => <section key={t} className="my-6"><h2 id={t} className="scroll-mt-20 text-xl font-semibold">{t}</h2><GlassReadMore lines={3}><p>{`${t}: `.concat('The words of this part are many and long, and they go on. '.repeat(9))}</p></GlassReadMore><Checkbox label={`${t} is read`} checked={done.includes(t)} onChange={(c) => { setDone((d) => (c ? [...d, t] : d.filter((x) => x !== t))); setPoints((p) => p + (c ? 10 : -10)) }} /></section>)}
        <GlassSeparator>Grammar</GlassSeparator>
        <GlassAccordion defaultValue={['v']}><GlassAccordionList aria-label="Grammar"><GlassAccordionItem value="v"><GlassAccordionTrigger>Verbs</GlassAccordionTrigger><GlassAccordionContent><p>They come last.</p></GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="c"><GlassAccordionTrigger>Cases</GlassAccordionTrigger><GlassAccordionContent><p>Seven of them.</p></GlassAccordionContent></GlassAccordionItem></GlassAccordionList></GlassAccordion>
        <GlassCollapsible className="mt-4"><GlassCollapsibleTrigger>For nerds</GlassCollapsibleTrigger><GlassCollapsibleContent><GlassCodeBlock lang="ts" code={'const verb = root + ending\nexport default verb'} /></GlassCollapsibleContent></GlassCollapsible>
        <div className="mt-6 flex items-center gap-3"><GlassRating aria-label="Was it any good?" value={stars} onValueChange={setStars} /></div>
      </article><GlassTableOfContents from="#lesson" className="w-40 max-sm:hidden" hash={false} /></div>}
      {page === 'sort' && <div className="grid max-w-md gap-4"><p>I am a student</p><GlassSortableList aria-label="Words" items={words} onItemsChange={setWords} />
        <GlassActionButton onAction={async () => { await wait(500); if (words.map((w) => w.value).join() !== right.join()) throw new Error('wrong'); setPoints((p) => p + 50) }} pendingLabel="Looking" successLabel="Right" errorLabel="Not yet">Check it</GlassActionButton></div>}
      {page === 'test' && <GlassQuestionnaire aria-label="Placement test" questions={[{ id: 'how', title: 'How much do you know?', required: true, options: [{ value: 'none', label: 'Nothing' }, { value: 'some', label: 'A little' }] }, { id: 'why', type: 'multiple', title: 'What for?', options: [{ value: 'work', label: 'Work' }, { value: 'love', label: 'Love' }] }, { id: 'time', type: 'scale', title: 'Hours a week?', max: 5 }, { id: 'more', type: 'text', title: 'Anything else?' }]} onComplete={async (a) => { await wait(400); setLevel(String(a.how)); toast.success('Your level is saved'); setPage('tutor') }} />}
      {page === 'tutor' && <div className="grid grid-cols-[minmax(0,1fr)] gap-3">
        <div className="flex flex-wrap items-center gap-3"><GlassSelect label="Level" placeholder="Level" options={[{ value: 'none', label: 'Beginner' }, { value: 'some', label: 'Some' }]} value={level} onValueChange={setLevel} /><GlassButtonGroup aria-label="Quick"><GlassButtonGroupItem onClick={() => void ask('Explain cases')}>Cases</GlassButtonGroupItem><GlassButtonGroupItem onClick={() => void ask('fail')}>Break it</GlassButtonGroupItem></GlassButtonGroup></div>
        <GlassMessageScroller aria-label="Talk" className="h-96 rounded-[20px] border border-black/10">
          <GlassMarker key="m" sticky>Today</GlassMarker>
          {lines.map((l) => <Fragment key={l.id}>{l.steps && <GlassTrace running={!!l.running} steps={l.steps} />}{l.file && <GlassAttachment file={{ name: l.file, size: 2000 }} />}<GlassMessage from={l.me ? 'me' : 'them'} streaming={!l.me && busy && l === lines.at(-1)} reactions={l.mood ? [{ emoji: l.mood, count: 1, mine: true }] : undefined} onReact={(e) => setLines((all) => all.map((x) => (x.id === l.id ? { ...x, mood: x.mood === e ? undefined : e } : x)))}>{l.text}</GlassMessage></Fragment>)}
        </GlassMessageScroller>
        <GlassEmojiPicker aria-label="Send a smile" onEmojiSelect={(e) => void ask(e)}>Smile</GlassEmojiPicker>
        <GlassPromptInput placeholder="Ask the tutor" accept="image/*" maxFiles={2} running={busy} onStop={() => { stop.current++; setBusy(false) }} onSend={({ text, files }) => void ask(text, files[0]?.file.name)} />
      </div>}
    </main>
    <output data-state="" className="hidden">{JSON.stringify({ page, level, words: words.map((w) => w.value).join(), points, busy, slow, size, done, stars, lines: lines.map((l) => (l.me ? '>' : '<') + l.text.length + (l.mood ?? '')).join() })}</output>
    <GlassToaster />
  </>
}
