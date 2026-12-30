import { useRef, useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'
import { GlassLyrics, parseLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassTooltip } from '@/components/liquid-glass/glass-tooltip'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v?: unknown) => void (w[name] = [...(w[name] ?? []), v])
const FONTS = [{ family: 'Inter' }, { family: 'Loma', category: 'Sans serif' }, { family: 'DejaVu Serif', category: 'Serif' }, { family: 'Icons', symbols: true, label: 'Our icons' }, { family: 'Brand', css: 'var(--font-brand)', label: 'Our brand' }, { family: 'FreeSans', category: 'Sans serif' }]

export const FontProps = () => {
  const [v, set] = useState<string | null>('Loma')
  return (
    <div className="flex w-full flex-col items-start gap-4">
      <GlassFontPicker aria-label="A" id="mine" data-x="1" title="t" fonts={FONTS} suggested={['Icons', 'Loma']} loadFont={log('asked')} value={v} onValueChange={(f) => { log('said')(f); set(f) }} size="sm" placeholder="Pick" empty="Nix" start={<b id="st">F</b>} clearLabel="Weg" announcement={(c: any) => { log('ann')(Object.keys(c)); return 'Hallo ' + JSON.stringify(c).length }} inputClassName="italic" onBlur={log('blurs')} onFocus={log('focuss')} className="w-80" />
      <GlassFontPicker aria-label="B" fonts={FONTS} clearable={false} defaultValue="Brand" size="lg" />
      <GlassFontPicker aria-label="C" fonts={FONTS} readOnly defaultValue="Loma" />
      <GlassFontPicker aria-label="D" fonts={FONTS} disabled defaultValue="Loma" />
      <GlassFontPicker aria-label="E" fonts={['One', 'Two']} suggested={['Two']} />
      <GlassFontPicker aria-label="F" />
    </div>
  )
}
export const FontForm = () => (
  <div>
    <form id="f1" onSubmit={(e) => { e.preventDefault(); log('sent')([...new FormData(e.currentTarget)]) }}><button>Send</button><button type="reset">Reset</button></form>
    <GlassFontPicker aria-label="A" form="f1" name="font" required fonts={FONTS} loadFont={log('asked')} defaultValue="Loma" />
  </div>
)
export const Keys = () => {
  const [keys, set] = useState('mod+k'); const [n, sn] = useState(0); const [rec, setRec] = useState<boolean[]>([]); const r = useRef<HTMLButtonElement>(null)
  useShortcut(keys, () => sn((x) => x + 1)); useShortcut('mod+s', () => sn((x) => x + 100))
  return (
    <div className="flex w-full flex-col items-start gap-4">
      <output id="n">{n}</output><output id="v">{keys}</output><output id="rec">{JSON.stringify(rec)}</output>
      <GlassShortcutRecorder ref={r} id="mine" data-x="1" title="t" aria-label="Open search" value={keys} onValueChange={(k) => { log('said')(k); set(k) }} onRecordingChange={(b) => setRec((x) => [...x, b])} refuse={(k) => (k === 'mod+j' ? 'Used by Jump' : null)} labels={{ press: 'Drück', modifier: 'Mehr', cannot: 'Nein', clear: 'Weg' }} />
      <button id="next" onClick={() => r.current?.focus()}>next</button>
      <GlassKbd keys={keys} />
      <GlassTooltip content="Search" shortcut={keys}><button id="tip">tip</button></GlassTooltip>
    </div>
  )
}
export const KeysMore = () => (
  <div className="flex w-full flex-col items-start gap-4">
    <GlassShortcutRecorder aria-label="narrow" defaultValue="mod+alt+shift+meta+k" className="w-48" />
    <GlassShortcutRecorder aria-label="bare" bare defaultValue="space" size="sm" onValueChange={log('said')} />
    <GlassShortcutRecorder aria-label="plain" placeholder="Keine" size="lg" onValueChange={log('said')} />
    <GlassShortcutRecorder aria-label="off" disabled defaultValue="mod+k" name="off" />
    <form onSubmit={(e) => { e.preventDefault(); log('sent')([...new FormData(e.currentTarget)]) }}>
      <GlassField name="search"><GlassFieldLabel>Search keys</GlassFieldLabel><GlassShortcutRecorder required /><GlassFieldHint>Hint</GlassFieldHint><GlassFieldError match="valueMissing">Needed</GlassFieldError></GlassField>
      <GlassShortcutRecorder aria-label="named" name="n2" defaultValue="alt+p" />
      <button>Send</button><button type="reset">Reset</button>
    </form>
  </div>
)
const L = Array.from({ length: 24 }, (_, i) => ({ time: i * 4, text: i % 6 === 5 ? '' : `Line number ${i}` }))
export const Song = () => {
  const [t, set] = useState(20); w.time = set
  return <GlassLyrics id="ly" data-x="1" style={{ marginTop: 3 }} value={t} onValueChange={(v) => { log('said')(v); set(v) }} lines={L} label="Words" pauseLabel="Pause" className="max-w-sm" />
}
export const Read = () => {
  const [t, set] = useState(20); w.time = set
  return <GlassLyrics value={t} lines={L} className="max-w-sm" />
}
export const Text = () => <div className="flex gap-4"><GlassLyrics lines={parseLyrics(`The last tram leaves at two
With nobody but you

Rain writes on every pane
The street, and then again the street
`)} className="w-72" /><GlassLyrics lines={parseLyrics(`[ti:x]
[offset:+500]
[00:12.50]one
[00:01.00][00:20.00]two

[00:05:50]three
[00:07.00]
`)} value={6} size="lg" variant="bare" className="w-72" /><GlassLyrics lines={L} value={20} size="sm" className="h-40 w-60" /></div>
