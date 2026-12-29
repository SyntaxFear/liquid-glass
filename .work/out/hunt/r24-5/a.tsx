import { useEffect, useState } from 'react'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassCardInput, type GlassCardValue } from '@/components/liquid-glass/glass-card-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const W = window as any; W.said = []
const say = (...a: any[]) => W.said.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
// loads words from a server, sets lang on the page
export function Lang() {
  const [l, set] = useState('en'); const [words, setWords] = useState('Hello en')
  useEffect(() => { let on = true; document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr'; wait(200).then(() => on && setWords('Hello ' + l)); return () => { on = false } }, [l])
  return <header className="flex items-center gap-3"><p id="w">{words}</p><GlassLanguageSwitcher languages={['en', 'de', 'ka', 'pt-BR', 'ar']} value={l} onValueChange={(v) => { say(v); set(v) }} /><GlassLanguageSwitcher display="code" languages={['en', 'de', 'ka', 'pt-BR', 'ar']} value={l} onValueChange={set} /></header>
}
export function LangSaved() { // saved on the server first, then shown
  const [l, set] = useState('en')
  return <GlassDialog><GlassDialogTrigger>Settings</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Settings</GlassDialogTitle><GlassLanguageSwitcher id="ls" languages={['en', 'de', 'ka']} value={l} onValueChange={async (v) => { say(v); await wait(200); set(v) }} /></GlassDialogContent></GlassDialog>
}
export function Down() {
  const [url, setUrl] = useState<string>()
  return <div className="flex flex-col gap-3"><button id="ready" onClick={() => setUrl('favicon.svg')}>ready</button>
    <GlassDownloadButton id="late" href={url} label="Invoice" onDownloaded={() => say('late done')} onDownloadError={(e) => say('late err', String(e))} />
    <GlassDownloadButton id="gone" href="nothing-here.pdf" onDownloadError={(e) => say('err', String(e))} />
    <GlassDownloadButton id="real" href="favicon.svg" onDownloaded={() => say('real done')} />
    <GlassDownloadButton id="own" filename="a.txt" onDownload={async ({ progress }) => { for (let i = 0; i <= 10; i++) { progress(i / 10); await wait(80) } return new Blob(['x']) }} onDownloaded={() => say('own done')} />
    <GlassDownloadButton id="off" disabled href="favicon.svg" />
  </div>
}
export function Pay() {
  const [card, setCard] = useState<GlassCardValue | null>(null); const [busy, setBusy] = useState(false)
  return <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Add a card</GlassDialogTitle>
    <GlassForm onSubmit={async (d: any) => { say('sent', card); setBusy(true); await wait(200); setBusy(false); setCard(null) }}>
      <GlassField><GlassFieldLabel>Card</GlassFieldLabel>
        <GlassCardInput required disabled={busy} className="w-full" value={card} onValueChange={(c, d) => { say(c, d); setCard(c) }} />
        <GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
      <GlassFormSubmit>Save</GlassFormSubmit>
    </GlassForm><button id="visa" onClick={() => setCard({ number: '4242424242424242', expiry: '12/34', cvc: '123' })}>saved visa</button></GlassDialogContent></GlassDialog>
}
export function PayPlain() {
  return <form onSubmit={(e) => { e.preventDefault(); say(Object.fromEntries(new FormData(e.currentTarget))) }}><GlassCardInput name="c" required labels={{ numberHint: 'Kartennummer', number: 'Kartennummer', wrongNumber: 'Falsch' } as any} /><button>send</button><button type="reset">reset</button><GlassCardInput id="ro" readOnly value={{ number: '4242424242424242', expiry: '12/34', cvc: '123' }} /></form>
}
