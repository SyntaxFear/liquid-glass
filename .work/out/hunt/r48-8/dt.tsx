'use client'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { useState } from 'react'
const w = globalThis as any; w.L = []; const say = (s: string) => () => w.L.push(s)
const rows = Array.from({ length: 60 }, (_, i) => ({ id: String(i), name: 'Row ' + i, city: 'Town ' + i }))
const T = () => <main className="p-4"><h1>People</h1><GlassDataTable data={rows} rowKey={(r: any) => r.id} columns={[{ key: 'name', header: 'Name' }, { key: 'city', header: 'City' }] as any} selectable pageSize={60} selectionActions={(_: any, clear: any) => <><GlassButton size="sm" onClick={say('mail')}>Send a letter</GlassButton><GlassButton size="sm" onClick={() => { say('clear')(); clear() }}>Let them go</GlassButton></>} /></main>
export const Top = () => <><T /><GlassBackToTop onClick={say('top')} /></>
export const Fab = () => <><T /><GlassFloatingActionButton label="Add" onClick={say('add')} /></>
export const Back = () => { const [n, set] = useState(3); w.pick = set; return <><main style={{ height: 3000 }}>Page</main><GlassActionBar count={n} onClear={() => set(0)}><GlassToolbarButton label="Delete" icon={<b>D</b>} onSelect={say('d')} /></GlassActionBar><GlassFloatingActionButton label="Add" onClick={say('add')} /><GlassBackToTop className="bottom-24" onClick={say('top')} /></> }
