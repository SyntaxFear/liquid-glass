Panelimin üstünde bu ayın gelirini, siparişlerini ve iadelerini, her birini geçen ayla karşılaştırarak göster.

Liquid Glass UI'dan `GlassStat` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/stat.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "stat").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/stat.json https://liquidglasskit.vercel.app/r/chart.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassSparkline } from '@/components/liquid-glass/glass-chart'
   import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'

   <GlassStatGroup aria-label="This month">
     <GlassStat label="Nights booked" value={962} change={0.124} note="from last month" />
     <GlassStat label="Income" value={80310} format={{ style: 'currency', currency: 'EUR' }} />
     <GlassStat label="Cancelled" value={31} change={-0.08} goodWhen="down" />
     <GlassStat label="Guests" value={612} chart={<GlassSparkline data={weeks} area />} />
   </GlassStatGroup>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bir sayının zaman içinde nasıl gittiğini okumak: Chart kullan. Stat'ın yanındaki Sparkline yalnızca biçimini gösterir.
- Bir tanıtım sayfasında kendini gösteren bir sayı: Number Ticker kullan.
- Karşılaştırılacak çok sayıda sayı: Table kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
