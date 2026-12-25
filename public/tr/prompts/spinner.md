Aramam sürerken "Aranıyor" yazısının yanında küçük bir yükleniyor simgesi göster; bir anda biterse hiç gösterme.

Liquid Glass UI'dan `GlassSpinner` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/spinner.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "spinner").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/spinner.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'

   <GlassSpinner />
   <GlassSpinner size="sm" label="Looking for flights" showLabel />
   <GlassSpinner delay={400} />
   <GlassSpinner variant="drop" label="Opening the board" showLabel />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Ne kadar ilerlediğini bilen bir iş ya da bir form boyunca uzun bir bekleme: Progress kullan.
- Meşgul bir buton: Action Button kullan.
- Bir anda biten bir iş: hiçbir şey gösterme ya da `delay` ver.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
