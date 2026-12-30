import { useState } from 'react'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassBrowserTabs, GlassBrowserTabsPanel } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassItemAction } from '@/components/liquid-glass/glass-item'
import { GlassNotificationBell, GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
const w = (typeof window === 'undefined' ? {} : window) as any; w.got ??= []
const say = (n: string) => (v: unknown) => void w.got.push(`${n} ${JSON.stringify(v)}`)
const P = [{ value: 'a', label: 'Georgien', children: [{ value: 'b', label: 'Batumi' }, { value: 'c', label: 'Kutaissi', disabled: true }] }, { value: 'x', label: 'Leer', children: [] }]
const now = Date.now(), M = 6e4
export function One() {
  const [n, set] = useState<any>([{ id: '1', type: 'error', title: 'Drucker offline', time: now - 3 * M, actions: <GlassItemAction onClick={() => say('action')(1)}>Neu starten</GlassItemAction> }, { id: '2', type: 'warning', group: 'Post', title: 'Inès Moreau', description: 'Wartet seit gestern auf eine Antwort, und der Zug geht morgen früh um sieben.', time: new Date(now - 26 * 60 * M), href: '#post' }, { id: '3', group: 'Post', title: 'Hollis Grant', time: now - 50 * M, read: true }])
  return (
    <div className="grid w-full grid-cols-3 items-start gap-6 p-4">
      <GlassNotificationCenter variant="glass" locale="de" title="Mitteilungen" maxVisible={1} items={n} onItemsChange={(x) => (say('news')(x.map((i) => i.id)), set(x))} labels={{ clear: 'Löschen', clearGroup: (g) => `${g} löschen`, more: (k) => `${k} weitere`, less: 'Weniger', unread: (k) => `${k} ungelesen`, isUnread: 'Ungelesen', remove: 'Löschen', markRead: 'Als gelesen', markUnread: 'Als ungelesen', options: 'Mehr', empty: 'Keine Mitteilungen' }} className="w-full" />
      <div className="flex flex-col gap-3"><GlassFlipCard defaultFlipped controls={false} aria-label="Karte" className="h-32 w-full p-5" front={<p>Vorne</p>} back={<p>Hinten</p>} onFlippedChange={say('flip')} /><GlassFlipCard variant="bare" aria-label="Bild" className="h-24 w-full" front={<div className="size-full rounded-[28px] bg-[#22405f]" />} back={<div className="size-full rounded-[28px] bg-[#4d7ea8]" />} /><div className="flex flex-wrap gap-2"><GlassLanguageSwitcher languages={['pt-BR', 'pt-PT', 'zh-Hant', { value: 'ka', label: 'Georgisch' }]} defaultValue="zh-TW" onValueChange={say('lang')} /><GlassLanguageSwitcher display="icon" size="sm" languages={['en', 'de']} aria-label="Sprache" /><GlassLanguageSwitcher disabled size="lg" languages={[{ value: 'de', href: '#de' }, { value: 'fr', href: '#fr' }]} defaultValue="de" /></div>
        <div className="flex flex-wrap items-center gap-2"><GlassWorkspaceSwitcher compact workspaces={[{ value: 'a', name: 'Übersee', color: '#7e22ce' }, { value: 'b', name: 'Батуми' }]} defaultValue="b" onValueChange={say('ws')} heading={null} /><GlassWorkspaceSwitcher size="lg" value={null} placeholder="Team wählen" workspaces={[{ value: 'a', name: 'Übersee' }]} /><GlassWorkspaceSwitcher size="sm" variant="plain" workspaces={[{ value: 'a', name: 'Ein sehr langer Name für eine Abteilung' }]} className="max-w-48" /></div></div>
      <GlassActivityFeed aria-label="Verlauf" size="lg" locale="de" labels={{ others: (k) => `${k} weitere`, unread: 'Neu', loadMore: 'Mehr' }} items={[{ id: 'a', people: [{ name: 'Ana Beridze', href: '#ana' }], action: ({ who, count }: any) => <>{who} haben {count} Fotos hinzugefügt</>, group: 'f', time: now - 5 * M, body: 'Vom Hafen.' }, { id: 'b', people: [{ name: 'Jürgen Weiß' }], action: 'x', group: 'f', time: now - 9 * M }, { id: 'c', people: [{ name: 'Mina Sato' }], action: 'ging', time: '2026-12-01T08:00' }]} />
    </div>
  )
}
export function Two() {
  const [t, setT] = useState(['in', 'out', 'sum'])
  return (
    <div className="grid w-full grid-cols-3 items-start gap-6 p-4">
      <form onSubmit={(e) => { e.preventDefault(); say('form')([...new FormData(e.currentTarget)]) }} className="flex flex-col gap-3">
        <GlassCascader name="ort" aria-label="Ort" size="sm" options={P} defaultValue={['a', 'b']} clearable={false} empty="Nichts hier" className="w-full" /><GlassCascader name="r" aria-label="Nur lesen" readOnly size="lg" options={P} defaultValue={['a', 'b']} className="w-full" /><GlassCascader name="d" aria-label="Aus" disabled options={P} defaultValue={['a', 'b']} className="w-full" />
        <GlassEqualizer name="eq" aria-label="Klang" bands={['Tief', 'Mitte', 'Hoch']} defaultValue={[3, -2, 5]} className="h-44 w-full" color="#be123c" unit="Dezibel" /><GlassEqualizer aria-label="Fest" readOnly showValue={false} defaultValue={[1, 2, 3, 4, 5, 6]} className="h-28 w-full" /><div className="flex gap-2"><GlassButton type="reset" size="sm">Zurück</GlassButton><GlassButton type="submit" size="sm">Senden</GlassButton></div>
      </form>
      <div className="flex flex-col gap-3">
        <GlassBrowserTabs size="sm" variant="plain" sortable={false} aria-label="Blätter" labels={{ add: 'Neu', close: 'Schließen' }} items={t.map((v) => ({ value: v, label: `Blatt ${v}`, closable: v !== 'in' }))} onItemsChange={(x) => setT(x.map((i) => i.value))} onAdd={() => setT((a) => [...a, `n${a.length}`])}>{t.map((v) => <GlassBrowserTabsPanel key={v} value={v} keepMounted className="p-3"><input aria-label={`In ${v}`} className="w-full border" /></GlassBrowserTabsPanel>)}</GlassBrowserTabs>
        <GlassFunnelChart aria-label="Trichter" locale="de" tone="violet" shares={false} height={180} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} data={[{ label: 'Angebote', value: 184000 }, { label: 'Noch offen', value: null }, { label: 'Bezahlt', value: 72500, color: '#be123c' }]} ofFirstLabel="Vom ersten" defaultActive={2} />
        <GlassFunnelChart aria-label="Leer" data={[{ label: 'A', value: null }]} empty="Noch nichts" height={80} />
        <GlassPanel className="p-4"><GlassCallControls size="md" status="Halten…"><GlassCallControl kind="hand" label="Hand heben" defaultPressed tone="orange" /><GlassCallControl kind="speaker" label="Lautsprecher" /><GlassCallControl kind="screen" label="Teilen" disabled /><GlassCallAction label="Auflegen" onAction={() => say('leave')(1)} /></GlassCallControls></GlassPanel>
      </div>
      <div className="flex flex-col gap-3"><GlassBarcodeScanner onScan={say('scan')} onProblem={say('problem')} labels={{ title: 'Code scannen', start: 'Kamera starten', type: 'Code eintippen', use: 'Nehmen', unsupported: 'Dieser Browser kann keine Codes lesen', instead: 'Tippen Sie ihn ein.' }} /><GlassBarcodeScanner disabled className="h-40" manual={false} /><GlassNotificationBell size="lg" label="Nachrichten" readOnClose={false} defaultItems={[{ id: 'a', title: 'Neu' }]} /></div>
    </div>
  )
}
export function Three() {
  const [v, setV] = useState(1), [on, set] = useState(false), { choice, ask, forget } = useCookieConsent({ storageKey: 'k7', version: v })
  return <div className="flex gap-3 p-4"><GlassConfetti active={on} count={30} spread={180} colors={['#ffb300']} onEnd={() => say('end')(1)}><GlassButton onClick={() => set(!on)}>Fertig</GlassButton></GlassConfetti><GlassButton onClick={() => setV(v + 1)}>Version</GlassButton><GlassButton onClick={ask}>Fragen</GlassButton><GlassButton onClick={forget}>Vergessen</GlassButton><p id="c">{JSON.stringify(choice)}</p><GlassCookieConsent storageKey="k7" version={v} align="center" onConsent={say('ok')} labels={{ title: 'Kekse', accept: 'Alle', reject: 'Nur nötige', choose: 'Auswählen', save: 'Speichern', close: 'Schließen' }} categories={[{ id: 'n', label: 'Nötig', required: true }, { id: 's', label: 'Statistik' }, { id: 'm', label: 'Karten' }]}>Wir merken uns wenig.</GlassCookieConsent></div>
}
