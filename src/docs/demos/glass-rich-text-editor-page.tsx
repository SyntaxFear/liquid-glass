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
      <div className={`h-[28rem] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-[20px] border border-black/10 bg-white px-5 pt-3 pb-10 sm:px-12 dark:border-white/12 dark:bg-[#1c1d20] ${NO_BARS}`}>
        <GlassRichTextEditor variant="plain" size="lg" aria-label="Report" defaultValue={report} placeholder="Start with what you found out" />
      </div>
      <GlassScrollBar />
    </>
  )
}
