Ayarlar sayfamdaki her kontrole, ona bağlı bir etiket, ipucu ve hata iletisi ver.

Liquid Glass UI'dan `GlassField` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/field.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "field").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
   import { GlassInput } from '@/components/liquid-glass/glass-input'

   <GlassField name="email">
     <GlassFieldLabel>Email</GlassFieldLabel>
     <GlassInput type="email" required className="w-full" />
     <GlassFieldHint>The boarding pass goes here.</GlassFieldHint>
     <GlassFieldError match="valueMissing">Enter your email address.</GlassFieldError>
     <GlassFieldError match="typeMismatch">Enter a whole email address.</GlassFieldError>
   </GlassField>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Değerleri göndermek, yanıtı beklemek ve sunucunun dediğini göstermek: alanları bir Form'a koy.
- Bir buton hakkında birkaç sözcük: Tooltip kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
