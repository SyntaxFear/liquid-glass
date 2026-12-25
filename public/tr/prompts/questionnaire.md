Yeni gelenlere ilk günlerinde birer birer üç soru sor ve sonunda bütün yanıtları bana ver.

Liquid Glass UI'dan `GlassQuestionnaire` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/questionnaire.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "questionnaire").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/questionnaire.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassQuestionnaire } from '@/components/liquid-glass/glass-questionnaire'

   <GlassQuestionnaire
     aria-label="About your trip"
     questions={[
       { id: 'who', title: 'Who is coming?', required: true, other: true, options: [{ value: 'one', label: 'Just me' }, { value: 'two', label: 'Two of us' }] },
       { id: 'likes', type: 'multiple', title: 'What do you like?', options: [{ value: 'walks', label: 'Long walks' }, { value: 'food', label: 'Good food' }] },
       { id: 'pace', type: 'scale', title: 'How full should a day be?', minLabel: 'Slow', maxLabel: 'Full' },
       { id: 'more', type: 'text', title: 'Anything else?' },
     ]}
     onComplete={(answers) => plan(answers)} // { who: 'two', likes: ['food'], pace: 3, more: null }
   />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- İnsanların belgelerden doldurduğu ya da içinde gidip geldiği şeyler: Form kullan.
- İçinde kendi alanların olan, daha uzun bir işin adımları: Stepper kullan.
- Tek bir evet ya da hayır: Popconfirm ya da Dialog kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
