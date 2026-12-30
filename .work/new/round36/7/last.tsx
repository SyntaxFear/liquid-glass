import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuGroup, GlassMenuItem, GlassMenuLabel } from '@/components/liquid-glass/glass-menu'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
export const Label = () => <div className="w-96 text-right"><GlassMenu><GlassMenuTrigger>Open</GlassMenuTrigger><GlassMenuContent><GlassMenuGroup><GlassMenuLabel>Accounts</GlassMenuLabel><GlassMenuItem>Ana Beridze of Batumi</GlassMenuItem></GlassMenuGroup></GlassMenuContent></GlassMenu></div>
export const Up = () => <div className="w-96 uppercase"><GlassJsonViewer aria-label="A" data={{ status: 'paid', ok: true, n: null }} /></div>
export const Empty = () => <div className="grid w-96 gap-3">{['', 'text-center', 'text-right'].map((c) => <div key={c} className={c}><GlassJsonViewer aria-label={'A' + c} search="Search" data={{ status: 'paid' }} /></div>)}</div>
