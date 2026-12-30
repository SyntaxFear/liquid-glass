'use client'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'
const P: Record<string, (c: string) => any> = {
  div: (c) => <div className={`h-6 bg-red-300 ${c}`} />,
  card: (c) => <GlassCardInput aria-label="c" className={c} />, cardLg: (c) => <GlassCardInput size="lg" aria-label="c" className={c} />, zone: (c) => <GlassTimeZonePicker aria-label="z" className={c} />, font: (c) => <GlassFontPicker aria-label="f" className={c} />, mask: (c) => <GlassMaskedInput aria-label="m" mask="##" className={c} />,
  board: (c) => <GlassLeaderboard items={[{ id: 'a', name: 'Ana', score: 1 }]} className={c} />, island: (c) => <GlassDynamicIsland activities={[{ id: 'a', label: 'a', trailing: 'x' }]} className={c} />, sign: (c) => <GlassSignInButtons className={c}><GlassSignInButton value="a">A</GlassSignInButton></GlassSignInButtons>,
  price: (c) => <GlassPricingTable plans={[{ value: 'a', title: 'A', price: 1 }]} className={c} />, weather: (c) => <GlassWeatherCard place="x" temperature={1} condition="clear" className={c} />, map: (c) => <GlassMap aria-label="m" className={c} />, length: (c) => <GlassDurationPicker aria-label="d" className={c} />, dock: (c) => <GlassDock aria-label="d" className={c}><GlassDockItem label="a" icon="a" /></GlassDock>, paper: (c) => <GlassConfetti active={false} className={c}><p>paper</p></GlassConfetti>,
}
const C = ['mx-4', '-mx-4 md:mx-0', 'md:mx-8', 'md:ml-64', 'w-full max-w-md mx-auto', 'mx-4 max-w-md md:mx-auto', 'max-w-full', 'w-full', 'w-full max-w-md', 'max-md:mx-4 md:max-w-lg', 'w-64 md:w-96', 'mt-4 lg:mx-auto lg:max-w-lg']
const G: Record<string, string> = { block: 'p-4', column: 'p-4 flex flex-col', row: 'p-4 flex', grid: 'p-4 grid' }
export function All() { return <div className="-m-4">{Object.entries(G).map(([g, box]) => C.map((c) => <section key={g + c}>{Object.entries(P).map(([n, make]) => <div key={n} data-cell={`${g}|${c}|${n}`} className={box}>{make(c)}</div>)}</section>))}</div> }
