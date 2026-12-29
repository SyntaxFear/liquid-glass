import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCookieConsent, useCookieConsent, type GlassCookieChoice } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const wait = (ms = 200) => new Promise((r) => setTimeout(r, ms))
const w = window as any
export const Plans = () => {
  const [max, setMax] = useState(5e9)
  const [files, setFiles] = useState([{ label: 'Rapport final.pdf', value: 3.4e9 }, { label: 'Fotos', value: 2.1e9 }, { label: 'Video', value: 0.9e9 }, { label: 'Musik', value: 2e8 }, { label: 'Mail', value: 1e8 }, { label: 'Apps', value: 9e7 }, { label: 'Backups', value: 8e7 }, { label: 'Papierkorb', value: 7e7 }])
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <GlassCard className="p-5">
        <GlassStorageMeter label="Speicher" locale="de" max={max} data={files} freeLabel="Frei" restLabel="Anderes" valueLabel={(a, b) => `${a} von ${b}`} />
        <GlassButton onClick={async () => { await wait(); setMax(max === 5e9 ? 50e9 : 5e9) }}>Upgrade</GlassButton>
        <GlassButton onClick={async () => { await wait(); setFiles((f) => f.slice(1)) }}>Delete first</GlassButton>
      </GlassCard>
      <GlassCard className="p-5">
        <GlassStorageMeter label="Minutes" size="sm" max={300} data={[{ label: 'Anna', value: 120 }, { label: 'Ben', value: 0 }, { label: 'Cem', value: 0.1 }]} format={(m) => `${m} min`} />
        <GlassStorageMeter aria-label="Loading" max={0} data={[]} />
        <GlassStorageMeter label="Tight" size="lg" max={100} data={[{ label: 'A', value: 100 }]} legend={false} format={String} />
      </GlassCard>
    </div>
  )
}
const cats = [{ id: 'n', label: 'Necessary', required: true }, { id: 's', label: 'Statistics', description: 'Pages read.' }, { id: 'a', label: 'Adverts' }]
export const Site = () => {
  const { choice, ask } = useCookieConsent()
  const [name, setName] = useState('')
  return (
    <div className="flex min-h-[1500px] flex-col items-start gap-4">
      <GlassToaster />
      <GlassCookieConsent categories={cats} policy={<a href="#p">Privacy</a>} onConsent={(c) => { (w.said ??= []).push(JSON.stringify(c)); toast('Saved') }} />
      <GlassButton onClick={() => toast('Link copied', { description: 'You can paste it now.' })}>Toast</GlassButton>
      <GlassDialog><GlassDialogTrigger>Dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Sign in</GlassDialogTitle><input aria-label="Name" value={name} onChange={(e) => setName(e.target.value)} /><GlassButton onClick={ask}>Cookies here</GlassButton></GlassDialogContent></GlassDialog>
      <GlassSheet><GlassSheetTrigger>Sheet</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Menu</GlassSheetTitle><GlassButton onClick={ask}>Cookies in sheet</GlassButton></GlassSheetContent></GlassSheet>
      <p data-choice="">{JSON.stringify(choice)}</p>
      <div className="mt-auto"><GlassButton onClick={ask}>Cookies</GlassButton></div>
    </div>
  )
}
export const OnServer = () => {
  const [choice, set] = useState<GlassCookieChoice | null>({} as any)
  useEffect(() => { wait(300).then(() => set(null)) }, [])
  return <><GlassCookieConsent align="end" categories={cats} choice={choice} onConsent={async (c) => { (w.said ??= []).push(JSON.stringify(c)); await wait(200); set(c) }} /><p data-choice="">{JSON.stringify(choice)}</p></>
}
