Rezervasyon formuma 1'den 8'e kadar, eksi ve artılı bir misafir sayısı alanı ekle.

Liquid Glass UI'dan `GlassNumberInput` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/number-input.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "number-input").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/number-input.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
   import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'

   <GlassField name="guests">
     <GlassFieldLabel>Guests</GlassFieldLabel>
     <GlassNumberInput defaultValue={2} min={1} max={12} />
   </GlassField>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Kesin rakamın daha az önemli olduğu, aralıktan kabaca bir değer: Slider kullan.
- Miktar olmayan rakamlar (kart, posta kodu, kod): `inputMode="numeric"` ile Input kullan.
- Tarih ya da saat: Date Picker ya da Time Picker kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
