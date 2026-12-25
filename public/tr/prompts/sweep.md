Biri Uygulamayı aç butonuna basınca bütün sayfayı bir renk bandının arkasında çevir ve ardında paneli göster.

Liquid Glass UI'dan `sweepPage` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/sweep.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "sweep").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/sweep.json https://liquidglasskit.vercel.app/r/button.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassButton } from '@/components/liquid-glass/glass-button'
   import { sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'

   function open(button: Element) {
     const work = router.preloadRoute({ to: '/app' })      // what the page waits on
     const change = () => router.navigate({ to: '/app' })  // what turns it
     // false: nothing plays here (reduced motion, no WebGL, no view transitions).
     if (!sweepPage({ ...sweepFrom(button), work, change })) work.then(change)
   }

   <GlassButton onClick={(event) => open(event.currentTarget)}>Open the app</GlassButton>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Her bağlantı ve her sekme: iki saniyeliğine bütün ekranı alır. Sıradan gezinme yalnızca gezinir.
- Sayfanın bir parçasını değiştiren şeyler: Dialog, Popover ya da Accordion olduğu yerde açılır.
- Kimsenin istemediği haber: o Toast'tur. Onda da sayfa aynı biçimde bükülür, ama aynı sayfa olarak kalır.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
