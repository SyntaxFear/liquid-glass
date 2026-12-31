Add a shipping address to my checkout, with suggestions from our address API as the street is typed.

Use `GlassAddressInput` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/address-input.md (or `get_component` "address-input" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/address-input.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'

   const [address, setAddress] = useState<Partial<GlassAddress>>({ country: 'US' })

   <GlassAddressInput
     legend="Shipping address"
     value={address}
     onValueChange={setAddress}
     loadOptions={async (query, signal, country) => {
       const found = await fetch(`/api/addresses?q=${encodeURIComponent(query)}&country=${country ?? ''}`, { signal })
       return found.json() // [{ value, label, description, address: { line1, city, region, postalCode } }]
     }}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Only the country: use Country Picker.
- Only a city or a place by its name: use Combobox.
- A point on a map.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
