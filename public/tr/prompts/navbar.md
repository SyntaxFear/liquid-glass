Sitemin üst çubuğunu kur: logom, bulunduğum sayfası işaretli sayfa bağlantılarım ve bir Giriş yap butonu; telefonda bağlantılar bir menüye girsin.

Liquid Glass UI'dan `GlassNavbar` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/navbar.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "navbar").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/navbar.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'

   <html className="scroll-pt-20">
     …
     <GlassNavbar>
       <GlassNavbarBrand href="/"><Logo /> Wayfare</GlassNavbarBrand>
       <GlassNavbarLinks>
         {sections.map(({ href, name }) => (
           <GlassNavbarLink key={href} asChild current={path === href}>
             <Link href={href}>{name}</Link>
           </GlassNavbarLink>
         ))}
       </GlassNavbarLinks>
       <GlassNavbarActions>
         <GlassNavbarAction variant="solid" asChild><Link href="/book">Book</Link></GlassNavbarAction>
       </GlassNavbarActions>
     </GlassNavbar>
     <main id="main">…</main>
   </html>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- İçinde bütün gün çalışılan, gidilecek çok yeri olan bir uygulama: Sidebar kullan.
- Telefondaki bir uygulamanın üç beş bölümü: Tab Bar kullan.
- Tek bir sayfada tek bir şeyin görünümleri: Tabs kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
