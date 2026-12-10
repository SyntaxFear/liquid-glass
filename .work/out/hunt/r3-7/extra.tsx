import { useState } from 'react'
import { GlassButton } from '../../src/components/liquid-glass/glass-button'
import { GlassPanel } from '../../src/components/liquid-glass/glass-panel'
import { GlassSoftButton } from '../../src/components/liquid-glass/glass-soft-button'
import { GlassSwap } from '../../src/components/liquid-glass/glass-layer'
import { Checkbox } from '../../src/components/liquid-glass/controls/Checkbox'
import { Switch } from '../../src/components/liquid-glass/controls/Switch'
import { GlassDialog, GlassDialogTrigger, GlassDialogContent, GlassDialogTitle, GlassDialogDescription, GlassDialogClose, GlassDialogFooter } from '../../src/components/liquid-glass/glass-dialog'
function Scoped({ ms }: { ms: number }) {
  const [dark, setDark] = useState(false)
  return (<div className="w-full"><button id="turn" onClick={() => setDark(!dark)}>turn</button>
    <div data-mode={dark ? 'dark' : 'light'}><div id="card" style={{ background: dark ? '#101012' : '#ffffff', transition: `background-color ${ms}ms`, padding: 40 }}><GlassButton>Press me</GlassButton><GlassPanel className="mt-4 p-4"><GlassButton>On a panel</GlassButton></GlassPanel></div></div></div>)
}
function Form() {
  const [a, setA] = useState(false), [b, setB] = useState(false)
  return (<form id="f"><Checkbox name="a" label="A" checked={a} onChange={setA} /><Switch name="b" label="B" checked={b} onChange={setB} /><Checkbox name="c" label="C" /><button type="reset">reset</button></form>)
}
function Soft() {
  const [n, setN] = useState(0)
  const list = ['a', 'b', 'c'].slice(0, (n % 3) + 1)
  return (<div className="flex flex-col gap-2"><button id="n" onClick={() => setN(n + 1)}>n</button>
    <GlassSoftButton>{list.map((x) => <b key={x}>{x}</b>)}</GlassSoftButton><GlassSoftButton>{n % 2 ? 'Text' : <><i>x</i> y</>}</GlassSoftButton><GlassSoftButton>{n} of {n * 2}</GlassSoftButton><GlassSoftButton>{n % 2 ? null : 'Gone'}</GlassSoftButton><GlassSoftButton>{new Set([n, 'k'])}</GlassSoftButton><GlassButton>{list.map((x) => <b key={x}>{x}</b>)}</GlassButton><GlassSwap>{NaN}</GlassSwap></div>)
}
const Dlg = ({ children }: any) => (<GlassDialog><GlassDialogTrigger>Open it</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>One</GlassDialogTitle><GlassDialogDescription>Words</GlassDialogDescription>{children}<GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>)
function Big() {
  return (<div><div style={{ position: 'fixed', right: 20, top: 10, width: 80, height: 40, background: 'red' }} id="pin" /><Dlg><Dlg /></Dlg><div>{Array.from({ length: 1000 }, (_, i) => <div key={i} className="flex gap-2"><span>a</span><span>b</span><span>c</span><span>{i}</span></div>)}</div></div>)
}
function Css({ fade }: { fade: boolean }) {
  const [dark, setDark] = useState(false)
  return (<div className="w-full"><style>{`.ground{background:#fff;padding:40px;${fade ? 'transition:background-color 300ms' : ''}}.night .ground{background:#101012}`}</style><button id="turn" onClick={() => setDark(!dark)}>turn</button><div id="wrap" className={dark ? 'night' : ''}><div className="ground"><GlassButton>Press me</GlassButton></div></div></div>)
}
export default { 'x-css': () => <Css fade />, 'x-css0': () => <Css fade={false} />, 'x-fade': () => <Scoped ms={300} />, 'x-snap': () => <Scoped ms={0} />, 'x-form': Form, 'x-soft': Soft, 'x-big': Big } as Record<string, any>
