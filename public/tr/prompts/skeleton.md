Ürün kartlarım yüklenirken, hiçbir şey zıplamasın diye yerlerini aynı biçimde tut.

Liquid Glass UI'dan `GlassSkeleton` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/skeleton.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "skeleton").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/skeleton.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'

   <GlassSkeleton lines={3} />
   <GlassSkeleton shape="circle" className="size-8" />
   <GlassSkeleton shape="block" className="h-40" />

   // What is coming takes its place:
   <GlassSkeleton loading={!trip} lines={3}>{trip?.about}</GlassSkeleton>

   // A shape of your own, for a whole card:
   <GlassSkeleton loading={!trip} label="Loading the trip" fallback={<TripShape />}>
     {trip && <Trip {...trip} />}
   </GlassSkeleton>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Sonucunun biçimi henüz belli olmayan iş, arama ya da kaydetme gibi: Spinner kullan.
- Ne kadar ilerlediğini bilen iş: Progress kullan.
- Hiçbir şeyin gelmeyeceği bir yer: Empty State kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
