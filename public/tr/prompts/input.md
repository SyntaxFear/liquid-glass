Bülten bölümüme, temizlenebilen ve adres geçersizse bunu söyleyen bir e-posta alanı ekle.

Liquid Glass UI'dan `GlassInput` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/input.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "input").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/input.json https://liquidglasskit.vercel.app/r/button.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { Field, FieldLabel } from '@ui-sdk/react/field'
   import { GlassButton } from '@/components/liquid-glass/glass-button'
   import { GlassInput, GlassInputError } from '@/components/liquid-glass/glass-input'

   <form onSubmit={subscribe}>
     <Field name="email">
       <FieldLabel>Email</FieldLabel>
       <GlassInput type="email" required autoComplete="email" placeholder="you@example.com" clearLabel="Clear email" />
       <GlassInputError match="valueMissing">Enter your email address.</GlassInputError>
       <GlassInputError match="typeMismatch">Enter a valid email address.</GlassInputError>
     </Field>
     <GlassButton type="submit">Subscribe</GlassButton>
   </form>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Aynı anda birkaç türde arayıp sonuç göstermek: Search kullan.
- Bilinen bir listeden seçmek: Select kullan.
- Birkaç satıra yayılan uzun metin: Textarea kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
