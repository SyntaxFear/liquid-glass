Notlarımı sayfanın üstünde taşınabilen, boyutu değişebilen ve katlanabilen küçük bir pencerede tut.

Liquid Glass UI'dan `GlassFloatingWindow` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/floating-window.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "floating-window").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/floating-window.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'

   <GlassFloatingWindow title="Layer" corner="top-end" storageKey="inspector">
     <Inspector />
   </GlassFloatingWindow>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Yanıtlanması gereken bir soru: Dialog kullan.
- Sayfanın yanında yapılıp sonra kaldırılan bir şey: Sheet kullan.
- Tek bir kontrol hakkında biraz daha fazlası: Popover kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
