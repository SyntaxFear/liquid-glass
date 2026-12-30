import Year from '@/docs/demos/glass-gantt-chart-year'
import Basic from '@/docs/demos/glass-gantt-chart-basic'
export const Caps = () => <main className="p-4 uppercase"><Year /><Basic /></main>
export const Wide = () => <main className="p-4 tracking-widest"><Year /><Basic /></main>
export const Both = () => <main className="p-4 tracking-wider uppercase"><Year /><Basic /></main>
export const Plain = () => <main className="p-4"><Year /><Basic /></main>
