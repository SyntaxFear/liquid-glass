import { useState } from 'react'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
const GOODS = [{ id: 'mug', title: 'Enamel mug', price: 24, quantity: 2 }]
/** Check out goes on to the next step: a dialog with the card. */
export function Step() { const [on, set] = useState(false)
  return <><GlassShoppingCart items={GOODS} onCheckout={() => set(true)} className="max-w-sm" /><GlassDialog open={on} onOpenChange={set}><GlassDialogContent><GlassDialogTitle>Pay</GlassDialogTitle><GlassDialogClose>Back</GlassDialogClose></GlassDialogContent></GlassDialog></> }
export const Waits = () => <GlassShoppingCart items={GOODS} onCheckout={() => new Promise((r) => setTimeout(r, 500))} className="max-w-sm" />
export const Fails = () => <GlassShoppingCart items={GOODS} onCheckout={() => false} className="max-w-sm" />
