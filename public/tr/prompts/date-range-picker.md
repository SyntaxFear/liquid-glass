Rezervasyon formuma giriş ve çıkış olarak, en az iki gecelik bir konaklama tarihi ekle.

Liquid Glass UI'dan `GlassDateRangePicker` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/date-range-picker.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "date-range-picker").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/date-range-picker.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassDateRangePicker, type GlassDateRange } from '@/components/liquid-glass/glass-date-range-picker'
   import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

   const [stay, setStay] = useState<GlassDateRange | null>(null)

   <GlassField name="stay">
     <GlassFieldLabel>Your stay</GlassFieldLabel>
     <GlassDateRangePicker value={stay} onValueChange={setStay} minDays={2} nights />
   </GlassField>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Tek bir tarih: Date Picker kullan.
- Birbiriyle ilgisi olmayan iki tarih: iki Date Picker kullan.
- Hep göz önünde duran bir aralık: `mode="range"` ile Calendar kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
