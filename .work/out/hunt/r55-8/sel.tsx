'use client'
import { useState } from 'react'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
export function Sel(){const [v,s]=useState<string|null>('a4');return <div className="p-10"><GlassSelect aria-label="Tray" value={v} onValueChange={s} options={[{value:'a4',label:'Tray 1'},{value:'a3',label:'Tray 2'}]} /><output>{v}</output></div>}
