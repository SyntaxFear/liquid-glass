import { useState, useRef, Fragment } from 'react'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldset, GlassFieldsetLegend, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassInput, GlassInputError } from '@/components/liquid-glass/glass-input'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassTreeView, moveTreeItem, renameTreeItem, createTreeController } from '@/components/liquid-glass/glass-tree-view'
import { GlassTable, GlassTableBody, GlassTableCaption, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow, GlassTableFooter } from '@/components/liquid-glass/glass-table'
import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger, createMenubarController } from '@/components/liquid-glass/glass-menubar'
import { GlassMenuItem, GlassMenuShortcut } from '@/components/liquid-glass/glass-menu'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { createInputController } from '@ui-sdk/react/input'
import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'
import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassMessage, GlassMessageAction } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassTour } from '@/components/liquid-glass/glass-tour'
const W: any = window; W.log = []; const log = (...a: any[]) => W.log.push(a.map((x) => typeof x === 'string' ? x : JSON.stringify(x) ?? 'undef').join(' '))
const I = () => <svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" /></svg>
const ctl = createInputController(); W.ctl = ctl
export function Fields() {
  const [inv, setInv] = useState<string | null>(null); W.setInv = setInv
  return <div className="p-6 grid grid-cols-2 gap-6 items-start"><form id="f" onSubmit={(e) => { e.preventDefault(); log('ok', Object.fromEntries(new FormData(e.currentTarget)) as any) }}>
    <GlassField name="email" id="em"><GlassFieldLabel optional="maybe">Email</GlassFieldLabel><GlassInput type="email" required className="w-full" /><GlassFieldHint>The boarding pass goes here.</GlassFieldHint><GlassFieldError match="valueMissing" onShownChange={(s) => log('shown', s)}>Enter your email address.</GlassFieldError><GlassFieldError match="typeMismatch" hideAfter={600}>Enter a whole email address.</GlassFieldError></GlassField>
    <GlassField orientation="horizontal" name="sw" id="sw"><GlassFieldLabel>Alerts</GlassFieldLabel><Switch label="" /><GlassFieldHint>By mail</GlassFieldHint></GlassField>
    <GlassField disabled name="off"><GlassFieldLabel>Off</GlassFieldLabel><input id="plain" /></GlassField><button>send</button></form>
    <div><GlassField invalid={!!inv} id="mine"><GlassFieldLabel>Tax</GlassFieldLabel><GlassInput className="w-full" /><GlassFieldError>{inv}</GlassFieldError></GlassField><GlassFieldset disabled id="set"><GlassFieldsetLegend>Address</GlassFieldsetLegend><GlassFieldHint>Group hint</GlassFieldHint><GlassFieldRow id="row"><GlassField><GlassFieldLabel>City</GlassFieldLabel><GlassInput className="w-full" /></GlassField><GlassField className="w-40"><GlassFieldLabel>Zip</GlassFieldLabel><GlassInput className="w-full" /></GlassField></GlassFieldRow></GlassFieldset>
    <div id="i" className="flex flex-col gap-3 mt-4"><GlassInput size="lg" aria-label="Site" start="https://" end=".com" controller={ctl} clearLabel="Wipe" onValueChange={(v, d) => { log('v', v, d.reason); if (v.includes('z')) d.cancel() }} inputClassName="italic" /><GlassInput aria-label="No clear" clearable={false} defaultValue="abc" /><GlassInput aria-label="Tint" material="tinted" className="w-40 bg-amber-300" defaultValue="t" readOnly /></div></div></div>
}
const tc = createTreeController(); W.tc = tc
const files = [{ value: 'trip', label: 'Trip', icon: <I />, openIcon: <b>O</b>, children: [{ value: 'packing', label: 'Packing' }, { value: 'budget', label: 'Budget', trailing: 3 }, { value: 'deep', label: 'Deep', children: [{ value: 'd1', label: 'Done' }] }] }, { value: 'empty', label: 'Empty', children: [] }, { value: 'x', label: 'Xeno' }, { value: 'dis', label: 'Dis', disabled: true }]
export function Trees() {
  const [items, setItems] = useState<any[]>(files); const [v, setV] = useState<string | null>('budget'); const [ren, setRen] = useState<string | null>(null); W.setRen = setRen; const n = useRef(0)
  return <div className="p-6 flex gap-6"><GlassTreeView id="t1" aria-label="Files" items={items} defaultExpanded={['trip']} value={v} onValueChange={(x) => { log('v', x); setV(x) }} className="h-80 w-64" onMove={(a, to) => { log('move', a, to); setItems((i) => moveTreeItem(i, a, to)) }} onRename={(a, l) => { log('ren', a, l); setItems((i) => renameTreeItem(i, a, l)) }} renaming={ren} onRenamingChange={setRen} empty="NOTHING" controller={tc} />
    <GlassTreeView id="t2" aria-label="Boxes" multiple checkboxes size="lg" items={files} defaultValue={['d1']} onValueChange={(x) => log('box', x)} variant="glass" className="w-56" /><GlassTreeView id="t3" aria-label="Many" multiple items={files} defaultExpanded={['trip']} onValueChange={(x) => log('many', x)} className="w-56" />
    <GlassTreeView id="t4" aria-label="Load" activation="manual" onValueChange={(x) => log('man', x)} items={[{ value: 'l', label: 'Lazy', children: [] }, { value: 'q', label: 'Q' }]} errorLabel="BROKE" loadChildren={async () => { await new Promise((r) => setTimeout(r, 300)); if (!n.current++) throw new Error('no'); return [{ value: 'k', label: 'Kid' }] }} className="w-56" /></div>
}
export function Tables() { const rows = (n: number) => Array.from({ length: n }, (_, i) => <GlassTableRow key={i} selected={i === 1}><GlassTableHead scope="row">Guest {i}</GlassTableHead><GlassTableCell label="Total" numeric>{i * 100}</GlassTableCell><GlassTableCell label="Note">a note that is long enough to be wide</GlassTableCell><GlassTableCell label="Act" className="whitespace-normal">wrap this long text here please wrap</GlassTableCell></GlassTableRow>)
  const head = <GlassTableHeader><GlassTableRow><GlassTableHead>Guest</GlassTableHead><GlassTableHead numeric>Total</GlassTableHead><GlassTableHead>Note</GlassTableHead><GlassTableHead>Act</GlassTableHead></GlassTableRow></GlassTableHeader>
  return <div className="p-6 grid gap-6 grid-cols-2"><GlassTable id="a" stickyHeader className="max-h-60"><GlassTableCaption>Paid in December</GlassTableCaption>{head}<GlassTableBody>{rows(20)}</GlassTableBody></GlassTable><GlassTable id="b" density="compact" stickyColumn stickyHeader className="max-h-60 w-80">{head}<GlassTableBody>{rows(9)}</GlassTableBody></GlassTable><div style={{ width: 400 }}><GlassTable id="c" stack>{head}<GlassTableBody>{rows(2)}</GlassTableBody><GlassTableFooter><GlassTableRow><GlassTableCell>Sum</GlassTableCell><GlassTableCell numeric label="Total">300</GlassTableCell></GlassTableRow></GlassTableFooter></GlassTable></div><GlassTable id="d" variant="bare" density="relaxed"><GlassTableCaption className="caption-bottom">Under</GlassTableCaption>{head}<GlassTableBody>{rows(2)}</GlassTableBody></GlassTable></div> }
const bar = createMenubarController(); W.bar = bar
export function Mbar() { useShortcut('mod+s', () => log('save key')); useShortcut('f10', () => bar.focus(), { allowInInput: true }); const [w, setW] = useState(600); W.setW = setW
  const menus = (n: string) => ['File', 'Edit', 'View'].map((m, i) => <GlassMenubarMenu key={m} onOpenChange={(o) => log(n + m, o)}><GlassMenubarTrigger disabled={i === 2}>{m}</GlassMenubarTrigger><GlassMenubarContent className="min-w-56"><GlassMenuItem onSelect={() => log('one ' + m)}>{m} one</GlassMenuItem><GlassMenuItem shortcut="mod+s" onSelect={() => log('two ' + m)}>{m} two <GlassMenuShortcut /></GlassMenuItem></GlassMenubarContent></GlassMenubarMenu>)
  return <div className="p-6 grid gap-40"><div id="m" style={{ width: w }}><GlassMenubar aria-label="Editor" controller={bar} loop={false} menuLabel="Menü" className="justify-center">{menus('')}</GlassMenubar></div><div id="off"><GlassMenubar size="lg" disabled>{menus('off')}</GlassMenubar></div><input id="in" /></div> }
export function Toc() { const at = new URLSearchParams(location.search).get('at'); return <div className="flex gap-12"><div className="min-w-0 flex-1"><GlassTableOfContents variant="pill" className={at ? 'top-4' : 'hidden'} /><article>{['Getting there', 'By the sea', 'Food', 'Home'].map((h, i) => { const H: any = i === 1 ? 'h3' : 'h2'; return <Fragment key={h}><H className="scroll-mt-20 text-2xl">{h} <a aria-hidden href="#q">#</a></H><p style={{ height: i === 3 ? 100 : 700 }}>text</p></Fragment> })}</article></div>{!at && <GlassTableOfContents className="top-24 w-56" progress label="Here" size="lg" />}{!at && <GlassTableOfContents id="own" hash={false} items={[{ id: 'food', label: 'My food' }]} className="static w-40" />}</div> }
