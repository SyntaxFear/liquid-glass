import type { ReactNode } from 'react'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassCallAction, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
const All = ({ children }: { children: ReactNode }) => <>{children}</>
const One = () => <><GlassJsonViewer className="w-full" title="order.json" data={{ id: 4120, items: [{ sku: 'LAMP', price: 4 }] }} defaultExpanded={3} /><GlassNotificationCenter defaultItems={[{ id: '1', group: 'Mail', title: 'Inès', description: 'Signed.' }]} /><GlassNotificationCenter defaultItems={[]} /><GlassReceipt title="North" details={[{ label: 'Order', value: 'NP-20417', copy: true }]} items={[{ id: 'm', title: 'Mug', price: 4 }]}>Thanks</GlassReceipt></>
// What a fresh Vite app has on its root: `text-align: center`.
export const Centre = () => <All><main className="grid w-full gap-8 p-4 sm:grid-cols-2"><div data-a="">{One()}</div><div data-b="" className="text-center *:mx-0">{One()}</div></main></All>
export const Status = () => <main className="p-4"><GlassCallControls status={<>Connection lost. <button onClick={() => ((window as any).hit = ((window as any).hit ?? 0) + 1)} className="underline">Try again</button></>}><GlassCallAction kind="leave" /></GlassCallControls></main>
