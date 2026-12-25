Formuma, işaretlenmeden formun gönderilemediği bir "Koşulları kabul ediyorum" kutusu ekle.

Liquid Glass UI'dan `Checkbox` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/checkbox.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "checkbox").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/checkbox.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'

   const [remember, setRemember] = useState(true)

   <Checkbox label="Remember this device" checked={remember} onChange={setRemember} />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Hemen etkili olan bir ayar: Switch kullan.
- Birkaç seçenekten biri: Radio Group kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
