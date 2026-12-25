Üç planımı, her biri fiyatı ve içeriğiyle, aralarından seçilen kartlar olarak göster.

Liquid Glass UI'dan `GlassChoiceCard` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/choice-card.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "choice-card").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/choice-card.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'

   <GlassChoiceCardGroup aria-label="Delivery" name="delivery" defaultValue="standard">
     <GlassChoiceCard value="standard" title="Standard" trailing="Free" description="5 to 7 days" />
     <GlassChoiceCard value="express" title="Express" trailing="$12" description="Tomorrow before noon" />
   </GlassChoiceCardGroup>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bir iki sözcüğün anlattığı seçenekler: Radio Group ya da Checkbox kullan.
- Bir ekrana sığmayacak kadar çok: Select ya da Listbox kullan.
- Bir şey açan bir kart: içinde bağlantı olan bir Card kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
