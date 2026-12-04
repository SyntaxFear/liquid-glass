import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'

// Short answers stand in a row; `color` is the chosen one's well. Without it the group is the kit's blue.
export default function Demo() {
  return (
    <div className="flex flex-col gap-7">
      <RadioGroup
        label="Repeat"
        direction="horizontal"
        color="#34c759"
        value="weekly"
        options={[
          { value: 'daily', label: 'Daily' },
          { value: 'weekly', label: 'Weekly' },
          { value: 'monthly', label: 'Monthly' },
        ]}
      />
      <RadioGroup
        label="Delivery"
        direction="horizontal"
        color="#ff9500"
        value="standard"
        options={[
          { value: 'standard', label: 'Standard' },
          { value: 'express', label: 'Express' },
          { value: 'pickup', label: 'Pickup', disabled: true },
        ]}
      />
    </div>
  )
}
