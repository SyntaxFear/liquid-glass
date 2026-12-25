Asistanımın ileti kutusunu dosyalar, model seçimi ve yanıt verirken bir Durdur butonuyla kur.

Liquid Glass UI'dan `GlassPromptInput` bileşenini kullan. Gerçek dosyalar olarak kurulur: kendi sürümünü yazma.

1. Önce sayfasını oku: https://liquidglasskit.vercel.app/docs/prompt-input.md (ya da liquid-glass MCP sunucusunun `get_component` aracı, "prompt-input").

2. React 19, Tailwind CSS 4.1 ya da üstü ve bir `@/` kısayolu gerekir. Projede `components.json` yoksa önce şunu çalıştır:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Bileşeni, bu kodun gerektirdiği diğer şeylerle birlikte kur:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/prompt-input.json --overwrite
   ```

4. Şöyle çağır. Adlar, metinler ve veriler örnektir: benimkileri yaz.

   ```tsx
   import { GlassPromptInput, GlassPromptModel, GlassPromptTool } from '@/components/liquid-glass/glass-prompt-input'

   <GlassPromptInput
     placeholder="Ask anything"
     accept="image/*,.pdf"
     upload={upload}
     voice
     running={answering}
     onStop={stop}
     onSend={({ text, files }) => ask(text, files.map((one) => one.result))}
   >
     <GlassPromptTool icon={<GlobeIcon />} pressed={search} onPressedChange={setSearch}>Search</GlassPromptTool>
     <GlassPromptModel models={models} value={model} onValueChange={setModel} />
   </GlassPromptInput>
   ```

Aslında şunlardan birine ihtiyacım varsa onu kullan ve bana söyle:
- Çevresinde hiçbir şey olmayan düz bir mesaj: `submitShortcut="enter"` ile Textarea kullan.
- Bir formdaki uzun metin: Textarea ya da Rich Text Editor kullan.
- Bir şey aramak ya da uygulamanın bir komutunu çalıştırmak: Search ya da Command kullan.

- `components/liquid-glass/` içindeki dosyaları asla düzenleme. Görünümü yalnız prop'lar ve `className` ile değiştir.
- Yukarıdaki gibi, bileşenin kendi dosyasından import et.
- Projeme uy: rotalarına, verilerine, diline ve kodunun yazılış biçimine.

Proje tip denetiminden geçip derlendiğinde, kontrol yalnız klavyeyle çalıştığında ve açık, koyu temada ve 390 px genişliğinde doğru göründüğünde iş bitmiştir. Sonra neyi değiştirdiğini birkaç satırda anlat.
