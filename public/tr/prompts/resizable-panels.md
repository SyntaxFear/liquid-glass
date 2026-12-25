E-posta listemi açık iletinin yanına koy; aralarındaki çizgi sürüklenebilsin ve yeri hatırlansın.

Liquid Glass UI'dan `GlassResizablePanels` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/resizable-panels.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "resizable-panels").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/resizable-panels.json https://liquidglasskit.vercel.app/r/scroll-area.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
   import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'

   <GlassResizablePanels storageKey="mail" className="h-96">
     <GlassResizablePanel defaultSize="240px" minSize="180px" maxSize={40} collapsible>
       <GlassScrollArea aria-label="Mail" className="h-full">…</GlassScrollArea>
     </GlassResizablePanel>
     <GlassResizableHandle label="Resize the list" />
     <GlassResizablePanel minSize={30}>…</GlassResizablePanel>
   </GlassResizablePanels>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bir uygulamanın gezinmesi: Sidebar kullan; ikonlarına katlanır, telefonda da bir paneldir.
- Bir resmin iki hâli: Compare Slider kullan.
- Telefon: iki panele nadiren yer vardır. Birini göster.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
