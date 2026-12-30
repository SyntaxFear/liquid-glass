import type { ReactNode } from 'react'
import { useState } from 'react'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlToggle, GlassControlTile } from '@/components/liquid-glass/glass-control-center'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
export const I = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={24} height={24}><path d="M3 6h18v12H3zM3 6l9 7 9-7" /></svg>
const LONG = 'A long text of the page that stands beside it and says what this is all about, in two sentences or three. It goes on for a while, so that the row has more in it than fits.'
export const houses = Array.from({ length: 24 }, (_, i) => ({ name: 'House ' + i, km: Math.round((0.3 + 9 * ((i * 0.618) % 1)) * 10) / 10, price: Math.round(190 - 10 * i + 22 * Math.sin(i * 2.1)), place: ['Water', 'Town', 'Hills'][i % 3] }))
export const parts: Record<string, (p?: any) => ReactNode> = {
  dock: (p) => <GlassDock aria-label="Apps" {...p}>{['Mail', 'Calendar', 'Notes', 'Music'].map((l, i) => <GlassDockItem key={l} label={l} icon={<I />} badge={i === 0 ? 3 : null} running={i < 2} />)}<GlassDockSeparator /><GlassDockItem label="Bin" icon={<I />} /></GlassDock>,
  control: (p) => <GlassControlCenter aria-label="Controls" {...p}><GlassControlGroup label="Con"><GlassControlToggle label="Wi-Fi" icon={<I />} defaultPressed /><GlassControlToggle label="Blue" icon={<I />} /><GlassControlToggle label="Cell" icon={<I />} /><GlassControlToggle label="Air" icon={<I />} /></GlassControlGroup><GlassControlSlider label="Brightness" icon={<I />} defaultValue={60} /><GlassControlSlider label="Volume" icon={<I />} defaultValue={40} /><GlassControlToggle columns={2} label="Focus" description="Until 6 pm" icon={<I />} defaultPressed /><GlassControlButton label="Torch" icon={<I />} /><GlassControlButton label="Timer" icon={<I />} /><GlassControlTile label="Playing">Now playing</GlassControlTile></GlassControlCenter>,
  confetti: (p) => <GlassConfetti active={false} {...p}><GlassButton>Send the invitation</GlassButton></GlassConfetti>,
  onboarding: (p) => <GlassOnboardingChecklist title="Get started" steps={[{ value: 'a', label: 'Make an account', description: 'It takes a minute.' }, { value: 'b', label: 'Bring your friends', description: 'A trip is better with them.', action: <GlassSoftButton>Invite</GlassSoftButton> }, { value: 'c', label: 'Plan the first trip' }]} defaultValue={['a']} onDismiss={() => {}} {...p} />,
  scatter: (p) => <GlassScatterPlot aria-label="Houses" data={houses} x="km" xLabel="Distance" y="price" yLabel="Price" label="name" group="place" {...p} />,
  gauge: (p) => <GlassGauge label="Humidity" value={46} showRange zones={[{ from: 0, label: 'Normal' }, { from: 60, label: 'Warm', tone: 'orange' }]} format={{ style: 'percent' }} {...p} />,
  theme: (p) => <GlassThemeSwitcher storageKey={null} target="#nowhere" {...p} />,
  themeword: (p) => <GlassThemeSwitcher storageKey={null} target="#nowhere" showLabel {...p} />,
  themeone: (p) => <GlassThemeSwitcher storageKey={null} target="#nowhere" compact {...p} />,
  download: (p) => <GlassDownloadButton href="/favicon.ico" {...p} />,
  country: (p) => <GlassCountryPicker aria-label="Country" defaultValue="FR" {...p} />,
  clock: (p) => <GlassAnalogClock at="2026-10-16T09:10:20Z" timeZone="Asia/Tokyo" seconds label="Tokyo" {...p} />,
  signin: (p) => <GlassSignInButtons onSignIn={() => {}} last="email" {...p}><GlassSignInButton value="email" icon={<I />}>Continue with email</GlassSignInButton><GlassSignInButton value="passkey" icon={<I />}>Continue with a passkey</GlassSignInButton><GlassSignInButton value="work" icon={<I />} asChild><a href="#work">Continue with work</a></GlassSignInButton></GlassSignInButtons>,
  keyboard: (p) => <GlassVirtualKeyboard {...p} />,
  duration: (p) => <GlassDurationPicker aria-label="Cook for" defaultValue={5400000} step={5} intro={false} {...p} />,
}
const Text = () => <p data-t="">{LONG}</p>
export const layouts: Record<string, (x: ReactNode) => ReactNode> = {
  plain: (x) => <div>{x}</div>,
  col: (x) => <div className="flex h-64 flex-col gap-4 overflow-y-auto"><p>{LONG}</p>{x}<p>{LONG}{LONG}{LONG}{LONG}</p></div>,
  start: (x) => <div className="flex items-start gap-4">{x}<Text /></div>,
  startAfter: (x) => <div className="flex items-start gap-4"><Text />{x}</div>,
  between: (x) => <div className="flex items-center justify-between"><h2>Settings of the house</h2>{x}</div>,
  grid2: (x) => <div className="grid grid-cols-2 gap-3">{x}<Text /></div>,
  grid1a: (x) => <div className="grid grid-cols-[1fr_auto] gap-3"><Text />{x}</div>,
  table: (x) => <table><tbody><tr><td>Name</td><td>{x}</td><td>{LONG}</td></tr></tbody></table>,
  columns: (x) => <div className="columns-2">{x}<p>{LONG}{LONG}</p></div>,
  sticky: (x) => <div className="h-52 overflow-y-auto"><div className="sticky top-0 z-10">{x}</div><p>{LONG}{LONG}{LONG}{LONG}{LONG}</p></div>,
  center: (x) => <div className="text-center">{x}</div>,
  xs: (x) => <div className="text-xs leading-none">{x}</div>,
  upper: (x) => <div className="font-bold uppercase">{x}</div>,
  nowrap: (x) => <div className="whitespace-nowrap">{x}</div>,
  cols: (x) => <div className="flex flex-col items-center gap-3">{x}<Text /></div>,
}
const Lay = ({ of }: { of: string }) => <main className="flex flex-col gap-10 p-4">{Object.entries(layouts).map(([n, f]) => <section key={n} data-l={n} className="min-w-0"><h3 className="text-xs opacity-50">{n}</h3>{f(parts[of]({ 'data-x': '', className: '', id: `${n}-x` }))}</section>)}</main>
function Shown({ of }: { of: string }) { const [on, set] = useState(false); return <main className="p-4"><button id="show" type="button" onClick={() => set(!on)}>show</button><div className={on ? '' : 'hidden'} id="box">{parts[of]({ id: 'x' })}</div></main> }
export const Ldock = () => <Lay of="dock" />, Lcontrol = () => <Lay of="control" />, Lconfetti = () => <Lay of="confetti" />, Lonboarding = () => <Lay of="onboarding" />, Lscatter = () => <Lay of="scatter" />, Lgauge = () => <Lay of="gauge" />, Ltheme = () => <Lay of="theme" />, Lthemeword = () => <Lay of="themeword" />, Lthemeone = () => <Lay of="themeone" />, Ldownload = () => <Lay of="download" />, Lcountry = () => <Lay of="country" />, Lclock = () => <Lay of="clock" />, Lsignin = () => <Lay of="signin" />, Lkeyboard = () => <Lay of="keyboard" />, Lduration = () => <Lay of="duration" />
export const Hdock = () => <Shown of="dock" />, Hcontrol = () => <Shown of="control" />, Hconfetti = () => <Shown of="confetti" />, Honboarding = () => <Shown of="onboarding" />, Hscatter = () => <Shown of="scatter" />, Hgauge = () => <Shown of="gauge" />, Htheme = () => <Shown of="theme" />, Hthemeword = () => <Shown of="themeword" />, Hthemeone = () => <Shown of="themeone" />, Hdownload = () => <Shown of="download" />, Hcountry = () => <Shown of="country" />, Hclock = () => <Shown of="clock" />, Hsignin = () => <Shown of="signin" />, Hkeyboard = () => <Shown of="keyboard" />, Hduration = () => <Shown of="duration" />
export const E_dock = () => <main className="p-10 pt-24">{parts['dock']({ id: 'x' })}</main>
export const E_control = () => <main className="p-10 pt-24">{parts['control']({ id: 'x' })}</main>
export const E_confetti = () => <main className="p-10 pt-24">{parts['confetti']({ id: 'x' })}</main>
export const E_onboarding = () => <main className="p-10 pt-24">{parts['onboarding']({ id: 'x' })}</main>
export const E_scatter = () => <main className="p-10 pt-24">{parts['scatter']({ id: 'x' })}</main>
export const E_gauge = () => <main className="p-10 pt-24">{parts['gauge']({ id: 'x' })}</main>
export const E_theme = () => <main className="p-10 pt-24">{parts['theme']({ id: 'x' })}</main>
export const E_themeword = () => <main className="p-10 pt-24">{parts['themeword']({ id: 'x' })}</main>
export const E_themeone = () => <main className="p-10 pt-24">{parts['themeone']({ id: 'x' })}</main>
export const E_download = () => <main className="p-10 pt-24">{parts['download']({ id: 'x' })}</main>
export const E_country = () => <main className="p-10 pt-24">{parts['country']({ id: 'x' })}</main>
export const E_clock = () => <main className="p-10 pt-24">{parts['clock']({ id: 'x' })}</main>
export const E_signin = () => <main className="p-10 pt-24">{parts['signin']({ id: 'x' })}</main>
export const E_keyboard = () => <main className="p-10 pt-24">{parts['keyboard']({ id: 'x' })}</main>
export const E_duration = () => <main className="p-10 pt-24">{parts['duration']({ id: 'x' })}</main>
