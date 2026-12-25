Bugünkü adımları hedefe göre, ortasında sayı olan bir halka olarak göster.

Liquid Glass UI'dan `GlassProgressCircle` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/progress-circle.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "progress-circle").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/progress-circle.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'

   <GlassProgressCircle size="lg" value={sent} max={total} celebrate label="Uploading" />
   <GlassProgressCircle indeterminate aria-label="Preparing" />

   // In a line of text or a row of a list:
   <GlassProgressCircle size="xs" value={3} max={8} label="3 of 8 photos" />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bir form ya da sayfa boyunca bekleme: Progress kullan. Çubuğu okumak daha kolaydır.
- Ne kadar ilerlediğini söyleyemeyen, kısa süren bir iş: Spinner kullan.
- Birinin ayarladığı bir değer: Knob kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
