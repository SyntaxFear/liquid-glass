import { GlassItem, GlassItemGroup, GlassItemAction } from '@/components/liquid-glass/glass-item'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
const sw = [{ label: 'Archive', icon: <b>A</b>, onSelect: () => {} }, { label: 'Delete', icon: <b>D</b>, tone: 'red' as const, onSelect: () => {} }]
const m = <GlassAvatar name="Ana Beridze" size="lg" aria-hidden />
const Rows = ({ s, ...r }: any) => <GlassItemGroup aria-label="Rows" {...r}>
  <GlassItem media={m} title="Ana Beridze" description="The jeep leaves at six" onClick={() => {}} swipeActions={s} />
  <GlassItem media={m} title="Kwame Mensah" description="Two beds in the hut are ours" meta="9:41" onClick={() => {}} swipeActions={s} />
  <GlassItem media={m} title="Yuki Tanaka wants to join your trip" meta="Yesterday" onClick={() => {}} actions={<GlassItemAction>Accept</GlassItemAction>} swipeActions={s} />
  <GlassItem media={m} title="Mateo Silva" description="Asks to share your calendar" onClick={() => {}} actions={<><GlassItemAction>Accept</GlassItemAction><GlassItemAction>Decline</GlassItemAction></>} swipeActions={s} />
  <GlassItem title="Two" onClick={() => {}} actions={<><GlassItemAction>Accept</GlassItemAction><GlassItemAction>Decline</GlassItemAction><GlassItemAction>Later</GlassItemAction></>} swipeActions={s} />
</GlassItemGroup>
export const Plain = () => <div className="flex flex-wrap gap-6">{[230, 290, 360, 480].map((w) => <div key={w} style={{ width: w }}><Rows /></div>)}</div>
export const Swipe = () => <div className="flex flex-wrap gap-6">{[230, 290, 360, 480].map((w) => <div key={w} style={{ width: w }}><Rows s={sw} /></div>)}</div>
export const Sizes = () => <div className="flex flex-wrap gap-6">{(['sm', 'lg'] as const).map((w) => <div key={w} style={{ width: 340 }}><Rows s={sw} size={w} /></div>)}<div style={{ width: 340 }}><Rows variant="bare" /></div></div>
