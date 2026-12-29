import { useEffect, useState } from 'react'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
// Cloud drive: files deleted one after the other at a server; plan changed; upload grows
export const Drive = () => {
  const [files, setFiles] = useState([{ n: 'film.mov', k: 'Films', s: 60e9 }, { n: 'a.jpg', k: 'Photos', s: 20e9 }, { n: 'b.jpg', k: 'Photos', s: 10e9 }, { n: 'song', k: 'Music', s: 5e9 }])
  const [max, setMax] = useState<number>(NaN)
  useEffect(() => void wait(300).then(() => setMax(100e9)), [])
  const kinds = [...new Set(files.map((f) => f.k))].map((k) => ({ label: k, value: files.filter((f) => f.k === k).reduce((a, f) => a + f.s, 0) }))
  return <div className="flex w-96 flex-col gap-4"><GlassStorageMeter label="Drive" max={max} data={kinds} />
    {files.map((f) => <button key={f.n} onClick={async () => { await wait(200); setFiles((x) => x.filter((o) => o !== f)) }}>del {f.n}</button>)}
    <button onClick={() => setFiles([...files, { n: 'big' + files.length, k: 'Backups', s: 50e9 }])}>upload</button><button onClick={() => setMax(200e9)}>upgrade</button></div>
}
// Checkout: one coupon at a time, the server keeps it
export const Checkout = () => {
  const [code, setCode] = useState<string | null>(null)
  const list = [['A10', '10% off'], ['B20', '20% off'], ['OLD', '$5 off']]
  return <div className="grid w-full max-w-3xl grid-cols-2 gap-4">{list.map(([c, o]) => <GlassCoupon key={c} offer={o} title={`Code ${c}`} code={c} applied={code === c} onApply={async (x) => { await wait(300); if (x === 'OLD') return false; setCode(x) }} />)}<p data-sum="">{code ?? 'none'}</p><button onClick={() => setCode(null)}>take off</button></div>
}
// Budget: rows arrive late and are filtered while read
export const Budget = () => {
  const [d, setD] = useState<{ label: string; children: { label: string; value: number }[] }[]>([]), [f, setF] = useState(''), [at, setAt] = useState<any>(null)
  useEffect(() => void wait(400).then(() => setD([{ label: 'House', children: [{ label: 'Rent', value: 900 }, { label: 'Power', value: 100 }] }, { label: 'Food', children: [{ label: 'Market', value: 400 }, { label: 'Coffee', value: 60 }] }])), [])
  const x = d.map((g) => ({ ...g, children: g.children.filter((c) => c.label.toLowerCase().includes(f)) })).filter((g) => g.children.length)
  return <GlassCard className="w-[560px] p-5"><input aria-label="filter" value={f} onChange={(e) => setF(e.target.value)} className="border" /><GlassTreemap aria-label="Budget" data={x} onActiveChange={setAt} empty="Nothing matches" /><p data-at="">{JSON.stringify(at)}</p></GlassCard>
}
export const LongCoupon = () => <div className="grid w-[247px] gap-3">{['Versandkostenfrei', 'Free delivery', 'უფასო მიწოდება', '20% off', 'Kostenlose Lieferung'].map((o) => <GlassCoupon key={o} offer={o} title="T" />)}</div>
// Lunch vote: counts pushed by a server, vote sent and maybe refused
export const Lunch = () => {
  const [o, setO] = useState([{ value: 'a', label: 'Soup', votes: 3 }, { value: 'b', label: 'Pizza', votes: 5 }]), [v, setV] = useState<string | null>(null), [ended, setE] = useState(false), [log, setLog] = useState<string[]>([])
  return <div className="w-80"><GlassPoll name="lunch" question="Lunch?" options={o} value={v} ended={ended} onValueChange={async (x) => { setLog((l) => [...l, x]); const was = v; setV(x); await wait(300); if (x === 'b') setV(was) }} />
    <button onClick={() => setO([...o, { value: 'c', label: 'Salad', votes: 1 }])}>add</button><button onClick={() => setO(o.map((x) => ({ ...x, votes: x.votes + 4 })))}>push</button><button onClick={() => setE(true)}>end</button><p data-log="">{log.join()}|{String(v)}</p></div>
}
// A form for a card: the server knows the number, fills another field, and Save refuses what is not whole
export const Papers = () => {
  const [iban, setI] = useState(''), [date, setD] = useState(''), [sent, setS] = useState(''), [err, setErr] = useState('')
  return <form className="flex w-80 flex-col gap-4" onSubmit={(e) => { e.preventDefault(); setS(JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)))) }}>
    <GlassField name="iban" ><GlassFieldLabel>IBAN</GlassFieldLabel><GlassMaskedInput required uppercase mask="@@## #### #### ####" value={iban} onValueChange={async (v, d) => { setI(v); if (d.complete) { await wait(200); setD('0127') } }} className="w-full" /><GlassFieldError match="valueMissing">Missing</GlassFieldError><GlassFieldError match="customError">Not whole</GlassFieldError></GlassField>
    <GlassField name="exp"><GlassFieldLabel>Until</GlassFieldLabel><GlassMaskedInput mask="##/##" placeholder="MM/YY" value={date} onValueChange={setD} literals={false} className="w-full" /></GlassField>
    <GlassButton type="submit">Save</GlassButton><button type="reset">Reset</button><p data-sent="">{sent}{err}</p></form>
}
