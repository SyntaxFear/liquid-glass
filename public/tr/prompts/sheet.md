Mağazamın filtrelerini yandan, telefonda ise alttan gelen bir çekmeceye koy.

Liquid Glass UI'dan `GlassSheet` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/sheet.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "sheet").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/sheet.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'

   <GlassSheet side="right">
     <GlassSheetTrigger>Filters</GlassSheetTrigger>
     <GlassSheetContent>
       <GlassSheetTitle>Filters</GlassSheetTitle>
       <GlassSheetBody>…</GlassSheetBody>
       <GlassSheetFooter>
         <GlassSheetClose>Clear</GlassSheetClose>
         <GlassSheetClose variant="solid" onClick={apply}>Apply</GlassSheetClose>
       </GlassSheetFooter>
     </GlassSheetContent>
   </GlassSheet>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Yanıtlanması gereken bir soru: `alert` ile Dialog kullan.
- Birkaç düz eylem: Dropdown Menu ya da Menu kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
