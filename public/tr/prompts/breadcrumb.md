Açık klasörün nerede olduğunu göster: üstündeki her klasör için, yönlendiricimin bağlantılarıyla birer bağlantı, en sonda kendi adı.

Liquid Glass UI'dan `GlassBreadcrumb` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/breadcrumb.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "breadcrumb").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/breadcrumb.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'

   <GlassBreadcrumb>
     <GlassBreadcrumbItem href="/trips" icon={<Luggage />}>Trips</GlassBreadcrumbItem>
     <GlassBreadcrumbItem href="/trips/georgia">Georgia</GlassBreadcrumbItem>
     <GlassBreadcrumbItem asChild>
       <Link to="/trips/georgia/kazbegi">Kazbegi</Link>
     </GlassBreadcrumbItem>
     <GlassBreadcrumbItem>Gergeti Church</GlassBreadcrumbItem>
   </GlassBreadcrumb>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bir uygulamanın ana bölümleri: Tab Bar kullan.
- Bir işin sırayla yapılan adımları: Stepper kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
