Teslimat formumun sonuna, zorunlu olan ve formla birlikte resim olarak gönderilen bir imza ekle.

Liquid Glass UI'dan `GlassSignaturePad` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/signature-pad.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "signature-pad").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/signature-pad.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassSignaturePad, signatureToPng, type GlassSignature } from '@/components/liquid-glass/glass-signature-pad'

   // In a form: a PNG in a data URL, under this name.
   <GlassSignaturePad name="signature" required />

   // Or yours to keep, and to make into a picture when you need one.
   const [signature, setSignature] = useState<GlassSignature | null>(null)

   <GlassSignaturePad value={signature} onValueChange={setSignature} className="h-52 w-full" />
   <button onClick={() => send(signatureToPng(signature))}>Send</button>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- İmza gerekmeyen bir onay: Checkbox ya da Slide to Confirm kullan.
- Yalnızca bir ad: Input kullan.
- Zaten imzalanmış bir kâğıdın resmi: File Upload kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
