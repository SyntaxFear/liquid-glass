Projemin başlığını durduğu yerde düzenlenebilir yap; Enter kaydetsin, Escape geri alsın.

Liquid Glass UI'dan `GlassEditableText` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/editable-text.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "editable-text").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/editable-text.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'

   <GlassEditableText
     as="h1"
     label="Board name"
     required
     className="text-3xl font-semibold tracking-tight"
     value={board.name}
     onSave={(name) => renameBoard(board.id, name)}
   />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bir formun sorduğu şey: Field içinde Input ya da Textarea kullan.
- Başlıkları, listeleri ve bağlantıları olan yazı: Rich Text Editor kullan.
- Bir listeden seçim: Select kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
