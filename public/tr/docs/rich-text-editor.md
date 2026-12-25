# GlassRichTextEditor

> Biçimli metin: başlıklar, listeler, alıntılar, bağlantılar ve öne çıkan sözcükler; Textarea'nın camında ya da doğrudan sayfada yazılır. Birkaç sözcük seç, araçları üzerlerinde belirsin.

```tsx
'use client'

import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'

const plan = `<h2>Three days in Lisbon</h2>
<p>We land on <strong>Friday at 18:40</strong>. Ines has the keys, and the door code is <code>4821</code>.</p>
<ul>
  <li>Alfama on foot, before the heat</li>
  <li>The <em>late</em> ferry to Cacilhas</li>
  <li>Dinner at <a href="https://example.com/taberna">Taberna da Rua</a>, a table for six</li>
</ul>
<blockquote><p>Bring good shoes: it is all hills.</p></blockquote>`

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Select a few words: the tools for them come up over them. Write `- ` or `## ` at the start of a line, or
// **two stars** round a word, and it takes shape; undo gives the marks back. Behind it, only the Press demo's
// fine grid on the page's own colour: plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-[28rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassRichTextEditor aria-label="Plan for Lisbon" defaultValue={plan} placeholder="Where to, and with whom?" />
    </div>
  )
}
```

**Şunun için**

- Bölümleri olan bir metin: bir gönderi, bir rapor, bir plan, bir ürün açıklaması.
- Bir sözcüğün kalın, bir adresin bağlantı olabileceği bir yorum (birkaç araçlı `toolbar`).
- Bir belgeden ya da sayfadan yapıştırılan ve temiz gelmesi gereken metin.

**Şunun için değil**

- Düz yazı, bir not ya da mesaj: Textarea kullan.
- Bir asistana sorulan şey: Prompt Input kullan.
- Resimler, tablolar ya da aynı anda yazan birkaç kişi: Tiptap gibi tam bir düzenleyici kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/rich-text-editor.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Field.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> UI SDK'da bu türden bir düzenleyici yok; bu yüzden yazma işinin kendisi kitin kendi kodudur (`glass-editor.ts`, birlikte kurulur). Çevresindeki araçlar (araç çubuğu, balon, ipucu, kısayollar, geri alma yığını, Field) UI SDK'dan gelir; bu yüzden Rich Text Editor `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassRichText, GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'

const [html, setHtml] = useState('')

<GlassField name="post">
  <GlassFieldLabel>What happened</GlassFieldLabel>
  <GlassRichTextEditor required value={html} onValueChange={setHtml} maxLength={2000} />
  <GlassFieldError match="valueMissing">Write something first.</GlassFieldError>
</GlassField>

// Where it is read:
<GlassRichText html={post.html} />
```

Değer HTML'dir, hiçbir şey yazılmamışsa boş bir dizedir: paragraflar, `h1`'den `h3`'e başlıklar, iç içe listeler, alıntılar, kalın, italik, altı çizili, üstü çizili, kod ve bağlantılar. `value` ile ya da yapıştırmayla gelen başka her şey yalnızca sözcükleriyle gelir, `javascript:` adresli bir bağlantı ise bağlantı olmaz. Listeler liste olarak kalır, Word ve Google Docs'tan gelenler de. `GlassRichText` bu HTML'yi bir sayfada gösterir ve kim yazmış olursa olsun aynı şekilde temizler.

Markdown yazıldıkça biçim alır: satır başında `# `, `## `, `- `, `1. ` ve `> `; metnin içinde `**kalın**`, `_italik_`, `~~üstü çizili~~`, ters tırnak içinde bir sözcük ve `[sözcükler](adres)`. Geri almak işaretleri yazıldıkları gibi geri getirir. Birkaç sözcüğün üzerine yapıştırılan bir adres onları bağlantıya çevirir.

## Örnekler

### Sayfanın kendisinde

```tsx
'use client'

import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const report = `<h1>What we heard in spring</h1>
<p>We spoke with <strong>24 people</strong> who run small kitchens, in Oslo, Accra and Osaka. Most of them plan the week on paper, and lose the paper by Wednesday.</p>
<h2>What they asked for</h2>
<ol>
  <li>One list for the whole team
    <ul>
      <li>on the wall, and on every phone</li>
      <li>that still opens with no signal in the cold room</li>
    </ul>
  </li>
  <li>Orders that repeat, with the one line that changes</li>
  <li>A way to say <em>we are out of it</em> in one press</li>
</ol>
<blockquote><p>I do not need another app. I need Tuesday to be over.</p><p>Kwame, Accra</p></blockquote>
<h2>What we do next</h2>
<p>Yuki draws the shared list first. Nothing else starts before <a href="https://example.com/kitchens">the three kitchens</a> have used it for a week.</p>
<h3>Not now</h3>
<p>Prices, suppliers and <code>CSV</code> files. They came up twice, both times from us.</p>`

// Scroll the page: the tools stay at its top, and the text goes by under their glass. The text itself has no
// glass: it is there to be read. Press a tool, or write `1. ` or `> ` at the start of a line.
export default function Demo() {
  return (
    <>
      {/* A page, with glass over it. */}
      <div className={`h-[28rem] w-full max-w-2xl overflow-y-auto rounded-[20px] border border-black/10 bg-white px-5 pt-3 pb-10 sm:px-12 dark:border-white/12 dark:bg-[#1c1d20] ${NO_BARS}`}>
        <GlassRichTextEditor variant="plain" size="lg" aria-label="Report" defaultValue={report} placeholder="Start with what you found out" />
      </div>
      <GlassScrollBar />
    </>
  )
}
```

`variant="plain"` ile metin sayfanın üzerindedir ve uzadıkça uzar; araçlar üstte kalır, metin camlarının altından geçer. Çevresindeki sayfaya kendi zeminini ve kenar boşluklarını ver.

### Kendi araçların

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { SmileIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassRichText, GlassRichTextEditor, GlassRichTextEditorTool, useGlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'

/** A tool of your own: it writes at the caret, wherever that was. */
function Emoji() {
  const { insertText } = useGlassRichTextEditor()
  return (
    <GlassEmojiPicker asChild aria-label="Add an emoji" finalFocus="#comment" onEmojiSelect={insertText}>
      <GlassButtonGroupItem aria-label="Add an emoji" className="w-8 px-0!">
        <HugeiconsIcon icon={SmileIcon} />
      </GlassButtonGroupItem>
    </GlassEmojiPicker>
  )
}

// Four tools and one of your own in place of the kit's row, and a limit. Post it: what was written is shown
// by GlassRichText, which needs no editor.
export default function Demo() {
  const [text, setText] = useState('')
  const [posts, setPosts] = useState(['<p>The <strong>new map</strong> is up. Tell me what is missing:</p><ul><li>the back gate</li><li>where the bikes go</li></ul>'])
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      {posts.map((post, i) => (
        <div key={i} className="flex gap-3 text-neutral-900 dark:text-white">
          <GlassAvatar name={i ? 'Noor Haddad' : 'Mateus Lima'} size="md" aria-hidden />
          <div className="min-w-0 flex-1 text-sm leading-5">
            <p className="font-semibold">{i ? 'Noor Haddad' : 'Mateus Lima'}</p>
            <GlassRichText html={post} />
          </div>
        </div>
      ))}
      <GlassRichTextEditor
        id="comment"
        aria-label="Comment"
        placeholder="Write a comment"
        value={text}
        onValueChange={setText}
        maxLength={280}
        rows={2}
        toolbar={
          <div className="flex items-center justify-between gap-2">
            <GlassButtonGroup aria-label="Comment tools">
              <GlassRichTextEditorTool tool="bold" />
              <GlassRichTextEditorTool tool="italic" />
              <GlassRichTextEditorTool tool="bullets" />
              <GlassRichTextEditorTool tool="link" />
              <Emoji />
            </GlassButtonGroup>
            <GlassButton
              disabled={!text}
              onClick={() => {
                setPosts([...posts.slice(-1), text])
                setText('')
              }}
            >
              Post
            </GlassButton>
          </div>
        }
      />
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Avatar, Emoji Picker ve Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json https://liquidglasskit.vercel.app/r/emoji-picker.json
```

`toolbar` kendi satırını alır: `GlassRichTextEditorTool` kitin araçlarından biridir, `useGlassRichTextEditor` ise kendi butonunun imlecin olduğu yere yazmasını ya da bir aracı çalıştırmasını sağlar. `toolbar={false}` yalnızca balonu ve kısayolları bırakır.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `value` | `string` | — | HTML olarak metin (kontrollü). `''`: hiçbir şey yazılmamış. |
| `defaultValue` | `string` | `''` | Düzenleyici metni kendi tutarken baştaki metin; formun sıfırlanması ona döner. |
| `onValueChange` | `(value: string) => void` | — | Her değişiklikte yeni HTML ile çağrılır. |
| `variant` | `'glass' \| 'plain'` | `'glass'` | Textarea'nın camında ya da araçlar üstte kalacak şekilde sayfanın kendisinde. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Metin ve çevresindeki boşluk, Textarea'daki gibi. |
| `rows` | `number` | `5` | Boşken yeri olan satır sayısı. |
| `maxRows` | `number` | `14` | Büyüdüğü en çok satır; sonrasında metin kayar. `plain` sayfada sen vermedikçe sınır yoktur. |
| `toolbar` | `ReactNode \| false` | — | Kitin satırı yerine kendi araç satırın ya da hiçbiri. |
| `bubble` | `boolean` | `true` | Seçilen sözcüklerin araçları üzerlerinde belirir; telefonda altlarında. |
| `maxLength` | `number` | — | Aldığı en çok harf, yeni satır bir sayılır; kaç tane olduğu metnin altında yazar. |
| `placeholder` | `string` | — | Boşken ne dediği. |
| `name / form` | `string` | — | HTML'yi formla bu adla gönderir; bir GlassField'ın `name`'i de bunu yapar. |
| `required` | `boolean` | `false` | Hiçbir şey yazılmamışken form gönderilmez. |
| `disabled` | `boolean` | `false` | Araçlarıyla birlikte soluk ve etkileşimsiz. |
| `readOnly` | `boolean` | `false` | Okunur, seçilir ve kopyalanır, değiştirilemez: araç yok. Bir metni sayfada göstermek için GlassRichText kullan. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Metnin altındaki cam, Textarea'daki gibi. |
| `labels` | `Partial<GlassRichTextEditorLabels>` | — | Kendi getirdiği bütün sözcükler (araçların adları, bağlantı alanı, sayaç), başka dildeki bir sayfa için. |
| `className` | `string` | — | Bütünün üzerinde: genişliği ve yeri. |
| `…` | `div props` | — | Geri kalan her şey yazılan öğeye gider: `id`, `aria-label`, `onKeyDown`, `onBlur`, `spellCheck`, `ref`… |
| `GlassRichTextEditorTool tool` | `GlassEditorTool` | — | `bold`, `italic`, `underline`, `strike`, `code`, `h1`, `h2`, `h3`, `bullets`, `numbers`, `quote`, `indent`, `outdent`, `link`, `undo` ya da `redo`. `toolbar` içindeki bir GlassButtonGroup'ta; children ikonun yerini alır. |
| `useGlassRichTextEditor()` | `{ run, isOn, can, insertText, focus, length }` | — | `toolbar` içindeki kendi butonun için: bir aracın yaptığını yapar, açık ya da mümkün olup olmadığını söyler, imlecin olduğu yere yazar. |
| `GlassRichText html` | `string` | — | Bu HTML'yi sayfada gösterir: kim yazmış olursa olsun yalnızca düzenleyicinin bildiklerini. |

## Erişilebilirlik

- Metin, gerçek başlıklar, listeler ve alıntılardan oluşan çok satırlı bir `textbox`'tır. Ona bir GlassField etiketiyle ya da `aria-label` ile ad ver.
- Araçlar tek sekme duraklı tek bir araç çubuğudur: ok tuşları üzerinde gezinir, her biri basılı olup olmadığını ve aynı işi yapan tuşları söyler, Escape sözcüklere geri döner. Alt+F10 metinden araçlara götürür.
- Tab her alandaki gibi metinden çıkar. ⌘] ve ⌘[ (Windows'ta Ctrl) bir maddeyi bir liste içeri ya da dışarı alır; satır başındaki Backspace listesini, alıntısını ya da başlığını kaldırır.
- ⌘K bir bağlantının adresini sorar: Enter alır, Escape olduğu gibi bırakır ve odak metne döner. Adres olmayan bir şey alanı sallar.
- Sayaç odak geldiğinde, bir de yer kalmadığında okunur.
- Hareketi azalt açıksa balon yalnızca belirir ve cam yeni yüksekliğini hemen alır. WebGL2 yoksa her şey düz ve buzludur.

Source: https://liquidglasskit.vercel.app/tr/docs/rich-text-editor
