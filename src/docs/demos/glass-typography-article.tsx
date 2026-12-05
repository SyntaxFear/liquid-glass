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
