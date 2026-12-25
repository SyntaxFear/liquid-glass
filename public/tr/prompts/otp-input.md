İnsanların e-postalarındaki 6 haneli kodu yazdığı, tamamlanır tamamlanmaz gönderilen adımı kur.

Liquid Glass UI'dan `GlassOtpInput` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/otp-input.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "otp-input").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/otp-input.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'

   const [answer, setAnswer] = useState<'right' | 'wrong' | null>(null)

   <GlassOtpInput
     aria-label="Code from the message"
     groups={[3, 3]}
     onValueChange={() => setAnswer(null)}
     onComplete={async (code) => setAnswer((await verify(code)) ? 'right' : 'wrong')}
     success={answer === 'right'}
     invalid={answer === 'wrong'}
   />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Parola: Password Input kullan.
- Uzunluğu belli olmayan ya da sekizden uzun her şey: Input kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
