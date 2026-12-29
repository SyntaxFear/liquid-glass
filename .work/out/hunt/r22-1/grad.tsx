import { GlassGradientPicker, GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
export const Fonts = () => <div className="grid gap-3">{['Inter', 'Liberation Sans', 'DejaVu Sans', 'FreeSans', 'system-ui'].map((f) => <div key={f} style={{ fontFamily: f, ['--font-sans' as any]: f }}><GlassGradientPanel aria-label={f} defaultValue="linear-gradient(359deg, red, blue)" /></div>)}</div>
export const Pop = () => <GlassGradientPicker aria-label="Cover" />
export const None = () => <GlassFontPicker aria-label="Font" fonts={[]} />
