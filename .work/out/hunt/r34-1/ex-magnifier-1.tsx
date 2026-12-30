'use client'

import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const lines = [
  ['Sleeve', '64 cm'],
  ['Chest', '108 cm'],
  ['Length', '71 cm'],
  ['Wool', '80 %'],
  ['Silk', '20 %'],
]

// What is in it need not be a picture: here it is the small print of a label, as text. The slider says how much larger.
export default function Demo() {
  const [zoom, setZoom] = useState(2)
  return (
    <GlassPanel className="flex w-full max-w-sm flex-col gap-3 p-2">
      <GlassMagnifier zoom={zoom} size="sm" rest={{ x: 88, y: 37 }} className="rounded-[12px]">
        <div className="bg-[#f4efe4] p-6 text-[10px] leading-4 text-[#3b342a]">
          <p className="mb-2 text-center text-[13px] font-semibold tracking-[0.2em]">HALDEN &amp; ROOK</p>
          {lines.map(([name, amount]) => (
            <p key={name} className="flex justify-between border-b border-[#3b342a]/15 py-0.5">
              <span>{name}</span>
              <span>{amount}</span>
            </p>
          ))}
          <p className="mt-2">Wash by hand in cold water. Dry flat, away from the sun. Iron on the wrong side, at no more than 110 °C.</p>
        </div>
      </GlassMagnifier>
      <div className="px-2 pb-2">
        <RangeSlider label="Zoom" min={1.5} max={4} step={0.5} value={zoom} onChange={setZoom} format={(times) => `${times}×`} />
      </div>
    </GlassPanel>
  )
}
