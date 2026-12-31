import A from '@/docs/demos/glass-dynamic-island-basic'
import B from '@/docs/demos/glass-dynamic-island-call'
import C from '@/docs/demos/glass-font-picker-basic'
import D from '@/docs/demos/glass-font-picker-fetched'
import E from '@/docs/demos/glass-workspace-switcher-basic'
import F from '@/docs/demos/glass-workspace-switcher-sidebar'
import G from '@/docs/demos/glass-tilt-card-basic'
import H from '@/docs/demos/glass-tilt-card-picture'
export const All = () => <div className="grid grid-cols-1 gap-8 overflow-x-clip p-5 lg:grid-cols-2">{[A,B,C,D,E,F,G,H].map((X,i)=><div key={i} className="grid min-w-0 place-items-center overflow-clip py-6"><X/></div>)}</div>
