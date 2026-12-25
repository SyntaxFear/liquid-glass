İnsanlar bir etiket için hazır renklerimden ya da başka herhangi bir renk seçebilsin; değeri hex olarak tut.

Liquid Glass UI'dan `GlassColorPicker` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/color-picker.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "color-picker").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/color-picker.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'

   const [color, setColor] = useState('#1e6ef4')

   <GlassColorPicker
     aria-label="Label colour"
     value={color}
     onValueChange={setColor}
     swatches={['#ff383c', '#ffcc00', { value: '#34c759', label: 'Grass' }]}
   />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Yalnızca birkaç renge izin var: Radio Group ya da adlarıyla Select kullan.
- Bir ölçek üzerinde tek değer, bir lambanın parlaklığı gibi: Slider kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
