Adres formuma, telefonun kendi listesini açan ve betikler yüklenmeden çalışan bir ülke seçimi ekle.

Liquid Glass UI'dan `GlassNativeSelect` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/native-select.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "native-select").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/native-select.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
   import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'

   <GlassField name="country">
     <GlassFieldLabel>Country</GlassFieldLabel>
     <GlassNativeSelect placeholder="Choose a country" required>
       <option value="ge">Georgia</option>
       <option value="tr">Türkiye</option>
     </GlassNativeSelect>
   </GlassField>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bakmaya değer, ikonlu, ikinci satırlı ya da aramalı bir liste: Select ya da Combobox kullan.
- İki ila beş kısa seçenek: hepsini gösteren Tabs ya da Radio Group kullan.
- Aynı anda birkaç tane: Multi Select kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
