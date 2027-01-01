// A radio amateur's log: who was heard, where they are and what time it is there, the log as text, and a recording with its words.
import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassMap, type GlassMapView } from '@/components/liquid-glass/glass-map'
import { GlassLyrics, parseLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'

const later = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))
type Call = { call: string; name: string; zone: string; lat: number; lng: number; mhz: number; clear: number }
const HEARD: Call[] = [
  { call: 'JA1XYZ', name: 'Kenji', zone: 'Asia/Tokyo', lat: 35.68, lng: 139.76, mhz: 14.205, clear: 57 },
  { call: 'ZL2ABC', name: 'Moana', zone: 'Pacific/Auckland', lat: -41.29, lng: 174.78, mhz: 14.2, clear: 44 },
  { call: 'VU2DEF', name: 'Asha', zone: 'Asia/Kolkata', lat: 19.07, lng: 72.88, mhz: 21.3, clear: 59 },
  { call: 'PY1GHI', name: 'Caio', zone: 'America/Sao_Paulo', lat: -22.9, lng: -43.2, mhz: 21.29, clear: 59 },
  { call: 'TF3JKL', name: 'Birna', zone: 'Atlantic/Reykjavik', lat: 64.14, lng: -21.9, mhz: 7.1, clear: 55 },
]
const HOME = { lat: 52.52, lng: 13.4 }
const asText = (calls: Call[]) => calls.map((c) => JSON.stringify({ call: c.call, name: c.name, mhz: c.mhz })).join('\n')
const check = (text: string) => text.split('\n').flatMap((line, i) => {
  if (!line.trim()) return []
  try { return JSON.parse(line).call ? [] : [{ line: i + 1, message: 'No call sign.' }] } catch { return [{ line: i + 1, message: 'Cannot be read.' }] }
})
const LRC = `[00:00.00]CQ twenty, CQ twenty
[00:01.00]This is Delta Lima One Oscar Kilo
[00:02.00]
[00:03.00]Delta Lima One Oscar Kilo, Juliett Alfa One
[00:04.50]You are five and seven in Tokyo
[00:06.00]Thank you, and good morning to you`
// (Seven seconds of nothing, so that no file is asked for.)
const wav = () => { const n = 8000 * 7, b = new ArrayBuffer(44 + n), v = new DataView(b); const s = (o: number, t: string) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0))); s(0, 'RIFF'); v.setUint32(4, 36 + n, true); s(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); s(36, 'data'); v.setUint32(40, n, true); new Uint8Array(b, 44).fill(128); return URL.createObjectURL(new Blob([b], { type: 'audio/wav' })) }

export function App() {
  const [tab, setTab] = useState<'now' | 'log' | 'map' | 'tape'>('now')
  const [calls, setCalls] = useState<Call[] | null>(null)
  const [shift, setShift] = useState(0)
  const [meet, setMeet] = useState(false)
  const [known, setKnown] = useState<string[]>([])
  const [view, setView] = useState<GlassMapView>({ lat: 30, lng: 20, zoom: 1.2 })
  const [at, setAt] = useState<string | null>(null)
  const [text, setText] = useState('')
  const [add, setAdd] = useState(false)
  const [band, setBand] = useState<string | number | null>('20')
  const [part, setPart] = useState<string | number | null>(200)
  const [how, setHow] = useState('phone')
  const [src, setSrc] = useState('')
  const audio = useRef<HTMLAudioElement>(null)
  const tries = useRef(0)
  const lines = useMemo(() => parseLyrics(LRC), [])
  useEffect(() => { void later(700).then(() => { setCalls(HEARD); setText(asText(HEARD)) }); const u = wav(); setSrc(u); return () => URL.revokeObjectURL(u) }, [])
  const [base] = useState(() => Date.parse('2026-10-16T09:00:00Z'))
  const problems = check(text)
  const remove = (c: Call) => { const was = calls!; setCalls(was.filter((x) => x !== c)); toast(`${c.name} taken off`, { action: { label: 'Undo', onAction: () => setCalls(was) } }) }
  return (
    <div className="min-h-dvh bg-stage pb-32 text-neutral-900 dark:text-white">
      <GlassTabBar aria-label="Sections" value={tab} onValueChange={setTab} className="fixed bottom-6 left-1/2 z-10 -translate-x-1/2"
        items={[{ value: 'now', label: 'Now', icon: <i>N</i> }, { value: 'log', label: 'Log', icon: <i>L</i> }, { value: 'map', label: 'Map', icon: <i>M</i> }, { value: 'tape', label: 'Tape', icon: <i>T</i> }]}>
        <div className="mx-auto max-w-2xl px-4 pt-6">
          <GlassTabBarPanel value="now">
            <GlassFlipClock aria-label="UTC" label="UTC" timeZone="UTC" hour12={false} seconds at={meet ? base + shift * 36e5 : undefined} className="w-full max-w-sm" />
            <div className="mt-6"><Switch label="Another time" checked={meet} onChange={setMeet} /></div>
            {meet && <div className="mt-4"><RangeSlider label="Hours on" min={0} max={23} value={shift} onChange={setShift} /></div>}
            {calls ? (
              <GlassWorldClock className="mt-6" aria-label="Who was heard" home="Europe/Berlin" cities={calls.map((c) => ({ timeZone: c.zone, name: c.name }))} at={meet ? base + shift * 36e5 : undefined} onRemove={(city) => remove(calls.find((c) => c.name === city.name)!)} />
            ) : <GlassPanel className="mt-6 p-6">Listening…</GlassPanel>}
            <GlassButton className="mt-6" onClick={() => setAdd(true)}>Write one down</GlassButton>
          </GlassTabBarPanel>
          <GlassTabBarPanel value="log">
            <h1 className="mb-4 text-[28px] leading-9 font-semibold">The log</h1>
            <GlassForm onSubmit={async () => {
              await later(500)
              if (problems.length) return { log: `Line ${problems[0].line} cannot be sent.` }
              if (tries.current++ === 0) throw new Error('The bureau does not answer.')
              toast.success('Log sent')
            }}>
              <GlassField name="log">
                <GlassFieldLabel>One call a line</GlassFieldLabel>
                <GlassCodeEditor required lang="json" title="october.log" rows={6} value={text} onValueChange={setText} problems={problems} />
                <GlassFieldHint>It goes to the bureau as it stands here.</GlassFieldHint>
                <GlassFieldError match="valueMissing">Nothing to send.</GlassFieldError>
              </GlassField>
              <GlassFormMessage failed="The bureau does not answer." sent="The log is there." />
              <div className="flex gap-3"><GlassFormSubmit>Send the log</GlassFormSubmit><GlassSoftButton size="lg" type="button" onClick={() => setText(asText(calls ?? []))}>As it was heard</GlassSoftButton></div>
            </GlassForm>
          </GlassTabBarPanel>
          <GlassTabBarPanel value="map">
            <h1 className="mb-4 text-[28px] leading-9 font-semibold">Where they are</h1>
            <GlassMap aria-label="Who was heard" className="h-[26rem]" value={view} onValueChange={setView} places={[{ id: 'home', label: 'Here', ...HOME, color: '#16a34a' }, ...(calls ?? []).map((c) => ({ id: c.call, label: c.name, lat: c.lat, lng: c.lng, detail: `${c.call}, ${c.mhz} MHz` }))]} selected={at} onSelectedChange={setAt}
              shapes={(calls ?? []).filter((c) => c.call === at).map((c) => ({ kind: 'line' as const, color: '#0088ff', label: `To ${c.name}`, points: [[HOME.lat, HOME.lng], [c.lat, c.lng]] as [number, number][] }))} />
            <p data-view="" className="mt-2 text-sm tabular-nums">{view.lat.toFixed(1)}, {view.lng.toFixed(1)}, {view.zoom.toFixed(1)}</p>
            <ul className="mt-4 flex flex-col gap-2">
              {(calls ?? []).map((c) => <li key={c.call} className="flex items-center justify-between gap-3"><button className="text-start underline" onClick={() => { setAt(c.call); setView({ lat: c.lat, lng: c.lng, zoom: 4 }) }}>{c.name}, {c.call}</button><GlassFollowButton variant="soft" label="Add" pressedLabel="Friend" undoLabel="Remove" aria-label={`Add ${c.name}`} pressed={known.includes(c.call)} onPressedChange={(on) => setKnown((k) => (on ? [...k, c.call] : k.filter((x) => x !== c.call)))} /></li>)}
            </ul>
          </GlassTabBarPanel>
          <GlassTabBarPanel value="tape" keepMounted>
            <h1 className="mb-4 text-[28px] leading-9 font-semibold">The tape</h1>
            {src ? <GlassAudioPlayer ref={audio} variant="card" src={src} title="Twenty metres, morning" className="w-full" /> : <GlassEmptyState title="No tape" />}
            <GlassCard className="mt-4 w-full p-4"><GlassLyrics media={audio} variant="bare" label="What was said" lines={lines} className="h-56" /></GlassCard>
          </GlassTabBarPanel>
        </div>
      </GlassTabBar>
      <GlassSheet open={add} onOpenChange={setAdd}>
        <GlassSheetContent>
          <GlassSheetTitle>Who was it</GlassSheetTitle>
          <GlassForm className="contents" onSubmit={async ({ call }: { call: string }) => {
            await later(400)
            if (calls!.some((c) => c.call === call.toUpperCase())) return { call: 'That one is in the log.' }
            const c = { call: call.toUpperCase(), name: call.toUpperCase(), zone: 'Africa/Nairobi', lat: -1.29, lng: 36.82, mhz: band === '20' ? 14 + Number(part) / 1000 : 21 + Number(part) / 1000, clear: 59 }
            setCalls((all) => [...all!, c]); setText((t) => t + '\n' + asText([c])); setAdd(false); toast.success(`${c.call} written down`)
          }}>
            <GlassSheetBody>
              <GlassField name="call"><GlassFieldLabel>Call sign</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Write the call sign.</GlassFieldError></GlassField>
              <GlassWheelPicker aria-label="Where" className="mt-4 w-full">
                <GlassWheel aria-label="Band" unit="m" name="band" options={['40', '20', '15']} value={band} onValueChange={(b) => { setBand(b); setPart(200) }} />
                <GlassWheel aria-label="Part" unit="kHz" name="part" options={Array.from({ length: band === '20' ? 36 : 46 }, (_, i) => i * 10)} value={part} onValueChange={setPart} />
              </GlassWheelPicker>
              <p data-mhz="" className="mt-2 text-sm">{band} m, {part} kHz</p>
              <GlassTabs className="mt-4" aria-label="How" value={how} onValueChange={setHow} options={[{ value: 'phone', label: 'Voice' }, { value: 'cw', label: 'Morse' }]} />
            </GlassSheetBody>
            <GlassSheetFooter><GlassSheetClose>Cancel</GlassSheetClose><GlassFormSubmit>Write it down</GlassFormSubmit></GlassSheetFooter>
          </GlassForm>
        </GlassSheetContent>
      </GlassSheet>
      <GlassToaster />
    </div>
  )
}
