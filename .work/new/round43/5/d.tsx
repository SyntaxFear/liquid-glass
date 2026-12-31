import { useState } from 'react'
import { GlassNotificationBell, GlassNotificationCenter, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassToaster, createToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassItemAction } from '@/components/liquid-glass/glass-item'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import Basic from '@/docs/demos/glass-notification-center-basic'
import Toasts from '@/docs/demos/glass-notification-center-toasts'
const W = window as any
const log = (k: string) => (...a: any[]) => { (W[k] ??= []).push(a) }
const items: any = [
  { id: '1', group: 'Mail', title: 'Inès Moreau', description: 'The contract is signed.', time: Date.now() - 300000, media: <GlassAvatar name="Inès Moreau" size="sm" /> },
  { id: '2', group: 'Mail', title: 'Kai', type: 'warning', time: new Date(Date.now() - 86400000 * 3).toISOString(), href: '#kai', onSelect: (e: any) => { e.preventDefault(); log('sel')('2') } },
  { id: '3', group: 'Mail', title: 'Lena', type: 'error', read: true, actions: <GlassItemAction onClick={() => log('act')(1)}>Reply</GlassItemAction> },
  { id: '4', group: 'Builds', title: 'Done', type: 'success', time: 'no date' },
  { id: '5', title: 'Loose', type: 'info' }, { id: '6', title: 'Loose 2' }, { id: '7', title: 'Loose 3' }, { id: '8', title: 'Loose 4' },
  { id: '9', group: 'Mail', title: 'Fourth' },
]
export function Ends() {
  const [o, set] = useState<any>({}); W.set = set
  return <GlassNotificationCenter key={JSON.stringify(o)} id="v" data-x="1" defaultItems={items} onItemsChange={log('items')} {...o} />
}
export function Bell() {
  const [o, set] = useState<any>({}); W.set = set
  return <div className="flex justify-end p-20"><GlassNotificationBell key={JSON.stringify(o)} id="b" defaultItems={items} onItemsChange={log('items')} onOpenChange={log('opened')} {...o} /></div>
}
const own = createToaster()
export function Hook() {
  const [a, setA] = useToastNotifications(); const [b, setB] = useToastNotifications({ toaster: own, limit: 2, defaultItems: [{ id: 'old', title: 'Old' }], from: (t) => (t.title === 'No' ? null : { group: 'G', title: t.title + '!' }) })
  W.toast = toast; W.own = own; W.setA = setA; W.a = a; W.b = b; W.setB = setB
  return <header><GlassNavbar><GlassNavbarBrand href="#">House</GlassNavbarBrand><GlassNavbarActions><GlassNotificationBell variant="plain" size="sm" items={a} onItemsChange={setA} /></GlassNavbarActions></GlassNavbar><GlassToaster side="bottom" /><GlassNotificationCenter items={b} onItemsChange={setB} title="Two" variant="glass" className="w-80 max-h-60" /></header>
}
export const Pics = () => <div className="flex flex-wrap items-start gap-8 bg-[url(/x)] "><GlassNotificationCenter defaultItems={items} /><div className="rounded-3xl bg-gradient-to-br from-sky-500 to-fuchsia-600 p-6"><GlassNotificationCenter defaultItems={items} variant="glass" maxVisible={1} className="max-w-full" /></div><GlassNotificationCenter variant="bare" className="max-w-xs" defaultItems={items.slice(3, 6)} title={<em>Bare</em>} /><Basic /></div>
