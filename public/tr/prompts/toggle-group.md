Metin alanımın üstüne kalın, italik ve altı çizili düğmeleri ekle; birkaçı aynı anda açık olabilsin.

Liquid Glass UI'dan `GlassToggleGroup` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/toggle-group.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "toggle-group").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/toggle-group.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'

   const [style, setStyle] = useState(['bold'])
   const [align, setAlign] = useState<string | null>('left')

   <GlassToggleGroup multiple aria-label="Style" value={style} onValueChange={setStyle}>
     <GlassToggleGroupItem value="bold" aria-label="Bold" icon={<BoldIcon />} />
     <GlassToggleGroupItem value="italic" aria-label="Italic" icon={<ItalicIcon />} />
   </GlassToggleGroup>

   <GlassToggleGroup aria-label="Align" value={align} onValueChange={setAlign}>
     <GlassToggleGroupItem value="left" aria-label="Left" icon={<AlignLeftIcon />} />
     <GlassToggleGroupItem value="center" aria-label="Centre" icon={<AlignCenterIcon />} />
   </GlassToggleGroup>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Biri hep görünen görünümler: Tabs kullan.
- Basılı kalmayan eylemler: Button Group kullan.
- Bir formdaki cevap: onunla gönderilen Radio Group ya da Checkbox kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
