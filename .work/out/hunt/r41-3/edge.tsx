import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
const data = [{ label: 'House', children: [{ label: 'Rent', value: 1150 }, { label: 'Power', value: 140 }] }, { label: 'Food', children: [{ label: 'Market', value: 420 }, { label: 'Coffee', value: 64 }] }]
/** From one side of the screen to the other, on a page without room at its sides. */
export const Bleed = () => <div className="-m-4"><GlassTreemap aria-label="Spent" data={data} /></div>
/** In a box that scrolls sideways, as a wide drawing is put on a phone. */
export const Box = () => <div data-box="" className="overflow-x-auto"><GlassTreemap aria-label="Spent" data={data} /></div>
