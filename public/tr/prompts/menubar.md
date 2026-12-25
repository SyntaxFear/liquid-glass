Editörüme Dosya, Düzen ve Görünüm menüleri, komutları ve kısayollarıyla bir menü çubuğu ekle.

Liquid Glass UI'dan `GlassMenubar` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/menubar.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "menubar").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/menubar.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { useShortcut } from '@ui-sdk/react/shortcuts'
   import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'
   import { GlassMenuItem, GlassMenuShortcut } from '@/components/liquid-glass/glass-menu'

   // A menu only writes its shortcuts down: bind them where the action is.
   useShortcut('mod+s', save)

   <GlassMenubar aria-label="Editor">
     <GlassMenubarMenu>
       <GlassMenubarTrigger>File</GlassMenubarTrigger>
       <GlassMenubarContent>
         <GlassMenuItem onSelect={openFile}>Open…</GlassMenuItem>
         <GlassMenuItem shortcut="mod+s" onSelect={save}>Save <GlassMenuShortcut /></GlassMenuItem>
       </GlassMenubarContent>
     </GlassMenubarMenu>
     <GlassMenubarMenu>
       <GlassMenubarTrigger>Edit</GlassMenubarTrigger>
       <GlassMenubarContent>
         <GlassMenuItem onSelect={undo}>Undo</GlassMenuItem>
       </GlassMenubarContent>
     </GlassMenubarMenu>
   </GlassMenubar>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bir sitenin ya da uygulamanın bölümleri: Navigation Menu, Tab Bar ya da Sidebar kullan.
- Tek bir menü ya da hep aynı kalan birkaç eylem: Menu ya da Button Group kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
