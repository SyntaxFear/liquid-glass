import { useState } from 'react'
import { GlassNotificationBell } from '@/components/liquid-glass/glass-notification-center'
const d = new Date(Date.now() - 3e6)
const items = ['Mail', 'Calendar'].flatMap((group) => [1, 2].map((n) => ({ id: group + n, title: group + ' ' + n, group, time: d, unread: true })))
function One({ first }: { first: boolean }) { const [open, set] = useState(first); (window as any).setOpen = set
  return <main style={{ minHeight: 560, padding: 40, background: '#ececee' }}><div style={{ display: 'flex', justifyContent: 'flex-end' }}><GlassNotificationBell items={items as any} readOnClose={false} open={open} onOpenChange={set} /></div></main> }
export const Shut = () => <One first={false} />
export const Open = () => <One first />
