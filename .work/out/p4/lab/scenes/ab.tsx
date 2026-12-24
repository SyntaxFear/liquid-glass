import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassToolbar, GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
const T = () => <><GlassToolbarButton label="Archive" onSelect={() => {}} /><GlassToolbarButton label="Move" onSelect={() => {}} /><GlassToolbarButton label="Delete" onSelect={() => {}} /></>
export default function Scene() {
  return <div className="p-4">{[240, 288, 320, 340, 360, 384, 420].map((w) => <div key={w} data-w={w} style={{ width: w }} className="mb-4"><GlassActionBar open count={3} onClear={() => {}}><GlassToolbarButton label="Archive" onSelect={() => {}} /><GlassToolbarButton label="Move" onSelect={() => {}} /><GlassToolbarButton label="Delete" onSelect={() => {}} /></GlassActionBar><GlassToolbar aria-label="t" variant="glass"><GlassToolbarButton label="Archive" onSelect={() => {}} /><GlassToolbarButton label="Move" onSelect={() => {}} /><GlassToolbarButton label="Delete" onSelect={() => {}} /></GlassToolbar></div>)}</div>
}
