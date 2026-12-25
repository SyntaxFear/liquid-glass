Tablomun bir satırı silinmeden önce hemen Sil butonunun yanında sor ve silinene kadar bekle.

Liquid Glass UI'dan `GlassPopconfirm` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/popconfirm.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "popconfirm").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/popconfirm.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'

   <GlassPopconfirm
     title="Leave this trip?"
     description="Your seat goes to the next in line."
     confirmLabel="Leave"
     cancelLabel="Stay"
     tone="red"
     onConfirm={() => leave(trip.id)}
   >
     Leave trip
   </GlassPopconfirm>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Her şeyin beklemesi gereken bir soru: `alert` ile Dialog kullan.
- Geri alınabilen bir şey: hemen yap ve bir Toast içinde Geri al sun.
- Çaba istemesi gereken bir adım, örneğin hesap kapatmak: Slide to Confirm kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
