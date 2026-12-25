Uygulamamdaki her ikon butonuna adını, varsa kısayolunu söyleyen bir ipucu ver.

Liquid Glass UI'dan `GlassTooltip` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/tooltip.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "tooltip").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tooltip.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassButton } from '@/components/liquid-glass/glass-button'
   import { GlassTooltip, GlassTooltipContent, GlassTooltipShortcut, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'

   <GlassTooltip shortcut="mod+k" type="label">
     <GlassTooltipTrigger asChild>
       <GlassButton className="w-10 !px-0" aria-label="Search"><SearchIcon /></GlassButton>
     </GlassTooltipTrigger>
     <GlassTooltipContent>
       Search
       <GlassTooltipShortcut />
     </GlassTooltipContent>
   </GlassTooltip>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Basılacak bir şey ya da iki satırdan fazlası: Popover kullan.
- Bilinmesi gereken şey: sayfaya yaz. Dokunmatik ekranda bekletilecek bir işaretçi yoktur.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
