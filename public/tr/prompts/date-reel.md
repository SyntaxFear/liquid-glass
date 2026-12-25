"Sonra gönder" çekmeceme, 5 dakikalık adımlarla ve hiç geçmişe gitmeyen gün ve saat tekerlekleri ekle.

Liquid Glass UI'dan `GlassDateReel` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/date-reel.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "date-reel").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/date-reel.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'

   <GlassDateReel aria-label="Send at" defaultValue="2026-12-10T09:00" minuteStep={5} onValueChange={(value) => schedule(value)} />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- İnsanların ezbere bildiği (bir doğum günü) ya da çok uzak bir tarih: yazmak daha hızlıdır. Date Picker kullan.
- Bir günü haftada ya da ayda nereye düştüğüne bakarak seçmek: bunu bir takvim gösterir, makara göstermez. Calendar kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
