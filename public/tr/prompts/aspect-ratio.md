Kartlarımdaki kapak resimlerinin yerini yüklenirken 16'ya 9 olarak koru.

Liquid Glass UI'dan `GlassAspectRatio` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/aspect-ratio.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "aspect-ratio").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/aspect-ratio.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassAspectRatio, GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'

   <GlassAspectRatio ratio={3 / 2} caption="The last evening, from the pier.">
     <GlassImage src="/bay.jpg" alt="A boat in a bay" placeholder="#f6b38b" />
   </GlassAspectRatio>

   // Any one element fills it:
   <GlassAspectRatio ratio={16 / 9}>
     <iframe title="Where we are" src="https://…" />
   </GlassAspectRatio>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Açılıp yakından bakılacak bir resim: Lightbox kullan.
- Öncesi ve sonrası: Compare Slider kullan.
- Birinin yüzü: Avatar kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
