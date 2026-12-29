import { GlassNotificationBell, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
function Page({ side }: { side?: 'bottom' }) { const [news, setNews] = useToastNotifications(); return <><header className="flex justify-end"><GlassNotificationBell items={news} onItemsChange={setNews} /></header><button onClick={() => { toast('One', { description: 'First words' }); setTimeout(() => toast('Two', { description: 'Second words' }), 1500) }}>go</button><GlassToaster side={side} /></> }
export function Docs() { return <Page /> }
export function Bottom() { return <Page side="bottom" /> }
