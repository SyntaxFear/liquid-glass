İnsanlar bir gönderiye emojiyle tepki verebilsin; tepkileri sayılarıyla göster.

Liquid Glass UI'dan `GlassEmojiPicker` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/emoji-picker.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "emoji-picker").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/emoji-picker.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassEmojiPicker, GlassReactionBar } from '@/components/liquid-glass/glass-emoji-picker'

   const [icon, setIcon] = useState('🌱')
   const [mine, setMine] = useState<string | null>(null)

   <GlassEmojiPicker aria-label="Icon of the project" onEmojiSelect={setIcon}>
     {icon}
   </GlassEmojiPicker>

   <GlassReactionBar value={mine} onValueChange={setMine} />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bir puan: Rating kullan.
- Belirli birkaç resimden biri: Radio Group ya da Listbox kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
