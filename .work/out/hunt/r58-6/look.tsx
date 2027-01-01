'use client'
import { useState } from 'react'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
const W = globalThis as any, log = (s: string) => (W.L ??= []).push(s)
const pic = (c: string, n = 0) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 90 60"><path fill="${c}" d="M0 0h90v60H0z"/><circle cx="${20 + n * 5}" cy="30" r="9" fill="#fff"/></svg>`)}`
const order = { id: 41, guest: { name: 'Ana', nights: 3 }, rooms: [{ no: 4 }, { no: 5 }] }
const cols = [{ accessor: 'name', header: 'Name' }] as any
const views: [string, any][] = [
  ['plain.svg', undefined],
  ['order.json', <GlassJsonViewer variant="bare" aria-label="The order" data={order} className="w-full self-start p-4" />],
  ['map.scan', <GlassMagnifier className="m-auto aspect-[3/2] w-4/5"><img src={pic('#468')} alt="A map" /></GlassMagnifier>],
  ['shoe.turn', <GlassViewer360 className="m-auto w-72" alt="A shoe" images={Array.from({ length: 8 }, (_, i) => pic('#846', i))} />],
  ['box.zip', <GlassTreeTable className="w-full self-start" variant="bare" aria-label="In the box" columns={cols} data={[{ id: 'a', name: 'Letters', children: [{ id: 'b', name: 'One' }] }, { id: 'c', name: 'Two' }]} />],
  ['said.words', <GlassWordCloud className="w-full" aria-label="Words" data={[{ label: 'joy', value: 9 }, { label: 'rain', value: 5 }]} />],
  ['size.pick', <GlassWheelPicker className="m-auto" aria-label="Size" options={['S', 'M', 'L']} onValueChange={(v) => log('size ' + v)} />],
  ['mix.eq', <GlassEqualizer className="m-auto" aria-label="Mix" />],
  ['sum.calc', <GlassCalculator className="m-auto" size="sm" />],
  ['marks.set', <GlassIconPanel className="m-auto" aria-label="Mark" icons={['a', 'b', 'c'].map((name) => ({ name, icon: <i>{name}</i> }))} onValueChange={(v) => log('mark ' + v)} />],
  ['end.svg', undefined],
]
export const Look = () => <GlassQuickLook onIndexChange={(i) => log('file ' + i)} onOpenChange={(o) => log('open ' + o)} files={views.map(([name, content], i) => ({ name, content, src: pic('#567', i), size: 100 }))}><div className="flex flex-wrap gap-3 p-6">{views.map(([n], i) => <GlassQuickLookItem key={n} index={i} />)}</div></GlassQuickLook>
