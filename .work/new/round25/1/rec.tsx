import { useEffect, useState } from 'react'
import { GlassReceipt, type GlassReceiptItem } from '@/components/liquid-glass/glass-receipt'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDescriptionList, GlassDescriptionItem } from '@/components/liquid-glass/glass-description-list'
/** An order that comes from the shop's server; a thing is given back, and the receipt is written anew. */
export const Orders = () => {
  const [order, set] = useState<{ id: string; items: GlassReceiptItem[]; paid: number; back?: number } | null>(null), [cur, sc] = useState('EUR'), [open, so] = useState(false)
  useEffect(() => { const t = setTimeout(() => set({ id: 'A-1', paid: 61.97, items: [{ id: 'a', title: 'Tee', price: 19.99, quantity: 3 }, { id: 'b', title: 'Kaffee', price: 2 }] }), 500); return () => clearTimeout(t) }, [])
  const back = () => setTimeout(() => set((o) => o && { ...o, items: [...o.items, { id: 'r', title: 'Tee zurück', price: -19.99 }], back: -19.99 }), 300)
  return <main className="flex gap-6 p-6"><div className="flex flex-col gap-2"><GlassButton onClick={back}>Give back</GlassButton><GlassButton onClick={() => sc('JPY')}>Yen</GlassButton><GlassButton onClick={() => so(true)}>Open</GlassButton></div>
    {order && <GlassReceipt title="Laden" currency={cur} details={[{ label: 'Rechnungsdatum', value: '28.12.2026' }, { label: 'Bestellnummer', value: order.id, copy: true }]} items={order.items} payments={[{ label: 'Karte', amount: order.paid }, ...(order.back ? [{ label: 'Zurück', amount: order.back }] : [])]} labels={{ total: 'Gesamt', subtotal: 'Summe' }} />}
    <GlassDialog open={open} onOpenChange={so}><GlassDialogContent><GlassDialogTitle>Beleg</GlassDialogTitle>{order && <GlassReceipt variant="bare" className="w-full" title="Laden" items={order.items} currency={cur} />}</GlassDialogContent></GlassDialog></main>
}
export const Lists = () => <main className="flex flex-col gap-4 p-4">{[1, 2, 3].map((c) => <GlassDescriptionList key={c} columns={c as 1}><GlassDescriptionItem label="Rechnungsdatum">28.12.2026</GlassDescriptionItem><GlassDescriptionItem label="Name">Ana Beridze, Harbour Street 12, second floor</GlassDescriptionItem><GlassDescriptionItem label="Donaudampfschifffahrtsgesellschaftskapitän">Ja</GlassDescriptionItem><GlassDescriptionItem label="Two words of name">x</GlassDescriptionItem></GlassDescriptionList>)}
  <div className="w-72"><GlassDescriptionList><GlassDescriptionItem label="Rechnungsdatum">28.12.2026</GlassDescriptionItem><GlassDescriptionItem label="Donaudampfschifffahrtsgesellschaftskapitän">ana.beridze@example.com</GlassDescriptionItem></GlassDescriptionList></div></main>
