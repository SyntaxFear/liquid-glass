Sohbetimin iletileri arasına günü, okunmamışların başladığı yere de bir çizgi koy.

Liquid Glass UI'dan `GlassMarker` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/marker.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "marker").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/marker.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassMarker, GlassMarkerAction } from '@/components/liquid-glass/glass-marker'

   <GlassMarker>Yesterday</GlassMarker>
   <GlassMarker tone="red">3 new messages</GlassMarker>
   <GlassMarker variant="plain" action={<GlassMarkerAction onClick={undo}>Undo</GlassMarkerAction>}>
     Ana left the trip
   </GlassMarker>

   <section>
     <GlassMarker sticky>Today</GlassMarker>
     …
   </section>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bir sayfanın ya da kartın iki bölümü arasında bir çizgi: Separator kullan.
- Görülmesi ve ilgilenilmesi gereken haber: Alert kullan.
- Olan şeyler, alt alta, zamanlarıyla: Timeline kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
