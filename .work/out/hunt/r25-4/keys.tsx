import { useState } from 'react'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { Spots, InDialog, InSheet, Corner } from './kit'
const de = () => document.documentElement.lang === 'de'
const F = ({ cls, id }: { cls: string; id: string }) => <GlassShortcutRecorder aria-label={`Kürzel ${id}`} className={cls} defaultValue={['head', 'g2', 'side', 'dialog', 'sheet'].includes(id) ? 'mod+alt+shift+pagedown' : ''} placeholder={de() ? 'Tastenkombination aufnehmen' : 'ჩაწერეთ კლავიშების კომბინაცია'} labels={de() ? { press: 'Drücken Sie die Tastenkombination', modifier: 'Zusätzlich Strg oder Alt gedrückt halten' } as any : { press: 'დააჭირეთ კლავიშებს', modifier: 'დაამატეთ Ctrl ან Alt კლავიში' } as any} />
const mk = (cls: string, id: string) => <F key={id} cls={cls} id={id} />
export const Sp = () => <Spots make={mk} />
export const Dl = () => <InDialog make={mk} />
export const Sh = () => <InSheet make={mk} />
export const Co = () => <Corner make={mk} />
// Settings saved to a server that may say no; a form with a required one; reset to the defaults.
export const Prog = () => {
  const D: Record<string, string> = { Open: 'mod+o', Close: 'mod+shift+x' }
  const [v, setV] = useState(D); const [log, setLog] = useState<string[]>([])
  return <form className="grid max-w-xs gap-3 p-4" onSubmit={(e) => { e.preventDefault(); const d = [...new FormData(e.currentTarget).entries()].join(';'); setLog((l) => [...l, 'sent ' + d]) }}>{Object.keys(D).map((k) => <GlassField key={k} name={k}><GlassFieldLabel>{k}</GlassFieldLabel><GlassShortcutRecorder required value={v[k]} onValueChange={(n) => { const was = v[k]; setV((o) => ({ ...o, [k]: n })); setTimeout(() => { if (n === 'mod+alt+q') { setV((o) => ({ ...o, [k]: was })); setLog((l) => [...l, 'no']) } }, 200) }} /></GlassField>)}<button type="button" onClick={() => setV(D)}>Defaults</button><button>Save</button><output>{log.join('|')}</output></form>
}
