<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassFooter

> The end of a page: whose site it is, groups of links, and the small print. On a phone each group folds.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Compass01Icon, Mail01Icon, RssIcon } from '@hugeicons/core-free-icons'

import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

const groups = [
  { title: 'Trips', links: ['Svaneti', 'Lofoten', 'Oaxaca', 'Shikoku'] },
  { title: 'Travellers', links: ['Before you go', 'Changes', 'Insurance'] },
  { title: 'Company', links: ['About us', 'Our guides', 'Jobs'] },
]

// The end of a site: the groups of links lie side by side while there is room for them.
// On a phone, or in a narrow window, each group is a row, and a press on it unfolds its links.
export default function Demo() {
  return (
    <GlassFooter className="max-w-3xl">
      <GlassFooterBrand href="#wayfare" description="Slow travel with people who live there, since 2014.">
        <HugeiconsIcon icon={Compass01Icon} strokeWidth={2} />
        Wayfare
      </GlassFooterBrand>
      <GlassFooterLinks>
        {groups.map(({ title, links }) => (
          <GlassFooterGroup key={title} title={title}>
            {links.map((link) => (
              <GlassFooterLink key={link} href="#wayfare">
                {link}
              </GlassFooterLink>
            ))}
          </GlassFooterGroup>
        ))}
      </GlassFooterLinks>
      <GlassFooterEnd>
        © 2026 Wayfare
        <GlassFooterLink href="#wayfare">Terms</GlassFooterLink>
        <GlassFooterLink href="#wayfare">Privacy</GlassFooterLink>
        <GlassFooterActions>
          <GlassSoftButton variant="bare" iconOnly aria-label="Write to us">
            <HugeiconsIcon icon={Mail01Icon} strokeWidth={2} />
          </GlassSoftButton>
          <GlassSoftButton variant="bare" iconOnly aria-label="Journal feed">
            <HugeiconsIcon icon={RssIcon} strokeWidth={2} />
          </GlassSoftButton>
          <GlassNativeSelect variant="soft" size="sm" aria-label="Language" className="w-32" options={['English', 'ქართული', '日本語', 'Español'].map((value) => ({ value, label: value }))} />
        </GlassFooterActions>
      </GlassFooterEnd>
    </GlassFooter>
  )
}
```

**Use it for**

- The last thing on every page of a site: all the places one can go, and the legal links.
- A single line of small print under an app.

**Not for**

- The few links people need all the time: use Navbar.
- The sections of an app: use Sidebar or Tab Bar.
- Buttons that belong to a form or a dialog: they have a footer of their own.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/footer.json
```

The code on this page also uses Native Select and Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/native-select.json
```

> The groups fold with UI SDK's Collapsible, so Footer needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassFooter, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'

<main>…</main>
<GlassFooter>
  <GlassFooterBrand href="/" description="Slow travel, since 2014."><Logo /> Wayfare</GlassFooterBrand>
  <GlassFooterLinks>
    <GlassFooterGroup title="Company">
      <GlassFooterLink href="/about">About</GlassFooterLink>
      <GlassFooterLink asChild><Link to="/jobs">Jobs</Link></GlassFooterLink>
    </GlassFooterGroup>
  </GlassFooterLinks>
  <GlassFooterEnd>
    © 2026 Wayfare
    <GlassFooterLink href="/terms">Terms</GlassFooterLink>
  </GlassFooterEnd>
</GlassFooter>
```

Every part is yours to leave out: `GlassFooterEnd` alone is a footer of one line. Put the footer beside `<main>` and not in it, or a screen reader does not know it for the page's own. To keep it at the foot of the window on a short page, give the page `flex min-h-dvh flex-col` and the footer `mt-auto`.

The groups fold by the room the footer has, not by the window: where it is under 672 px between its edges each is a row. That is CSS alone, so a page from a server is right at once, and one whose script has not run shows every link.

## Examples

### Over a picture

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Compass01Icon } from '@hugeicons/core-free-icons'

import { GlassFooter, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'

// Over a picture that goes down to the end of the page the footer is one pane of glass.
// Its words are dark or light by what lies behind them.
export default function Demo() {
  return (
    <div className="relative isolate w-full max-w-3xl px-3 pt-20 pb-3">
      <span aria-hidden className="absolute top-0 left-[6%] -z-10 size-64 rounded-full bg-[#0a84ff]" />
      <span aria-hidden className="absolute right-[8%] bottom-0 -z-10 size-56 rounded-full bg-[#ff9f0a]" />
      <GlassFooter variant="glass">
        <GlassFooterBrand href="#harbour" description="A guest house by the water.">
          <HugeiconsIcon icon={Compass01Icon} strokeWidth={2} />
          Harbour House
        </GlassFooterBrand>
        <GlassFooterLinks>
          <GlassFooterGroup title="Stay" defaultOpen>
            <GlassFooterLink href="#harbour" current>
              Rooms
            </GlassFooterLink>
            <GlassFooterLink href="#harbour">Breakfast</GlassFooterLink>
          </GlassFooterGroup>
          <GlassFooterGroup title="Around here">
            <GlassFooterLink href="#harbour">The old port</GlassFooterLink>
            <GlassFooterLink href="#harbour">Ferries</GlassFooterLink>
          </GlassFooterGroup>
        </GlassFooterLinks>
        <GlassFooterEnd>
          © 2026 Harbour House
          <GlassFooterLink href="#harbour">Legal notice</GlassFooterLink>
        </GlassFooterEnd>
      </GlassFooter>
    </div>
  )
}
```

With `variant="glass"` all of it lies on one GlassPanel. `current` marks the page one is on, and `defaultOpen` unfolds a group on a phone from the start.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassFooter variant` | `'plain' \| 'glass'` | `'plain'` | `plain`: on the page, under a hairline. `glass`: on one GlassPanel, for over a picture. |
| `GlassFooter className` | `string` | — | On the whole of it: its room at the edges (16 px or more at the sides), its place, its corners. |
| `GlassFooterBrand href` | `string` | `'/'` | Where the site's name goes. |
| `GlassFooterBrand description` | `ReactNode` | — | A line or two under the name. |
| `GlassFooterBrand asChild` | `boolean` | `false` | Puts it on the single child element, a router's link. |
| `GlassFooterLinks aria-label` | `string` | `'Footer'` | What a screen reader calls all the links. |
| `GlassFooterGroup title` | `ReactNode` | — | What its links have in common, in a word. |
| `GlassFooterGroup open` | `boolean` | — | Whether it is unfolded where the groups fold, when that is yours to keep. |
| `GlassFooterGroup defaultOpen` | `boolean` | `false` | Whether it is unfolded there at first. |
| `GlassFooterGroup onOpenChange` | `(open: boolean) => void` | — | Runs when it is unfolded or folded there. |
| `GlassFooterLink current` | `boolean` | `false` | It is the page one is on. |
| `GlassFooterLink asChild` | `boolean` | `false` | Puts it on the single child element, a router's link. |
| `GlassFooterEnd children` | `ReactNode` | — | The last line: the small print, and links beside it. |
| `GlassFooterActions children` | `ReactNode` | — | What stands at the end of that line: a language, your other places. |

## Accessibility

- It is a `<footer>` with a `<nav>` in it, and every group is a list that is called by its title.
- Where a group folds, its row is a button: Enter and Space unfold it, and a screen reader says whether it is open. Folded links are no stop for Tab, and the browser's find opens the group that holds the word.
- Rows and links are 44 px tall where the groups fold.
- Under reduced motion a group is open at once and only fades in.

Source: https://liquidglasskit.vercel.app/docs/footer
