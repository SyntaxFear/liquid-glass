import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
const save = (ms: number) => (localStorage.ms = `${ms}`)
/** The Usage code as it stands. */
export const AsShown = () => <GlassStopwatch variant="plain" precision={0} lappable={false} defaultValue={+(localStorage.ms ?? 0)} onRunningChange={(running, ms) => running || save(ms)} />
export const Repaired = () => <GlassStopwatch variant="plain" precision={0} lappable={false} defaultValue={+(localStorage.ms ?? 0)} onRunningChange={(running, ms) => running || save(ms)} onReset={() => save(0)} />
