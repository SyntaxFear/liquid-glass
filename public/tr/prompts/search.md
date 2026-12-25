Projelerimde, dosyalarımda ve kişilerde aynı anda, her biri kendi isteğiyle arayan tek bir arama alanı ekle.

Liquid Glass UI'dan `GlassSearch` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/search.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "search").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/search.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassSearch } from '@/components/liquid-glass/glass-search'

   <GlassSearch
     label="Search"
     placeholder="Search"
     className="w-full max-w-md"
     onAction={(item, layer) => open(layer.value, item.value)}
     layers={[
       {
         value: 'apps',
         label: 'Apps',
         icon: <LayoutGrid />,
         items: [
           { value: 'notes', label: 'Notes' },
           { value: 'quran', label: 'Quran' },
         ],
       },
       {
         value: 'people',
         label: 'People',
         icon: <Users />,
         items: [{ value: 'muadh', label: 'Muadh ibn Jabal', description: 'Teacher of Yemen' }],
       },
     ]}
   />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bir form için değer seçmek: Select kullan.
- Bilinen birkaç eylem: Menu ya da Dropdown Menu kullan.
- Bir uygulamanın komutlarını klavyeden çalıştırmak: Command kullan.
- Tek türden tek bir listeyi süzmek: düz bir giriş alanı yeter. Buradaki mesele katmanlar.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
