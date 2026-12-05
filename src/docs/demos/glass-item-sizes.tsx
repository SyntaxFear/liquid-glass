import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassFileThumb } from '@/components/liquid-glass/glass-file'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { Progress } from '@/components/liquid-glass/controls/Progress'

// The three sizes, from the top: `sm`, `md`, `lg`. The rows are read here, not pressed: a file that is
// shared has a button to copy its link, one on its way a bar under its words, and one that nobody may
// open is `disabled`.
export default function Demo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <GlassItemGroup size="sm" aria-label="Codes">
        <GlassItem title="Gate" meta="B14" />
        <GlassItem title="Booking" meta="NX-4821" actions={<GlassCopyButton variant="soft" size="sm" iconOnly value="NX-4821" label="Copy the booking" />} />
      </GlassItemGroup>
      <GlassItemGroup aria-label="Files">
        <GlassItem media={<GlassFileThumb file={{ name: 'Tickets.pdf' }} />} title="Tickets.pdf" description="2 pages, 340 KB" actions={<GlassCopyButton variant="soft" size="md" value="https://tide.app/f/7QK2" label="Copy link" />} />
        <GlassItem media={<GlassFileThumb file={{ name: 'Harbour at night.mov' }} />} title="Harbour at night.mov" meta="64%">
          <Progress size="sm" value={64} label="" ariaLabel="Harbour at night.mov" showValue={false} />
        </GlassItem>
        <GlassItem disabled media={<GlassFileThumb file={{ name: 'Passport.jpg' }} />} title="Passport.jpg" description="Only Lucía can open it" meta="1.2 MB" />
      </GlassItemGroup>
      <GlassItemGroup size="lg" aria-label="Next">
        <GlassItem href="#ferry" title="Ferry to Cacilhas" description="Every twenty minutes, from pier two" meta="14:20" />
      </GlassItemGroup>
    </div>
  )
}
