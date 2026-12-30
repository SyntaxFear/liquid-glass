import { useState, Component, type ReactNode } from 'react'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassHotspots, GlassHotspot } from '@/components/liquid-glass/glass-hotspot'
const steps = [{ value: 'a', label: 'Make an account', description: 'Your trips are kept there.' }, { value: 'b', label: 'Bring your friends', description: 'They see the plan.' }]
const user = { name: 'Ana Beridze', email: 'ana@example.com' }
const apps = [{ value: 'a', label: 'Mail' }, { value: 'b', label: 'Docs' }]
const opts = [{ value: 'eu', label: 'Europe', children: [{ value: 'pt', label: 'Portugal' }] }]
const tracks = [{ id: '1', title: 'One', src: '/none.mp3', duration: 60 }, { id: '2', title: 'Two', src: '/none2.mp3', duration: 70 }]
const poll = [{ value: 'a', label: 'By train', votes: 3 }, { value: 'b', label: 'By boat', votes: 5 }]
const w = { place: 'Lisbon', temperature: 16, condition: 'cloudy' as const, high: 19, low: 12, hours: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((h) => ({ time: `2026-10-16T1${h}:00`, temperature: h, condition: 'clear' as const })) }
// [what a plain div would have for its own, the part]
export const all: Record<string, [string, (c: string) => ReactNode]> = {
  check: ['w-88 max-w-full', (c) => <GlassOnboardingChecklist className={c} title="Get started" steps={steps} />],
  checkglass: ['w-88 max-w-full', (c) => <GlassOnboardingChecklist variant="glass" className={c} title="Get started" steps={steps} />],
  checkbare: ['w-88 max-w-full', (c) => <GlassOnboardingChecklist variant="bare" className={c} title="Get started" steps={steps} />],
  bento: ['', (c) => <GlassBentoGrid className={c}><GlassBentoTile title="One" /><GlassBentoTile title="Two" /></GlassBentoGrid>],
  duration: ['', (c) => <GlassDurationPicker aria-label="For" defaultValue={2700000} className={c} />],
  xy: ['w-72 max-w-full', (c) => <GlassXYPad aria-label="Filter" className={c} />],
  card: ['w-md max-w-full', (c) => <GlassCardInput aria-label="Card" className={c} />],
  poll: ['w-full', (c) => <GlassPoll question="How?" options={poll} className={c} />],
  code: ['w-full', (c) => <GlassCodeEditor aria-label="Code" defaultValue={'const a = 1\nconst b = 2'} lang="ts" className={c} />],
  cascader: ['w-72 max-w-full', (c) => <GlassCascader aria-label="Place" options={opts} defaultValue={['eu', 'pt']} className={c} />],
  json: ['w-full', (c) => <GlassJsonViewer aria-label="J" data={{ a: 1, b: [1, 2] }} className={c} />],
  jsonbare: ['w-full', (c) => <GlassJsonViewer variant="bare" aria-label="J" data={{ a: 1, b: [1, 2] }} className={c} />],
  user: ['size-10', (c) => <GlassUserMenu user={user} className={c}>x</GlassUserMenu>],
  userplain: ['size-10', (c) => <GlassUserMenu variant="plain" user={user} className={c}>x</GlassUserMenu>],
  userwords: ['', (c) => <GlassUserMenu details user={user} className={c}>x</GlassUserMenu>],
  userwordsplain: ['', (c) => <GlassUserMenu details variant="plain" user={user} className={c}>x</GlassUserMenu>],
  apps: ['size-10', (c) => <GlassAppSwitcher apps={apps} className={c} />],
  appsplain: ['size-10', (c) => <GlassAppSwitcher variant="plain" apps={apps} className={c} />],
  weather: ['w-full max-w-80', (c) => <GlassWeatherCard {...w} className={c} />],
  weatherglass: ['w-full max-w-80', (c) => <GlassWeatherCard variant="glass" {...w} className={c} />],
  playlist: ['w-80 max-w-full', (c) => <GlassPlaylist tracks={tracks} className={c} />],
  hotspots: ['w-full', (c) => <GlassHotspots className={c}><div className="h-40 bg-[#0a84ff]" /><GlassHotspot x={50} y={50} label="Lamp">Hi</GlassHotspot></GlassHotspots>],
}
const _classes = 'mx-4 mx-4 md:mx-0 mx-auto ms-auto my-6 md:absolute md:top-2 md:right-2 absolute top-2 right-2 absolute md:static sm:hidden max-md:hidden hidden md:block hidden md:flex hidden md:inline-flex md:w-1/2 w-full md:w-80 w-full w-1/2 max-w-md max-w-md mx-auto w-full max-w-md mx-auto w-full mx-4 fixed inset-x-4 bottom-4 fixed inset-x-4 bottom-4 md:static absolute inset-x-0 mx-auto absolute inset-x-0 bottom-0 absolute inset-0 absolute left-1/2 -translate-x-1/2 absolute left-4 right-4 sticky top-0 relative left-4 self-end self-center justify-self-end flex-1 w-fit w-auto md:fixed md:inset-x-4 max-w-full md:max-w-sm -mx-4 m-4 me-4 mt-auto w-72 md:w-96 min-w-0 shrink-0 w-full md:w-auto md:mx-auto md:ms-auto fixed bottom-4 right-4 fixed right-4 bottom-4 max-w-sm md:sticky md:top-4 md:col-span-2 col-span-full mx-auto w-72 max-w-xs md:w-full hidden lg:block md:block'
void _classes
const own_ = (own: string, c: string) => { const all = ` ${c} `; const sides = / (absolute|fixed)/.test(all) && /inset-(x|0)|left-4 right-4/.test(all) && !/mx-auto/.test(all); if (/ (w-|size-)/.test(all) || sides) own = own.replace(/(^| )w-\S+/, ''); if (/ max-w-/.test(all)) own = own.replace(/max-w-\S+/, ''); return `${own} ${c}` }
const btn = /^(user|apps)/
class Held extends Component<any, any> { state = { bad: '' }; static getDerivedStateFromError(e: any) { return { bad: String(e.message) } } render() { return this.state.bad ? <p data-bad="">{this.state.bad}</p> : this.props.children } }
const how: Record<string, string> = { block: '', col: 'flex flex-col', row: 'flex', grid: 'grid grid-cols-1 md:grid-cols-2', centre: 'grid place-items-center', space: 'space-y-4', child: '[&>*]:mt-6', divide: 'divide-y divide-black/20', prose: 'prose' }
export const All = () => {
  const [c, set] = useState(''); const [m, setM] = useState('block'); (window as any).cls = set; (window as any).mode = setM
  return <div className="p-4">{Object.entries(all).map(([k, [own, f]]) => <Held key={k}><div className="mb-3">
    <div data-k={k} className={`relative min-h-20 ${how[m]}`}>{f(c)}{m === 'row' ? <span>side</span> : null}</div>
    <div data-r={k} className={`relative min-h-20 ${how[m]}`}>{btn.test(k) ? <button className={`[:where(&)]:inline-flex ${own_(own, c)}`}><span className={own ? '' : 'w-40'}>.</span></button> : <div className={own_(own, c)}>div</div>}{m === 'row' ? <span>side</span> : null}</div>
  </div></Held>)}</div>
}
