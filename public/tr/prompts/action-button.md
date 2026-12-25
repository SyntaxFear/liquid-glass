Dağıtım fonksiyonum çalışırken "Dağıtılıyor", bitince onay işaretiyle "Dağıtıldı" diyen bir Dağıt butonu ekle.

Liquid Glass UI'dan `GlassActionButton` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/action-button.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "action-button").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/action-button.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'

   <GlassActionButton
     material="tinted"
     className="bg-neutral-900 text-white"
     pendingLabel="Deploying"
     successLabel="Deployed"
     onAction={deploy} // return the promise
   >
     Deploy
   </GlassActionButton>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Sıradan bağlantılar ve anlık eylemler: GlassButton kullan.
- İki durum arasında gidip gelmek: GlassTabs kullan.
- Ekran başına birden fazlası: damla, ekranın hangi eylem için var olduğunu söyler.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
