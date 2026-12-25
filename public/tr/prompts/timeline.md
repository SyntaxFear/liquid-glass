Bir kolinin nerede olduğunu göster: sipariş edildi, paketlendi, yolda, teslim edildi; her biri saatiyle.

Liquid Glass UI'dan `GlassTimeline` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/timeline.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "timeline").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/timeline.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'

   <GlassTimeline
     aria-label="Order 4118"
     items={[
       { id: 'packed', title: 'Packed', time: '2026-12-21T09:12', body: 'Two boxes, 4 kg' },
       { id: 'way', title: 'On the way', time: '2026-12-24T06:30Z', active: true },
       { id: 'door', title: 'At your door', timeLabel: 'Around five' },
     ]}
   />

   <GlassTimeline reversed groupByDay items={events} onLoadMore={hasMore ? loadMore : undefined} aria-label="History" />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Ziyaretçinin geçtiği adımlar: Stepper kullan.
- Tek bir işin ne kadar ilerlediği: Progress kullan.
- Açılacak ve üstünde işlem yapılacak satırlar: Item kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
