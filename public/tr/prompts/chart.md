Son 30 günün ziyaretlerini, arkasında geçen ay olan bir çizgi olarak çiz.

Liquid Glass UI'dan `GlassChart` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/chart.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "chart").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/chart.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassBarChart, GlassDonutChart, GlassLineChart, GlassSparkline } from '@/components/liquid-glass/glass-chart'

   const months = [
     { month: '2026-01-01', lisbon: 212, porto: 148 },
     { month: '2026-02-01', lisbon: 268, porto: null },
     { month: '2026-03-01', lisbon: 241, porto: 190 },
   ]

   <GlassLineChart
     aria-label="Nights booked"
     data={months}
     x="month"
     series={[{ key: 'lisbon', label: 'Lisbon' }, { key: 'porto', label: 'Porto' }]}
   />

   <GlassBarChart aria-label="Income" data={trips} x="trip" series={[{ key: 'total' }]} format={{ style: 'currency', currency: 'EUR' }} horizontal />

   <GlassDonutChart aria-label="Where guests come from" data={[{ label: 'Direct', value: 412 }, { label: 'Search', value: 174 }]} />

   <GlassSparkline data={[3, 5, 4, 8]} />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Tek bir sayı: Stat kullan.
- Tek tek bakılacak ya da karşılaştırılacak kesin rakamlar: Table kullan.
- Bir işin ne kadar ilerlediği: Progress kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
