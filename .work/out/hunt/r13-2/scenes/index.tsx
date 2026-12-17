// @ts-nocheck
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'
const at = new URLSearchParams(location.search).get('at') ?? ''
const has = (x) => at.includes(x)
const Min = () => <div style={{ background: '#000', color: '#fff', padding: '1200px 16px 1500px' }}>
  <GlassCard id="rate" className="h-[106px] w-full p-5"><b>How was Kazbek?</b></GlassCard>
  <div id="blue" className={has('r') ? 'rounded-3xl p-5' : 'rounded-3xl'} style={{ height: 120, marginTop: 32, background: '#1e6ef4' }}>{has('a') && <GlassAvatarGroup total={9} aria-label="Going">{['Ana B', 'Kwame M'].map((p) => <GlassAvatar key={p} name={p} />)}</GlassAvatarGroup>}{has('b') && <GlassButton>Join</GlassButton>}</div>
  {has('t') && <GlassTabBar aria-label="S" className="fixed bottom-8 left-1/2 z-30 -translate-x-1/2" items={['Home', 'Chat', 'Plan', 'You'].map((label) => ({ value: label, label, icon: <i /> }))} />}
  {has('d') && <div className="fixed bottom-8 left-1/2 z-30 h-14 w-80 -translate-x-1/2 rounded-full bg-neutral-800" />}
</div>
export const SCENES = { min: Min }
