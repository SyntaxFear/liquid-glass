Yönlendiricim bir sayfadan diğerine her geçtiğinde sayfanın üstünde bir yükleme çizgisi göster.

Liquid Glass UI'dan `GlassTopLoadingBar` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/top-loading-bar.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "top-loading-bar").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/top-loading-bar.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassTopLoadingBar, createLoadingBar } from '@/components/liquid-glass/glass-top-loading-bar'

   // Once, outside of React:
   export const bar = createLoadingBar()

   // Once, near the root of your app:
   <GlassTopLoadingBar controller={bar} />

   // From anywhere, a promise or a router's events:
   const trips = await bar.track(fetchTrips())
   router.on('start', bar.start)
   router.on('end', bar.done)

   // Or where your router says it with a boolean:
   <GlassTopLoadingBar loading={navigation.state === 'loading'} />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Sayfanın yolda olan tek bir parçası: Skeleton kullan.
- Birinin başlatıp beklediği bir iş: Progress ya da Action Button kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
