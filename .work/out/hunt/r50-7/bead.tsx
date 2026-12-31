import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
const Page = ({ children }: any) => <div style={{ ['--mine' as string]: 'rgb(255, 0, 128)' }} className="text-[#ff0080]">{children}<div className="h-[4000px]" /></div>
export const Colours = () => (
  <Page>
    <style>{':root { --brand: rgb(255, 0, 128); --brand-ok: oklch(0.65 0.27 0) }'}</style>
    {['#ff0080', 'rgb(255, 0, 128)', 'hotpink', 'oklch(0.65 0.27 0)', 'var(--brand)', 'var(--mine)', 'var(--brand-ok)', 'var(--color-pink-500)', 'color-mix(in srgb, #ff0080, white 10%)', 'currentColor', 'hsl(330 100% 50%)'].map((c, i) => (
      <GlassScrollProgress key={c} data-c={c} color={c} className="top-(--at)" style={{ ['--at' as string]: `${20 + i * 34}px` }} />
    ))}
  </Page>
)
