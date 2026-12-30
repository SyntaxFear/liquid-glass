import { useEffect, useState } from 'react'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const t = (s: string) => s.split(' ').map((x) => ({ value: x, label: `Page ${x} of the book` }))
const Row = ({ start, first, ways, width = 'max-w-[560px]' }: { start: GlassBrowserTab[]; first: string | null; ways: [string, GlassBrowserTab[], string | null][]; width?: string }) => {
  const [s, set] = useState({ items: start, value: first })
  return <main className={`${width} p-4`}><GlassBrowserTabs aria-label="Open" items={s.items} value={s.value} onItemsChange={(items) => set((o) => ({ ...o, items }))} onValueChange={(value) => set((o) => ({ ...o, value }))} onAdd={() => {}}>{s.items.map((i) => <GlassBrowserTabsPanel key={i.value} value={i.value}>{i.label}</GlassBrowserTabsPanel>)}</GlassBrowserTabs>
    {ways.map(([l, items, value]) => <GlassButton key={l} onClick={() => set({ items, value })}>{l}</GlassButton>)}</main>
}
const MANY = t('a b c d e f g h i j k l')
/** The session comes back: tabs and the one that is open, from the server. */
export const Session = () => <Row start={[]} first={null} ways={[['Restore', MANY, 'e'], ['Last', MANY, 'l'], ['None', [], null]]} />
/** The open one is in the address, the tabs come after. */
export const Address = () => <Row start={[]} first="e" ways={[['Restore', MANY, 'e']]} />
/** Two projects, each with its tabs and the one that was open; one file is in both. */
export const Projects = () => <Row start={t('d e')} first="e" ways={[['Other', MANY, 'e'], ['Other last', MANY, 'k'], ['Other g', MANY, 'g'], ['Other b', MANY, 'b'], ['First', t('d e'), 'e'], ['More of these', t('x y z u v w d e m n o p'), 'e'], ['Sorted', [...MANY].reverse(), 'e']]} />
/** "Open the files of this change": more tabs before the one that is seen. */
export const More = () => <Row start={t('e f')} first="e" ways={[['Before', t('a b c d x y z e f'), 'e'], ['After', t('e f a b c d x y z'), 'e']]} />
export const Fetched = () => { const [items, set] = useState<GlassBrowserTab[]>([]); useEffect(() => { const x = setTimeout(set, 600, MANY); return () => clearTimeout(x) }, []); return <main className="max-w-[560px] p-4"><GlassBrowserTabs aria-label="Open" items={items} value="g" onItemsChange={set} /></main> }

/** Restored twice in one mount by the row itself: `defaultItems` cannot come later, so items alone are the page's. */
export const Alone = () => { const [items, set] = useState<GlassBrowserTab[]>([]); useEffect(() => { const x = setTimeout(set, 600, MANY); return () => clearTimeout(x) }, []); return <main className="max-w-[560px] p-4"><GlassBrowserTabs aria-label="Open" items={items} defaultValue="g" onItemsChange={set} /></main> }
