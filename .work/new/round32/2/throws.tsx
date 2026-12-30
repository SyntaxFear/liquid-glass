import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
const w = (typeof window === 'undefined' ? {} : window) as any
const wait = (ms: number) => new Promise((y) => setTimeout(y, ms))
const same = { duration: 300, pendingLabel: 'Doing', successLabel: 'Done', errorLabel: 'Failed', onConfirmError: () => { w.err = (w.err ?? 0) + 1 } }
export const Thr = () => <div className="grid w-64 gap-4 p-6">
  <GlassHoldButton data-t="throw" {...same} onConfirm={() => { throw new Error('t') }}>Hold throw</GlassHoldButton>
  <GlassHoldButton data-t="async" {...same} variant="soft" onConfirm={async () => { throw new Error('t') }}>Hold async</GlassHoldButton>
  <GlassHoldButton data-t="reject" {...same} onConfirm={() => Promise.reject(new Error('t'))}>Hold reject</GlassHoldButton>
  <GlassHoldButton data-t="later" {...same} onConfirm={async () => { await wait(200); throw new Error('t') }}>Hold later</GlassHoldButton>
</div>
