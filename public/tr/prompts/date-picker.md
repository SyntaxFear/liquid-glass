Görev formuma, yazılabilen ya da seçilebilen ve geçmişte olamayan bir bitiş tarihi ekle.

Liquid Glass UI'dan `GlassDatePicker` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/date-picker.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "date-picker").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/date-picker.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { addDays } from '@ui-sdk/react/date'
   import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
   import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

   <GlassField name="due">
     <GlassFieldLabel>Due</GlassFieldLabel>
     <GlassDatePicker required presets={[{ label: 'Tomorrow', value: (today) => addDays(today, 1) }]} />
     <GlassFieldError match="valueMissing">Choose a date.</GlassFieldError>
   </GlassField>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Telefonda yakın, aşağı yukarı bilinen bir gün ve saat: Date Reel kullan.
- Bir günden ötekine: Date Range Picker kullan.
- Hep göz önünde duran bir ay: Calendar kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
