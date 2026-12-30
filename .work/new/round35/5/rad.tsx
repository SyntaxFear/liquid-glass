import { P } from './parts'
import { useState } from 'react'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { items } from './parts'
export const Col = () => <main className="p-6"><div className="flex flex-col gap-4 pt-40 pb-40"><p>Add something to the page</p>{P.radial()}<p>Text under it</p></div></main>
export const Grid = () => <main className="p-6 pt-40"><div className="grid grid-cols-2 gap-4">{P.radial()}<p>{'A long text beside it. '.repeat(30)}</p></div></main>
export const Row = () => <main className="p-6 pt-40"><div className="flex gap-4">{P.radial()}<p>{'A long text beside it. '.repeat(60)}</p></div></main>
export const Mid = () => <main className="p-6"><div className="flex flex-col items-center gap-4 pt-40 pb-40">{P.radial()}</div></main>
