import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'

// In a dialog it is `bare`: the dialog is the sheet already. It was paid in cash, so what was given back
// stands under it.
export default function Demo() {
  return (
    <GlassDialog>
      <GlassDialogTrigger>Show the receipt</GlassDialogTrigger>
      <GlassDialogContent aria-label="Receipt">
        <GlassReceipt
          variant="bare"
          title="Café Lumen"
          details={[{ label: 'Table', value: '7' }]}
          items={[
            { id: 'coffee', title: 'Flat white', price: 4.2, quantity: 2 },
            { id: 'cake', title: 'Almond cake', price: 5.5 },
          ]}
          payments={[
            { label: 'Cash', amount: 20 },
            { label: 'Change', amount: -6.1 },
          ]}
          currency="EUR"
          className="w-full"
        />
        <GlassDialogClose>Done</GlassDialogClose>
      </GlassDialogContent>
    </GlassDialog>
  )
}
