Davet bağlantısını kopyalayan ve bunu, ya da kopyalayamadığını, kendi üzerinde söyleyen bir buton ekle.

Liquid Glass UI'dan `GlassCopyButton` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/copy-button.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "copy-button").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/copy-button.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'

   <GlassCopyButton value={url} label="Copy link" />

   <GlassCopyButton variant="soft" size="sm" value={code} />

   <p>
     Your booking is <GlassCopyButton variant="text" value="NX-4821" />.
   </p>

   <GlassCopyButton value={() => fetchInvite()} label="Copy invite" />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Birine bir şey göndermek: sistemin paylaşım sayfasıyla Button kullan.
- Başarısı butonda görünmesi gereken başka bir eylem: Action Button kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
