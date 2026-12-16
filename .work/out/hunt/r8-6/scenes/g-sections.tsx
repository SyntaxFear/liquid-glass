import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { Board } from './board'
const T = ({ n, children }: any) => <div data-g={n}><p className="mb-1 text-xs">{n}</p>{children}</div>
export default function S() { const other = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
  const sec = other === 'dark' ? 'bg-neutral-950 text-white' : 'bg-white text-neutral-900'
  return <div className="grid grid-cols-4 gap-5 p-5 text-neutral-900 dark:text-white">
  <T n={other + ' section'}><section data-theme={other} className={`${sec} rounded-xl p-5`}><Board few /></section></T>
  <T n={other + ' section > card'}><section data-theme={other} className={`${sec} rounded-xl p-5`}><GlassCard className="p-5"><Board few /></GlassCard></section></T>
  <T n={other + ' section > panel'}><section data-theme={other} className={`${sec} rounded-xl p-5`}><GlassPanel className="p-5"><Board few /></GlassPanel></section></T>
  <T n={'card > ' + other + ' section'}><GlassCard className="p-5"><section data-theme={other} className={`${sec} rounded-xl p-4`}><Board few /></section></GlassCard></T>
  <T n="card > card"><GlassCard className="p-5"><GlassCard className="p-4"><Board few /></GlassCard></GlassCard></T>
  <T n="card > panel"><GlassCard className="p-5"><GlassPanel className="p-4"><Board few /></GlassPanel></GlassCard></T>
  <T n="card tinted > card"><GlassCard tintColor="#0088ffb3" className="p-5"><GlassCard className="p-4"><Board few /></GlassCard></GlassCard></T>
  <T n="card > card material tinted"><GlassCard className="p-5"><GlassCard material="tinted" className="bg-sky-600 p-4 text-white"><Board few /></GlassCard></GlassCard></T>
  <T n="card bg-white of one's own"><GlassCard className="p-5"><div className="rounded-xl bg-white p-4 text-neutral-900 dark:bg-black dark:text-white"><Board few /></div></GlassCard></T>
  <T n="card over a photo"><div className="rounded-xl bg-linear-to-br from-orange-400 via-rose-500 to-indigo-600 p-5"><GlassCard className="p-5"><Board few /></GlassCard></div></T>
  <T n="card tintAmount clear"><div className="rounded-xl bg-linear-to-br from-orange-400 via-rose-500 to-indigo-600 p-5"><GlassCard tintAmount="clear" className="p-5"><Board few /></GlassCard></div></T>
  <T n="card on white in dark"><div className="rounded-xl bg-white p-5 dark:bg-neutral-100"><GlassCard className="p-5"><Board few /></GlassCard></div></T>
  </div> }
