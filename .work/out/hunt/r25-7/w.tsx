import { GlassControlCenter, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
const N = ['Flugmodus', 'Schnellnotizen', 'Taschenlampe', 'Mobile Daten', 'Bluetooth', 'Bildschirm', 'Aeroplane mode', 'ჩანაწერები', 'Benachrichtigungen', 'Notes']
export const W = () => <div style={{ padding: 20 }}><GlassControlCenter>{N.map((n) => <GlassControlToggle key={n} label={n} columns={2} description="Aus" icon={<svg viewBox="0 0 20 20" />} />)}</GlassControlCenter></div>
