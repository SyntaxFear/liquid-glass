Dokümanlarımdaki kodu renkler, satır numaraları ve kopyalama butonuyla, kurulum komutlarını npm ve pnpm sekmeleriyle göster.

Liquid Glass UI'dan `GlassCodeBlock` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/code-block.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "code-block").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/code-block.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassCodeBlock, GlassInlineCode } from '@/components/liquid-glass/glass-code-block'

   <GlassCodeBlock title="app.tsx" lang="tsx" code={code} lineNumbers marks="2,5-7" />

   <GlassCodeBlock
     lang="bash"
     files={[
       { name: 'npm', code: '$ npm install tide' },
       { name: 'pnpm', code: '$ pnpm add tide' },
     ]}
   />

   <GlassCodeBlock title="book.ts" lang="ts" diff code={change} />

   <p>Call <GlassInlineCode>open()</GlassInlineCode> first.</p>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Cümle içindeki bir kod sözcüğü: aynı dosyadaki `GlassInlineCode`u kullan.
- Kopyalanacak tek bir değer, bir anahtar ya da adres: Copy Button kullan.
- Yazılacak kod: Textarea ya da bunun için yapılmış bir düzenleyici kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
