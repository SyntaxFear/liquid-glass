Kayıt formuma, gösterilebilen, güç göstergesi ve kurallarım olan bir yeni parola alanı ekle.

Liquid Glass UI'dan `GlassPasswordInput` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/password-input.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "password-input").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/password-input.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
   import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'

   <GlassField name="password">
     <GlassFieldLabel>Password</GlassFieldLabel>
     <GlassPasswordInput required className="w-full" />
     <GlassFieldError match="valueMissing">Enter your password.</GlassFieldError>
   </GlassField>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Mesajla gelen bir kod ya da PIN: OTP Input kullan.
- Yalnızca gizli görünen metin, örneğin kopyalanacak bir API anahtarı: kopyalama düğmesiyle Input Group kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
