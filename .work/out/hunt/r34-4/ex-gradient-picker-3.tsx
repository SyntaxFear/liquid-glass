'use client'

import { useState } from 'react'

import { GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'

// GlassGradientPanel is the pane alone, always open. Its value is CSS, so the poster takes it as it is, all the
// while a drop moves. `alpha={false}` leaves out how opaque a colour is.
// gradient-ok: a gradient is what is chosen here.
export default function Demo() {
  const [sky, setSky] = useState('linear-gradient(200deg, #1d2b64 0%, #8a3f8f 45%, #ff8d6b 80%, #ffd8a8 100%)')
  return (
    <div className="flex w-full max-w-xl flex-col items-center justify-center gap-8 sm:flex-row sm:gap-12">
      <div className="flex h-72 w-52 shrink-0 flex-col justify-between rounded-3xl p-5 text-white" style={{ background: sky }}>
        <span className="text-3xl font-semibold tracking-tight text-shadow-[0_1px_8px_rgb(0_0_0/0.35)]">Night train</span>
        <span className="text-sm font-medium text-shadow-[0_1px_6px_rgb(0_0_0/0.5)]">Tbilisi to Batumi, 21:30</span>
      </div>
      <GlassGradientPanel aria-label="Sky" alpha={false} value={sky} onValueChange={setSky} />
    </div>
  )
}
