Listemin satırları işaretlenince pencerenin altında kaç tane olduğunu ve Taşı, Dışa aktar, Sil eylemlerini gösteren bir çubuk çıkar.

Liquid Glass UI'dan `GlassActionBar` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/action-bar.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "action-bar").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/action-bar.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
   import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'

   <main>
     <LetterList chosen={chosen} onChange={setChosen} />
     {/* Last in what scrolls, and always in the page: the count says when it is there. */}
     <GlassActionBar count={chosen.length} onClear={() => setChosen([])}>
       <GlassToolbarButton priority={1} label="Archive" icon={<ArchiveIcon />} onSelect={archive} />
       <GlassToolbarButton label="Delete" icon={<TrashIcon />} destructive onSelect={remove} />
     </GlassActionBar>
   </main>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bir tablo: Data Table'ın kendi çubuğu vardır.
- Hep orada olan araçlar: Toolbar kullan.
- Bir ekranın tek ana eylemi: Floating Action Button kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
