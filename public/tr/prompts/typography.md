Blog yazılarımın Markdown'ını biçimlendir: başlıklar, listeler, alıntılar, kod ve resimler.

Liquid Glass UI'dan `GlassTypography` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/typography.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "typography").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/typography.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassBlockquote, GlassHeading, GlassLink, GlassMark, GlassProse, GlassText } from '@/components/liquid-glass/glass-typography'

   <GlassProse asChild>
     <article>
       <Markdown>{post.body}</Markdown>
     </article>
   </GlassProse>

   <GlassHeading level={1}>Three days in Lisbon</GlassHeading>
   <GlassText size="lg" tone="quiet">What we ate, and where.</GlassText>
   <GlassText>
     Leave <GlassMark>before noon</GlassMark>, says <GlassLink href="/map">the map</GlassLink>.
   </GlassText>
   <GlassBlockquote by="Lena Fischer">Take the last ferry.</GlassBlockquote>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Ziyaretçilerinin yazdığı HTML: Rich Text Editor'ün `GlassRichText`i onu önce temizler ve aynı yazı düzenini kullanır.
- Bir iki sözcükten uzun kod: Code Block kullan.
- Sıralanacak ya da başlığının altında kayacak bir tablo: Table kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
