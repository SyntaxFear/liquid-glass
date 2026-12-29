import { useEffect, useState } from 'react'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlTile, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Glyph } from '@/components/liquid-glass/glass-parts'

const say = (x: unknown) => {
  const w = window as any
  w.said = [...(w.said ?? []), x]
}
const later = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))
const begin = [
  { id: 'phone', name: 'Phone', charge: 64, charging: true },
  { id: 'door', name: 'Door sensor', charge: 12, charging: false },
  { id: 'buds', name: 'Earphones', charge: null as number | null, charging: false },
]

/** A house: lamps on a pane and again in a sheet, the charge of its devices, the weather, and the tablet on the wall that locks itself. */
export const House = () => {
  const [light, setLight] = useState(60)
  const [heat, setHeat] = useState(21)
  const [away, setAway] = useState(false)
  const [devices, setDevices] = useState(begin)
  const [locked, setLocked] = useState(false)
  const [sheet, setSheet] = useState(false)
  const [names, setNames] = useState(false)
  useEffect(() => {
    const w = window as any
    w.lock = () => setLocked(true)
    w.toast = () => toast({ title: 'The door opened' } as any)
    w.charge = (n: number) => setDevices((all) => all.map((one) => ({ ...one, charge: n, charging: false })))
  }, [])
  const lamp = <GlassControlSlider label="Light" tone="orange" icon={<Glyph name="star" />} value={light} onValueChange={setLight} onValueCommit={say} />
  const lampOn = <GlassControlToggle columns={2} label="Lamps" tone="orange" description={light ? light + '%' : 'Off'} icon={<Glyph name="star" />} pressed={light > 0} onPressedChange={(on) => setLight(on ? 60 : 0)} />
  return (
    <div className="min-h-dvh bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
      <GlassToaster />
      <div className="mx-auto max-w-3xl p-4 pb-24">
        <GlassPageHeader title="Home" description="Harbour street 4" actions={<GlassSoftButton size="lg" onClick={() => setLocked(true)}>Lock</GlassSoftButton>} />
        <div className="grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-2">
          <GlassControlCenter aria-label="Controls" className="w-full">
            <GlassControlGroup label="Connections">
              <GlassControlToggle label="Wi-Fi" icon={<Glyph name="check" />} defaultPressed />
              <GlassControlToggle label="Bluetooth" icon={<Glyph name="retry" />} />
              <GlassControlToggle label="Alarm" tone="red" icon={<Glyph name="clock" />} pressed={away} onPressedChange={setAway} />
              <GlassControlButton label="Sheet" icon={<Glyph name="more" />} onClick={() => setSheet(true)} />
            </GlassControlGroup>
            {lamp}
            <GlassControlSlider label="Heat" min={15} max={25} step={0.5} format={(v) => v + ' degrees'} icon={<Glyph name="arrow-up" />} value={heat} onValueChange={(v) => void later(80).then(() => setHeat(v))} onValueCommit={(v) => say('heat ' + v)} />
            {lampOn}
            <GlassControlButton columns={2} label="Rename" description="The devices" icon={<Glyph name="file" />} onClick={() => setNames(true)} />
            <GlassControlTile label="Heat">Inside it is to be {heat}°</GlassControlTile>
          </GlassControlCenter>
          <div className="grid content-start gap-5">
            <GlassItemGroup>
              {devices.map((one) => (
                <GlassItem key={one.id} title={one.name} meta={<GlassBattery value={one.charge} charging={one.charging} aria-label={one.name + ', battery'} />} />
              ))}
            </GlassItemGroup>
            <GlassWeatherCard place="Batumi" temperature={16} condition="cloudy" high={19} low={12} className="max-w-none" />
            <GlassBattery size="lg" value={devices[0].charge} charging={devices[0].charging} label="Phone" />
            <GlassMenu>
              <GlassMenuTrigger>Scenes</GlassMenuTrigger>
              <GlassMenuContent>
                <GlassMenuItem onSelect={() => setLight(20)}>Evening</GlassMenuItem>
                <GlassMenuItem onSelect={() => setLight(100)}>Work</GlassMenuItem>
              </GlassMenuContent>
            </GlassMenu>
          </div>
        </div>
      </div>
      <GlassSheet open={sheet} onOpenChange={setSheet}>
        <GlassSheetContent>
          <GlassSheetTitle>Living room</GlassSheetTitle>
          <GlassSheetBody>
            <GlassControlCenter variant="bare" aria-label="Living room">
              {lamp}
              {lampOn}
              <GlassControlSlider orientation="horizontal" label="Music" icon={<Glyph name="check" />} defaultValue={30} />
            </GlassControlCenter>
          </GlassSheetBody>
        </GlassSheetContent>
      </GlassSheet>
      <GlassDialog open={names} onOpenChange={setNames}>
        <GlassDialogContent>
          <GlassDialogTitle>Names</GlassDialogTitle>
          <GlassInput aria-label="Name" defaultValue="Phone" className="my-4 w-full" />
          <GlassDialogFooter>
            <GlassDialogClose>Cancel</GlassDialogClose>
            <GlassButton size="lg" material="tinted" onClick={() => setNames(false)}>Save</GlassButton>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
      <GlassLockScreen locked={locked} onLockedChange={setLocked} check={async (code) => { await later(200); return code === '1234' }}>
        <GlassItemGroup><GlassItem title="Ana Beridze" description="The jeep leaves at six" meta="2 min" /></GlassItemGroup>
      </GlassLockScreen>
    </div>
  )
}
