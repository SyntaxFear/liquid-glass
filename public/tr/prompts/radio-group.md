Ödeme sayfamda teslimatı sor: Standart, Hızlı ya da Mağazadan teslim; tek seçim, her birine bir satır açıklama.

Liquid Glass UI'dan `RadioGroup` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/radio-group.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "radio-group").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/radio-group.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'

   const [plan, setPlan] = useState('pro')

   <RadioGroup
     label="Plan"
     value={plan}
     onChange={setPlan}
     options={[
       { value: 'free', label: 'Free', description: 'For personal projects' },
       { value: 'pro', label: 'Pro', description: 'For a small team' },
     ]}
   />
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- İstenen sayıda yanıt: Checkbox kullan.
- Yanındaki görünümü hemen değiştirmek: Tabs kullan.
- Uzun bir liste ya da ona yer olmaması: Select kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
