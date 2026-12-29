// Does the button on the top card melt with those on the cards nobody sees?
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
const Pile = ({ all }: { all: boolean }) => <div className="p-10"><GlassCardStack aria-label="Tips" className="h-56 w-full max-w-72">{['One', 'Two', 'Three', 'Four'].map((t, i) => <div key={t}><h3 className="font-semibold">Tip</h3><p>Words on the card, enough for two lines of them here.</p>{all || !i ? <GlassButton size="sm">Try it</GlassButton> : null}</div>)}</GlassCardStack></div>
export const All = () => <Pile all />
export const TopOnly = () => <Pile all={false} />
/** Neighbours that are to melt, in the page and in a part that is inert as a whole. */
export const Near = () => <div className="flex flex-col gap-10 p-10"><div className="flex gap-0.5"><GlassButton>One</GlassButton><GlassButton>Two</GlassButton></div><div inert className="flex gap-0.5"><GlassButton>One</GlassButton><GlassButton>Two</GlassButton></div></div>
