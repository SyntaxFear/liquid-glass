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
