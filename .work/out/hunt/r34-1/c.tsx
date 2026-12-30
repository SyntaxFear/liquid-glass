import { useState } from 'react'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlTile, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
const w = (typeof window === 'undefined' ? {} : window) as any
w.said = []
const say = (k: string) => (...a: any[]) => void w.said.push([k, ...a])
export function AdUsage() {
  const [address, setAddress] = useState<Partial<GlassAddress>>({ country: 'US' })
  return <><GlassAddressInput legend="Shipping address" value={address} onValueChange={(a) => (say('v')(a), setAddress(a))}
    loadOptions={async (query, signal, country) => { say('ask')(query, country); const found = await fetch(`/api/addresses?q=${encodeURIComponent(query)}&country=${country ?? ''}`, { signal }); return found.json() }} /><output>{JSON.stringify(address)}</output></>
}
export const AdTwo = () => <GlassAddressInput aria-label="A" defaultValue={{ country: 'US' }} minLength={1} size="lg" empty="Nichts da" placeholder="Straße" onValueChange={say('v')} fillErrorLabel="Geht nicht" loadingLabel="Lädt"
  loadOptions={async (q) => (say('ask')(q), q === 'zz' ? [] : [{ value: 'one', label: '1 Main St', address: () => new Promise((d, no) => { w.answer = d; w.fail = no }) }])} />
export const AdForm = () => <form onSubmit={(e) => { e.preventDefault(); w.sent = Object.fromEntries(new FormData(e.currentTarget)) }}>
  <GlassAddressInput aria-label="A" name="ship" required countries={['ca']} regions={{ CA: [{ value: 'ON', label: 'Ontario' }, { value: 'QC', label: 'Quebec' }] }} labels={{ province: 'Provinz', city: 'Ort' }} optionalLabel="freiwillig" autoComplete="shipping" />
  <button>Send</button></form>
export const AdOff = () => <><GlassAddressInput aria-label="A" autoComplete="off" readOnly defaultValue={{ country: 'JP', line1: 'x' }} /><GlassAddressInput aria-label="B" disabled defaultValue={null} suggested={['FR']} suggestedLabel="S!" allLabel="All!" /></>
export function AdPick() { return <GlassAddressInput aria-label="A" suggested={['FR', 'DE']} suggestedLabel="Oft" allLabel="Alle" locale="de" onValueChange={say('v')} /> }

const Dot = () => <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="8" /></svg>
const Sq = () => <svg viewBox="0 0 24 24" fill="currentColor" data-sq=""><path d="M4 4h16v16H4z" /></svg>
export const CcUsage = () => <GlassControlCenter aria-label="Controls">
  <GlassControlGroup label="Connections"><GlassControlToggle label="Wi-Fi" icon={<Dot />} defaultPressed /><GlassControlToggle label="Bluetooth" icon={<Dot />} /></GlassControlGroup>
  <GlassControlSlider label="Brightness" icon={<Dot />} defaultValue={60} onValueCommit={say('c')} onValueChange={say('v')} />
  <GlassControlToggle columns={2} label="Focus" description="Until 6 pm" icon={<Dot />} />
  <GlassControlButton label="Torch" icon={<Dot />} onClick={say('torch')} />
</GlassControlCenter>
export const CcProps = () => <GlassControlCenter variant="glass" aria-label="G" className="w-[42rem]">
  <GlassControlToggle label="P" icon={<Dot />} pressedIcon={<Sq />} tone="green" onPressedChange={(_, d) => d.cancel()} />
  <GlassControlToggle label="Q" icon={<Dot />} pressedIcon={<Sq />} tone="red" />
  <GlassControlToggle label="Off" icon={<Dot />} disabled defaultPressed onPressedChange={say('off')} />
  <GlassControlButton label="Notes" description="two" rows={2} columns={2} icon={<Dot />} />
  <GlassControlSlider label="T" min={16} max={28} step={0.5} defaultValue={20} columns={2} rows={2} format={{ style: 'unit', unit: 'celsius' }} onValueCommit={say('c')} tone="orange" />
  <GlassControlSlider label="H" orientation="horizontal" icon={<Dot />} />
  <GlassControlSlider label="D" orientation="horizontal" columns={2} disabled defaultValue={50} onValueChange={say('off')} />
  <GlassControlTile label="Playing">Side B</GlassControlTile>
  <GlassControlButton label="Help" columns={2} asChild icon={<Dot />}><a href="#help" /></GlassControlButton>
  <GlassControlButton label="Dead" disabled icon={<Dot />} onClick={say('off')} />
</GlassControlCenter>
export const CcSheet = () => <GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>Home</GlassSheetTitle><GlassControlCenter variant="bare" aria-label="Home"><GlassControlSlider label="A" icon={<Dot />} defaultValue={40} tone="green" /><GlassControlSlider label="B" icon={<Dot />} defaultValue={70} tone="red" /><GlassControlToggle columns={2} label="Night" description="Off" icon={<Dot />} /><GlassControlToggle columns={2} label="Blinds" icon={<Dot />} defaultPressed tone="neutral" /></GlassControlCenter></GlassSheetContent></GlassSheet>
export const CcWide = () => <div className="flex flex-col gap-4">{['w-80', 'w-[32rem]', 'w-[48rem]'].map((c) => <GlassControlCenter key={c} className={c} aria-label={c}>{Array.from({ length: 8 }, (_, i) => <GlassControlToggle key={i} label={`t${i}`} icon={<Dot />} />)}</GlassControlCenter>)}</div>

export const SwUsage = () => <GlassStopwatch aria-label="Run" onLapsChange={say('laps')} onRunningChange={say('run')} onReset={say('reset')} />
export function SwPlain() {
  const [spent, save] = useState(() => Number(localStorage.getItem('spent') ?? 5000))
  return <GlassStopwatch variant="plain" precision={0} lappable={false} defaultValue={spent} onRunningChange={(running, ms) => { if (!running) { localStorage.setItem('spent', String(ms)); save(ms) } }} onReset={() => { localStorage.setItem('spent', '0'); save(0) }} />
}
export const SwProps = () => <div className="flex flex-col gap-3"><GlassStopwatch size="sm" precision={1} defaultRunning defaultValue={3600000} defaultLaps={[1000, 3000, 2000]} startLabel="Los" stopLabel="Halt" lapLabel="Runde" resetLabel="Null" lapName={(n) => `Runde ${n}`} lapsLabel="Runden" fastestLabel="schnell" slowestLabel="langsam" locale="de" /><GlassStopwatch size="lg" disabled defaultValue={500} /></div>
