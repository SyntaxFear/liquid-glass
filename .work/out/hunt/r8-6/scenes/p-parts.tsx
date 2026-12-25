import { GlassProse } from '@/components/liquid-glass/glass-typography'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassCitation, GlassCitations, GlassTraceSources } from '@/components/liquid-glass/glass-trace'
import { GlassAspectRatio, GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassField, GlassFieldLabel, GlassFieldHint } from '@/components/liquid-glass/glass-field'
import { GlassInput, GlassInputError } from '@/components/liquid-glass/glass-input'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Progress } from '@/components/liquid-glass/controls/Progress'
const n = () => {}
const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90" width="640" height="360"><path fill="#f6b38b" d="M0 0h160v90H0z"/><circle cx="112" cy="33" r="11" fill="#fff1c9"/><path fill="#4a5a8a" d="M0 60h160v30H0z"/></svg>')}`
const src = [{ id: 'a', title: 'Road report', url: 'https://a.example/x' }, { id: 'b', title: 'Weather', url: 'https://b.example/y' }] as any
export default function S() { return <div className="grid grid-cols-3 items-start gap-10 p-8 text-neutral-900 dark:text-white">
  <GlassProse>
    <h2>Words with parts</h2>
    <p>Press <GlassKbd keys="mod+k" /> and <GlassKbd>Esc</GlassKbd>, ask <GlassAvatar name="Ana Beridze" size="xs" /> Ana, a <GlassBadge>New</GlassBadge> and a <GlassChip tone="green">Free</GlassChip> one, <GlassStatusDot tone="green">Open</GlassStatusDot>, <GlassSpinner size="sm" />.</p>
    <ul><li>Hold <GlassKbd keys="shift" /> to keep it</li><li><GlassAvatar name="Ana Beridze" size="sm" /> Ana drives</li><li><Checkbox label="Boots" checked onChange={n} /></li><li><Switch label="Wake me" checked onChange={n} /></li><li><GlassSoftButton size="sm">Call</GlassSoftButton></li></ul>
    <GlassCitations sources={src}><p>The road is open <GlassCitation n={1} />, and dry <GlassCitation n={2} />.</p><GlassTraceSources /></GlassCitations>
    <table><thead><tr><th>Seat</th><th>Taken</th><th>Who</th></tr></thead><tbody><tr><td>4A</td><td><Checkbox label="" checked onChange={n} /></td><td><GlassAvatar name="Ana Beridze" size="sm" /></td></tr><tr><td>4B</td><td><Switch label="" checked onChange={n} /></td><td><GlassKbd keys="b" /></td></tr></tbody></table>
    <GlassSeparator>After</GlassSeparator>
    <blockquote><p>Ask <GlassAvatar name="Kofi" size="xs" /> Kofi.</p></blockquote>
    <GlassRating aria-label="r" defaultValue={3} />
  </GlassProse>
  <GlassProse>
    <p>Pictures: a plain one, a GlassImage, one in a figure, a frame.</p>
    <img src={pic} alt="" />
    <GlassImage src={pic} alt="A boat" />
    <figure><GlassImage src={pic} alt="A boat" /><figcaption>In a figure</figcaption></figure>
    <GlassAspectRatio ratio={16 / 9}><GlassImage src={pic} alt="A boat" /></GlassAspectRatio>
    <GlassAttachmentGroup aria-label="Files"><GlassAttachment file={{ name: 'Tickets.pdf', size: 48213 }} /><GlassAttachment file={{ name: 'Map.pdf', size: 48213 }} /></GlassAttachmentGroup>
    <p>Text goes on.</p>
  </GlassProse>
  <GlassProse>
    <h3>Blocks</h3>
    <GlassField name="q" invalid><GlassFieldLabel>Phone</GlassFieldLabel><GlassInput defaultValue="12" className="w-full" /><GlassFieldHint>Ten digits</GlassFieldHint><GlassInputError hideAfter={0}>This is too short</GlassInputError></GlassField>
    <p>Then:</p>
    <Progress label="Booked" value={40} />
    <GlassStatGroup><GlassStat label="Nights" value={4} /><GlassStat label="Guests" value={3} /></GlassStatGroup>
    <GlassTable><GlassTableHeader><GlassTableRow><GlassTableHead>Order</GlassTableHead><GlassTableHead numeric>Total</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody><GlassTableRow><GlassTableCell>4118</GlassTableCell><GlassTableCell numeric>$84.00</GlassTableCell></GlassTableRow></GlassTableBody></GlassTable>
    <GlassAlert title="Your passport ends in April">Renew it.</GlassAlert>
    <GlassCard className="p-5"><h3>A card</h3><p>Not prose.</p><GlassProse size="sm"><h3>Prose in it</h3><ul><li>One <GlassKbd keys="k" /></li></ul></GlassProse></GlassCard>
    <GlassCodeBlock code="pnpm add react" language="bash" />
    <p><GlassCopyButton value="NX-4821">NX-4821</GlassCopyButton> <GlassButton>Go</GlassButton></p>
    <GlassAvatarGroup><GlassAvatar name="Ana" /><GlassAvatar name="Kofi" /></GlassAvatarGroup>
  </GlassProse>
</div> }
