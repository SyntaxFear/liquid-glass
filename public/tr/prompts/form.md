Ad, e-posta ve parola alanlı kayıt formumu kur; kullanılan bir e-posta kendi alanının altında söylensin.

Liquid Glass UI'dan `GlassForm` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/form.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "form").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/form.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
   import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
   import { GlassInput } from '@/components/liquid-glass/glass-input'

   <GlassForm
     onSubmit={async ({ email }: { email: string }) => {
       const answer = await join(email)
       if (answer.taken) return { email: 'That address has an account.' }
     }}
   >
     <GlassField name="email">
       <GlassFieldLabel>Email</GlassFieldLabel>
       <GlassInput type="email" required className="w-full" />
       <GlassFieldError match="valueMissing">Enter your email address.</GlassFieldError>
     </GlassField>
     <GlassFormMessage sent="You are in." />
     <GlassFormSubmit pendingLabel="Joining" successLabel="Joined">Join</GlassFormSubmit>
   </GlassForm>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Doldurulacak bir şeyi olmayan tek bir eylem: Action Button kullan.
- Değiştirildikçe uygulanan ayarlar: satır düzeninde Field kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
