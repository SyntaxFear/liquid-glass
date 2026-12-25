Ürün filmimi kapak resmi, altyazı, hız ve tam ekranla göster.

Liquid Glass UI'dan `GlassVideoPlayer` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/video-player.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "video-player").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/video-player.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassVideoPlayer } from '@/components/liquid-glass/glass-video-player'

   <GlassVideoPlayer poster="/walk.jpg" label="A walk along the pier">
     <source src="/walk.webm" type="video/webm" />
     <source src="/walk.mp4" type="video/mp4" />
     <track kind="captions" srcLang="en" label="English" src="/walk.en.vtt" default />
   </GlassVideoPlayer>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Yazıların arkasında dönen, basılacak bir şeyi olmayan bir video: düz bir `<video muted loop>` kullan.
- Yalnızca ses: Audio Player kullan.
- Art arda bakılacak resimler ve videolar: Lightbox kullan, bunu da onun içine koy.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
