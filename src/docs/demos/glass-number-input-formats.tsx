import { GlassField, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'

// The number is written as the page's language writes it, and read back the same way: type 1,300 or
// 1300. The form gets 1300. `stacked` puts both buttons at the end, for a column of figures.
export default function Demo() {
  return (
    <GlassFieldRow className="max-w-lg">
      <GlassField name="budget">
        <GlassFieldLabel>Budget</GlassFieldLabel>
        <GlassNumberInput className="w-full" defaultValue={1250} min={0} step={50} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} />
      </GlassField>
      <GlassField name="discount">
        <GlassFieldLabel>Discount</GlassFieldLabel>
        <GlassNumberInput className="w-full" defaultValue={0.15} min={0} max={1} step={0.05} format={{ style: 'percent' }} />
      </GlassField>
      <GlassField name="weight">
        <GlassFieldLabel>Weight</GlassFieldLabel>
        <GlassNumberInput className="w-full" layout="stacked" defaultValue={72.5} min={0} step={0.5} format={{ style: 'unit', unit: 'kilogram' }} />
      </GlassField>
      <GlassField name="seat">
        <GlassFieldLabel>Seat height</GlassFieldLabel>
        <GlassNumberInput className="w-full" layout="stacked" defaultValue={46} min={38} max={58} format={{ style: 'unit', unit: 'centimeter' }} />
      </GlassField>
    </GlassFieldRow>
  )
}
