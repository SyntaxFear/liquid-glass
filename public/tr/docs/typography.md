# GlassTypography

> Okunması gerektiği gibi yazı: Markdown'dan ya da bir CMS'ten gelen, tek ritimde bir makale ve elle yazılan bir sayfanın tek tek parçaları.

```tsx
import { GlassLink, GlassMark, GlassProse } from '@/components/liquid-glass/glass-typography'

// Plain h2, p, ul and blockquote inside a GlassProse: it sets them. The highlighter draws its stroke when
// it comes into view. Rest the pointer on the link: a full line draws itself in over the faint one, from
// the start.
export default function Demo() {
  return (
    <GlassProse className="max-w-md text-neutral-900 dark:text-white">
      <h2>The last ferry</h2>
      <p>
        From pier two it is twenty minutes to Cacilhas, and the city turns gold behind you. Go <GlassMark>an hour before sunset</GlassMark>, and look up the way back on <GlassLink href="#times">the timetable</GlassLink> first.
      </p>
      <ul>
        <li>Stand on the left going over.</li>
        <li>Eat at the lighthouse, not at the pier.</li>
      </ul>
      <blockquote>
        <p>We missed it twice, and were glad both times.</p>
      </blockquote>
    </GlassProse>
  )
}
```

**Şunun için**

- Kimsenin sınıf vermediği HTML: Markdown, bir CMS, bir değişiklik günlüğü.
- Kendi yazdığın bir sayfanın başlıkları, alıntıları ve bağlantıları.

**Şunun için değil**

- Ziyaretçilerinin yazdığı HTML: Rich Text Editor'ün `GlassRichText`i onu önce temizler ve aynı yazı düzenini kullanır.
- Bir iki sözcükten uzun kod: Code Block kullan.
- Sıralanacak ya da başlığının altında kayacak bir tablo: Table kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/typography.json
```

## Kullanım

```tsx
import { GlassBlockquote, GlassHeading, GlassLink, GlassMark, GlassProse, GlassText } from '@/components/liquid-glass/glass-typography'

<GlassProse asChild>
  <article>
    <Markdown>{post.body}</Markdown>
  </article>
</GlassProse>

<GlassHeading level={1}>Three days in Lisbon</GlassHeading>
<GlassText size="lg" tone="quiet">What we ate, and where.</GlassText>
<GlassText>
  Leave <GlassMark>before noon</GlassMark>, says <GlassLink href="/map">the map</GlassLink>.
</GlassText>
<GlassBlockquote by="Lena Fischer">Take the last ferry.</GlassBlockquote>
```

`GlassProse` içindeki sade elemanları düzenler: h1'den h4'e başlıklar, paragraflar, iç içe listeler, görevler, alıntılar, kod, tablolar, şekiller, bağlantılar, çizgiler ve dipnotlar. Aralarındaki bütün boşluk tek bir adımın, `--glass-prose-gap`in payıdır ve her şey yazının boyutuyla gider. Bir satır en fazla 65 harftir; senin `max-w-*` sınıfın onun yerini alır. `GlassTypography`, bu sayfanın adını taşıyan aynı bileşendir.

İçindeki herhangi bir elemana verdiğin sınıf, `!` olmadan kazanır. Cam olana dokunulmaz, `not-prose` sınıflı bir elemanın içindekilere de; Code Block bunu kendisi getirir. Parçalar çevrelerindeki yazının rengindedir; bu yüzden sayfada, panelde ve cam bir kartta yerlerindedir.

## Örnekler

### Markdown'ın verdikleri

```tsx
import { GlassProse } from '@/components/liquid-glass/glass-typography'

// What a Markdown renderer gives, with no class on any of it: headings, lists in lists, tasks, a table, a
// figure, code, a rule and footnotes. All the space is a share of one step, so it stays in rhythm.
export default function Demo() {
  return (
    <GlassProse asChild>
      <article className="text-neutral-900 dark:text-white">
        <h1>Three days in Svaneti</h1>
        <p>
          The road ends in <strong>Mestia</strong>, and the walking begins. Snow lies on the pass until June, so read this with a calendar beside you.<sup><a href="#note-1" id="ref-1" data-footnote-ref="" aria-label="Footnote 1">1</a></sup>
        </p>
        <h2>Before you go</h2>
        <ul className="contains-task-list">
          <li><input type="checkbox" defaultChecked disabled aria-label="Done" />Ask at the hut for a bed</li>
          <li><input type="checkbox" disabled aria-label="Not done" />Bring the small stove</li>
        </ul>
        <ol>
          <li>Take the marshrutka at seven.
            <ul>
              <li>Sit on the right for the towers.</li>
            </ul>
          </li>
          <li>Buy bread in Zugdidi.</li>
        </ol>
        <h3>The days</h3>
        <table>
          <thead>
            <tr><th>Day</th><th>From</th><th>To</th><th align="right">Hours</th></tr>
          </thead>
          <tbody>
            <tr><td>Friday</td><td>Mestia</td><td>Zhabeshi</td><td align="right">6</td></tr>
            <tr><td>Saturday</td><td>Zhabeshi</td><td>Adishi</td><td align="right">7</td></tr>
            <tr><td>Sunday</td><td>Adishi</td><td>Iprali</td><td align="right">8</td></tr>
          </tbody>
        </table>
        <figure>
          <div role="img" aria-label="A tower under a mountain" className="relative h-40 overflow-hidden rounded-[14px] bg-[#cfe3ee] dark:bg-[#1b3444]">
            <span className="absolute -bottom-24 left-1/4 size-56 rotate-45 bg-[#6f93a8] dark:bg-[#3a5b70]" />
            <span className="absolute bottom-0 left-2/3 h-24 w-9 bg-[#8a6f55] dark:bg-[#5f4a37]" />
          </div>
          <figcaption>One of the forty towers of Mestia. Each belongs to a family.</figcaption>
        </figure>
        <blockquote>
          <p>A guest is from God, and stays for three days.</p>
        </blockquote>
        <h4>The track</h4>
        <p>
          It is a file called <code>svaneti.gpx</code>. Put it on your phone:
        </p>
        <pre><code>cp svaneti.gpx /Volumes/PHONE/tracks</code></pre>
        <hr />
        <p>
          Written by Nino in <a href="#author">the hut at Adishi</a>.
        </p>
        <section data-footnotes="" aria-label="Footnotes">
          <ol>
            <li id="note-1">
              <p>
                In 2024 it was open on the 28th of May. <a href="#ref-1" data-footnote-backref="" aria-label="Back to the text">↩</a>
              </p>
            </li>
          </ol>
        </section>
      </article>
    </GlassProse>
  )
}
```

Yazıdan geniş bir tablo yerinde kayar. Başlığı üstte kalan ya da satırları karta dönen bir tablo için Markdown dönüştürücünde `table`ı GlassTable'a, `pre`yi GlassCodeBlock'a bağla.

### Tek tek parçalar

```tsx
import { GlassBlockquote, GlassHeading, GlassLink, GlassMark, GlassText } from '@/components/liquid-glass/glass-typography'

// The parts by themselves. What a heading is (`level`) and how large it is (`size`) are two things: the
// second one here is an h3 of 17 px. The note is cut after two lines. The two pens and the two links are
// all there is of each kind.
export default function Demo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6 text-neutral-900 dark:text-white">
      <div className="flex flex-col gap-2">
        <GlassHeading level={2} size="xl">
          What the harbour keeps
        </GlassHeading>
        <GlassText size="lg" tone="quiet">
          Seven boats, four families and one very old dog.
        </GlassText>
      </div>
      <div className="flex flex-col gap-1">
        <GlassHeading level={3} size="sm">
          The Santa Rita
        </GlassHeading>
        <GlassText lines={2}>
          Built in 1961 by Amadou Diallo and his two brothers, who had never built a boat before and never built another. She has been painted blue eleven times, and once, for a wedding, white. Nobody remembers whose.
        </GlassText>
        <GlassText size="sm">
          She sails <GlassMark tone="green">on Saturdays</GlassMark>, but <GlassMark tone="orange">not in January</GlassMark>. Ask <GlassLink href="#amadou">Amadou</GlassLink>, or <GlassLink href="#office" tone="neutral">the office</GlassLink>.
        </GlassText>
      </div>
      <GlassBlockquote by="Amadou Diallo, 2024">A boat is a hole in the water that you pour paint into.</GlassBlockquote>
    </div>
  )
}
```

Başlığın `level`ı sayfadaki yerini, `size`ı büyüklüğünü söyler. `lines` metni o kadar satırdan sonra keser, `truncate` tek satırda. Vurgu, satırdan satıra tek bir çizgiyle geçer.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `GlassProse size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 14, 16 ya da 18 px yazı ve onunla birlikte her şey. |
| `GlassProse asChild` | `boolean` | `false` | Yazıyı çevresindeki bir `<div>` yerine kendi elemanında, bir `<article>` içinde düzenler. |
| `GlassHeading level` | `1 – 6` | `2` | Ne olduğu: `h1`'den `h6`'ya. |
| `GlassHeading size` | `'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl'` | — | 17, 20, 24, 32 ya da 44 px. Varsayılan: düzeyine göre `xl`, `lg`, `md`, dördüncüden sonra `sm`. |
| `GlassText size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 13, 15 ya da 17 px. |
| `GlassText tone` | `'neutral' \| 'quiet' \| 'blue' \| 'green' \| 'orange' \| 'red'` | `'neutral'` | Çevresindeki yazının rengi, ondan bir adım geride ya da kitin bir rengi. |
| `GlassText truncate` | `boolean` | `false` | Sonunda kesilen tek satır. |
| `GlassText lines` | `number` | — | En fazla bu kadar satır. |
| `GlassText asChild` | `boolean` | `false` | Bir `<p>` yerine kendi elemanında. |
| `GlassBlockquote by` | `ReactNode` | — | Kimin söylediği ya da nerede geçtiği: altında sakin bir satır. |
| `GlassBlockquote cite` | `string` | — | Alındığı adres, makineler için. |
| `GlassMark tone` | `'yellow' \| 'neutral' \| 'blue' \| 'green' \| 'orange' \| 'red'` | `'yellow'` | Kalemin rengi. |
| `GlassLink tone` | `'blue' \| 'neutral'` | `'blue'` | `neutral`, çevresindeki yazının rengidir. |
| `GlassLink asChild` | `boolean` | `false` | Bir `<a>` yerine router'ın bağlantısında. |
| `className` | `string` | — | Her birinin üzerinde. |
| `…` | `native props` | — | Diğer her prop elemanın kendisine gider. |

## Erişilebilirlik

- Elemanlar söyledikleri şeydir: başlıklar, kaynağıyla bir `<figure>` içinde `<blockquote>`, bir `<mark>`. Boyutları ne olursa olsun başlık düzeylerini sırada tut.
- Metindeki bir bağlantının dururken de çizgisi vardır: renk hiçbir zaman tek işaret değildir. Tam çizgi imleçle olduğu gibi klavye odağıyla da gelir.
- Bir metnin vurgulandığını söyleyen ekran okuyucu azdır. Gözden kaçmaması gereken, sözcüklerde olmalıdır.
- Hareketi azalt açıksa vurgu ve çizgi doğrudan oradadır. WebGL2 gerekmez; betik yoksa vurgular baştan çizilidir.

Source: https://liquidglasskit.vercel.app/tr/docs/typography
