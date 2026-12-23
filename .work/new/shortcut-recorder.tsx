import { useShortcut } from '@ui-sdk/react/shortcuts'
import { useState } from 'react'

import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v: unknown) => void (w[name] = [...(w[name] ?? []), v])

export const Basic = () => {
  useShortcut('mod+k', () => log('ran')('mod+k'))
  useShortcut('mod+s', () => log('ran')('mod+s'))
  return <div className="grid gap-4"><GlassShortcutRecorder aria-label="Search" onValueChange={log('said')} onRecordingChange={log('on')} /><button id="next">Next</button></div>
}
export const Many = () => (
  <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
    {(['sm', 'md', 'lg'] as const).map((size) => (
      <div key={size} className="flex gap-4">
        <GlassShortcutRecorder size={size} aria-label={`${size} empty`} />
        <GlassShortcutRecorder size={size} aria-label={`${size} full`} defaultValue="mod+shift+k" />
        <GlassShortcutRecorder size={size} aria-label={`${size} off`} defaultValue="f5" disabled />
      </div>
    ))}
  </div>
)
export const Rules = () => (
  <div className="grid gap-4">
    <GlassShortcutRecorder aria-label="Taken" onValueChange={log('said')} refuse={(keys) => keys === 'mod+k' && 'Used by Search'} />
    <GlassShortcutRecorder aria-label="Bare" bare onValueChange={log('bare')} />
  </div>
)
export const Narrow = () => (
  <div className="grid w-40 gap-4">
    <GlassShortcutRecorder aria-label="Narrow" className="w-full" defaultValue="mod+alt+shift+meta+pagedown" />
    <GlassShortcutRecorder aria-label="Words" className="w-full" placeholder="Press here to record a new shortcut" refuse={() => 'Used by Start a new conversation'} />
  </div>
)
export const InForm = () => {
  const [off, set] = useState(false)
  w.off = set
  return (
    <form onSubmit={(e) => { e.preventDefault(); log('sent')([...new FormData(e.currentTarget)]) }}
      ref={(el) => { if (el && !w.hears) for (const type of ['input', 'change']) el.addEventListener(type, () => log(type + 's')(1)); w.hears = true }}>
      <GlassField name="keys" disabled={off}>
        <GlassFieldLabel>Open search</GlassFieldLabel>
        <GlassShortcutRecorder required onValueChange={log('said')} />
        <GlassFieldError match="valueMissing">Record one.</GlassFieldError>
      </GlassField>
      <button>Save</button><button type="reset">Reset</button>
    </form>
  )
}
export const Refusing = () => {
  const [v, set] = useState<any>('mod+a')
  w.set = set
  return <GlassShortcutRecorder aria-label="No J" value={v} onValueChange={(next) => { log('said')(next); if (!next.endsWith('j')) set(next) }} />
}
export const Late = () => {
  const [v, set] = useState('')
  return <><GlassShortcutRecorder aria-label="Late" value={v} onValueChange={(next) => setTimeout(() => set(next), 80)} /><output>{v}</output></>
}
export const InDialog = () => (
  <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Keys</GlassDialogTitle><GlassShortcutRecorder aria-label="Search" className="w-full" /></GlassDialogContent></GlassDialog>
)
export const Own = () => <><label htmlFor="mine">Mine</label><GlassShortcutRecorder id="mine" ref={(el) => { w.el = el }} data-x="1" className="w-96 rounded-xl" labels={{ press: 'Now' }} placeholder="None" /></>
