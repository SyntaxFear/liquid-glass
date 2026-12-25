Notlar ekranımın köşesine, Yeni not, Fotoğraf ve Sesli not olarak açılan yüzen bir artı butonu ekle.

Liquid Glass UI'dan `GlassFloatingActionButton` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/floating-action-button.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "floating-action-button").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/floating-action-button.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'

   <GlassFloatingActionButton label="New trip" onClick={create} />

   <GlassFloatingActionButton
     label="Add"
     material="tinted"
     buttonClassName="bg-blue-600 text-white"
     actions={[
       { label: 'Photo', icon: <CameraIcon />, onSelect: takePhoto },
       { label: 'Note', icon: <NoteIcon />, onSelect: writeNote },
       { label: 'Place', icon: <PinIcon />, onSelect: addPlace },
     ]}
   />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Uygulamanın bir bölümünden ötekine gitmek: Tab Bar kullan.
- Sayfanın tek bir kısmına ait bir eylem: oraya bir Button koy.
- Bir ekranda birden fazlası.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
