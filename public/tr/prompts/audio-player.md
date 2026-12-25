Podcast'imin bölümlerini kapağı, adı ve sürüklenebilen bir çubukla çal.

Liquid Glass UI'dan `GlassAudioPlayer` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/audio-player.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "audio-player").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/audio-player.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'

   <GlassAudioPlayer src="/note.m4a" label="Voice note from Amara" />

   <GlassAudioPlayer
     variant="card"
     src={song.src}
     title={song.title}
     artist={song.artist}
     cover={<img src={song.cover} alt="" />}
     onPrevious={previous}
     onNext={next}
     onEnded={next}
   />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Ses kaydetmek: Voice Input kullan.
- Görülecek bir şey de varsa: Video Player kullan.
- Ses düzeyi ya da başka bir değer: Slider ya da Knob kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
