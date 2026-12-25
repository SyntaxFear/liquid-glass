import { useState } from 'react'
import { GlassRichTextEditor, GlassRichText } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { cleanHtml } from '@/components/liquid-glass/glass-editor'
const W: any = typeof window === 'undefined' ? {} : window
W.clean = cleanHtml
const F = ({ children }: any) => <form className="w-full max-w-lg" onSubmit={(e) => { e.preventDefault(); W.sent = Object.fromEntries(new FormData(e.currentTarget)) }}>{children}<button type="submit" id="send">Send</button><button type="reset" id="reset">Reset</button></form>
const all: any = {
  un: () => <F><GlassRichTextEditor id="ed" name="t" onValueChange={(v) => { W.html = v; W.n = (W.n ?? 0) + 1 }} /></F>,
  con: () => { const [v, s] = useState('<h2>Plan</h2><p>One <strong>two</strong> three</p><ul><li>a</li><li>b</li></ul>'); W.set = s; W.v = v; return <F><GlassRichTextEditor id="ed" name="t" value={v} onValueChange={s} /></F> },
  most: () => <F><GlassRichTextEditor id="ed" name="t" maxLength={20} onValueChange={(v) => { W.html = v }} /></F>,
  long: () => <F><GlassRichTextEditor id="ed" name="t" maxRows={6} defaultValue={Array.from({ length: 30 }, (_, i) => `<p>Line ${i} of a long text</p>`).join('')} onValueChange={(v) => { W.html = v }} /></F>,
  dlg: () => <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Write</GlassDialogTitle><GlassRichTextEditor id="ed" defaultValue="<p>Some words that are here to select</p>" onValueChange={(v) => { W.html = v }} /></GlassDialogContent></GlassDialog>,
  plain: () => <div className="w-full"><GlassRichTextEditor id="ed" variant="plain" defaultValue={Array.from({ length: 40 }, (_, i) => `<p>Line ${i} of a long text, with <a href="https://acme.co/${i}">a link</a> in it</p>`).join('')} onValueChange={(v) => { W.html = v }} /></div>,
}
export default all
