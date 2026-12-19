import { useState } from 'react'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
const rows = Array.from({ length: 22 }, (_, i) => ({ id: 'r' + i, name: 'Row ' + i, kind: i % 4 ? 'a' : 'b' }))
export default function Demo() {
  const [only, setOnly] = useState(''); const [log, setLog] = useState('')
  return <div className="w-[600px]">
    {['', 'a', 'b'].map((k) => <button key={k} id={'k' + k} onClick={() => setOnly(k)}>only[{k}] </button>)}
    <output id="log">{log}</output>
    <GlassDataTable aria-label="P" columns={cols} data={only ? rows.filter((r) => r.kind === only) : rows} pageSize={5} selectable filterable
      onPageChange={(p) => setLog((l) => l + ' page' + p)} onSelectedChange={(s) => setLog((l) => l + ' sel[' + s + ']')}
      selectionActions={(ids, clear) => <button id="act" onClick={clear}>{'ids=' + ids.join('+')}</button>} />
  </div>
}
const cols = [{ accessor: 'name', header: 'Name', sortable: true }, { accessor: 'kind', header: 'Kind' }] as any
