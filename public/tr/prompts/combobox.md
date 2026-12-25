Yazdıkça kişileri API'mden adıyla bulan bir müşteri alanı ekle.

Liquid Glass UI'dan `GlassCombobox` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/combobox.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "combobox").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/combobox.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
   import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

   const [airport, setAirport] = useState<string | null>(null)

   <GlassField name="to">
     <GlassFieldLabel>Flying to</GlassFieldLabel>
     <GlassCombobox
       options={[
         { value: 'LIS', label: 'Lisbon', description: 'LIS, Humberto Delgado' },
         { value: 'OSL', label: 'Oslo', description: 'OSL, Gardermoen' },
       ]}
       value={airport}
       onValueChange={setAirport}
       placeholder="City or airport"
       className="w-full"
     />
   </GlassField>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bir düzine ya da daha az seçenek: klavye istemeyen Select kullan.
- Aynı anda birden çok değer: Multi Select kullan.
- Saklanacak bir değer değil, açılacak bir şey aramak: Search kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
