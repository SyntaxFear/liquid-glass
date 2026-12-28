import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'

const DEVICES = [
  { name: 'Phone', where: 'Here', value: 84, charging: true },
  { name: 'Earphones', where: 'In the case', value: 56 },
  { name: 'Watch', where: 'On your wrist', value: 12 },
  { name: 'Keyboard', where: 'Not in reach', value: null },
]

// At the end of a row. The small ones are plain drawings with no glass of their own, so a list may have hundreds.
// `value={null}` is no reading: a dash, and never an empty battery that looks like zero.
export default function Demo() {
  return (
    <GlassItemGroup aria-label="Devices" className="w-full max-w-sm">
      {DEVICES.map(({ name, where, ...charge }) => (
        <GlassItem key={name} title={name} description={where} actions={<GlassBattery {...charge} aria-label={`${name}, battery`} className="flex-row-reverse" />} />
      ))}
    </GlassItemGroup>
  )
}
