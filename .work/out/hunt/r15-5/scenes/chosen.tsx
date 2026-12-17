// @ts-nocheck
import { useState } from 'react'
import { page } from './shared'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
export function Chosen() { const [at, setAt] = useState('b'); return <div className={page + ' grid grid-cols-3 items-start gap-6 p-6'}>
  {['panel', 'bare'].map((v) => <GlassItemGroup key={v} variant={v === 'panel' ? 'panel' : undefined} aria-label={v}>{['a', 'b', 'c'].map((x) => <GlassItem key={x} title={'Letter ' + x} description="From the bank" selected={x === at} onClick={() => setAt(x)} />)}</GlassItemGroup>)}
  <GlassItem title="Alone" selected onClick={() => {}} />
  <GlassListbox aria-label="L" defaultValue="b" options={['a', 'b', 'c'].map((value) => ({ value, label: 'Letter ' + value }))} />
  <GlassTable aria-label="T"><GlassTableHeader><GlassTableRow><GlassTableHead>Guest</GlassTableHead><GlassTableHead numeric>Total</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{['a', 'b', 'c'].map((x) => <GlassTableRow key={x} selected={x === at}><GlassTableCell>{x}</GlassTableCell><GlassTableCell numeric>12</GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable></div> }
