import { useState } from 'react'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
const PL = [{ id: 'a', lat: 41.71, lng: 44.79, label: 'Tbilisi International Airport', detail: 'Baths and balconies' }, { id: 'b', lat: 41.64, lng: 41.63, label: 'Batumi' }, { id: 'c', lat: 42.27, lng: 42.7, label: 'Kutaisi' }]
export const Wide = () => <main className="p-4"><GlassMap places={PL} defaultSelected="a" /></main>
export const Press = () => <main className="p-4"><GlassMap places={PL} /></main>
export const Narrow = () => <main className="flex items-start gap-4 p-4">{[160, 200, 240, 300, 390].map((w) => <div key={w} data-w={w} style={{ width: w }}><GlassMap places={PL} defaultSelected="a" className={location.search.includes('low') ? 'h-44' : ''} /></div>)}</main>
export const Lang = () => <main className="flex flex-wrap gap-4 p-4">{[160, 200].map((w) => (['sm', 'md', 'lg'] as const).map((s) => <div key={w + s} data-w={w + s} style={{ width: w }} className="outline">{['id', 'pt-BR', 'de'].map((v) => <GlassLanguageSwitcher key={v} size={s} languages={[{ value: 'id', label: 'Bahasa Indonesia' }, 'pt-BR', 'de']} value={v} />)}</div>))}</main>
