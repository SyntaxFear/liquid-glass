import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { Board } from './board'
const T = ({ n, children }: any) => <div data-g={n}><p className="mb-1 text-xs">{n}</p>{children}</div>
export const Grounds = ({ few = false }) => <>
  <T n="page"><div className="p-5"><Board few={few} /></div></T>
  <T n="panel"><GlassPanel className="p-5"><Board few={few} /></GlassPanel></T>
  <T n="card frosted"><GlassCard className="p-5"><Board few={few} /></GlassCard></T>
  <T n="card clear"><GlassCard surface="clear" className="p-5"><Board few={few} /></GlassCard></T>
  <T n="card liquid"><GlassCard surface="liquid" className="p-5"><Board few={few} /></GlassCard></T>
  <T n="card hybrid"><GlassCard surface="hybrid" className="p-5"><Board few={few} /></GlassCard></T>
  <T n="card tintColor"><GlassCard tintColor="#0088ffb3" className="p-5"><Board few={few} /></GlassCard></T>
  <T n="card material tinted"><GlassCard material="tinted" className="bg-sky-600 p-5 text-white"><Board few={few} /></GlassCard></T>
</>
export default function S() { return <div className="grid grid-cols-4 gap-5 p-5 text-neutral-900 dark:text-white"><Grounds /></div> }
