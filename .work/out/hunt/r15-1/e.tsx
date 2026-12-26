import { useMemo, useState } from 'react'
import { createDateInputController } from '@ui-sdk/react/date-input'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
const D: any = GlassDateReel
export function Ctl() { const [m, s] = useState<any>('datetime'), [v, sv] = useState<any>('2027-05-04T09:30'), [log, sl] = useState<any[]>([]), c = useMemo(() => createDateInputController(), [])
  return <div>{['datetime', 'date', 'time'].map((x) => <button key={x} id={x} onClick={() => s(x)}>{x} </button>)}<button id="set" onClick={() => c.setValue(m === 'date' ? '2028-02-02' : '2028-02-02T10:00')}>set</button><button id="nul" onClick={() => c.setValue(null)}>null</button>
    <form id="f"><D name="ctl" mode={m === 'time' ? 'date' : m} controller={c} defaultValue="2027-03-04T09:30" onValueChange={(x: any) => sl((l) => [...l, x])} /><D name="plain" mode={m} /><D name="held" mode={m} value={m === 'time' ? '09:30' : v} onValueChange={sv} /></form><pre>{JSON.stringify(log)}</pre></div> }
