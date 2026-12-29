// The settings of a writing app: how it looks (font, code for the theme) with a preview, and its shortcuts, which work in the page.
import { useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
const w = globalThis as any; w.log = []; w.bad = false
const wait = (ms: number) => new Promise<void>((y) => setTimeout(y, ms))
const FIRST: Record<string, string> = { 'New note': 'alt+n', Search: 'mod+k', 'Bold words': 'mod+b', 'Hide the list': '' }
const Bind = ({ keys, run }: { keys: string; run: () => void }) => { useShortcut(keys, (e: any) => { e?.preventDefault?.(); run() }); return null }
export const Prefs = () => {
  const [toast] = useState(() => createToaster()), [tab, setTab] = useState<'look' | 'keys'>('look')
  const [font, setFont] = useState<string | null>('Georgia'), [css, setCss] = useState('.note {\n  line-height: 1.6;\n}')
  const [keys, setKeys] = useState(FIRST), [name, setName] = useState('Mina')
  return (
    <main className="mx-auto max-w-3xl px-4 pb-24">
      {Object.entries(keys).map(([a, k]) => <Bind key={a} keys={k} run={() => { w.log.push('ran ' + a); toast.info(a) }} />)}
      <GlassPageHeader title="Settings" description={`For ${name}, on all machines.`} back={<GlassPageHeaderBack href="#notes">Notes</GlassPageHeaderBack>}
        actions={<GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="lg">More</GlassSoftButton></GlassMenuTrigger><GlassMenuContent align="end"><GlassMenuItem onSelect={() => { setFont(null); setCss(''); setKeys(FIRST) }}>Back to the first</GlassMenuItem><GlassMenuItem>Export</GlassMenuItem></GlassMenuContent></GlassMenu>}>
        <GlassTabs aria-label="Part" value={tab} onValueChange={setTab} options={[{ value: 'look', label: 'Look' }, { value: 'keys', label: 'Shortcuts' }]} />
      </GlassPageHeader>
      {tab === 'look' ? (
        <GlassForm onSubmit={async (v: any) => { w.log.push(JSON.stringify(v)); await wait(600); if (w.bad) return { font: 'This font is not in your plan.', css: 'Line 2 is not known here.' }; toast.success('Saved') }}>
          <div className="grid gap-4 sm:grid-cols-2">
            <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required value={name} onValueChange={setName} className="w-full" /><GlassFieldError match="valueMissing">Enter a name.</GlassFieldError></GlassField>
            <GlassField name="font"><GlassFieldLabel>Font</GlassFieldLabel><GlassFontPicker required value={font} onValueChange={setFont} suggested={['Georgia', 'Courier New']} className="w-full" /><GlassFieldHint>For the notes, not the menus</GlassFieldHint><GlassFieldError match="valueMissing">Choose a font.</GlassFieldError></GlassField>
            <GlassField name="size"><GlassFieldLabel>Size</GlassFieldLabel><GlassSelect label="Size" options={[{ value: 's', label: 'Small' }, { value: 'l', label: 'Large' }]} defaultValue="s" className="w-full" /></GlassField>
          </div>
          <GlassPanel className="p-5"><p id="preview" className="text-2xl" style={{ fontFamily: font ?? undefined }}>The ferry leaves at nine, and we are late.</p></GlassPanel>
          <GlassField name="css"><GlassFieldLabel>Your own style</GlassFieldLabel><GlassCodeEditor lang="css" required value={css} onValueChange={setCss} /><GlassFieldHint>Applies to notes alone.</GlassFieldHint><GlassFieldError match="valueMissing">Write a style, or leave this part.</GlassFieldError></GlassField>
          <div className="flex flex-wrap items-center gap-4"><GlassFormMessage sent="All saved." /><GlassFormReset className="ms-auto" /><GlassFormSubmit pendingLabel="Saving" successLabel="Saved">Save</GlassFormSubmit></div>
        </GlassForm>
      ) : (
        <GlassPanel className="px-5"><div className="divide-y divide-current/15">
          {Object.keys(keys).map((a) => <GlassField key={a} orientation="horizontal" className="py-4"><GlassFieldLabel>{a}</GlassFieldLabel>{a === 'Search' && <GlassFieldHint>In all notes</GlassFieldHint>}<GlassShortcutRecorder placeholder="None" className="w-40 shrink-0 sm:w-56" value={keys[a]} onValueChange={(k) => { w.log.push(`${a}=${k}`); setKeys((all) => ({ ...all, [a]: k })) }} refuse={(k) => { const o = Object.keys(keys).find((x) => x !== a && keys[x] === k); return o ? `Used by ${o}` : null }} /></GlassField>)}
          <GlassField orientation="horizontal" name="hold" className="py-4"><GlassFieldLabel>Also while writing</GlassFieldLabel><Switch label="" checked /></GlassField>
        </div></GlassPanel>
      )}
      <p className="mt-6 text-sm opacity-70">Search with <GlassKbd keys={keys.Search} /></p>
      <GlassDialog><GlassDialogTrigger asChild><GlassButton className="mt-4">Add an action</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Add an action</GlassDialogTitle>
        <GlassField><GlassFieldLabel>Keys</GlassFieldLabel><GlassShortcutRecorder className="w-full" defaultValue="" onValueChange={(k) => w.log.push('dialog ' + k)} /></GlassField><GlassField><GlassFieldLabel>Font of its name</GlassFieldLabel><GlassFontPicker className="w-full" /></GlassField>
        <GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid">Add</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <div className="h-[600px]" /><GlassToaster toaster={toast} side="bottom" align="end" />
    </main>
  )
}
