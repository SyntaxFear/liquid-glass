Gönderilmek üzere olan dosya ve resimleri ileti alanının üstünde, ilerlemesi ve kaldırma seçeneğiyle göster.

Liquid Glass UI'dan `GlassAttachment` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/attachment.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "attachment").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/attachment.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'

   <GlassAttachmentGroup aria-label="Attachments">
     {files.map(({ id, file, status, progress }) => (
       <GlassAttachment
         key={id}
         file={file}
         status={status}
         progress={progress}
         onRetry={() => send(id)}
         onRemove={() => remove(id)}
       />
     ))}
   </GlassAttachmentGroup>

   <GlassAttachment file={{ size: 2400000, name: 'Map.pdf' }} href="/map.pdf" download />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Dosya seçmek ve bırakmak, listesiyle birlikte: File Upload kullan.
- Bir galeri: kendi düzeninle Lightbox kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
