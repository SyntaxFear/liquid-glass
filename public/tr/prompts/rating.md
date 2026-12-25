Siparişten sonra bir ile beş yıldız arası puan iste ve ortalamayı ürün adının yanında göster.

Liquid Glass UI'dan `GlassRating` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/rating.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "rating").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/rating.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassRating } from '@/components/liquid-glass/glass-rating'

   const [stars, setStars] = useState<number | null>(null)

   <GlassRating aria-label="Your rating" value={stars} onValueChange={setStars} />
   <GlassRating readOnly value={4.3} count={128} />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Yargı olmayan, ses düzeyi gibi bir ölçek değeri: Slider kullan.
- Evet ya da hayır, beğendim ya da beğenmedim: Toggle ya da Switch kullan.
- Bir şeyin ne kadar ilerlediği: Progress kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
