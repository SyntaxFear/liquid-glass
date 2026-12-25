İletişim formuma, üç satırla başlayıp yazıldıkça büyüyen bir ileti alanı ekle.

Liquid Glass UI'dan `GlassTextarea` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/textarea.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "textarea").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/textarea.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { Field, FieldLabel } from '@ui-sdk/react/field'
   import { GlassInputError } from '@/components/liquid-glass/glass-input'
   import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'

   <Field name="note">
     <FieldLabel>Note for the driver</FieldLabel>
     <GlassTextarea required rows={3} maxRows={8} />
     <GlassInputError match="valueMissing">Write a note first.</GlassInputError>
   </Field>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Tek satırlık kısa metin: Input kullan.
- Bir şey aramak: Search kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
