Galerimdeki resimler alt yazılarıyla, birbiri ardına büyük açılsın.

Liquid Glass UI'dan `GlassLightbox` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/lightbox.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "lightbox").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/lightbox.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'

   <GlassLightbox>
     <div className="grid grid-cols-3 gap-2">
       {photos.map((photo) => (
         <GlassLightboxImage
           key={photo.id}
           src={photo.large}
           thumbnail={photo.small}
           width={photo.width}
           height={photo.height}
           alt={photo.alt}
           caption={photo.caption}
           className="aspect-square"
         />
       ))}
     </div>
   </GlassLightbox>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bir resmin iki hali: Compare Slider kullan.
- Resmin görünecek kısmını seçmek: Image Cropper kullan.
- Sayfanın üstünde yazı, form ya da soru: Dialog kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
