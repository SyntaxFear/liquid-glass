import { useState } from 'react'
import { GlassCountryPicker, useCountryOptions } from '@/components/liquid-glass/glass-country-picker'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassControlButton, GlassControlCenter, GlassControlSlider, GlassControlToggle, GlassControlTile } from '@/components/liquid-glass/glass-control-center'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
const any = (x: any) => x
const S = ({ children }: any) => <div className="flex w-full flex-col gap-4">{children}</div>
export const Countries = () => <S><GlassCountryPicker aria-label="a" defaultValue="us" /><GlassCountryPicker aria-label="b" value={any('XK')} /><GlassCountryPicker aria-label="c" locale="ja" defaultValue="JP" /><GlassMultiSelect aria-label="d" {...useCountryOptions({ chosen: ['GE', 'TR'] })} defaultValue={['GE', 'TR']} /></S>
export const Months = () => <S>
  <GlassMonthPicker aria-label="iso" defaultValue="2026-03-01T00:00:00Z" /><GlassMonthPicker aria-label="empty" value={any('')} /><GlassMonthPicker aria-label="bad" value="2026-13" />
  <GlassMonthPicker aria-label="outside" defaultValue="2020-01" min="2025-03" max="2026-12" /><GlassMonthPicker aria-label="fa" locale="fa-IR" defaultValue="2026-10" /><GlassMonthPicker aria-label="sa" locale="ar-SA" defaultValue="2026-10" /><GlassMonthPicker aria-label="th" locale="th-TH" defaultValue="2026-10" /><GlassMonthPicker aria-label="ja" locale="ja-JP" defaultValue="2026-10" /></S>
export const Pads = () => <S><GlassXYPad x={{ label: 'Lon', min: -180, max: 180, step: 0.0001 }} y={{ label: 'Lat', min: -90, max: 90, step: 0.0001 }} defaultValue={{ x: 44.8271, y: 41.7151 }} /><GlassXYPad value={any({ x: '50', y: '20' })} /><GlassXYPad value={any({ x: null, y: null })} /><GlassXYPad defaultValue={{ x: -5, y: 5e9 }} y={{ max: 1e9, format: { notation: 'compact' } }} /></S>
const row = (k: any, a: any, b: any) => ({ k, a, b })
export const Radars = () => <S>
  <GlassRadarChart aria-label="strings" data={[row('Speed', '4.5', '3'), row('Power', '7', null), row('Range', '2', '0')] as any} x="k" series={[{ key: 'a' }, { key: 'b' }] as any} />
  <GlassRadarChart aria-label="same" data={[row('A', 1, 2), row('A', 3, 4), row('A', 2, 2), row(null, 2, 3)] as any} x="k" series={[{ key: 'a' }] as any} />
  <GlassRadarChart aria-label="zeros" data={[row('A', 0, 0), row('B', 0, 0), row('C', 0, 0)]} x="k" series={[{ key: 'a' }] as any} />
  <GlassRadarChart aria-label="neg" data={[row('A', -5, 0), row('B', -2, 0), row('C', -9, 0)]} x="k" series={[{ key: 'a' }] as any} />
  <GlassRadarChart aria-label="one" data={[row('A', 5, 0)]} x="k" series={[{ key: 'a' }] as any} /><GlassRadarChart aria-label="two" data={[row('A', 5, 0), row('B', 3, 0)]} x="k" series={[{ key: 'a' }] as any} />
  <GlassRadarChart aria-label="big" data={[row('Donaudampfschifffahrtsgesellschaftskapitänsmützenabzeichenfabrik', 1.2e12, 0), row('客戶滿意度調查結果與後續服務品質', 8e11, 0), row('😀😀', 3e11, 0), row('Kundenzufriedenheitsuntersuchung', 9e11, 0), row('Wettbewerbsfähigkeit', 5e11, 0)]} x="k" series={[{ key: 'a' }] as any} format={{ notation: 'compact' } as any} />
  <GlassRadarChart aria-label="small" data={[row('A', 0.0001, 0), row('B', 0.0002, 0), row('C', 0.00015, 0)]} x="k" series={[{ key: 'a' }] as any} />
  <GlassRadarChart aria-label="many" data={Array.from({ length: 60 }, (_, i) => row(`Metric ${i}`, (i * 7) % 10, 0))} x="k" series={[{ key: 'a' }] as any} /></S>
export const Orgs = () => <S><GlassOrgChart aria-label="long" items={[{ value: '1', label: 'Wolfeschlegelsteinhausenbergerdorffwelchevoralternwarengewissenhaft', description: 'Vorstandsvorsitzende der Donaudampfschifffahrtsgesellschaft', children: any(null) }]} />
  <GlassOrgChart aria-label="wide" items={[{ value: 'ceo', label: '社長', children: Array.from({ length: 14 }, (_, i) => ({ value: `v${i}`, label: `Lead ${i}`, src: '/none.png', children: Array.from({ length: i % 4 }, (_, j) => ({ value: `v${i}-${j}`, label: `P ${i}-${j}` })) })) }]} />
  <GlassOrgChart aria-label="two tops" items={[{ value: 'a', label: 'Ana', children: [{ value: 'x', label: 'X', children: [{ value: 'y', label: 'Y' }] }] }, { value: 'b', label: '' }]} defaultValue="y" /></S>
export const Controls = () => <S><GlassControlCenter aria-label="c"><GlassControlSlider label="V" value={any('30')} /><GlassControlSlider label="N" value={any(null)} /><GlassControlSlider label="O" defaultValue={140} /><GlassControlSlider label="T" min={16} max={28} step={0.5} defaultValue={21.5} format={{ style: 'unit', unit: 'celsius' }} /><GlassControlToggle columns={2} label="Donaudampfschifffahrtsgesellschaft" description="Wettbewerbsfähigkeitsuntersuchung" /><GlassControlToggle columns={2} rows={2} label="Wohnzimmerbeleuchtung" description={0} /><GlassControlButton columns={2} label="Go" /><GlassControlTile label="t">Song</GlassControlTile></GlassControlCenter></S>
export const Coupons = () => <S><GlassCoupon offer={20} title="Zeit" expires="2026-12-31T23:59:59.000Z" code="A" /><GlassCoupon offer="15%" title="n" expires={null} code={any(null)} description={0} /><GlassCoupon offer="Wettbewerbsfähigkeitsuntersuchung" title="Donaudampfschifffahrtsgesellschaftskapitän" code="ABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZ" onApply={() => {}} expires="2020-01-01" /></S>
export const Jsons = () => <S><GlassJsonViewer aria-label="a" data={null} /><GlassJsonViewer aria-label="b" data={'{"a":1}'} /><GlassJsonViewer aria-label="c" data={{ '': 1, 'a/b': { '~': [null, 0, -0, 1e21, 'x'.repeat(900), '<b>', '😀\n'] }, __proto__x: 1, date: new Date(0) }} defaultExpanded={Infinity} /><GlassJsonViewer aria-label="d" data={undefined} /></S>
export const Themes = () => <S><GlassThemeSwitcher /><GlassThemeSwitcher compact /><GlassThemeSwitcher options={['light', 'dark']} showLabel storageKey="z" target="#none" /></S>
export const Rest = () => <S><GlassFlipCard aria-label="f" className="p-5" front="a" back="b" /><GlassMagnifier rest={{ x: 10, y: 20 }} className="h-40 w-60"><img alt="x" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400'%3E%3Crect width='600' height='400' fill='teal'/%3E%3C/svg%3E" /></GlassMagnifier><GlassVirtualKeyboard /><GlassScrollProgress from="#nope" /></S>
