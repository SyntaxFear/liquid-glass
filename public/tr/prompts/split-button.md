Gönder butonumu, okunun arkasında Sonra gönder ve Sessiz gönder seçenekleri olan bir butona dönüştür.

Liquid Glass UI'dan `GlassSplitButton` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/split-button.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "split-button").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/split-button.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'

   <GlassSplitButton
     aria-label="Send"
     actions={[
       { value: 'now', label: 'Send', icon: <SendIcon /> },
       { value: 'morning', label: 'Send tomorrow at 9:00', icon: <ClockIcon /> },
       { value: 'quiet', label: 'Send without a sound', icon: <BellOffIcon /> },
     ]}
     onAction={(value) => send(message, value)}
     pendingLabel="Sending"
     menuLabel="Other ways to send"
   />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Birbiriyle ilgisi olmayan eylemler: Button Group kullan.
- Alışılmış bir eylemi olmayan, yalnızca liste açan bir buton: Dropdown Menu kullan.
- Bir kez yapılan ve başarısı butonda görünmesi gereken bir eylem: Action Button kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
