import { useState } from 'react'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
export function Cal() { const v=new URLSearchParams(location.search).get('at')!; const [m,setM]=useState<any>('2027-01'),[s,setS]=useState<any>(null)
 const c=v.includes('c')?{month:m,onMonthChange:setM}:{defaultMonth:'2027-01'}; const r:any=v.includes('r')?{mode:'range',value:s,onValueChange:setS}:{}
 return <GlassCalendar aria-label="When" {...c} {...r} /> }
