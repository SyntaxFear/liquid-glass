import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
// the field of a chat: at the foot of a phone, in its place on a wide window
export const Chat = () => <div className="p-6"><div className="w-[480px] max-w-full"><p>Ana: at six</p><GlassTextarea aria-label="Message" placeholder="Write to Ana" className="fixed inset-x-4 bottom-4 md:static" /></div></div>
export const Find = () => <div className="p-6"><div className="w-[480px] max-w-full"><GlassInput aria-label="Find" className="fixed inset-x-4 bottom-4 md:static" /></div></div>
