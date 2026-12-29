import { useEffect, useState } from 'react'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import S from '@/docs/demos/glass-data-table-server'
import B from '@/docs/demos/glass-data-table-basic'
export const Server = () => <S />
export const Basic = () => <B />
const rows = 'ABCDEFGH'.split('').map((n) => ({ id: n, name: n }))
export function Late() { const [v, set] = useState<string[]>([]); (window as any).v = v; return <GlassDataTable aria-label="T" columns={[{ accessor: 'name', header: 'Name' }]} data={rows} selectable selected={v} onSelectedChange={(x) => setTimeout(() => set(x), 150)} /> }
export function Max() { const [v, set] = useState<string[]>([]); (window as any).v = v; return <GlassDataTable aria-label="T" columns={[{ accessor: 'name', header: 'Name' }]} data={rows} selectable selected={v} onSelectedChange={(x) => x.length <= 2 && set(x)} /> }
