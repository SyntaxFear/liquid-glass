import { Component, useState } from 'react'
import { all } from './parts'
class Held extends Component<any, any> { state = { bad: '' }; static getDerivedStateFromError(e: any) { return { bad: String(e.message) } } render() { return this.state.bad ? <p data-bad="">{this.state.bad}</p> : this.props.children } }
const boxes: any = { block: '', space: 'space-y-4', divide: 'divide-y divide-black/10', kids: '[&>*]:mb-2', row: 'flex gap-3', col: 'flex flex-col gap-3', colmid: 'flex flex-col items-center', grid: 'grid grid-cols-2 gap-3', prose: 'prose' }
const Ref = ({ kind, c, n }: any) => <div data-c="" className={`${kind === 'line' ? '[:where(&)]:inline-flex shrink-0' : kind === 'box' ? '[:where(&)]:w-fit' : ''} ${c}`}><div style={kind === 'fill' ? { height: n?.h ?? 100 } : { width: n?.w ?? 100, height: n?.h ?? 40, maxWidth: '100%' }} /></div>
export const All = () => {
  const [[c, w], set] = useState(['', 'block']); const [n, setN] = useState<any>({}); (window as any).cls = (c: string, w: string) => set([c, w]); (window as any).nat = setN
  const T = w === 'table'
  const wrap = (x: any, k: string) => T ? <table className="w-full" data-k={k}><tbody><tr><td className="relative">{x}</td><td className="w-10">b</td></tr></tbody></table> : <div data-k={k} className={`relative min-h-10 ${boxes[w]}`}>{x}{['row', 'grid', 'space', 'divide'].includes(w) && <span>Beside</span>}</div>
  return <main className="p-4">{Object.entries(all).map(([k, [kind, F]]) => <div key={k + c + w} className="mb-6"><Held>{wrap(F({ className: c, 'data-c': '' }), k)}</Held>{wrap(<Ref kind={kind} c={c} n={n[k]} />, 'ref:' + k)}</div>)}</main>
}
export const None = () => <div className="md:fixed max-md:fixed max-md:inset-x-4 max-md:bottom-4 md:mx-auto sm:mx-6 -mx-4 max-md:-mx-4 mb-4 mt-2 absolute fixed static sticky top-4 right-4 md:absolute md:static md:sticky md:top-4 md:right-4 hidden sm:hidden max-md:hidden md:block sm:flex md:w-1/2 w-full mx-4 md:mx-0 max-md:mx-4 md:mx-8 inset-x-4 bottom-4 inset-x-0 mx-auto max-w-sm inset-0 left-1/2 -translate-x-1/2 md:inset-x-4 md:bottom-4 md:mx-auto w-fit w-64 -mx-4 ml-auto self-end justify-self-end md:w-80 max-w-md my-6 flex-1 min-w-0" />
