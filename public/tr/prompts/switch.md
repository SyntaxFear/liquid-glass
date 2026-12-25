Ayarlarıma, hemen kaydeden ve kayıt başarısız olursa eski hâline dönen bir e-posta bildirimleri anahtarı ekle.

Liquid Glass UI'dan `Switch` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/switch.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "switch").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/switch.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { Switch } from '@/components/liquid-glass/controls/Switch'

   const [on, setOn] = useState(false)

   <Switch label="Notifications" description="Banners and sounds" checked={on} onChange={setOn} />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Sonradan formla kaydedilen bir seçim: Checkbox kullan.
- İkiden fazla durum: Tabs kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
