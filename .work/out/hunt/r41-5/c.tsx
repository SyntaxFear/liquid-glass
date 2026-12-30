import { useState } from 'react'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassCascader, type GlassCascaderOption } from '@/components/liquid-glass/glass-cascader'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
const o = (label: string, children?: GlassCascaderOption[]): GlassCascaderOption => ({ value: label.toLowerCase(), label, children })
const cats = [o('Garden', [o('Tools', [o('Spades'), o('Rakes'), o('Shears')]), o('Seeds', [o('Flowers'), o('Herbs')])]), o('Kitchen', [o('Pots', [o('Iron'), o('Steel')]), o('Knives')]), ...Array.from({ length: 30 }, (_, i) => o(`Shelf ${i + 1}`, [o(`Box ${i}`)]))]
const order = { id: 4120, status: 'paid', customer: { name: 'Ana', address: { city: 'Tbilisi', zip: '0108' } }, items: Array.from({ length: 30 }, (_, i) => ({ sku: `LAMP-${i}`, price: 48.5 + i, note: 'Please ring twice, the bell is quiet and the dog is not.' })), tags: ['first order'] }
const CODE = `import { price } from './price'\n\nexport function total(items: Item[]) {\n  // Without tax\n  return items.reduce((sum, item) => sum + price(item), 0)\n}\n`
export const Tool = () => { const [code, setCode] = useState(CODE); const [way, setWay] = useState<string[] | null>(null); (window as any).code = code; (window as any).way = way
  return <div className="min-h-screen bg-white p-4 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 md:p-8"><h1 className="mb-4 text-2xl font-semibold">Product rule</h1><div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
    <div className="flex flex-col gap-5"><GlassField name="category"><GlassFieldLabel>Category</GlassFieldLabel><GlassCascader options={cats} search="Search" value={way} onValueChange={setWay} placeholder="Choose a category" className="w-full" /></GlassField>
      <GlassCodeEditor title="total.ts" lang="ts" value={code} onValueChange={setCode} problems={[{ line: 3, message: 'Cannot find name Item' }]} maxRows={14} /></div>
    <GlassJsonViewer title="order.json" data={order} search="Search the order" /></div></div> }
export const Fit = () => <div className="p-2"><GlassJsonViewer className="w-fit" title="a.json" data={{ a: 1 }} /><GlassJsonViewer className="w-fit" data={{ a: 1 }} /><div className="flex"><GlassJsonViewer className="max-w-full" data={{ a: 1 }} /></div></div>
