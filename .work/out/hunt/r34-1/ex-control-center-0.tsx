'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { AirplaneModeIcon, BluetoothIcon, Camera01Icon, CellularNetworkIcon, FlashlightIcon, Moon02Icon, Note01Icon, Sun03Icon, Timer02Icon, VolumeHighIcon, Wifi01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press a tile: it fills from where you pressed it. Pull a slider up or down, from anywhere on it.
// Aeroplane mode takes the other connections along: which of them are on is ours to keep.
// Behind the pane, the Press demo's fine grid on the page's own colour, centred on it: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [on, setOn] = useState({ plane: false, cell: true, wifi: true, blue: false })
  const [focus, setFocus] = useState(true)
  const turn = (what: keyof typeof on) => (next: boolean) => setOn(what === 'plane' && next ? { plane: true, cell: false, wifi: false, blue: false } : { ...on, [what]: next })
  return (
    <div className="relative isolate flex h-[30rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute inset-x-0 top-1/2 -z-10 flex -translate-y-1/2 justify-center overflow-clip">
        <div className="grid shrink-0 grid-cols-[repeat(13,40px)]">
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
              <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
              <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
            </span>
          ))}
        </div>
      </div>
      <GlassControlCenter aria-label="Controls">
        <GlassControlGroup label="Connections">
          <GlassControlToggle label="Aeroplane mode" tone="orange" icon={<HugeiconsIcon icon={AirplaneModeIcon} />} pressed={on.plane} onPressedChange={turn('plane')} />
          <GlassControlToggle label="Mobile data" tone="green" icon={<HugeiconsIcon icon={CellularNetworkIcon} />} pressed={on.cell} onPressedChange={turn('cell')} />
          <GlassControlToggle label="Wi-Fi" icon={<HugeiconsIcon icon={Wifi01Icon} />} pressed={on.wifi} onPressedChange={turn('wifi')} />
          <GlassControlToggle label="Bluetooth" icon={<HugeiconsIcon icon={BluetoothIcon} />} pressed={on.blue} onPressedChange={turn('blue')} />
        </GlassControlGroup>
        <GlassControlSlider label="Brightness" icon={<HugeiconsIcon icon={Sun03Icon} />} defaultValue={64} />
        <GlassControlSlider label="Volume" icon={<HugeiconsIcon icon={VolumeHighIcon} />} defaultValue={40} />
        <GlassControlToggle columns={2} label="Focus" description={focus ? 'Until 6 pm' : 'Off'} icon={<HugeiconsIcon icon={Moon02Icon} />} pressed={focus} onPressedChange={setFocus} />
        <GlassControlToggle label="Torch" icon={<HugeiconsIcon icon={FlashlightIcon} />} />
        <GlassControlButton label="Timer" icon={<HugeiconsIcon icon={Timer02Icon} />} />
        <GlassControlButton columns={2} label="Notes" icon={<HugeiconsIcon icon={Note01Icon} />} />
        <GlassControlButton columns={2} label="Camera" icon={<HugeiconsIcon icon={Camera01Icon} />} />
      </GlassControlCenter>
    </div>
  )
}
