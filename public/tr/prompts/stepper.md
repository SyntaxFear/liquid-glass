Ödeme akışımı Adres, Teslimat ve Ödeme adımlarına böl; İleri, devam etmeden önce adımı denetlesin.

Liquid Glass UI'dan `GlassStepper` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/stepper.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "stepper").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/stepper.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassStepper, GlassStepperNext, GlassStepperPanel, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'

   const steps = [
     { value: 'address', label: 'Address' },
     { value: 'payment', label: 'Payment', description: 'Card or cash' },
     { value: 'review', label: 'Review' },
   ]

   <GlassStepper steps={steps} value={step} onValueChange={setStep} aria-label="Checkout">
     <GlassStepperPanel value="address">…</GlassStepperPanel>
     <GlassStepperPanel value="payment">…</GlassStepperPanel>
     <GlassStepperPanel value="review">…</GlassStepperPanel>
     <GlassStepperPrevious />
     <GlassStepperNext onClick={() => form.validate(step)} />
   </GlassStepper>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Parçalarla sayılmayan, ölçülen bir iş: Progress kullan.
- Herhangi bir sırayla bakılabilen görünümler: Tabs kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
