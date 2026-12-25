İnsanlar bir göreve, içinde arama yapabildikleri bir listeden birkaç ekip üyesi atayabilsin.

Liquid Glass UI'dan `GlassMultiSelect` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/multi-select.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "multi-select").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/multi-select.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
   import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'

   const [teams, setTeams] = useState<string[]>(['guides'])

   <GlassField name="teams">
     <GlassFieldLabel>Share with</GlassFieldLabel>
     <GlassMultiSelect
       options={[
         { value: 'bookings', label: 'Bookings' },
         { value: 'guides', label: 'Guides' },
         { value: 'support', label: 'Support' },
       ]}
       value={teams}
       onValueChange={setTeams}
       placeholder="Add teams"
       selectAll
       className="w-full"
     />
   </GlassField>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Tek değer: Combobox, kısa bir liste için Select kullan.
- Hiçbir listede olmayan sözcükler: Tags Input kullan.
- Sayfaya sığan birkaç seçenek: Checkbox ya da bir sıra Chip kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
