Sipariş listemi sayfa başına 20 olacak şekilde sayfala; bir sayfa paylaşılabilsin diye gerçek bağlantılar kullan.

Liquid Glass UI'dan `GlassPagination` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/pagination.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "pagination").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/pagination.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassPagination } from '@/components/liquid-glass/glass-pagination'

   const [page, setPage] = useState(1)

   <GlassPagination total={118} pageSize={10} page={page} onPageChange={setPage} />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Sırası olan adımlar: Stepper kullan.
- Aynı şeyin iki ile beş arası görünümü: Tabs kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
