Gösterilip gizlenebilen sütunları, üç yoğunluktan birini ve bir Dışa aktar alt menüsünü sunan bir Görünüm menüsü ekle.

Liquid Glass UI'dan `GlassMenu` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/menu.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "menu").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/menu.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import {
     GlassMenu,
     GlassMenuContent,
     GlassMenuItem,
     GlassMenuSeparator,
     GlassMenuTrigger,
   } from '@/components/liquid-glass/glass-menu'

   <GlassMenu>
     <GlassMenuTrigger aria-label="More" className="w-12 px-0"><Ellipsis /></GlassMenuTrigger>
     <GlassMenuContent align="end">
       <GlassMenuItem onSelect={save}>Save to library</GlassMenuItem>
       <GlassMenuItem onSelect={share}>Share</GlassMenuItem>
       <GlassMenuSeparator />
       <GlassMenuItem destructive onSelect={remove}>Delete</GlassMenuItem>
     </GlassMenuContent>
   </GlassMenu>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bir butondan ya da Button Group'tan çıkan birkaç yalın eylem: Dropdown Menu kullan.
- Kontrolün üstünde görünür kalan bir değer seçmek: Select kullan.
- Tek bir kontrolle ilgili kısa bir form ya da not: Popover kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
