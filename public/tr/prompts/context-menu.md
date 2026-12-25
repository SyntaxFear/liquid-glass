Listemdeki dosyalara bir sağ tık menüsü ekle: Aç, Yeniden adlandır, Taşı ve Sil; bunlar görünür bir menüde de olsun.

Liquid Glass UI'dan `GlassContextMenu` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/context-menu.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "context-menu").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/context-menu.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
   import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'

   <GlassContextMenu>
     <GlassContextMenuTrigger asChild>
       <button onClick={openFile}>Itinerary.pdf</button>
     </GlassContextMenuTrigger>
     <GlassContextMenuContent aria-label="Itinerary.pdf">
       <GlassMenuItem onSelect={openFile}>Open</GlassMenuItem>
       <GlassMenuItem onSelect={rename}>Rename</GlassMenuItem>
       <GlassMenuSeparator />
       <GlassMenuItem destructive onSelect={remove}>Delete</GlassMenuItem>
     </GlassContextMenuContent>
   </GlassContextMenu>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bir eyleme giden tek yol olarak: orada olduğunu kimse görmez. Satıra bir Menu de ver.
- Tarayıcının kendi menüsünün daha iyi olduğu yerde: bağlantılar, kaydedilecek görseller, kopyalanacak metin.
- İşaretçi nerede olursa olsun uygulamanın yapabildiği her şey: Command ya da Menubar kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
