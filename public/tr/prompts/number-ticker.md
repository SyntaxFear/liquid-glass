Tanıtım sayfamda açılış gününe kadar geri say.

Liquid Glass UI'dan `GlassNumberTicker` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/number-ticker.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "number-ticker").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/number-ticker.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'

   <GlassNumberTicker value={12480} suffix=" nights" className="text-6xl font-semibold" />
   <GlassNumberTicker value={0.986} from={0.5} format={{ style: 'percent' }} />

   // Down to a time, by the visitor's own clock:
   <GlassNumberTicker until="2027-06-01T09:00" onEnd={openBooking} />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- İnsanların birlikte çalıştığı bir sayı: Stat kullan; onu hemen gösterir.
- Biri bir şey yaptığı için değişen bir sayı: bunun yapıldığı tamburlar olan GlassCounter'ı kullan.
- Bir sayfada birkaçtan fazlası: artık bakılmaz olurlar.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
