Gönderiler için başlık, liste, alıntı ve bağlantı destekli bir editör ekle; kaydedilen metni gönderi sayfasında göster.

Liquid Glass UI'dan `GlassRichTextEditor` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/rich-text-editor.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "rich-text-editor").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/rich-text-editor.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
   import { GlassRichText, GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'

   const [html, setHtml] = useState('')

   <GlassField name="post">
     <GlassFieldLabel>What happened</GlassFieldLabel>
     <GlassRichTextEditor required value={html} onValueChange={setHtml} maxLength={2000} />
     <GlassFieldError match="valueMissing">Write something first.</GlassFieldError>
   </GlassField>

   // Where it is read:
   <GlassRichText html={post.html} />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Düz yazı, bir not ya da mesaj: Textarea kullan.
- Bir asistana sorulan şey: Prompt Input kullan.
- Resimler, tablolar ya da aynı anda yazan birkaç kişi: Tiptap gibi tam bir düzenleyici kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
