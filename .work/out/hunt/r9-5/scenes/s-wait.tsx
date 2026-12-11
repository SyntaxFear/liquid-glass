import * as React from 'react'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassCommand } from '@/components/liquid-glass/glass-command'
import { GlassTrace } from '@/components/liquid-glass/glass-trace'
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'
const never = () => new Promise<void>(() => {})
const C = ({ n, children }: any) => <div style={{ width: 270 }}><p style={{ font: '11px sans-serif', color: '#e0e', marginBottom: 6 }}>{n}</p>{children}</div>
export default () => {
  const r = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => { const t = setTimeout(() => { r.current!.querySelectorAll<HTMLElement>('[data-go] button').forEach((b, i) => (b.closest('[data-one]') && b !== b.closest('[data-one]')!.querySelector('button') ? 0 : b.click())); const s = r.current!.querySelector<HTMLInputElement>('[role=slider],input[type=range]'); s?.focus(); s?.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true })); toast.promise(never(), { loading: 'Uploading photos', success: 'x', error: 'y' }) }, 500); return () => clearTimeout(t) }, [])
  return <div ref={r} style={{ padding: 20, minHeight: 330, display: 'flex', flexWrap: 'wrap', gap: '22px 24px', alignContent: 'start' }} className="text-neutral-900 dark:text-white">
    <C n="Action Button"><div data-go=""><GlassActionButton onAction={never} pendingLabel="Sending">Send</GlassActionButton></div></C>
    <C n="Split Button"><div data-go="" data-one=""><GlassSplitButton aria-label="s" onAction={never} pendingLabel="Sending" actions={[{ value: 'a', label: 'Send' }, { value: 'b', label: 'B' }]} /></div></C>
    <C n="Copy Button"><div data-go=""><GlassCopyButton value={never as any} label="Copy link" /></div></C>
    <C n="Slide to Confirm"><GlassSlideToConfirm onConfirm={never} pendingLabel="Sending">Slide to send</GlassSlideToConfirm></C>
    <C n="Form"><div data-go=""><GlassForm onSubmit={never as any}><GlassFormSubmit pendingLabel="Sending">Send</GlassFormSubmit></GlassForm></div></C>
    <C n="Trace"><GlassTrace running steps={[{ id: 'a', title: 'Looking for the road', status: 'running' } as any]} /></C>
    <C n="Spinner"><GlassSpinner showLabel label="Loading" /></C>
    <GlassToaster side="bottom" />
  </div>
}
