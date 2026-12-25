Faturalandırma sayfasında son ödemenin başarısız olduğunu, kartı güncelleme butonuyla birlikte göster.

Liquid Glass UI'dan `GlassAlert` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/alert.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "alert").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/alert.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'

   <GlassAlert tone="orange" title="Your passport ends in April">
     Georgia lets you in until the day it ends.
   </GlassAlert>

   <GlassAlert
     tone="red"
     title="The payment did not go through"
     actions={<GlassAlertAction onClick={retry}>Try again</GlassAlertAction>}
     open={failed}
     onOpenChange={setFailed}
     dismissible
   >
     The bank turned the card down.
   </GlassAlert>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Kendiliğinden gidebilecek bir haber: Toast kullan.
- Önce yanıtlanması gereken bir soru: Dialog kullan.
- Bütün sayfa boyunca, herkes için bir haber: Banner kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
