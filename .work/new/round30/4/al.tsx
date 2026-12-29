import { useState, type ReactNode } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const Page = ({ action }: { action: (finish: () => void) => ReactNode }) => { const [done, setDone] = useState<string[]>(['a']); return <main className="flex min-h-[1400px] flex-col items-start gap-4 p-4"><GlassOnboardingChecklist title="Get started" value={done} onValueChange={setDone} steps={[{ value: 'a', label: 'Make an account' }, { value: 'b', label: 'Open the shop', description: 'Everybody can buy.', action: action(() => setDone((x) => [...new Set([...x, 'b'])])) }, { value: 'c', label: 'Plan a trip', description: 'Two days.', action: <GlassSoftButton>New trip</GlassSoftButton> }]} /><GlassButton>after</GlassButton></main> }
const Ask = ({ children, ...o }: any) => <GlassDialog alert {...o}><GlassDialogTrigger asChild><GlassSoftButton>Publish</GlassSoftButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Publish the shop?</GlassDialogTitle><GlassDialogDescription>From then on everybody can buy.</GlassDialogDescription>{children}</GlassDialogContent></GlassDialog>
/** Its Close part does it. */
export const Close = () => <Page action={(f) => <Ask><GlassDialogFooter><GlassDialogClose>Not yet</GlassDialogClose><GlassDialogClose variant="solid" onClick={f}>Yes, publish</GlassDialogClose></GlassDialogFooter></Ask>} />
/** It closes, the server answers later. */
export const Later = () => <Page action={(f) => <Ask><GlassDialogFooter><GlassDialogClose>Not yet</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => void wait(100).then(f)}>Yes, publish</GlassDialogClose></GlassDialogFooter></Ask>} />
/** It waits for the server with its button, shows the check, and closes. */
const Suc = ({ f }: any) => { const [o, set] = useState(false); return <Ask open={o} onOpenChange={set}><GlassDialogFooter><GlassDialogClose>Not yet</GlassDialogClose><GlassSoftButton variant="solid" onClick={async () => { await wait(300); f(); await wait(900); set(false) }}>Yes, publish</GlassSoftButton></GlassDialogFooter></Ask> }
export const Success = () => <Page action={(f) => <Suc f={f} />} />
/** The list of steps comes anew from the server before the request that did it is through. */
const Ser = ({ f }: any) => { const [o, set] = useState(false); return <Ask open={o} onOpenChange={set}><GlassDialogFooter><GlassDialogClose>Not yet</GlassDialogClose><GlassSoftButton variant="solid" onClick={async () => { setTimeout(f, 300); await wait(400); set(false) }}>Yes, publish</GlassSoftButton></GlassDialogFooter></Ask> }
export const Server = () => <Page action={(f) => <Ser f={f} />} />
export const Says = () => { const [out, set] = useState(false); return <Page action={(f) => <Ask>{out ? <><p>It is out.</p><GlassDialogClose>Close it</GlassDialogClose></> : <GlassDialogFooter><GlassDialogClose>Not yet</GlassDialogClose><GlassSoftButton variant="solid" onClick={() => { set(true); f() }}>Yes, publish</GlassSoftButton></GlassDialogFooter>}</Ask>} /> }
