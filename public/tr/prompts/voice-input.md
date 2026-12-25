İnsanlar sohbetimde sesli mesaj kaydedebilsin; göndersin ya da silsin.

Liquid Glass UI'dan `GlassVoiceInput` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/voice-input.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "voice-input").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/voice-input.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassVoiceInput } from '@/components/liquid-glass/glass-voice-input'

   <GlassVoiceInput
     maxDuration={120}
     onSend={({ blob, duration }) => upload(blob, duration)}
   />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Kaydedileni çalmak: Audio Player kullan.
- Zaten var olan bir ses dosyası: File Upload kullan.
- Bir şey söylemenin tek yolu olarak: şu an konuşamayanlar için yanında bir alan bırak.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
