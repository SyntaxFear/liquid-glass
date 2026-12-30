import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
const src = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><path fill="#2f6f8f" d="M0 0h600v400H0z"/><circle cx="510" cy="200" r="12" fill="#ffd000"/></svg>')}`
const One = ({ c }: { c: string }) => <div data-c={c} className={c}><GlassMagnifier label="A" className="aspect-[3/2] w-96"><img src={src} alt="" /></GlassMagnifier></div>
export const All = () => <div className="flex flex-col gap-6 p-10">{['w-fit', 'w-fit hover:scale-105', 'w-fit scale-90', 'w-fit scale-75'].map((c) => <One key={c} c={c} />)}</div>
