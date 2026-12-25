Grafiğimin aralığını değiştiren Gün, Hafta ve Ay sekmeleri ekle.

Liquid Glass UI'dan `GlassTabs` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/tabs.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "tabs").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tabs.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

   const [view, setView] = useState('week')

   <GlassTabs
     aria-label="Range"
     value={view}
     onValueChange={setView}
     options={[
       { value: 'day', label: 'Day' },
       { value: 'week', label: 'Week' },
     ]}
   />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Sayfalar arası gezinme: bağlantı kullan.
- Uzun seçenek listeleri: select kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
