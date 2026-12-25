"E-postayla giriş yap" ile "Google ile devam et" arasını "ya da" yazan bir çizgiyle ayır.

Liquid Glass UI'dan `GlassSeparator` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/separator.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "separator").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/separator.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassSeparator } from '@/components/liquid-glass/glass-separator'

   <GlassSeparator />
   <GlassSeparator>or</GlassSeparator>

   <div className="flex gap-3">
     3 nights
     <GlassSeparator orientation="vertical" />
     2 guests
   </div>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Her iki şeyin arasında: çoğunu daha fazla boşluk ya da bir başlık ayırır.
- Bir menünün ya da buton grubunun içinde: onların kendi ayraçları var.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
