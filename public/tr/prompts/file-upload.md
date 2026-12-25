Fişlerin bırakılacağı bir yer ekle: 10 MB'a kadar PDF ya da görsel; her birini yüklesin ve ne kadar ilerlediğini göstersin.

Liquid Glass UI'dan `GlassFileUpload` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/file-upload.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "file-upload").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/file-upload.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'

   const send = (file: File, { signal, onProgress }: { signal: AbortSignal; onProgress: (share: number) => void }) =>
     new Promise<string>((done, fail) => {
       const request = new XMLHttpRequest()
       request.upload.onprogress = (event) => onProgress(event.loaded / event.total)
       request.onload = () => (request.status < 300 ? done(request.responseText) : fail('The server did not take it'))
       request.onerror = () => fail('The connection was lost')
       signal.addEventListener('abort', () => request.abort())
       request.open('POST', '/files')
       request.send(file)
     })

   <GlassFileUpload
     multiple
     accept="image/*,.pdf"
     maxSize={10_000_000}
     hint="Pictures and PDF, up to 10 MB"
     upload={send}
     onUploaded={(id, file) => add({ id, name: file.name })}
   />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Bir resmin görünecek kısmını seçmek: bunun ardından Image Cropper kullan.
- Bir mesaja ait dosyalar: Attachment kullan.
- Seçilecek bir şeyi olmayan tek uzun iş: Progress kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
