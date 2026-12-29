import { useEffect, useState } from 'react'
import { GlassNotificationBell, GlassNotificationCenter, useToastNotifications, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNavbar } from '@/components/liquid-glass/glass-navbar'
const w = globalThis as any; w.log = []
const T = Date.now(), mk = (id: string, group: string | undefined, title: string, ago: number, x: any = {}): GlassNotification => ({ id, group, title, description: 'About ' + title, time: new Date(T - ago * 6e4).toISOString(), ...x })
const first = [mk('a', 'Mail', 'Ines Moreau', 2), mk('b', 'Mail', 'Kwame', 30), mk('c', 'Calendar', 'Design review', 45, { type: 'info', href: '#review' }), mk('d', 'Mail', 'Yuki', 90, { read: true }), mk('e', 'Mail', 'Lena', 1500), mk('f', 'Mail', 'Old one', 9000), mk('g', undefined, 'Backup done', 600, { type: 'success' })]
/* news as an app has them: on a server, asked again after each change, so that every answer is a new list */
export const Server = () => { const [srv, set] = useState(first); const [seen, setSeen] = useState(first)
  useEffect(() => { const t = setTimeout(() => setSeen(srv.map((x) => ({ ...x }))), 120); return () => clearTimeout(t) }, [srv]); w.add = (id: string, g?: string) => set((l) => [mk(id, g, 'New ' + id, 0), ...l]); w.left = () => srv.map((x) => x.id + (x.read ? '' : '*')).join(' ')
  return <div className="flex items-start gap-6"><GlassNotificationCenter items={seen} onItemsChange={(l) => set([...l])} /><div className="ms-auto flex gap-3"><GlassButton>Beside</GlassButton><GlassNotificationBell items={seen} onItemsChange={(l) => set([...l])} /></div></div> }
export const Toasts = () => { const [news, setNews] = useToastNotifications({ from: () => ({ group: 'App' }) }); w.news = () => news.map((x) => `${x.title}${x.read ? '' : '*'}`).join(' | ')
  return <div><GlassToaster /><div className="flex gap-3"><GlassButton onClick={() => toast.success('Saved')}>Save</GlassButton><GlassButton onClick={() => toast.promise(new Promise((r) => setTimeout(r, 500)), { loading: 'Sending', success: 'Sent', error: 'No' } as any)}>Send</GlassButton><GlassNotificationBell items={news} onItemsChange={setNews} /></div></div> }
export const Phone = () => <GlassNotificationCenter defaultItems={first} onItemsChange={(l) => w.log.push(l.map((x) => x.id + (x.read ? '' : '*')).join(' '))} className="w-full" />
export const Glassy = () => <div className="h-[640px] bg-[linear-gradient(120deg,#2563eb,#f59e0b)] p-6"><GlassNotificationCenter variant="glass" defaultItems={first} /></div>
