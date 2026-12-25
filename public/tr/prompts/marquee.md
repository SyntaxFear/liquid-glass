Müşterilerimin logoları tanıtım sayfamın üst bölümünün altından akıp geçsin.

Liquid Glass UI'dan `GlassMarquee` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/marquee.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "marquee").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/marquee.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'

   <GlassMarquee aria-label="Our partners">
     {partners.map((partner) => <Logo key={partner.id} {...partner} />)}
   </GlassMarquee>

   <GlassMarquee draggable speed={24} direction="end" contentClassName="gap-4 items-stretch">
     {quotes.map((quote) => <Quote key={quote.id} {...quote} />)}
   </GlassMarquee>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Okunması ya da bulunması gereken her şey: bakarken gider. Scroll Area ya da düz bir liste kullan.
- Herkesin görmesi gereken haber: Banner kullan.
- Küçük bir cam hapın içinde akan sözcükler: o Badge'dir.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
