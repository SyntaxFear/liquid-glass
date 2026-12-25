Sipariş formuma 09:00 ile 18:00 arasında yarım saatte bir olmak üzere bir teslim alma saati ekle.

Liquid Glass UI'dan `GlassTimePicker` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/time-picker.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "time-picker").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/time-picker.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
   import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'

   <GlassField name="pickup">
     <GlassFieldLabel>Pick-up</GlassFieldLabel>
     <GlassTimePicker required min="09:00" max="18:00" step={15} />
     <GlassFieldError match="valueMissing">Choose a time.</GlassFieldError>
   </GlassField>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bir güne ait bir saat: Date Picker'ı `withTime` ile kullan.
- Telefonda yakın, aşağı yukarı bilinen bir saat: Date Reel'i `mode="time"` ile kullan.
- Bir şeyin ne kadar sürdüğü: Number Input kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
