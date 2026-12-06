import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'

// Over a picture the plain wash would be lost. `variant="glass"` is a card of glass in the tone's
// colour: the shapes show through it, bent at its rim, and the words follow what is behind them.
export default function Demo() {
  return (
    <div className="relative grid w-full max-w-lg gap-4 overflow-hidden rounded-3xl bg-[#17607a] px-5 py-10 sm:px-10">
      <div aria-hidden className="absolute inset-0">
        <span className="absolute -top-20 -left-6 size-40 rounded-full bg-[#ffd60a]" />
        <span className="absolute top-20 -right-10 size-56 rounded-full bg-[#f2f0e6]" />
        <span className="absolute -bottom-12 left-1/4 size-48 rounded-full bg-[#2596ab]" />
      </div>
      <GlassAlert variant="glass" tone="red" title="Strong wind on the lake" dismissible actions={<GlassAlertAction>See the forecast</GlassAlertAction>}>
        The boats stay in until Thursday morning.
      </GlassAlert>
      <GlassAlert variant="glass" tone="blue" title="The upper path is open again" />
    </div>
  )
}
