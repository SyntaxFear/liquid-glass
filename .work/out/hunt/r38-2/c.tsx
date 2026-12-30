import { useState } from 'react'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
// a page with a picture behind it, a notice of its own that comes above the glass once its data is there
export const Page = () => {
  const [on, set] = useState(false)
  return (
    <main className="relative isolate min-h-[420px] p-5">
      <div aria-hidden className="absolute inset-0 -z-1 overflow-clip bg-[#dfe7f5]"><div className="absolute top-[70px] left-10 size-40 rounded-full bg-[#ff9f0a]" /><div className="absolute top-5 left-64 h-60 w-24 bg-[#0a84ff]" /></div>
      <button data-t onClick={() => set(!on)}>Notice</button>
      {on && <div data-note className="mb-3 h-16 rounded-xl bg-white p-3">Two new messages</div>}
      <GlassCard className="h-40 w-96 p-5">Words</GlassCard><div className="h-3" /><GlassButton>Send</GlassButton>
    </main>)
}
