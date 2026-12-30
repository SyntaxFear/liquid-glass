import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'

const [cover, setCover] = useState('linear-gradient(90deg, #ff2d55, #6155f5)')

export default function X() { return (<>
<GlassGradientPicker aria-label="Cover" value={cover} onValueChange={setCover} />
<div style={{ background: cover }} />

</>) }
