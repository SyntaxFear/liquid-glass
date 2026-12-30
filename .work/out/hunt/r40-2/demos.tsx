import { Component, useState } from 'react'
const mods = import.meta.glob('../../src/docs/demos/*.tsx', { eager: true }) as Record<string, any>
const names = Object.keys(mods).filter((n) => mods[n].default && !/lock-screen|result|confetti|cookie/.test(n))
class Held extends Component<any, any> { state = { bad: '' }; static getDerivedStateFromError(e: any) { return { bad: String(e.message) } } render() { return this.state.bad ? <p data-bad="">{this.state.bad}</p> : this.props.children } }
export const All = () => { const [n, set] = useState([0, 0]); (window as any).put = set; (window as any).total = names.length; return <div>{names.slice(...n).map((k) => { const C = mods[k].default; return <div key={k} data-demo={k.split('/').pop()}><Held><C /></Held></div> })}</div> }
