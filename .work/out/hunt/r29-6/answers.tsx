import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
import { PARTS, part } from './frames'
const w = (typeof window === 'undefined' ? {} : window) as any
w.vals ??= []
const mode = () => new URLSearchParams(location.search).get('d')!.split('/')[3]
const START: any = { icon: ['sun', 'home', 'leaf'], iconpanel: ['sun', 'home', 'leaf'], equalizer: [[1, 0, 0, 0, 0, 0], [2, 0, 0, 0, 0, 0], [3, 0, 0, 0, 0, 0]], drawing: [null, null, null], cascader: [['eu', 'pt', 'lis'], null, ['asia', 'in', 'mum']], recorder: ['alt+n', '', 'mod+s'], font: ['Georgia', null, 'Arial'], like: [false, true, false] }
export const Page = () => {
  const s = part(), m = mode()
  const [rows, setRows] = useState(() => START[s].map((value: any, i: number) => ({ id: i, name: ['Harbour', 'Garden', 'Attic'][i], value, at: i })))
  const [busy, setBusy] = useState(-1)
  const [asks, setAsks] = useState(false)
  const [n, setN] = useState(0)
  const [toast] = useState(() => createToaster())
  w.rows = rows
  const change = (id: number) => (value: any) => {
    w.vals.push([id, value && value.strokes ? value.strokes.length : value])
    if (m !== 'refuse') setRows((was: any) => { const next = was.map((r: any) => (r.id === id ? { ...r, value, at: -Date.now() } : r)); return m === 'sort' ? [...next].sort((a, b) => a.at - b.at) : m === 'remove' ? next.filter((r: any) => r.id !== id) : next })
    if (m === 'busy') { setBusy(id); setTimeout(() => setBusy(-1), 500) }
    if (m === 'dialog') setAsks(true)
    if (m === 'key') setN((k) => k + 1)
    if (m === 'toast') toast('Saved', { description: 'Your change is kept.' })
    if (m === 'lang') document.documentElement.lang = 'de'
    if (m === 'url') history.replaceState(null, '', location.search + '#' + id)
  }
  return (
    <main className="mx-auto grid max-w-2xl gap-4 p-4">
      <GlassInput aria-label="Before" />
      <GlassPanel className="p-4"><ul className="grid gap-4" key={n}>
        {rows.map((r: any) => (
          <li key={r.id} data-row={r.id} data-part={r.id === 2 ? '' : undefined} className="flex items-center gap-4"><span className="w-20 shrink-0">{r.name}</span>
            {/* sent as values of ours */}
            <div className="min-w-0 flex-1">{PARTS[s]({ 'aria-label': r.name, disabled: busy === r.id, onValueChange: change(r.id), ...(s === 'like' ? { pressed: r.value, onPressedChange: change(r.id), onValueChange: undefined } : { value: r.value }), ...(s === 'drawing' ? { className: 'h-40' } : {}) })}</div></li>
        ))}
      </ul></GlassPanel>
      <GlassInput aria-label="After" />
      <GlassDialog open={asks} onOpenChange={setAsks}><GlassDialogContent><GlassDialogTitle>For all?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>No</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassButton>Last</GlassButton>
      <GlassToaster toaster={toast as any} />
    </main>
  )
}
