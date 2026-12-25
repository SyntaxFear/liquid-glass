Editörüme geri al ve yinele, yazı stilleri, hizalama ve ekleme araçları olan, sığmayanı bir menüye katlayan tek bir araç çubuğu ver.

Liquid Glass UI'dan `GlassToolbar` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/toolbar.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "toolbar").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/toolbar.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { useShortcut } from '@ui-sdk/react/shortcuts'
   import {
     GlassToolbar, GlassToolbarButton, GlassToolbarGroup, GlassToolbarSelect, GlassToolbarToggle, GlassToolbarToggleGroup,
   } from '@/components/liquid-glass/glass-toolbar'

   // A toolbar only writes its shortcuts down: bind them where the action is.
   useShortcut('mod+z', undo)

   <GlassToolbar aria-label="Text">
     <GlassToolbarGroup label="History">
       <GlassToolbarButton label="Undo" icon={<UndoIcon />} shortcut="mod+z" onSelect={undo} />
       <GlassToolbarButton label="Redo" icon={<RedoIcon />} shortcut="mod+shift+z" onSelect={redo} />
     </GlassToolbarGroup>
     <GlassToolbarSelect priority={2} label="Style" options={styles} value={style} onValueChange={setStyle} />
     <GlassToolbarGroup priority={3} label="Letters">
       <GlassToolbarToggle label="Bold" icon={<BoldIcon />} shortcut="mod+b" pressed={bold} onPressedChange={setBold} />
       <GlassToolbarToggle label="Italic" icon={<ItalicIcon />} shortcut="mod+i" pressed={italic} onPressedChange={setItalic} />
     </GlassToolbarGroup>
     <GlassToolbarToggleGroup priority={1} label="Align" value={align} onValueChange={setAlign}>
       <GlassToolbarToggle value="left" label="Left" icon={<AlignLeftIcon />} />
       <GlassToolbarToggle value="center" label="Centre" icon={<AlignCenterIcon />} />
     </GlassToolbarToggleGroup>
   </GlassToolbar>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Tek bir şey üzerinde iki ila beş eylem: Button Group kullan.
- Bir uygulamanın türlerine göre tüm komutları: Menubar kullan, sık kullanılanlar için altına bir Toolbar koy.
- Seçilen satırlarla yapılabilecekler: Action Bar kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
