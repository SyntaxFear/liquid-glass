import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
const S = GlassAddressInput as any
export function German() {
  return <div className="p-6"><S legend="Lieferadresse" locale="de" defaultValue={{ country: 'US' }} regions={{ US: [{ value: 'CA', label: 'Kalifornien' }, { value: 'CO', label: 'Colorado' }] }} loadOptions={async () => [{ value: 'a', label: '1 Mill Lane' }, { value: 'b', label: '1 Mill Road' }]} labels={{ country: 'Land', street: 'Straße', state: 'Staat' }} empty="Nichts gefunden" announcement={(c: any) => (c.type === 'removed' ? null : c.loading ? 'Lädt' : `${c.count} Treffer`)} /></div>
}
