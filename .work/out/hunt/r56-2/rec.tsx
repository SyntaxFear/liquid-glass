import { useState } from 'react'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
export function Scene() { const [back, setBack] = useState(false)
  const items = [{ id: 'a', title: 'Vollholz-Arbeitsplattenverbinder mit Schraube', description: 'Aisle 4', price: 1250, quantity: 3 }, { id: 'b', title: 'Lamp', price: 89500 }, ...(back ? [{ id: 'c', title: 'Lamp, given back', price: -89500 }] : [])]
  const r = { title: 'Nagel & Söhne', description: '3 Mill Lane, Kyoto', details: [{ label: 'Receipt number', value: 'NP-2027-000000000020417-ABCDEF', copy: true }, { label: 'Served by', value: 'Annemarie Großkreutz-Hohenstein' }], items, adjustments: [{ label: 'Carpenters’ discount for members of the guild', amount: -1250 }, { label: 'Tax, in the sum', amount: null }], payments: [{ label: 'Gift card', amount: 50000 }, { label: 'Cash', amount: 50000 }, { label: 'Change', amount: -8000 }], currency: 'JPY' }
  return <div className="flex flex-col items-start gap-5"><GlassButton onClick={() => setBack(true)}>Give back the lamp</GlassButton><GlassDialog><GlassDialogTrigger>Show it</GlassDialogTrigger><GlassDialogContent aria-label="Receipt"><GlassReceipt variant="bare" className="w-full" {...r} /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog><GlassReceipt {...r} code="https://x.example/r/1">Thank you.</GlassReceipt></div> }
