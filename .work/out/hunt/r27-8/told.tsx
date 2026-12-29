import { useState } from 'react'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
const kept = { country: 'US', line1: '548 Market Street', city: 'San Francisco', region: 'CA', postalCode: '94104' }
export const Told = () => { const [value, set] = useState<any>(kept); return <GlassForm onSubmit={async () => ({ 'ship.postalCode': 'Not in this city.', 'ship.region': 'Which?' }) as any}><GlassAddressInput legend="Ship to" name="ship" required value={value} onValueChange={set} regions={{ US: [{ value: 'CA', label: 'California' }, { value: 'NY', label: 'New York' }] }} /><GlassButton type="button" onClick={() => set({ ...value, postalCode: '10001', region: 'NY' })}>Take ours</GlassButton><GlassFormSubmit>Save</GlassFormSubmit></GlassForm> }
