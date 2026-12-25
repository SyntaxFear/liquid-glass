Asistanımın yanıtlamadan önce ne yaptığını göster: aramaları ve araç çağrıları, bitince tek satıra katlansın.

Liquid Glass UI'dan `GlassTrace` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/trace.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "trace").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/trace.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassTrace } from '@/components/liquid-glass/glass-trace'

   <GlassTrace
     running={busy}
     steps={[
       { id: 'think', kind: 'think', title: 'Thought about the pass', duration: 4000, detail: thoughts },
       { id: 'road', kind: 'search', title: 'Searched for the road', duration: 3000, sources },
       { id: 'files', kind: 'read', title: 'Reading 3 files', status: 'running' },
     ]}
   />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bir siparişin ya da bir sayfanın geçmişi: Timeline kullan.
- Birinin kendi atması gereken adımlar: Stepper kullan.
- Hakkında söylenecek bir şey olmayan bir bekleyiş: Spinner ya da Message'ın noktalarını kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
