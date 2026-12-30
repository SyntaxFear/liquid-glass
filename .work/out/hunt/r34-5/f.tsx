import { useState } from 'react'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetMore, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger, createDrawerController } from '@/components/liquid-glass/glass-share-sheet'
import { GlassNotificationBell, GlassNotificationCenter, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassItemAction } from '@/components/liquid-glass/glass-item'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import ShareBasic from '@/docs/demos/glass-share-sheet-basic'
import NotifBasic from '@/docs/demos/glass-notification-center-basic'
import NotifToasts from '@/docs/demos/glass-notification-center-toasts'
import SignBasic from '@/docs/demos/glass-sign-in-buttons-basic'
import SignGlass from '@/docs/demos/glass-sign-in-buttons-glass'
export { ShareBasic, NotifBasic, NotifToasts, SignBasic, SignGlass }
const w = (typeof window === 'undefined' ? {} : window) as any
const drawer = createDrawerController()
export const Share = () => <div>
  <button id="any" onClick={() => drawer.open()}>From anywhere</button>
  <GlassShareSheet controller={drawer}>
    <GlassShareSheetContent title="Harbour walk" url="/walks/harbour" text="Come" preview={<b id="prev">P</b>} closeLabel="Zu" dim={0.7}>
      <GlassShareSheetRow label="Apps">
        <GlassShareSheetTarget label="Ana Beridze" shape="circle" badge={<i id="badge">b</i>} onSelect={() => (w.ana = 1)} />
        <GlassShareSheetTarget label="Mail" icon={<svg />} color="rgb(1, 2, 3)" href="mailto:a@b.c" onSelect={(e) => { e.preventDefault(); w.mail = 1 }} />
        <GlassShareSheetTarget label="Slow" pendingLabel="Läuft" errorLabel="Nicht" onSelect={() => new Promise((_, no) => setTimeout(no, 700))} />
        <GlassShareSheetMore label="Mehr" />
      </GlassShareSheetRow>
      <GlassShareSheetActions size="lg"><GlassShareSheetCopy label="Kopie" successLabel="Kopiert" onCopied={(t) => (w.copied = t)} /><GlassShareSheetCopy label="Wert" value="HELLO" onCopied={(t) => (w.copied2 = t)} />
        <GlassShareSheetAction label="Print" description="On paper" onSelect={() => (w.print = 1)} /><GlassShareSheetAction label="Fails" onSelect={async () => { throw 1 }} /><GlassShareSheetAction label="Off" disabled onSelect={() => (w.off = 1)} /></GlassShareSheetActions>
    </GlassShareSheetContent>
  </GlassShareSheet></div>
const now = Date.now()
const many = [
  { id: '1', title: 'One', group: 'Mail', time: now, description: 'd', type: 'warning' as const }, { id: '2', title: 'Two', group: 'Build', time: now - 5 * 60e3, onSelect: () => (w.two = 1) }, { id: '3', title: 'Three', group: 'Mail', href: '#three', onSelect: (e: any) => e.preventDefault() },
  { id: '4', title: 'Four', group: 'Mail' }, { id: '5', title: 'Five', group: 'Mail', read: true }, ...[6, 7, 8, 9, 10].map((n) => ({ id: '' + n, title: 'Free ' + n })), { id: '11', title: 'Act', group: 'Build', actions: <GlassItemAction onClick={() => (w.act = 1)}>Do</GlassItemAction> },
]
export const Center = () => { const [i, set] = useState<any>(many); w.items = i; return <GlassNotificationCenter items={i} onItemsChange={set} maxVisible={2} title="Neues" locale="de" labels={{ clear: 'Leeren', more: (n) => `${n} weitere`, unread: (n) => `${n} neu` }} className="h-[700px]" empty={<b>Nix</b>} /> }
export const Header = () => { const [news, setNews] = useToastNotifications({ limit: 4, from: (t) => (t.title === 'secret' ? null : { group: 'G' }) }); w.toast = toast; w.news = news; return <header className="flex justify-end"><GlassNotificationBell items={news} onItemsChange={setNews} variant="plain" size="lg" label="Glocke" align="end" /><GlassToaster side="bottom" /></header> }
export const Stay = () => <GlassNotificationBell defaultItems={many} readOnClose={false} data-x="1" title="T" onItemsChange={(i) => (w.left = i)} />
export const Sign = () => { const [e, setE] = useState<any>(null); w.setE = setE; return <GlassPanel className="w-80 p-5"><GlassSignInButtons size="md" last="work" lastLabel="Zuletzt" pendingLabel="Läuft" label="Wege" error={e} errorLabel={(x: any) => (/Abort|NotAllowed/.test(x.name) ? null : 'Nope')} onSignIn={(v) => { w.v = v; return v === 'email' ? new Promise(() => {}) : new Promise((_, no) => setTimeout(() => no(new DOMException('x', v === 'passkey' ? 'NotAllowedError' : 'NetworkError')), 400)) }}>
  <GlassSignInButton value="email">Email</GlassSignInButton><GlassSignInButton value="passkey">Passkey</GlassSignInButton><GlassSignInButton value="net">Net</GlassSignInButton><GlassSignInButton value="work" asChild><a href="#work">Continue with work</a></GlassSignInButton></GlassSignInButtons></GlassPanel> }
export const Path = () => <GlassShareSheet defaultOpen><GlassShareSheetTrigger>S</GlassShareSheetTrigger><GlassShareSheetContent title="T"><GlassShareSheetRow label="R"><GlassShareSheetTarget label="Embed" href="/embed/1" /><GlassShareSheetTarget label="Out" href="https://a.example/1" /></GlassShareSheetRow></GlassShareSheetContent></GlassShareSheet>
