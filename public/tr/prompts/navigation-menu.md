Siteme bir menü ver: Ürünler ve Kaynaklar, her biri ikonlu ve birer satır açıklamalı bağlantı panelleri açsın; Fiyatlar düz bir bağlantı olsun.

Liquid Glass UI'dan `GlassNavigationMenu` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/navigation-menu.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "navigation-menu").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/navigation-menu.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassNavigationMenu, GlassNavigationMenuCard, GlassNavigationMenuContent, GlassNavigationMenuItem, GlassNavigationMenuLink, GlassNavigationMenuTrigger } from '@/components/liquid-glass/glass-navigation-menu'

   <GlassNavigationMenu aria-label="Main">
     <GlassNavigationMenuItem>
       <GlassNavigationMenuTrigger>Travel</GlassNavigationMenuTrigger>
       <GlassNavigationMenuContent className="w-80 sm:w-[32rem] sm:grid-cols-2">
         <GlassNavigationMenuLink asChild icon={<RouteIcon />} description="Every line on one map">
           <Link href="/routes">Routes</Link>
         </GlassNavigationMenuLink>
         <GlassNavigationMenuCard href="/spring" media={<img src="/spring.jpg" alt="" className="size-full object-cover" />} description="Six trains, one ticket">
           Spring by rail
         </GlassNavigationMenuCard>
       </GlassNavigationMenuContent>
     </GlassNavigationMenuItem>
     <GlassNavigationMenuItem>
       <GlassNavigationMenuLink href="/prices">Prices</GlassNavigationMenuLink>
     </GlassNavigationMenuItem>
   </GlassNavigationMenu>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Komutlar, gidilecek yer değil yapılacak işler: Menubar ya da Menu kullan.
- Arkasında bir şey olmayan birkaç bağlantı: yalnızca Navbar kullan.
- İçinde bütün gün çalışılan bir uygulama: Sidebar kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
