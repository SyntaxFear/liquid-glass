import { useState } from 'react'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { PIC } from './parts'
const log = (n: string) => (...a: any[]) => { ((window as any).told ??= []).push(n + (typeof a[0] === 'object' && a[0]?.nativeEvent ? '' : ':' + JSON.stringify(a))) }
const L = (n: string) => <a href="#x" className="underline" onClick={(e) => { e.preventDefault(); log('link-' + n)() }}>{n}</a>
const B = (n: string) => <GlassSoftButton size="sm" onClick={log('btn-' + n)}>{n}</GlassSoftButton>
const S = (n: string) => <Sw n={n} />
const Sw = ({ n }: any) => { const [on, set] = useState(false); return <Switch label={n} checked={on} onChange={(v: boolean) => { set(v); log('sw-' + n)(v) }} /> }
const LONG = 'Donaudampfschifffahrtsgesellschaft'
const W = ({ children }: any) => <main className="p-4"><div id="x" className="flex max-w-3xl flex-col gap-6">{children}</div></main>
export const Pricing = () => <W>
  <GlassPricingTable periods={[{ value: 'm', label: 'Monthly', unit: L('unit') as any }, { value: 'y', label: 'Yearly' }]} plans={[
    { value: 'a', title: L('title'), description: L('desc'), price: 5, badge: B('badge'), featuresTitle: L('ft'), features: [{ label: L('feat') } as any, { label: S('featsw') } as any, { label: 0 as any }, ''] },
    { value: 'b', title: LONG, description: '', price: null, priceLabel: L('talk'), badge: LONG, highlighted: true, features: [LONG] },
    { value: 'c', title: '', description: null, price: { m: 1234567, y: 0 }, badge: null, unit: '', features: [] }]}
    compare={[{ label: L('row'), values: { a: L('cell') as any, b: S('cellsw') as any, c: 0 as any } }, { label: LONG, values: { a: LONG, b: '', c: null as any } }]} onChoose={log('choose')} /></W>
export const Product = () => <W><div className="grid grid-cols-2 gap-3">
  <GlassProductCard title={L('title')} description={L('desc')} media={<img src={PIC} alt="" />} badge={L('badge')} price={12} rating={4.4} ratingCount={3} mediaAction={<GlassToggle aria-label="Keep" size="sm" onPressedChange={log('keep')}>♥</GlassToggle>} onAdd={log('add')}>{S('gift')}</GlassProductCard>
  <GlassProductCard title={LONG} description="" href="#p" media={null} badge={LONG} price={1234567.89} originalPrice={2234567.89} mediaAction={B('ma')} actions={<><GlassSoftButton onClick={log('act1')}>One</GlassSoftButton><GlassSoftButton onClick={log('act2')}>Two</GlassSoftButton></>}>{L('child')}</GlassProductCard>
  <GlassProductCard title="Zero" description={0 as any} price={0} badge={0 as any} actions={null} href="#z">{0}</GlassProductCard>
  <GlassProductCard title="Tip" href="#t" price={3} mediaAction={<GlassTooltip><GlassTooltipTrigger asChild><GlassSoftButton iconOnly aria-label="Info" onClick={log('info')}>i</GlassSoftButton></GlassTooltipTrigger><GlassTooltipContent>Why</GlassTooltipContent></GlassTooltip>} soldOut onAdd={log('add')} /></div></W>
export const Ticket = () => <W>
  <GlassTicket title={L('title')} description={L('desc')} details={[{ label: L('lab') as any, value: L('val') }, { label: 'Seat', value: B('seat') }, { label: 'Dog', value: S('dog') }, { label: LONG, value: LONG }, { label: '', value: 0 as any }]} code="x" number="1">{L('kid')}{B('kidb')}{S('kids')}</GlassTicket>
  <GlassTicket variant="glass" title={LONG} description="" details={[]} number="NT-4821348213482134821348213">{0}</GlassTicket>
  <GlassTicket title={0 as any} description={0 as any} code="" number="">{''}</GlassTicket></W>
export const Bento = () => <W><GlassBentoGrid columns={3}>
  <GlassBentoTile across={2} title={<h3><a href="#a" className="after:absolute after:inset-0" onClick={(e) => { e.preventDefault(); log('tile')() }}>Tile link</a></h3>} description={LONG} media={<img src={PIC} alt="" />}>words <GlassSoftButton size="sm" className="relative z-2" onClick={log('in')}>In</GlassSoftButton></GlassBentoTile>
  <GlassBentoTile title={L('t2')} description={L('d2')}>{S('sw')}{B('b')}</GlassBentoTile><GlassBentoTile title={0 as any} description="">{0}</GlassBentoTile><GlassBentoTile title={LONG} media={null} /></GlassBentoGrid></W>
export const Rest = () => <W>
  <GlassStorageMeter label={L('meter')} max={100} data={[{ label: L('dl') as any, value: 20 }, { label: '', value: 10 }, { label: LONG, value: 30 }]} />
  <GlassStorageMeter label={<span>Disk {B('mb')}</span>} max={100} data={[]} />
  <GlassStorageMeter label={0 as any} max={0} data={[]} />
  <GlassBookingSlots aria-label="V" today="2026-10-14" slots={[{ value: '2026-10-16T09:00', label: LONG }, { value: '2026-10-16T09:30', label: '' }]} onValueChange={log('slot')}>{L('bk')} {S('bksw')}</GlassBookingSlots>
  <GlassBookingSlots aria-label="E" today="2026-10-14" slots={[]} empty={<>None {B('ask')}</>}>{0}</GlassBookingSlots>
  <GlassEqualizer aria-label="Q" bands={['', LONG, { label: 'Bass', detail: '' }, 'მაღალი']} onValueChange={log('eq')} />
  <GlassStopwatch aria-label="R" defaultValue={99000} defaultLaps={[10000, 40000, 20000]} startLabel={LONG} resetLabel="Zurücksetzen" lapName={(n) => LONG + ' ' + n} fastestLabel="Schnellste" slowestLabel="Langsamste" onReset={log('reset')} onRunningChange={log('run')} />
  <GlassRadarChart aria-label="E" data={[]} x={'a' as any} series={[]} empty={<>Nothing {B('rad')}</>} />
</W>
export const Trans = () => <W>
  <GlassTransferList aria-label="T" options={[{ value: 'a', label: L('opt') as any, trailing: B('tr') } as any, { value: 'b', label: LONG, description: LONG, icon: <b>i</b> } as any, { value: 'c', label: 'City', trailing: S('trs') } as any]} onValueChange={log('moved')} empty={<>None {B('emp')}</>} />
</W>
export const Foot = () => <W><GlassFooter><GlassFooterBrand href="#h" description={<>Slow {L('fd')} {B('fb')}</>}><span>◆</span>{LONG}</GlassFooterBrand><GlassFooterLinks>
  <GlassFooterGroup title={<>Company <span className="rounded bg-current/10 px-1">New</span></>}><GlassFooterLink href="#q" onClick={log('fl') as any}>Jobs <span>3</span></GlassFooterLink><GlassFooterLink asChild><button onClick={log('ck')}>Cookies</button></GlassFooterLink></GlassFooterGroup>
  <GlassFooterGroup title={LONG} onOpenChange={log('open')}><GlassFooterLink href="#q">{LONG}</GlassFooterLink>{null}{''}</GlassFooterGroup></GlassFooterLinks><GlassFooterEnd>{L('fe')}<GlassFooterActions>{S('dark')}{B('lang')}</GlassFooterActions></GlassFooterEnd></GlassFooter></W>
export const Lock = () => { const [on, set] = useState(true); return <W><div className="relative h-[560px] w-full max-w-sm rounded-3xl" id="box"><button id="under">Under</button><GlassLockScreen inline locked={on} onLockedChange={(v) => { log('locked')(v); set(v) }} wallpaper={<div className="size-full bg-linear-to-b from-sky-300 to-orange-300" />} time={new Date(2026, 9, 14, 9, 41)} start={<GlassButton size="lg" className="w-12 px-0!" aria-label="Torch" onClick={log('torch')}>T</GlassButton>} end={<GlassButton size="lg" className="w-12 px-0!" aria-label="Camera" onClick={log('cam')}>C</GlassButton>}><GlassItemGroup><GlassItem title={L('news')} description={LONG} meta="2 min" /><GlassItem title="Call" actions={B('answer')} {...({} as any)} /></GlassItemGroup>{S('quiet')}</GlassLockScreen></div>
  <div className="relative h-[400px] w-40 rounded-3xl"><GlassLockScreen inline wallpaper="" time={new Date(2026, 9, 14, 21, 41)} start={null} end={0 as any}>{null}</GlassLockScreen></div></W> }
export const Mag = () => <W><GlassMagnifier>{null}</GlassMagnifier><GlassMagnifier className="h-40">{L('in')}</GlassMagnifier><GlassMagnifier className="h-40"><img src="" alt="" /></GlassMagnifier>
  <GlassWheelPicker intro={false} aria-label="Z" options={['', LONG, '0']} onValueChange={log('w1')} /><GlassWheelPicker intro={false} aria-label="Two"><GlassWheel aria-label="H" unit="" options={[0, 1, 2]} onValueChange={log('wh')} /><GlassWheel aria-label="M" unit={LONG} options={['a', 'b']} onValueChange={log('wm')} /></GlassWheelPicker><GlassWheelPicker aria-label="None" options={[]} /></W>
