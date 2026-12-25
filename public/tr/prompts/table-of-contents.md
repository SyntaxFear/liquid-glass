Yazılarımın yanına, okunan başlığı izleyen bir içindekiler listesi ekle.

Liquid Glass UI'dan `GlassTableOfContents` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/table-of-contents.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "table-of-contents").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/table-of-contents.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'

   <div className="flex gap-12">
     <div className="min-w-0 flex-1">
       {/* On a phone: a pill that floats over the text. */}
       <GlassTableOfContents variant="pill" className="lg:hidden" />
       <article>
         {/* The jump stops this far under the top: clear of a header, or of the pill. */}
         <h2 className="scroll-mt-20">Getting there</h2>
         …
       </article>
     </div>
     {/* On a wide screen: the list beside it. */}
     <GlassTableOfContents className="top-24 w-56 max-lg:hidden" />
   </div>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Sayfalar arasında gezmek: Breadcrumb, Sidebar ya da Navigation Menu kullan.
- Aynı anda yalnızca biri gösterilen bölümler: Tabs ya da Accordion kullan.
- Sırayla yapılan adımlar: Stepper kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
