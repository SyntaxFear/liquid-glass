Ana sayfamın üst bölümüne, kayıt sayfama giden bir "Başla" cam butonu ekle.

Liquid Glass UI'dan `GlassButton` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/button.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "button").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassButton } from '@/components/liquid-glass/glass-button'

   <GlassButton>Get started</GlassButton>
   <GlassButton material="tinted" className="bg-sky-500 text-white">Save</GlassButton>
   <GlassButton asChild>
     <Link href="/docs">Read the docs</Link>
   </GlassButton>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Sonucu butonda görünmesi gereken asenkron bir eylem: GlassActionButton kullan.
- Seçenekler arasında seçim: GlassTabs kullan.
- Yoğun bir formun her butonu: camı önemli olan eyleme sakla.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
