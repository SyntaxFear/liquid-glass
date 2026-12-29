import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassNotificationBell, GlassNotificationCenter, useToastNotifications, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'

const at = (m: number) => new Date(Date.now() - m * 60000).toISOString()
const server: GlassNotification[] = [
  { id: '1', group: 'Orders', title: 'Order 4021 is on its way', description: 'Two parcels, tomorrow before noon', type: 'success', time: at(3), href: '#order-4021' },
  { id: '2', group: 'Orders', title: 'Order 4019 was delivered', time: at(60 * 5), href: '#order-4019' },
  { id: '3', group: 'Orders', title: 'Payment failed', description: 'Your card has expired', type: 'error', time: at(60 * 26), href: '#pay' },
  { id: '4', group: 'Orders', title: 'Order 4002 was delivered', time: at(60 * 24 * 9), read: true },
  { id: '5', group: 'Messages', title: 'Nino from support', description: 'We have sent you a new cushion', time: at(20), href: '#nino' },
  { id: '6', title: 'Welcome', time: at(60 * 24 * 400), read: true },
]
const sets = (c: string) => Array.from({ length: 36 }, (_, i) => `/shoe/${c}/${i}.svg`)
export const Shop = () => {
  const [news, set] = useState<readonly GlassNotification[] | null>(null)
  const [log, say] = useState('')
  const [show, open] = useState(false)
  const [c, colour] = useState('red')
  const [side, turn] = useState<number>()
  useEffect(() => { const t = setTimeout(() => set(server), 500); return () => clearTimeout(t) }, [])
  return (
    <div className="-m-4 min-h-[140vh]">
      <GlassNavbar><GlassNavbarBrand href="#home">Runner</GlassNavbarBrand><GlassNavbarActions><GlassNotificationBell variant="plain" items={news ?? []} onItemsChange={(n) => { set(n); say(n.map((x) => x.id + (x.read ? 'r' : '')).join(' ')) }} /></GlassNavbarActions></GlassNavbar>
      <main className="mx-auto max-w-3xl p-6">
        <h1 className="text-2xl font-semibold">Trail shoe</h1><p>Look at it from every side.</p>
        <div className="my-3 flex flex-wrap gap-2"><GlassButton onClick={() => open(true)}>Show it</GlassButton><GlassButton onClick={() => colour(c === 'red' ? 'blue' : 'red')}>Other colour</GlassButton></div>
        {show && <GlassViewer360 alt="A trail shoe" images={sets(c)} className="max-w-sm" onValueCommit={turn} />}
        <output data-side="">{side}</output><output data-log="" className="block">{log}</output>
      </main>
    </div>
  )
}
export const Toasts = () => {
  const [news, setNews] = useToastNotifications()
  return <div><div className="flex justify-end"><GlassNotificationBell items={news} onItemsChange={setNews} /></div>
    <GlassButton onClick={() => toast.success('Saved', { description: 'Draft 3' })}>Save</GlassButton><GlassButton onClick={() => void toast.promise(new Promise((r) => setTimeout(r, 400)), { loading: 'Sending', success: 'Sent', error: 'No' })}>Send</GlassButton><GlassToaster side="bottom" /></div>
}
export const Phone = () => <div><GlassSheet><GlassSheetTrigger>News</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle className="sr-only">News</GlassSheetTitle><GlassNotificationCenter variant="bare" defaultItems={server} title="News" /></GlassSheetContent></GlassSheet></div>
export const Crane = () => {
  const [z, set] = useState({ x: 0, y: 0 }), spot = useRef({ x: 100, y: 60 }), dot = useRef<HTMLSpanElement>(null)
  return <div className="flex flex-col items-center gap-5"><div className="relative h-32 w-52 overflow-hidden rounded-2xl bg-black/10"><span ref={dot} data-dot="" className="absolute size-4 rounded-full bg-[#0a84ff]" style={{ translate: '100px 60px' }} /></div>
    <GlassJoystick label="Camera" onValueChange={set} onHold={({ x, y }, s) => { const p = spot.current; p.x = Math.max(0, Math.min(190, p.x + x * 90 * s)); p.y = Math.max(0, Math.min(110, p.y - y * 90 * s)); dot.current!.style.translate = `${p.x}px ${p.y}px` }} /><output>{z.x} {z.y}</output>{Array.from({ length: 12 }, (_, i) => <p key={i}>Line {i}</p>)}</div>
}
