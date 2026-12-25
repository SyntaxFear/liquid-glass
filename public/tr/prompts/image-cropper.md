İnsanlar profil resimlerini yüklemeden önce kare olarak kırpabilsin.

Liquid Glass UI'dan `GlassImageCropper` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/image-cropper.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "image-cropper").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/image-cropper.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassButton } from '@/components/liquid-glass/glass-button'
   import { GlassImageCropper, type GlassImageCropperHandle } from '@/components/liquid-glass/glass-image-cropper'

   const cropper = useRef<GlassImageCropperHandle>(null)

   <GlassImageCropper ref={cropper} src={file} alt="Your picture" aspect={1} shape="round" />
   <GlassButton
     onClick={async () => {
       const picture = await cropper.current?.getCropped({ type: 'image/webp', quality: 0.9, width: 512 })
       if (picture) await send(picture)
     }}
   >
     Save
   </GlassButton>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Dosyayı sayfaya almak: File Upload kullan.
- Bir resme yakından bakmak: Lightbox kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
