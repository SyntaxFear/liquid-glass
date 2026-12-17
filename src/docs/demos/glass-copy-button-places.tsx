import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const steps = 'ssh deck@harbour.local\ncd ~/tides && git pull\npnpm start --port 4100'

/** Stands in for a request that is turned down. */
const invite = () => new Promise<string>((_, refuse) => setTimeout(() => refuse(new Error('403')), 900))

// Top: `soft` in the head of a panel. Middle: `text`, where the code itself is what you press.
// Bottom: a value that is fetched when you press, and refused, so the button says that it has not
// copied anything.
export default function Demo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6 text-neutral-900 dark:text-white">
      <GlassPanel>
        <div className="flex items-center justify-between py-2 ps-4 pe-2">
          <span className="text-[13px] font-medium opacity-70">start.sh</span>
          <GlassCopyButton variant="soft" size="sm" value={steps} />
        </div>
        <pre dir="ltr" className={`overflow-x-auto px-4 pb-4 font-mono text-[13px] leading-6 ${NO_BARS}`}>{steps}</pre>
        <GlassScrollBar axis="x" />
      </GlassPanel>
      <p className="text-[15px] leading-6 text-pretty">
        Your booking is <GlassCopyButton variant="text" value="NX-4821" className="font-mono" />. Show it to Eleni at the blue door, or give her your phone number, <GlassCopyButton variant="text" value="+306900000000">690 000 0000</GlassCopyButton>.
      </p>
      <div className="flex items-center justify-between gap-4">
        <span className="text-[15px]">Invite for a guest</span>
        <GlassCopyButton value={invite} label="Copy invite" errorLabel="Not allowed" />
      </div>
    </div>
  )
}
