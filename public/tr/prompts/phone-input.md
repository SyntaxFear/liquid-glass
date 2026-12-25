Ziyaretçinin ülkesiyle başlayan ve numarayı bana uluslararası biçimde veren bir telefon alanı ekle.

Liquid Glass UI'dan `GlassPhoneInput` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/phone-input.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "phone-input").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/phone-input.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
   import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'

   <GlassField name="phone">
     <GlassFieldLabel>Phone</GlassFieldLabel>
     <GlassPhoneInput defaultCountry="GE" required className="w-full" />
     <GlassFieldError match="valueMissing">Enter your phone number.</GlassFieldError>
     <GlassFieldError match="customError">That number is not complete.</GlassFieldError>
   </GlassField>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Numaranın gerçek olduğundan emin olmak: ona bir kod gönder ve kodu OTP Input ile al.
- Yalnızca ülke seçmek: Combobox kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
