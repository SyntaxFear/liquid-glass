'use client'
import { useState } from 'react'
import { GlassNotificationCenter, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
const one = (i: number): GlassNotification => ({ id: 'm' + i, title: `Message ${i}`, group: 'Mail', time: new Date() })
export const Center = () => { const [a, set] = useState<readonly GlassNotification[]>([one(3), one(2), one(1)]); (globalThis as any).come = (i: number) => set((a) => [one(i), ...a]); return <main className="p-6"><GlassNotificationCenter items={a} onItemsChange={set} /></main> }
