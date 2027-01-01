'use client'
import { useEffect, useMemo, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMaskedInput, maskText } from '@/components/liquid-glass/glass-masked-input'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
const four = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, n >> 24]
const quiet = (seconds: number) => { const size = Math.round(seconds * 8000), b = [82, 73, 70, 70, ...four(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...four(16), 1, 0, 1, 0, ...four(8000), ...four(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...four(size), ...Array(size).fill(128)]; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
/** A shoe from 36 sides: a sole, a toe and a heel of one colour. */
const shoe = (colour: string) => Array.from({ length: 36 }, (_, i) => { const t = (i * Math.PI) / 18, c = Math.cos(t), s = Math.sin(t); return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 400 400"><ellipse cx="200" cy="290" rx="${70 + 70 * Math.abs(s)}" ry="30" fill="#222"/><ellipse cx="${200 + 60 * s}" cy="${250 + 20 * c}" rx="60" ry="42" fill="${colour}"/><ellipse cx="${200 - 60 * s}" cy="${220 - 20 * c}" rx="48" ry="62" fill="${colour}" opacity=".8"/><text x="200" y="120" font-size="40" text-anchor="middle">${i * 10}</text></svg>`)}` })
const SHOES = [{ id: 'miura', name: 'Gecko Edge', price: 4.5, left: 3, pics: shoe('#d9482b') }, { id: 'solo', name: 'Gecko Slab', price: 4, left: 1, pics: shoe('#1d6fd8') }, { id: 'kid', name: 'Gecko Junior', price: 0, left: 0, pics: ['/none-1.jpg', '/none-2.jpg'] }]
const GRADES = ['4', '5a', '5b', '5c', '6a', '6b', '6c', '7a', '7b', '7c', '8a']
type Route = { id: string; name: string; wall: string; height: number; grade: number; sent: number; icon: string; by: string[] }
const ROUTES: Route[] = ['Salt Lick', 'Left Sock', 'The Postman', 'Blue Monday', 'Grandmother', 'Coffee First', 'No Hands', 'Two Hands', 'The Long Nap', 'Bread Knife', 'Umbrella', 'Sunday'].map((name, i) => ({ id: 'r' + i, name, wall: ['Slab', 'Overhang', 'Tower'][i % 3], height: [8, 11, 16][i % 3] + ((i * 7) % 5) / 2, grade: (i * 3) % 11, sent: 4 + ((i * 31) % 60), icon: ['sun', 'bolt', 'leaf'][i % 3], by: ['Ana Beridze'] }))
const ICONS = Object.entries({ sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2', bolt: 'M13 2 5 14h6l-1 8 8-12h-6z', leaf: 'M5 19C4 9 10 4 20 4c0 10-5 16-15 15zM5 19 14 10', drop: 'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z', star: 'm12 4 2.4 5 5.6.7-4 3.8 1 5.5-5-2.7-5 2.7 1-5.5-4-3.800 5.600-.7z', moon: 'M19 14A8 8 0 0 1 10 5a8 8 0 1 0 9 9z', 'flag-checkered': 'M5 21V4h13l-3 4 3 4H5' }).map(([name, d]) => ({ name, icon: <Icon d={d} /> }))
const SETTERS = ['Ana Beridze', 'Kwame Mensah', 'Mei Tanaka', 'Mateo Silva', 'Ingrid Dahl'].map((n, i) => ({ value: n, label: n, disabled: i === 3, trailing: i === 3 ? 'On leave' : undefined }))
const MONTHS: Record<string, number[]> = { November: [5, 6, 4, 7, 3], December: [6, 6.5, 5.5, 7, 5] }
let sends = 0, rents = 0
export const App = () => {
  const [at, setAt] = useState('Routes')
  const [routes, setRoutes] = useState<Route[] | null>(null)
  const [wall, setWall] = useState('All')
  const [id, setId] = useState<string | null>(null)
  const [add, setAdd] = useState(false)
  const [shoeId, setShoe] = useState('miura')
  const [angle, setAngle] = useState(0)
  const [size, setSize] = useState<string | null>(null)
  const [rent, setRent] = useState(false)
  const [card, setCard] = useState('')
  const [bills, setBills] = useState<{ id: string; name: string; price: number; days: number; card: string }[]>([])
  const [bill, setBill] = useState<string | null>(null)
  const [month, setMonth] = useState('December')
  const [song, setSong] = useState<string | null>(null)
  const [files, setFiles] = useState<string[]>([])
  useEffect(() => { const t = setTimeout(() => setRoutes(ROUTES), 900); setFiles([quiet(5), quiet(7)]); return () => clearTimeout(t) }, [])
  const shown = useMemo(() => (routes ?? []).filter((r) => wall === 'All' || r.wall === wall), [routes, wall])
  const route = routes?.find((r) => r.id === id), place = shown.findIndex((r) => r.id === id)
  const shoe = SHOES.find((s) => s.id === shoeId)!, one = bills.find((b) => b.id === bill)
  const go = (n: string) => { log('at ' + n); setAt(n) }
  const tracks = [{ id: 'warm', title: 'Warm up', artist: 'Hall', src: files[0] ?? '', duration: 5 }, { id: 'push', title: 'Push', artist: 'Hall', src: files[1] ?? '', duration: 7 }, { id: 'lost', title: 'Gone', artist: 'Hall', src: '/no.mp3', duration: 9 }]
  return <div className="min-h-dvh">
    <GlassNavbar><GlassNavbarBrand href="#">Overhang</GlassNavbarBrand><GlassNavbarLinks aria-label="Hall">{['Routes', 'Shoes', 'Me'].map((n) => <GlassNavbarLink key={n} href={'#' + n} current={n === at} onClick={(e: any) => { e.preventDefault(); go(n) }}>{n}</GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction onClick={() => setAdd(true)}>New route</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main className="mx-auto max-w-4xl space-y-6 p-4 pt-8">
      {at === 'Routes' && <>
        <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-semibold">{shown.length} routes</h1><GlassTabs aria-label="Wall" size="sm" value={wall} onValueChange={(w) => { setWall(w); log('wall ' + w) }} options={['All', 'Slab', 'Overhang', 'Tower'].map((v) => ({ value: v, label: v }))} /></div>
        <GlassScatterPlot aria-label="Routes by height and grade" data={shown} x="height" xLabel="Height" xFormat={{ style: 'unit', unit: 'meter' }} y="grade" yLabel="Grade" format={(v) => GRADES[v] ?? ''} size="sent" sizeLabel="Climbed by" label="name" group="wall" groupLabel="Wall" active={place < 0 ? null : place} onActiveChange={(i) => { log('route ' + (i === null ? null : shown[i].name)); if (i !== null) setId(shown[i].id) }} empty={routes ? 'No route here' : 'Counting the routes'} />
        <GlassPanel className="flex flex-wrap items-center gap-3 p-4"><span className="size-6">{ICONS.find((i) => i.name === route?.icon)?.icon}</span><div className="min-w-0 flex-1"><p className="truncate font-semibold">{route?.name ?? 'Point at a route'}</p><p className="text-sm opacity-70">{route ? `${GRADES[route.grade]} on the ${route.wall}, set by ${route.by.join(', ')}` : 'Its name stands here'}</p></div>
          <GlassSoftButton disabled={!shown.length} onClick={() => setId(shown[(place + 1) % shown.length].id)}>Next</GlassSoftButton>
          <GlassShareSheet><GlassShareSheetTrigger disabled={!route}>Share</GlassShareSheetTrigger><GlassShareSheetContent title={route?.name ?? 'Overhang'} description={route ? `${GRADES[route.grade]}, ${route.height} m` : undefined} url={`/routes/${id}`} preview={<span className="grid size-12 place-items-center rounded-xl bg-current/10 [&_svg]:size-6">{ICONS.find((i) => i.name === route?.icon)?.icon}</span>}>
            <GlassShareSheetRow label="Partners">{['Kwame Mensah', 'Mei Tanaka', 'Omar Haddad'].map((n) => <GlassShareSheetTarget key={n} label={n} shape="circle" onSelect={async () => { await wait(700); if (n[0] === 'O' && sends++ === 0) throw new Error(); log('sent ' + n); toast.success(`Sent to ${n}`) }} />)}</GlassShareSheetRow>
            <GlassShareSheetActions><GlassShareSheetCopy onCopied={(t) => log('copied ' + t)} /><GlassShareSheetAction label="Take it off the wall" onSelect={() => { const gone = route!; setRoutes((l) => l!.filter((r) => r.id !== gone.id)); setId(null); toast(`${gone.name} is off the wall`, { action: { label: 'Undo', onAction: () => setRoutes((l) => [...l!, gone]) } } as any) }} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet></GlassPanel></>}
      {at === 'Shoes' && <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <GlassPanel className="p-4"><GlassViewer360 alt={`The shoe ${shoe.name}`} images={shoe.pics} value={angle} onValueChange={setAngle} onValueCommit={(v) => log('rest ' + Math.round(v))} /><div className="mt-3 flex justify-center gap-2">{[['Toe', 0], ['Side', 90], ['Heel', 180]].map(([n, a]) => <GlassSoftButton key={n} aria-pressed={Math.round(angle) === a} onClick={() => setAngle(a as number)}>{n}</GlassSoftButton>)}</div></GlassPanel>
        <div className="space-y-4"><h1 className="text-2xl font-semibold">{shoe.name}</h1><GlassTabs aria-label="Shoe" size="sm" value={shoeId} onValueChange={(v) => { setShoe(v); setSize(null) }} options={SHOES.map((s) => ({ value: s.id, label: s.name.split(' ')[1] }))} />
          <GlassSelect label="Size" placeholder="Your size" className="w-full" value={size} onValueChange={(v: any) => setSize(v)} options={['38', '39', '40', '41', '42'].map((v) => ({ value: v, label: v, disabled: v === '40' }))} />
          <GlassButton disabled={!size || !shoe.left} onClick={() => setRent(true)}>{shoe.left ? 'Rent them' : 'All out'}</GlassButton>
          {bills.length > 0 && <section aria-label="Your bills" className="space-y-2">{bills.map((b) => <GlassSoftButton key={b.id} onClick={() => setBill(b.id)}>{b.name}, {b.days} days</GlassSoftButton>)}</section>}</div></div>}
      {at === 'Me' && <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <GlassTiltCard className="flex h-52 w-full flex-col justify-between p-5"><div className="flex justify-between"><p className="text-sm opacity-70">Member since 2021</p><GlassTiltLayer depth={50} className="size-8"><Icon d="M4 20 10 8l4 6 2-3 4 9z" /></GlassTiltLayer></div><GlassTiltLayer depth={30}><p className="text-2xl font-semibold">Nino Lomidze</p><p className="text-sm opacity-70">{card ? maskText('CL-####-@', card) : 'No card yet'}</p></GlassTiltLayer><GlassSoftButton className="self-start" onClick={() => { log('card'); go('Shoes') }}>Rent shoes</GlassSoftButton></GlassTiltCard>
        <div><GlassTabs aria-label="Month" size="sm" value={month} onValueChange={setMonth} options={Object.keys(MONTHS).map((m) => ({ value: m, label: m }))} /><GlassRadarChart aria-label={`Strength in ${month}`} data={['Fingers', 'Arms', 'Head', 'Balance', 'Patience'].map((of, i) => ({ of, you: MONTHS[month][i], hall: month === 'December' && i === 3 ? null : 5 }))} x="of" series={[{ key: 'you', label: 'You' }, { key: 'hall', label: 'The hall' }]} max={10} onActiveChange={(a) => log('spoke ' + a)} /></div>
        <GlassPlaylist tracks={tracks} value={song} onValueChange={(s) => { log('song ' + s); setSong(s) }} title="Tonight in the hall" className="w-full" /></div>}
    </main>
    <GlassDialog open={add} onOpenChange={setAdd}><GlassDialogContent><GlassDialogTitle>New route</GlassDialogTitle><GlassForm className="space-y-4" onSubmit={async (v: any) => { log(JSON.stringify(v)); await wait(400); if (routes!.some((r) => r.name === v.name)) return { name: 'There is one of that name.' } as any; const r = { id: 'n' + routes!.length, name: v.name, wall: 'Tower', height: 15, grade: 5, sent: 0, icon: v.icon, by: [v.by].flat() }; setRoutes((l) => [...l!, r]); setWall('All'); setId(r.id); setAt('Routes'); setAdd(false); toast.success('On the wall') }}>
      <div className="flex items-end gap-3"><GlassField name="icon" className="w-auto"><GlassFieldLabel>Mark</GlassFieldLabel><GlassIconPicker icons={ICONS} required /><GlassFieldError match="valueMissing">Take one.</GlassFieldError></GlassField><GlassField name="name" className="min-w-0 flex-1"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError /></GlassField></div>
      <GlassField name="by"><GlassFieldLabel>Set by</GlassFieldLabel><GlassTransferList options={SETTERS} required size="sm" fromLabel="Setters" toLabel="On it" className="h-96" /><GlassFieldError match="valueMissing">Somebody has to set it.</GlassFieldError></GlassField>
      <GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassFormSubmit>Set it</GlassFormSubmit></GlassDialogFooter></GlassForm></GlassDialogContent></GlassDialog>
    <GlassDialog open={rent} onOpenChange={setRent}><GlassDialogContent><GlassDialogTitle>{shoe.name}, size {size}</GlassDialogTitle><GlassForm className="space-y-4" onSubmit={async (v: any) => { log(JSON.stringify(v)); await wait(500); if (rents++ === 0) return { form: 'The till does not answer.' }; const b = { id: 'b' + bills.length, name: shoe.name, price: shoe.price, days: 3, card: v.card }; setBills((l) => [...l, b]); setCard(v.card); setRent(false); setBill(b.id) }}>
      <GlassField name="card"><GlassFieldLabel>Member card</GlassFieldLabel><GlassMaskedInput mask="CL-####-@" uppercase required defaultValue={card} className="w-full" /><GlassFieldHint>On the back of it</GlassFieldHint><GlassFieldError match="valueMissing">We need the card.</GlassFieldError></GlassField><GlassFormMessage /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassFormSubmit>Pay</GlassFormSubmit></GlassDialogFooter></GlassForm></GlassDialogContent></GlassDialog>
    <GlassDialog open={!!bill} onOpenChange={(o) => { if (!o) setBill(null) }}><GlassDialogContent aria-label="Receipt"><GlassReceipt variant="bare" title="Overhang" details={[{ label: 'Card', value: one ? maskText('CL-####-@', one.card) : '', copy: true }]} items={one ? [{ id: one.id, title: one.name, description: 'A day', price: one.price, quantity: one.days }] : []} adjustments={[{ label: 'Member, a third off', amount: one ? -one.price : null }]} payments={[{ label: 'Card', amount: (one?.price ?? 0) * 2 }]} currency="EUR" code="https://overhang.example/b/1" className="w-full">Bring them back dry.</GlassReceipt><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog>
    <GlassToaster /></div>
}
