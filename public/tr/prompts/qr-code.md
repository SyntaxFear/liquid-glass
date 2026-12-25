Davet bağlantısı için ortasında logom olan ve baskı için kaydedilebilen bir QR kodu göster.

Liquid Glass UI'dan `GlassQrCode` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/qr-code.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "qr-code").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/qr-code.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassButton } from '@/components/liquid-glass/glass-button'
   import { GlassQrCode, saveQrCode } from '@/components/liquid-glass/glass-qr-code'

   <GlassQrCode value="https://tide.app/i/7QK2" label="QR code for the invitation" />
   <GlassQrCode value={link} mark={<Logo />} color="#1e6ef4" className="w-full" />

   // With a button that saves it, or from one of your own:
   <GlassQrCode value={link} download="tide.png" />

   const code = useRef<HTMLDivElement>(null)
   <GlassQrCode ref={code} value={link} />
   <GlassButton onClick={() => saveQrCode(code.current, 'tide.svg')}>For print</GlassButton>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bir bağlantının tek yolu olarak: sayfayı telefonunda açmış olan onu tarayamaz. Bağlantıyı yanına yaz, Copy Button ile.
- Uzun bir metin: kareler fazla küçülür. Önce kısa bir bağlantı oluştur.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
