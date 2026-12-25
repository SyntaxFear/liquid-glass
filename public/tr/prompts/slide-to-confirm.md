Ödeme sayfamın sonuna, ödememi çalıştıran ve başarısız olursa yeniden denemeye izin veren bir "Ödemek için kaydır" kontrolü koy.

Liquid Glass UI'dan `GlassSlideToConfirm` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/slide-to-confirm.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "slide-to-confirm").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/slide-to-confirm.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'

   <GlassSlideToConfirm
     pendingLabel="Sending"
     successLabel="Sent"
     errorLabel="Not sent, slide to retry"
     onConfirm={send} // return the promise
   >
     Slide to send $240
   </GlassSlideToConfirm>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Kolayca geri alınan eylemler: GlassButton kullan.
- Tek basışla başlayabilecek asenkron bir eylem: GlassActionButton kullan.
- Önce okunması gereken sonuçlar: bir onay penceresi kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
