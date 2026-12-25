Bana hatırlat butonu, üç hazır saat ve başka bir saat için bir alan olan küçük bir yüzeye açılsın.

Liquid Glass UI'dan `GlassPopover` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/popover.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "popover").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/popover.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import {
     GlassPopover,
     GlassPopoverClose,
     GlassPopoverContent,
     GlassPopoverTitle,
     GlassPopoverTrigger,
   } from '@/components/liquid-glass/glass-popover'

   <GlassPopover>
     <GlassPopoverTrigger>Remind me</GlassPopoverTrigger>
     <GlassPopoverContent>
       <GlassPopoverTitle>Remind me</GlassPopoverTitle>
       <GlassPopoverClose onClick={() => remind('hour')}>In an hour</GlassPopoverClose>
       <GlassPopoverClose onClick={() => remind('tomorrow')}>Tomorrow morning</GlassPopoverClose>
     </GlassPopoverContent>
   </GlassPopover>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Düz bir eylem listesi: Dropdown Menu kullan. Bir form için değer seçmek: Select kullan.
- Üstüne gelince görünen bir ipucu: popover dışarıdayken buton gizlenir, bu yüzden basılması gerekir.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
