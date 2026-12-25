Uygulamamın kenar çubuğunu rotalarımdan, gruplar hâlinde ve bulunulan sayfa işaretli olarak kur; ikonlara katlansın, telefonda bir çekmece olsun.

Liquid Glass UI'dan `GlassSidebar` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/sidebar.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "sidebar").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/sidebar.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'

   <GlassSidebarProvider>
     <GlassSidebar>
       <GlassSidebarContent>
         <GlassSidebarGroup collapsible>
           <GlassSidebarGroupLabel>Office</GlassSidebarGroupLabel>
           <GlassSidebarGroupContent>
             <GlassSidebarMenu>
               <GlassSidebarMenuItem>
                 <GlassSidebarMenuButton asChild current={path === '/invoices'}>
                   <Link href="/invoices"><InvoiceIcon /> Invoices</Link>
                 </GlassSidebarMenuButton>
                 <GlassSidebarMenuBadge>3</GlassSidebarMenuBadge>
               </GlassSidebarMenuItem>
             </GlassSidebarMenu>
           </GlassSidebarGroupContent>
         </GlassSidebarGroup>
       </GlassSidebarContent>
       <GlassSidebarFooter>…</GlassSidebarFooter>
       <GlassSidebarRail />
     </GlassSidebar>
     <GlassSidebarInset>
       <GlassSidebarTrigger />
       {children}
     </GlassSidebarInset>
   </GlassSidebarProvider>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Birkaç sayfası olan bir site: Navbar kullan.
- Telefonda, üç beş bölümü olan bir uygulama: Tab Bar kullan.
- İç içe klasörlerde dosyalar: Tree View kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
