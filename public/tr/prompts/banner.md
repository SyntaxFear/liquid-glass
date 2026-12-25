Yeni sürümümü sitenin üstünde bir bağlantıyla duyur; kapatan için kapalı kalsın.

Liquid Glass UI'dan `GlassBanner` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/banner.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "banner").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/banner.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'

   // First in the page, before the header:
   <GlassBanner
     action={<GlassBannerAction asChild><a href="/routes">See the timetable</a></GlassBannerAction>}
     dismissible
     storageKey="night-trains"
   >
     Night trains to Batumi are back.
   </GlassBanner>

   // One flat colour, for what has to be seen at once:
   <GlassBanner tone="red">Tickets cannot be bought right now.</GlassBanner>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Sayfanın tek bir bölümüyle ilgili bir şey: orada Alert kullan.
- Kendiliğinden gidebilecek bir haber: Toast kullan.
- Aynı anda birden fazla banner: tek birine `messages` ver.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
