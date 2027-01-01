'use client'
// A translator's desk: the chapters of a book, a text in two languages, a proposal by a machine.
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMenuCheckboxItem, GlassMenuItem, GlassMenuSeparator, GlassMenuShortcut } from '@/components/liquid-glass/glass-menu'
import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassPromptInput, GlassPromptModel } from '@/components/liquid-glass/glass-prompt-input'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTrace, type GlassTraceStep } from '@/components/liquid-glass/glass-trace'
import { GlassTreeView, moveTreeItem, renameTreeItem, type GlassTreeItem } from '@/components/liquid-glass/glass-tree-view'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const start: GlassTreeItem[] = [{ value: 'one', label: 'Part one', children: [{ value: 'c1', label: 'The harbour' }, { value: 'c2', label: 'A letter' }, { value: 'c3', label: 'Snow' }] }, { value: 'two', label: 'Part two', children: [{ value: 'c4', label: 'The ferry' }] }]
const src: Record<string, string> = { c1: 'The harbour was empty but for one boat.', c2: 'She read the letter twice and put it in the stove.', c3: 'In the night the snow came without a sound.', c4: 'The ferry left an hour late.' }
export function App() {
  const [tree, setTree] = useState<GlassTreeItem[] | null>(null), [at, setAt] = useState<string | null>('c1'), [text, setText] = useState<Record<string, string>>({ c1: '<p>Der Hafen war leer bis auf ein Boot.</p>' }), [title, setTitle] = useState('The ferry man'), [langs, setLangs] = useState<string[]>(['de']), [words, setWords] = useState(true)
  const [steps, setSteps] = useState<GlassTraceStep[]>([]), [busy, setBusy] = useState(false), [offer, setOffer] = useState<string | null>(null), [send, setSend] = useState(false), [model, setModel] = useState('slow'), fails = useRef(0), stop = useRef(false)
  useEffect(() => { void wait(900).then(() => setTree(start)) }, [])
  useShortcut('mod+shift+e', () => setSend(true))
  const all = Object.keys(src), done = all.filter((c) => (text[c] ?? '').replace(/<[^>]*>/g, '').trim()).length
  const ask = async (q: string) => { stop.current = false; setBusy(true); setOffer(null); setSteps([{ id: 'r', kind: 'read', title: 'Read the chapter', status: 'running' }]); await wait(600); if (stop.current) return
    if (!fails.current++) { setSteps([{ id: 'r', kind: 'read', title: 'Could not read the chapter', status: 'failed' }]); setBusy(false); toast.error('No answer. Ask again.'); return }
    setSteps([{ id: 'r', kind: 'read', title: 'Read the chapter', duration: 600 }, { id: 't', kind: 'think', title: 'Weighed the words', status: 'running', detail: 'Old or new?' }]); await wait(700); if (stop.current) return
    setSteps((s) => s.map((x) => ({ ...x, status: 'done' as const, duration: 700 }))); setBusy(false); setOffer(`<p>${q}: ${src[at!] ?? ''}</p>`) }
  const clear = () => { const was = text; setText({ ...text, [at!]: '' }); toast('Emptied', { action: { label: 'Undo', onAction: () => setText(was) } }) }
  return <main className="flex min-h-screen flex-col gap-3 bg-white p-3 text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
    <div className="flex flex-wrap items-center gap-3"><GlassMenubar aria-label="Desk"><GlassMenubarMenu><GlassMenubarTrigger>Book</GlassMenubarTrigger><GlassMenubarContent><GlassMenuItem shortcut="mod+shift+e" onSelect={() => setSend(true)}>Send to the publisher<GlassMenuShortcut /></GlassMenuItem><GlassMenuSeparator /><GlassMenuItem destructive disabled={!at} onSelect={clear}>Empty this chapter</GlassMenuItem></GlassMenubarContent></GlassMenubarMenu><GlassMenubarMenu><GlassMenubarTrigger>View</GlassMenubarTrigger><GlassMenubarContent><GlassMenuCheckboxItem value="w" checked={words} onCheckedChange={setWords}>Count of words</GlassMenuCheckboxItem></GlassMenubarContent></GlassMenubarMenu></GlassMenubar>
      <GlassEditableText as="h1" label="Title" className="text-2xl font-semibold" value={title} onSave={async (v) => { await wait(400); if (/x/.test(v)) throw new Error('no'); setTitle(v) }} errorLabel="The publisher says no." /><span className="ms-auto flex items-center gap-2"><GlassProgressCircle size="sm" value={done} max={all.length} segments={all.length} aria-label="Chapters done" />{done} of {all.length}</span></div>
    <GlassResizablePanels storageKey="desk" className="min-h-0 flex-1" style={{ height: 480 }}><GlassResizablePanel defaultSize="230px" minSize="150px" maxSize={45} collapsible className="p-2">{tree ? <GlassTreeView aria-label="Chapters" defaultExpanded={['one']} items={tree} value={at} onValueChange={(v: any) => setAt(v)} onMove={(v, to) => setTree(moveTreeItem(tree, v, to))} onRename={(v, l) => setTree(renameTreeItem(tree, v, l))} /> : <div className="grid gap-2">{[0, 1, 2].map((i) => <GlassSkeleton key={i} className="h-8" />)}</div>}</GlassResizablePanel><GlassResizableHandle label="Resize the chapters" />
      <GlassResizablePanel minSize={40} className="overflow-y-auto p-3">{at && src[at] ? <div className="grid grid-cols-[minmax(0,1fr)] gap-3"><p className="text-lg">{src[at]}</p><GlassRichTextEditor key={at} aria-label="Translation" value={text[at] ?? ''} onValueChange={(v) => setText((t) => ({ ...t, [at]: v }))} placeholder="Your words" />{words && <p data-count="" className="text-sm opacity-70">{(text[at] ?? '').replace(/<[^>]*>/g, ' ').split(/\s+/).filter(Boolean).length} words</p>}
        {steps.length > 0 && <GlassTrace steps={steps} running={busy} />}{offer && <div className="grid gap-2"><div data-offer="" dangerouslySetInnerHTML={{ __html: offer }} /><GlassPopconfirm title="Put it over your words?" confirmLabel="Put it in" cancelLabel="Keep mine" onConfirm={() => { setText((t) => ({ ...t, [at]: offer })); setOffer(null) }}>Take this</GlassPopconfirm></div>}
        <GlassPromptInput aria-label="Ask for a proposal" placeholder="How should it sound?" onSend={({ text: q }) => void ask(q)} running={busy} onStop={() => { stop.current = true; setBusy(false); setSteps([]) }}><GlassPromptModel models={[{ value: 'slow', label: 'Careful' }, { value: 'fast', label: 'Quick' }]} value={model} onValueChange={setModel} /></GlassPromptInput></div> : <p className="opacity-70">Choose a chapter.</p>}</GlassResizablePanel></GlassResizablePanels>
    <GlassDialog open={send} onOpenChange={setSend}><GlassDialogContent><GlassDialogTitle>Send {title}</GlassDialogTitle><GlassDialogDescription>{all.length - done ? `${all.length - done} chapters are still empty.` : 'All chapters are there.'}</GlassDialogDescription><GlassField name="langs"><GlassFieldLabel>Languages</GlassFieldLabel><GlassMultiSelect options={[{ value: 'de', label: 'German' }, { value: 'ka', label: 'Georgian' }, { value: 'pt', label: 'Portuguese' }]} selectAll value={langs} onValueChange={setLangs} className="w-full" /></GlassField><GlassDialogFooter><GlassDialogClose>Not yet</GlassDialogClose><GlassDialogClose variant="solid" disabled={!langs.length} onClick={() => toast.success(`Sent in ${langs.length}`)}>Send</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog><GlassToaster />
    <output hidden data-state="">{JSON.stringify({ at, text, title, langs, busy, offer: !!offer, send, tree: tree?.map((t) => t.label + ':' + t.children?.map((c) => c.label)) })}</output></main>
}
