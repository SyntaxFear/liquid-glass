Formumun gelişmiş ayarlarını, açılan tek bir satırın arkasına sakla.

Liquid Glass UI'dan `GlassCollapsible` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/collapsible.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "collapsible").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/collapsible.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger, GlassReadMore } from '@/components/liquid-glass/glass-collapsible'

   <GlassCollapsible>
     <GlassCollapsibleTrigger>€420 in all</GlassCollapsibleTrigger>
     <GlassCollapsibleContent>3 nights at €120, cleaning €45, city tax €15.</GlassCollapsibleContent>
   </GlassCollapsible>

   <GlassReadMore lines={4} className="text-sm leading-6">{review}</GlassReadMore>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Birbirine ait birkaç tane, sorular ve yanıtlar gibi: Accordion kullan, o camdan bir takımdır.
- İç içe, istenen derinlikte şeyler: Tree View kullan.
- Herkesin okuması gereken şey: sayfada bırak.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
