import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const [country, setCountry] = useState<string | null>(null)

export default function X() { return (<>
<GlassField name="country">
  <GlassFieldLabel>Country</GlassFieldLabel>
  <GlassCountryPicker value={country} onValueChange={setCountry} suggested={['GE', 'TR']} className="w-full" />
</GlassField>

</>) }
