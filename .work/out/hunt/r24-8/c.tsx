import { useState } from 'react'
import Cal from '@/docs/demos/glass-event-calendar-basic'
import Win from '@/docs/demos/glass-floating-window-basic'
import Car from '@/docs/demos/glass-carousel-basic'
const Tab = (C: any) => () => { const [o, set] = useState(false); return <><button onClick={() => set(!o)}>Second tab</button><div style={{ display: o ? undefined : 'none' }}><C /></div></> }
export const Calendar = Tab(Cal), Window = Tab(Win), Slides = Tab(Car)
