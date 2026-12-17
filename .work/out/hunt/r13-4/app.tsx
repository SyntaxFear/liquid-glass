// @ts-nocheck
import * as React from 'react'
import { flushSync } from 'react-dom'
import { GlassDialog as D, GlassDialogTrigger as DT, GlassDialogContent as DC, GlassDialogTitle as DTi, GlassDialogDescription as DD, GlassDialogClose as DX, GlassDialogFooter as DF } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetTrigger, GlassSheetContent, GlassSheetTitle, GlassSheetClose, GlassSheetFooter } from '@/components/liquid-glass/glass-sheet'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
const toast = createToaster(), wait = (ms) => new Promise((r) => setTimeout(r, ms)), S = React.useState
const Rows = ({ make }) => { const [rows, set] = S(['Ana', 'Kofi', 'Yuki']); return make(rows, (r) => set((l) => l.filter((x) => x !== r))) }
const scenes = {
  // A row's menu asks first, in an alert, and then the row goes.
  ItemMenuAlert: () => { const [ask, setAsk] = S(null); return <Rows make={(rows, del) => <><GlassItemGroup aria-label="People">{rows.map((r) => <GlassItem key={r} title={r} swipeActions={[{ label: 'Delete', tone: 'red', onSelect: () => setAsk(r) }]} />)}</GlassItemGroup><D alert open={!!ask} onOpenChange={(o) => !o && setAsk(null)}><DC><DTi>Delete {ask}?</DTi><DD>Gone for good.</DD><DF><DX>Keep</DX><DX id="yes" variant="solid" onClick={() => del(ask)}>Delete</DX></DF></DC></D></>} /> },
  ItemMenu: () => <Rows make={(rows, del) => <GlassItemGroup aria-label="People">{rows.map((r) => <GlassItem key={r} title={r} swipeActions={[{ label: 'Delete', tone: 'red', onSelect: () => del(r) }]} />)}</GlassItemGroup>} />,
  RowMenuAlert: () => { const [ask, setAsk] = S(null); return <Rows make={(rows, del) => <><ul>{rows.map((r) => <li key={r}>{r} <GlassMenu><GlassMenuTrigger size="sm">Of {r}</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => setAsk(r)}>Delete</GlassMenuItem></GlassMenuContent></GlassMenu></li>)}</ul><D alert open={!!ask} onOpenChange={(o) => !o && setAsk(null)}><DC><DTi>Delete {ask}?</DTi><DD>Gone for good.</DD><DF><DX>Keep</DX><DX id="yes" variant="solid" onClick={() => del(ask)}>Delete</DX></DF></DC></D></>} /> },
  RowPopconfirm: () => <Rows make={(rows, del) => <ul>{rows.map((r) => <li key={r}>{r} <GlassPopconfirm size="sm" title="Sure?" confirmLabel="Delete" onConfirm={() => del(r)}>Delete {r}</GlassPopconfirm></li>)}</ul>} />,
  ItemPopconfirm: () => <Rows make={(rows, del) => <GlassItemGroup aria-label="People">{rows.map((r) => <GlassItem key={r} title={r} actions={<GlassPopconfirm asChild title="Sure?" confirmLabel="Delete" onConfirm={() => del(r)}><GlassSoftButton size="sm">Delete {r}</GlassSoftButton></GlassPopconfirm>} />)}</GlassItemGroup>} />,
  // A form in a dialog with a menu-like field, refused by the server, then taken; the dialog closes by itself.
  FormDialog: () => { const [o, s] = S(false), n = React.useRef(0); return <D open={o} onOpenChange={s}><DT id="open">Invite</DT><DC><DTi>Invite</DTi><GlassForm onSubmit={async () => { await wait(300); if (!n.current++) return { mail: 'Already a member.' }; s(false) }} className="flex flex-col gap-4"><GlassField name="mail"><GlassFieldLabel>Mail</GlassFieldLabel><GlassInput type="email" required className="w-full" /><GlassFieldError /></GlassField><DF><DX>Cancel</DX><GlassFormSubmit>Send</GlassFormSubmit></DF></GlassForm></DC></D> },
  // Saving in the inner one shuts both.
  Both: () => { const [a, sa] = S(false), [b, sb] = S(false); return <D open={a} onOpenChange={sa}><DT id="open">Edit</DT><DC><DTi>Edit</DTi><D alert open={b} onOpenChange={sb}><DT id="in">Discard</DT><DC><DTi>Discard?</DTi><DD>x</DD><DF><DX>Keep</DX><GlassSoftButton id="yes" onClick={() => { sb(false); sa(false) }}>Discard</GlassSoftButton></DF></DC></D></DC></D> },
  // One dialog takes the place of the other.
  Swap: () => { const [k, s] = S(null); return <><GlassSoftButton id="open" onClick={() => s('a')}>Start</GlassSoftButton><D open={k === 'a'} onOpenChange={(o) => !o && s((x) => (x === 'a' ? null : x))}><DC><DTi>One</DTi><GlassSoftButton id="yes" onClick={() => s('b')}>Next</GlassSoftButton></DC></D><D open={k === 'b'} onOpenChange={(o) => !o && s(null)}><DC><DTi>Two</DTi><DX id="yes2">Done</DX></DC></D></> },
  // The words of the dialog change: steps.
  Steps: () => { const [n, s] = S(0); return <D><DT id="open">Setup</DT><DC><DTi>Step {n + 1}</DTi>{n === 0 ? <GlassSoftButton key="a" id="yes" onClick={() => s(1)}>Go on</GlassSoftButton> : <GlassInput key="b" aria-label="Name" />}<DX>Close</DX></DC></D> },
  // Things that can be taken away.
  Chips: () => <Rows make={(rows, del) => <GlassChipGroup aria-label="Chips">{rows.map((r) => <GlassChip key={r} onRemove={() => del(r)}>{r}</GlassChip>)}</GlassChipGroup>} />,
  Files: () => <Rows make={(rows, del) => <GlassAttachmentGroup aria-label="Files">{rows.map((r) => <GlassAttachment key={r} file={{ name: r + '.pdf', size: 100, type: 'application/pdf' }} onRemove={() => del(r)} />)}</GlassAttachmentGroup>} />,
  Alert: () => <><GlassAlert title="Heads up" dismissible>Words</GlassAlert><GlassSoftButton>Next one</GlassSoftButton></>,
  Toast: () => <GlassSoftButton id="open" onClick={() => toast('Saved it', { duration: 60000, action: { label: 'Undo', onAction: () => { window.undone = true } } })}>Save</GlassSoftButton>,
  Pending: () => <GlassActionButton size="sm" onAction={() => wait(500)} pendingLabel="Sending" successLabel="Sent">Send</GlassActionButton>,
  TriggerOff: () => { const [b, s] = S(false); return <D><DT id="open" disabled={b}>Publish</DT><DC><DTi>Publish?</DTi><DX id="yes" onClick={() => { s(true); setTimeout(() => s(false), 1500) }}>Publish</DX></DC></D> },
}
export function App() {
  const [at, set] = S(null); React.useEffect(() => { window.show = (x) => flushSync(() => set(x)); window.names = Object.keys(scenes) }, []); const C = at && scenes[at]
  return <main style={{ padding: 40 }}><button id="first">Page first</button><GlassToaster toaster={toast} />{at && <GlassSheet key={at}><GlassSheetTrigger id="t1">Open sheet</GlassSheetTrigger><GlassSheetContent id="sheet"><GlassSheetTitle>The sheet</GlassSheetTitle><GlassSoftButton id="before">Before</GlassSoftButton><div id="thing"><C /></div><GlassSheetFooter><GlassSheetClose id="after">Close</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>}</main>
}
