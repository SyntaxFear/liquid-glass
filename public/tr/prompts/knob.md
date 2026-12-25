Ses ayarlarıma yan yana kazanç, bas ve tiz düğmeleri ekle.

Liquid Glass UI'dan `GlassKnob` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/knob.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "knob").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/knob.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassKnob } from '@/components/liquid-glass/glass-knob'

   const [gain, setGain] = useState(40)

   <GlassKnob label="Gain" value={gain} defaultValue={40} onValueChange={setGain} />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Ray için yer olan tek bir değer: Slider kullan; nereye gidebileceğini gösterir ve nişan alması daha kolaydır.
- İnsanların bildiği kesin bir sayı: Number Input kullan.
- Bir şeyin ne kadar ilerlediği: Progress kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
