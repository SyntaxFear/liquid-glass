import { GlassFieldset } from '@/components/liquid-glass/glass-field'
import { GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
const P = ['linear-gradient(90deg, #00c3d0, #0088ff)', 'linear-gradient(90deg, #ff2d55, #6155f5)']
const G = (p: any) => <GlassGradientPanel aria-label={p.id} presets={P} defaultValue="linear-gradient(90deg, #ff2d55 0%, #6155f5 100%)" {...p} />
export const Off = () => <main className="flex flex-wrap gap-6 p-6"><GlassFieldset disabled><G id="fieldset" /></GlassFieldset><G id="own" disabled /><G id="on" /></main>
