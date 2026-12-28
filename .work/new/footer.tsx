import { useEffect, useState, type ReactNode } from 'react'

import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks, type GlassFooterProps } from '@/components/liquid-glass/glass-footer'

type W = Window & { el?: unknown; heard?: string[]; use?: (o: GlassFooterProps) => void; set?: (n: number) => void; room?: (px?: number) => void; group?: (o: object) => void }
const w = () => window as W

const Groups = ({ of }: { of: Record<string, string[]> }) => (
  <GlassFooterLinks>
    {Object.entries(of).map(([title, links]) => (
      <GlassFooterGroup key={title} title={title}>
        {links.map((link) => (
          <GlassFooterLink key={link} href="#there">
            {link}
          </GlassFooterLink>
        ))}
      </GlassFooterGroup>
    ))}
  </GlassFooterLinks>
)

export const Basic = () => (
  <GlassFooter>
    <GlassFooterBrand href="#home" description="Slow travel, since 2014.">
      Wayfare
    </GlassFooterBrand>
    <Groups of={{ Trips: ['Svaneti', 'Lofoten'], Company: ['About', 'Jobs'] }} />
    <GlassFooterEnd>
      © {2026} Wayfare
      <GlassFooterLink href="#terms">Terms</GlassFooterLink>
      <GlassFooterActions>
        <button>English</button>
      </GlassFooterActions>
    </GlassFooterEnd>
  </GlassFooter>
)
export const Many = () => (
  <GlassFooter>
    <Groups of={Object.fromEntries(Array.from({ length: 14 }, (_, i) => [`Group ${i}`, Array.from({ length: 12 }, (_, n) => `Link ${n}`)]))} />
  </GlassFooter>
)
export const Empty = () => (
  <GlassFooter>
    <GlassFooterLinks />
    <GlassFooterEnd>© Wayfare</GlassFooterEnd>
  </GlassFooter>
)
const LONG = 'Donaudampfschifffahrtsgesellschaftskapitänskajütentürschlüsselloch'
export const Long = () => (
  <GlassFooter>
    <GlassFooterBrand href="#home" description={LONG}>
      {LONG} and more
    </GlassFooterBrand>
    <Groups of={{ [LONG]: [LONG, 'A very long name of a page that takes more than a line of the footer'], 'الشركة': ['من نحن', 'וظائف'] }} />
    <GlassFooterEnd>
      {LONG}
      <GlassFooterLink href="#terms">{LONG}</GlassFooterLink>
      <GlassFooterActions>
        <button>{LONG}</button>
      </GlassFooterActions>
    </GlassFooterEnd>
  </GlassFooter>
)
export const Alone = () => (
  <GlassFooter id="alone">
    <GlassFooterEnd>
      © 2026
      <GlassFooterLink href="#terms">Terms</GlassFooterLink>
    </GlassFooterEnd>
  </GlassFooter>
)
export const Glass = () => (
  <GlassFooter variant="glass" id="glass" aria-label="Site">
    <Groups of={{ Trips: ['Svaneti'] }} />
    <GlassFooterEnd>
      © 2026
      <GlassFooterLink href="#terms">Terms</GlassFooterLink>
    </GlassFooterEnd>
  </GlassFooter>
)
const Mine = ({ children, ...rest }: { children?: ReactNode; href?: string }) => (
  <a data-router="" {...rest}>
    {children}
  </a>
)
/** `use` gives the footer other props, `room` its place another width, `set` how many groups there are, `group` the first group's props. */
export function Driven() {
  const [more, use] = useState<GlassFooterProps>({})
  const [n, set] = useState(2)
  const [width, room] = useState<number>()
  const [first, group] = useState<object>({})
  useEffect(() => void Object.assign(w(), { use, set, room, group, heard: [] }), [])
  const hear = (what: string) => () => void w().heard?.push(what)
  return (
    <div style={{ width }}>
      <GlassFooter ref={(el) => void (w().el = el)} id="mine" data-mine="" style={{ marginTop: 7 }} {...more}>
        <GlassFooterBrand asChild onClick={hear('brand')}>
          <Mine href="#router">Mine</Mine>
        </GlassFooterBrand>
        <GlassFooterLinks aria-label="More of it">
          {Array.from({ length: n }, (_, i) => (
            <GlassFooterGroup key={i} title={`Group ${i}`} data-group={i} onOpenChange={(open) => hear(`${i} ${open}`)()} {...(i ? { defaultOpen: true } : first)}>
              <GlassFooterLink asChild current={i === 1}>
                <a href="#own" className="own" onClick={hear('link')}>
                  Link {i}
                </a>
              </GlassFooterLink>
              <GlassFooterLink href="#second">Marmalade {i}</GlassFooterLink>
            </GlassFooterGroup>
          ))}
        </GlassFooterLinks>
        <GlassFooterEnd>End</GlassFooterEnd>
      </GlassFooter>
    </div>
  )
}
/** Less room at the sides than the docs ask for. */
export const Tight = () => (
  <GlassFooter className="px-2">
    <Groups of={{ Trips: ['Svaneti', 'Lofoten'] }} />
  </GlassFooter>
)
