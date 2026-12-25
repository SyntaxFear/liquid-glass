Oynatıcıma 0'dan 100'e bir ses kaydırıcısı ekle.

Liquid Glass UI'dan `RangeSlider` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/slider.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "slider").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/slider.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'

   const [volume, setVolume] = useState(60)

   <RangeSlider label="Volume" value={volume} onChange={setVolume} />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Kullanıcının yazması gereken kesin sayılar: Number Input kullan.
- Tek bir eylemi onaylamak: o iş Slide to Confirm'in.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
