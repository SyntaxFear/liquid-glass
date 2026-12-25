Arama ekranıma, mikrofon kapalıyken basılı kalan bir Sessiz butonu ekle.

Liquid Glass UI'dan `GlassToggle` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/toggle.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "toggle").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/toggle.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassToggle } from '@/components/liquid-glass/glass-toggle'

   const [pinned, setPinned] = useState(false)

   <GlassToggle pressed={pinned} onPressedChange={setPinned} icon={<PinIcon />}>Pin</GlassToggle>

   <GlassToggle aria-label="Favourite" icon={<StarIcon />} pressedIcon={<StarIcon className="fill-current" />} />

   <GlassToggle tone="red" icon={<MicIcon />} pressedIcon={<MicOffIcon />}>Mute</GlassToggle>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bir ayar listesindeki bir ayar: Switch kullan.
- Kalın ve italik gibi birbirine ait birkaç tane: Toggle Group kullan.
- Olup biten bir şey: Button kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
