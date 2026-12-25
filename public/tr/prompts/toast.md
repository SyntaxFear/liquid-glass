Bir not arşivlenince Geri al seçenekli, kayıt başarısız olunca da ayrı bir bildirim göster.

Liquid Glass UI'dan `GlassToaster` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/toast.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "toast").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/toast.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

   // Once, near the root of your app.
   <GlassToaster />

   // From anywhere: a component, a server action's callback, plain code.
   toast('Event created')
   toast.success('Changes saved', { description: 'Friday at 10:00' })
   toast('Message archived', { action: { label: 'Undo', onAction: restore } })
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Yanıtlanması gereken bir soru: `alert` ile Dialog kullan. Bildirim kendiliğinden gider.
- Bir formun tek bir alanındaki hata: bunu alanın yanında, kalıcı olarak söyle.
- İşaretlenen her satır ya da yazılan her tuş: sayfanın içe bükülmesi bir anı işaretler, tekrarlayan bir an ise gürültüdür. Böyle bildirimleri seyrek tut ya da toaster'a `gather={false}` ver.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
