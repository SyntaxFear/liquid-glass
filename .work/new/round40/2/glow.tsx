import { useState } from 'react'
import { all } from './parts'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassBrowserTabs } from '@/components/liquid-glass/glass-browser-tabs'
const BG = { background: 'linear-gradient(160deg,#f7b267,#5b8def 60%,#2b2d42)', minHeight: 1100 }
const ws = [{ value: 'a', name: 'Acme' }, { value: 'b', name: 'Beta' }, { value: 'c', name: 'Cairn' }], tabs = ['Overview', 'Settings', 'Team', 'Usage'].map((label, i) => ({ value: String(i), label }))
const news = [1, 2, 3].map((i) => ({ id: String(i), title: 'Note ' + i, read: true }))
const S = ({ done = false }) => <div className="flex flex-col gap-6 p-4" style={BG}><GlassWorkspaceSwitcher workspaces={ws} defaultValue={done ? 'c' : 'a'} /><GlassBrowserTabs aria-label="T" defaultItems={done ? tabs.slice(0, 3) : tabs} defaultValue={done ? '2' : '3'} onAdd={() => {}} /><GlassCoupon variant="glass" offer="20% off" title="First" code="A" defaultApplied={done} onApply={() => true} /><GlassXYPad aria-label="P" defaultValue={done ? { x: 100, y: 0 } : { x: 50, y: 50 }} /><GlassNotificationCenter variant="glass" defaultItems={done ? news.slice(0, 2) : news} /></div>
export const Used = () => <S />
export const Fresh = () => <S done />
export const Corner = () => <div className="flex flex-col gap-4 p-4" style={BG}>{['workspace-plain', 'bell-plain', 'duration', 'tabs', 'bell', 'coupon-glass'].map((x) => <div key={x} className="relative h-64 rounded-3xl bg-current/5 p-4"><p>{x}</p>{all[x](x === 'coupon-glass' ? 'absolute inset-x-4 bottom-4' : 'absolute top-4 right-4')}</div>)}</div>
