import { useState } from 'react'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { createDialogController, GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v?: any) => void (w['L_' + name] = [...(w['L_' + name] ?? []), v])
const C = [{ timeZone: 'America/New_York' }, { timeZone: 'Asia/Kolkata', name: 'Mumbai' }, { timeZone: 'America/Argentina/Buenos_Aires' }, { timeZone: 'Asia/Kathmandu' }, { timeZone: 'Nowhere/Land' }]
export const Clocks = () => {
  const [c, set] = useState(C)
  return (
    <div className="grid grid-cols-3 items-start gap-4">
      <GlassWorldClock id="c1" data-x="1" title="t" aria-label="Offices" cities={c} onRemove={(x) => { log('rm')(x); set((a) => a.filter((y) => y !== x)) }} removeLabel="Weg" moreLabel="Mehr" />
      <GlassWorldClock id="c2" aria-label="Call" at="2026-10-16T09:00Z" home="Europe/London" cities={[{ timeZone: 'Europe/London' }, ...C]} size="lg" hour12={false} sameLabel="gleich" />
      <GlassWorldClock id="c3" aria-label="Sek" seconds hour12 size="sm" variant="bare" locale="de" cities={C.slice(0, 2)} />
      <GlassWorldClock id="c4" cities={[]} emptyLabel="Leer" className="w-40" />
      <GlassWorldClock id="c5" at={new Date('2026-10-28T12:00Z')} home="America/New_York" cities={[{ timeZone: 'Europe/London' }, { timeZone: 'Europe/Berlin' }]} />
    </div>
  )
}
const t = (s: string) => `data:text/plain,${encodeURIComponent(s)}`
const files = [
  { name: 'Harbour.svg', size: 2_480_000, src: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="200"><rect width="400" height="200" fill="teal"/></svg>') },
  { name: 'Costs.csv', size: 1240, src: t('a,b\n1,2') }, { name: 'app.tsx', src: t('export const a = 1') }, { name: 'page.html', src: t('<h1>Hi</h1><script>window.ran=1</script>') }, { name: 'Notes', type: 'text/plain', src: t('typed') },
  { name: 'big.txt', src: t('0123456789'.repeat(12000)) }, { name: 'plan.xyz', size: 10, src: t('x') }, { name: 'later.txt' }, { name: 'none.txt', src: '' },
]
const ctl = createDialogController(); w.ctl = ctl
export const Look = () => {
  const [i, set] = useState(1); const [f, setF] = useState<any[]>(files); w.files = setF
  return (
    <div>
      <GlassQuickLook files={f} index={i} onIndexChange={(n) => { log('i')(n); set(n) }} onOpenChange={(o) => log('open')(o)} controller={ctl} className="h-96 w-[30rem]" locale="de" dim={0.6} tint={0.5} blur={2} labels={{ close: 'Zu', previous: 'Zurück', next: 'Weiter', count: (a, b) => `${a} von ${b}`, unknown: 'Unbekannt', download: 'Laden', cut: 'Nur Anfang', error: 'Fehler', loading: 'Lädt' }} actions={(file, at) => <GlassSoftButton size="lg" variant="bare" onClick={() => setF((x) => x.filter((_, k) => k !== at))}>Del {at}</GlassSoftButton>}>
        {f.map((_, k) => <GlassQuickLookItem key={k} index={k} data-k={k}>{k === 0 ? <b>Bild</b> : undefined}</GlassQuickLookItem>)}
      </GlassQuickLook>
    </div>
  )
}
export const Plain = () => <GlassQuickLook files={files} defaultOpen defaultIndex={2} actions={<GlassSoftButton size="lg" variant="bare">Share</GlassSoftButton>}><GlassQuickLookItem index={0} /><GlassQuickLookItem index={2} asChild><button>Mine</button></GlassQuickLookItem></GlassQuickLook>
