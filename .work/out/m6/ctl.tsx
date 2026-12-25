import { useState } from 'react'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'
import { GlassEmojiPicker, GlassReactionBar } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassVoiceInput } from '@/components/liquid-glass/glass-voice-input'
const W: any = typeof window === 'undefined' ? {} : window
W.log = []
const L = (n: string) => (v: any) => W.log.push(n + '=' + v)
const F = ({ children }: any) => <form className="flex w-full flex-col items-start gap-6" onChange={(e: any) => W.log.push('form:' + e.target.name)} onSubmit={(e) => { e.preventDefault(); W.sent = Object.fromEntries(new FormData(e.currentTarget)) }}>{children}<div><button type="submit" id="send">Send</button> <button type="reset" id="reset">Reset</button></div></form>
const all: any = {
  knob: () => <F><div id="k1"><GlassKnob name="k" label="Gain" defaultValue={40} marks={[0, 50, 100]} onValueChange={L('k')} onValueCommit={L('K')} /></div><div id="k2"><GlassKnob name="k2" label="Pan" gesture="around" min={-50} max={50} defaultValue={0} onValueCommit={L('P')} /></div></F>,
  rate: () => <F><div id="r1"><GlassRating name="r" allowHalf aria-label="Score" onValueChange={L('r')} /></div><div id="r2"><GlassRating name="q" required aria-label="Q" onValueChange={L('q')} /></div></F>,
  slide: () => { const [v, s] = useState(30); return <F><div id="s1" className="w-80"><RangeSlider label="Volume" value={v} onChange={(x: number) => { s(x); L('s')(x) }} /></div></F> },
  color: () => <F><div id="c1"><GlassColorPicker name="c" label="Colour" defaultValue="#336699" onValueChange={L('c')} onValueCommit={L('C')} {...({ alpha: true } as any)} /></div></F>,
  comp: () => <F><div id="x1" className="h-60 w-96"><GlassCompareSlider className="size-full" before={<div style={{ background: '#c33', height: 240 }} />} after={<div style={{ background: '#36c', height: 240 }} />} onValueChange={L('x')} onValueCommit={L('X')} /></div><div id="x2" className="h-60 w-96"><GlassCompareSlider orientation="vertical" className="size-full" before={<div style={{ background: '#c33', height: 240 }} />} after={<div style={{ background: '#36c', height: 240 }} />} onValueCommit={L('Y')} /></div></F>,
  emoji: () => { const [t, s] = useState(''); return <F><p id="t">{t}</p><GlassEmojiPicker storageKey={null} onEmojiSelect={(e) => s((x) => x + e)} closeOnSelect={false} /><GlassReactionBar storageKey={null} onValueChange={L('re')} /></F> },
  edit: () => <div className="grid w-96 gap-6"><h2><GlassEditableText id="e1" defaultValue="The board of the harbour" onValueChange={L('e')} label="Name" /></h2><GlassEditableText id="e2" as="p" multiline defaultValue={'Line one\nline two'} onValueChange={L('m')} /><GlassEditableText id="e3" as="p" defaultValue="Asks a server" onSave={(v) => new Promise((ok, no) => setTimeout(() => /bad/.test(v) ? no(new Error('x')) : ok(1), 500))} onValueChange={L('p')} /><GlassEditableText id="e4" required as="p" defaultValue="Needed" maxLength={10} onValueChange={L('n')} /></div>,
  editd: () => <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>T</GlassDialogTitle><GlassEditableText id="e1" as="p" defaultValue="In a dialog" onValueChange={L('e')} /></GlassDialogContent></GlassDialog>,
  voice: () => <F><GlassVoiceInput onSend={async (r) => { W.rec = { size: r.blob.size, type: r.blob.type, d: +r.duration.toFixed(1), text: r.text } }} onCancel={() => W.log.push('cancel')} onProblem={L('prob')} maxDuration={3} /></F>,
  voiceh: () => <F><GlassVoiceInput mode="hold" onSend={(r) => { W.log.push('sent ' + r.duration.toFixed(1)) }} onCancel={() => W.log.push('cancel')} /></F>,
}
export default all
