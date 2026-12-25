Bir siparişin ayrıntılarını göster: kolayca kopyalanan numara, müşteri, adres, teslimat ve toplam.

Liquid Glass UI'dan `GlassDescriptionList` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/description-list.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "description-list").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/description-list.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'

   <GlassDescriptionList>
     <GlassDescriptionItem label="Booking" copy>NX-4821</GlassDescriptionItem>
     <GlassDescriptionItem label="Guests">Ana, Kwame and Yuki</GlassDescriptionItem>
     <GlassDescriptionItem label="Arrives">{arrives}</GlassDescriptionItem>
   </GlassDescriptionList>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Birçok şey hakkında aynı bilgiler: Table kullan.
- Doldurulacak bir form: Field kullan.
- Basılacak satırlar: Item kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
