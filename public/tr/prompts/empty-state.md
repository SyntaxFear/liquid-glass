Henüz proje yokken bunu boş listede, ilkini oluşturma butonuyla birlikte söyle.

Liquid Glass UI'dan `GlassEmptyState` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/empty-state.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "empty-state").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/empty-state.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'

   <GlassEmptyState
     title="No trips yet"
     actions={
       <>
         <GlassEmptyStateAction onClick={plan}>Plan a trip</GlassEmptyStateAction>
         <GlassEmptyStateAction variant="quiet" asChild><a href="/import">Import a booking</a></GlassEmptyStateAction>
       </>
     }
   >
     The ones you plan stand here, the next one first.
   </GlassEmptyState>

   // In a table, a card or an open list:
   <GlassEmptyState size="sm" kind="search" title="Nothing matches" />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Yolda olan bir şey: Skeleton ya da Spinner kullan.
- Var olan şeylerin yanındaki bir hata: Alert kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
