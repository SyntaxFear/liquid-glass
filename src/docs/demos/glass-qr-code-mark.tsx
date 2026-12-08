import { HugeiconsIcon } from '@hugeicons/react'
import { Bicycle01Icon, Coffee01Icon, SailboatIcon } from '@hugeicons/core-free-icons'

import { GlassQrCode } from '@/components/liquid-glass/glass-qr-code'

const places = [
  { name: 'Morning Room', link: 'https://tide.app/morning-room', icon: Coffee01Icon, color: '#7c2d12', background: '#ffedd5' },
  { name: 'Two Wheels', link: 'https://tide.app/two-wheels', icon: Bicycle01Icon, color: '#166534' },
  // Too pale for a camera: it is drawn darker, as far as it takes.
  { name: 'Harbour Boats', link: 'https://tide.app/harbour-boats', icon: SailboatIcon, color: '#60a5fa' },
]

// Each has a mark in the middle and a colour of its own, and a camera still reads all three. The third was
// given a pale blue, and has drawn it darker. Cover a corner of one with your thumb: it is read all the same.
export default function Demo() {
  return (
    <ul className="flex flex-wrap items-start justify-center gap-6 text-center text-neutral-900 dark:text-white">
      {places.map(({ name, link, icon, color, background }) => (
        <li key={name}>
          <GlassQrCode value={link} color={color} background={background} mark={<HugeiconsIcon icon={icon} strokeWidth={2} />} label={`QR code for ${name}`} className="w-40" />
          <p className="mt-3 text-sm font-medium">{name}</p>
        </li>
      ))}
    </ul>
  )
}
