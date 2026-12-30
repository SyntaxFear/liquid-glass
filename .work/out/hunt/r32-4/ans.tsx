import { useState } from 'react'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassBrowserTabs } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
const how = new URLSearchParams(location.search).get('how')!
const log = (k: string, v: unknown) => ((window as any).log ??= []).push([k, v])
/** kept: the page keeps it; late: after 80 ms; no: refused; own: not controlled. */
function useAns<T>(k: string, first: T): [T, (v: T) => void] { const [v, set] = useState(first); return [v, (n) => { log(k, n); if (how === 'kept') set(n); if (how === 'late') setTimeout(() => set(n), 80) }] }
const P = (k: string, name: string, v: unknown, on: unknown, handler: string) => how === 'own' ? { ['default' + name[0].toUpperCase() + name.slice(1)]: v, [handler]: (x: unknown) => log(k, x) } : { [name]: v, [handler]: on }
const TREE = [{ id: 'a', name: 'Folder', children: [{ id: 'a1', name: 'File one' }] }, { id: 'b', name: 'File two' }], COLS = [{ accessor: 'name' as const, header: 'Name' }]
const PL = [{ id: 'a', lat: 41.7, lng: 44.8, label: 'Tbilisi' }, { id: 'b', lat: 41.6, lng: 41.6, label: 'Batumi' }]
export const All = () => {
  const [ac, setAc] = useState('a'), [ex, setEx] = useAns<any>('expanded', []), [sel, setSel] = useAns<any>('selected', []), [la, setLa] = useAns<any>('lang', 'en'), [dr, setDr] = useAns<any>('draw', null), [br, setBr] = useAns<any>('brush', { tool: 'pen', color: 'currentColor', thickness: 4 }), [wo, setWo] = useAns<any>('work', 'a'), [it, setIt] = useAns<any>('items', ['One', 'Two', 'Three'].map((x) => ({ value: x, label: x }))), [tb, setTb] = useAns<any>('tab', 'One'), [ta, setTa] = useAns<any>('tasks', [{ value: 'x', label: 'Design', start: '2026-10-12', end: '2026-10-16' }, { value: 'y', label: 'Build', start: '2026-10-19', end: '2026-10-22', after: 'x' }]), [pl, setPl] = useAns<any>('place', null), [ca, setCa] = useAns<any>('calc', 5), [uo, setUo] = useAns<any>('open', false), [fl, setFl] = useAns<any>('flow', null)
  return <main className="grid grid-cols-2 gap-6 p-4">
    <div data-k="user"><GlassUserMenu user={{ name: 'Ana' }} {...P('open', 'open', uo, setUo, 'onOpenChange')}><GlassUserMenuAccounts accounts={[{ value: 'a', name: 'Ana' }, { value: 'b', name: 'Bea' }]} value={ac} onValueChange={(v) => { log('account', v); if (how !== 'no') setAc(v) }} /></GlassUserMenu></div>
    <div data-k="tree"><GlassTreeTable aria-label="t" columns={COLS} data={TREE} selectable {...P('expanded', 'expanded', ex, setEx, 'onExpandedChange')} {...P('selected', 'selected', sel, setSel, 'onSelectedChange')} /></div>
    <div data-k="lang"><GlassLanguageSwitcher languages={['en', 'de']} {...P('lang', 'value', la, setLa, 'onValueChange')} /></div>
    <div data-k="work"><GlassWorkspaceSwitcher workspaces={[{ value: 'a', name: 'Alpha' }, { value: 'b', name: 'Beta' }]} {...P('work', 'value', wo, setWo, 'onValueChange')} /></div>
    <div data-k="draw"><GlassDrawingCanvas aria-label="d" {...P('draw', 'value', dr, setDr, 'onValueChange')} {...P('brush', 'brush', br, setBr, 'onBrushChange')} /></div>
    <div data-k="map"><GlassMap places={PL} {...P('place', 'selected', pl, setPl, 'onSelectedChange')} /></div>
    <div data-k="tabs"><GlassBrowserTabs aria-label="b" {...P('items', 'items', it, setIt, 'onItemsChange')} {...P('tab', 'value', tb, setTb, 'onValueChange')} /></div>
    <div data-k="gantt"><GlassGanttChart aria-label="g" now="2026-10-14" {...P('tasks', 'tasks', ta, setTa, 'onTasksChange')} /></div>
    <div data-k="calc"><GlassCalculator {...P('calc', 'value', ca, setCa, 'onValueChange')} /></div>
    <div data-k="flow"><GlassFlowDiagram aria-label="f" data={[{ from: 'A', to: 'B' }]} {...P('flow', 'active', fl, setFl, 'onActiveChange')} /></div>
    <div data-k="sign"><GlassSignInButtons onSignIn={(v) => { log('sign', v); return new Promise((d, f) => setTimeout(how === 'no' ? f : d, 300, new Error('no'))) }}><GlassSignInButton value="mail">Mail</GlassSignInButton><GlassSignInButton value="key">Key</GlassSignInButton></GlassSignInButtons></div>
  </main>
}
