import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassButton } from '@/components/liquid-glass/glass-button'
export const One = () => <><div style={{ height: 800, background: 'repeating-linear-gradient(45deg,#f7b267 0 40px,#5b8def 40px 90px)' }}>Page</div><GlassLockScreen start={<GlassButton size="lg" className="w-12 px-0!">T</GlassButton>} end={<GlassButton size="lg" className="w-12 px-0!">C</GlassButton>}><GlassItemGroup>{[1, 2, 3, 4, 5, 6].map((i) => <GlassItem key={i} title={'Note ' + i} description="Words" />)}</GlassItemGroup></GlassLockScreen></>
