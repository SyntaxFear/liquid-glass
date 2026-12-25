Gönderi editörüme, en çok beş etiketlik ve zaten kullandığım etiketleri öneren bir etiket alanı ekle.

Liquid Glass UI'dan `GlassTagsInput` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/tags-input.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "tags-input").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tags-input.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
   import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'

   const [tags, setTags] = useState(['harbour', 'night'])

   <GlassField name="tags">
     <GlassFieldLabel>Tags</GlassFieldLabel>
     <GlassTagsInput value={tags} onValueChange={setTags} placeholder="Add a tag" className="w-full" />
   </GlassField>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Belirli bir listeden değerler: Multi Select kullan.
- Yazılacak bir şey olmadan açılıp kapanan çipler: Chip kullan.
- Bir cümle: Input ya da Textarea kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
