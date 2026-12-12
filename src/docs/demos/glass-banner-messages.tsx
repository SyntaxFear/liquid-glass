import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'

const messages = [
  { text: 'Free changes until May', action: <GlassBannerAction>How it works</GlassBannerAction> },
  { text: 'Bicycles travel on every train', action: <GlassBannerAction>Book a place</GlassBannerAction> },
  { text: 'The office in Kutaisi is closed on Sunday' },
]

// Three messages that take turns every six seconds. Rest the pointer on them and they wait; the
// button at the start stops them for good. With Tab every button can be reached, and the message it
// belongs to comes forward.
export default function Demo() {
  return (
    // kit-ok: a page
    <div className="flex h-72 w-full max-w-xl flex-col overflow-hidden rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]">
      <GlassBanner messages={messages} dismissible />
      <div aria-hidden className="grid flex-1 grid-cols-3 gap-3 p-5">
        {['#0a84ff', '#ff9f0a', '#30d158'].map((colour) => (
          <span key={colour} className="rounded-2xl" style={{ background: colour }} />
        ))}
      </div>
    </div>
  )
}
