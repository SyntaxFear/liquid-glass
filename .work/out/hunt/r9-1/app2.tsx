import { Component, StrictMode, Suspense, lazy, startTransition, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import './lab.css'
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'
import { GlassProse } from '@/components/liquid-glass/glass-typography'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
const W = window as any
const rows = Array.from({ length: 40 }, (_, i) => `const step${i} = await walk({ from: ${i}, to: ${i + 1}, load: 'light', with: ['bread', 'cheese', 'rope', 'map'], back: false })`).join('\n')
W.rows = rows
function Code() { const [c, set] = useState(rows.slice(0, 1500)); W.code = set; return <div className="w-96"><GlassCodeBlock lang="ts" title="walk.ts" code={c} className="max-h-60" /></div> }
const opts = ['a', 'b', 'c'].map((value) => ({ value, label: 'Opt ' + value }))
function Forms() { const [v, set] = useState<string>(''); const [c, setC] = useState<string | null>(null); const [sl, setSl] = useState<string>('')
  const log = (e: any) => (W.log ??= []).push(e.type + ':' + new URLSearchParams(new FormData(e.currentTarget.form ?? e.currentTarget) as any).toString())
  return <>{[['radio-own', <RadioGroup name="r" label="R" options={opts} value={v} onChange={set} />], ['radio-free', <RadioGroup name="r" label="R" options={opts} defaultValue="" />], ['radio-trans', <RadioGroup name="r" label="R" options={opts} value={sl} onChange={(x) => startTransition(() => setSl(x))} />],
    ['choice-own', <GlassChoiceCardGroup name="r" aria-label="C" value={c} onValueChange={setC}>{opts.map((o) => <GlassChoiceCard key={o.value} value={o.value} title={o.label} />)}</GlassChoiceCardGroup>],
    ['choice-free', <GlassChoiceCardGroup name="r" aria-label="C">{opts.map((o) => <GlassChoiceCard key={o.value} value={o.value} title={o.label} />)}</GlassChoiceCardGroup>],
    ['choice-free-null', <GlassChoiceCardGroup name="r" aria-label="C" defaultValue={null}>{opts.map((o) => <GlassChoiceCard key={o.value} value={o.value} title={o.label} />)}</GlassChoiceCardGroup>]].map(([id, el]) => <form key={id as string} id={id as string} onInput={log} onChange={undefined} ref={(f) => { if (!f) return; const h = (e: Event) => (W.log ??= []).push(e.type + ':' + new URLSearchParams(new FormData(f) as any).toString()); f.addEventListener('change', h); return () => f.removeEventListener('change', h) }}>{el as ReactNode}</form>)}</> }
const dlg: [string, string][] = [['plain', ''], ['phone-bottom', 'max-sm:top-auto max-sm:bottom-4'], ['phone-bottom-mb', 'max-sm:mb-4'], ['top', 'top-24 bottom-auto'], ['top-sm', 'sm:top-24 sm:bottom-auto'], ['top-only', 'mt-24'], ['imp', 'max-sm:inset-x-0 max-sm:bottom-0 max-sm:top-auto max-sm:max-w-none']]
const Dialogs = () => <>{dlg.map(([id, c]) => <GlassDialog key={id}><GlassDialogTrigger id={'t-' + id}>{id}</GlassDialogTrigger><GlassDialogContent id={'d-' + id} className={c}><GlassDialogTitle>{id}</GlassDialogTitle><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog>)}</>
const cache: Record<string, any> = {}
/** As a server component hands it over: an element in a wrapper that comes later. */
const L = (id: string, el: ReactNode, late = 200) => (cache[id] ??= { $$typeof: Symbol.for('react.lazy'), _payload: { s: 0 as any, el, late }, _init: (p: any) => { if (p.s === 1) return p.el; if (!p.s) { p.s = new Promise<void>((ok) => setTimeout(() => { p.s = 1; ok() }, p.late)) } throw p.s } })
class Catch extends Component<any, any> { state = { e: null as any }; static getDerivedStateFromError(e: any) { return { e } } render() { return this.state.e ? <b data-crash="">{String(this.state.e)}</b> : this.props.children } }
function Lazies() { const [n, set] = useState(0); W.again = () => set((x) => x + 1)
  const list: Record<string, ReactNode> = {
    button: <GlassButton asChild icon={<i />}>{L('b', <a href="#x">Link</a>)}</GlassButton>,
    group: <GlassButtonGroup><GlassButtonGroupItem asChild>{L('g', <a href="#x">One</a>)}</GlassButtonGroupItem><GlassButtonGroupItem>Two</GlassButtonGroupItem></GlassButtonGroup>,
    tip: <GlassTooltip><GlassTooltipTrigger asChild>{L('t', <a href="#x">Tip</a>)}</GlassTooltipTrigger><GlassTooltipContent>Words</GlassTooltipContent></GlassTooltip>,
    crumbs: <GlassBreadcrumb maxItems={3}>{['a', 'b', 'c', 'd', 'e'].map((k) => <GlassBreadcrumbItem key={k} asChild>{L('c' + k, <a href="#x">Level {k}</a>)}</GlassBreadcrumbItem>)}</GlassBreadcrumb>,
    menu: <GlassMenu><GlassMenuTrigger>Menu</GlassMenuTrigger><GlassMenuContent><GlassMenuItem asChild>{L('m', <a href="#x">Item</a>, 3000)}</GlassMenuItem></GlassMenuContent></GlassMenu>,
    avatars: <GlassAvatarGroup>{['A', 'B', 'C'].map((k) => <a key={k} href="#x">{L('a' + k, <GlassAvatar name={k} status="online" />)}</a>)}</GlassAvatarGroup>,
    prose: <GlassProse asChild>{L('p', <article><p>Hello</p></article>)}</GlassProse>,
  }
  return <div data-n={n}>{Object.entries(list).map(([k, el]) => <div key={k} id={'l-' + k}><Catch><Suspense fallback={<i data-wait="">…</i>}>{el}</Suspense></Catch></div>)}</div> }
const px = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="30"><rect width="40" height="30" fill="red"/></svg>')
const Prose = () => <GlassProse><p>Words</p><GlassImage id="i1" src={px} alt="a" ratio={1.5} /><p>And <Switch label="On" /> words</p><figure><GlassImage src={px} alt="b" className="rounded-none" /><figcaption>c</figcaption></figure></GlassProse>
const P: any = { Code, Forms, Dialogs, Lazies, Prose }
const root = createRoot(document.getElementById('root')!)
W.mount = (k: string) => { const C = P[k]; W.log = []; root.render(<StrictMode><main data-stage={k} className="flex max-w-xl flex-col gap-4 p-4"><span data-glass-message="">x</span><C /></main></StrictMode>) }
W.mount('Code')
