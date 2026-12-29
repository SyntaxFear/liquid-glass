import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassField, GlassFieldLabel, GlassFieldHint } from '@/components/liquid-glass/glass-field'
export const Bare = () => <main className="p-6"><div><GlassOtpInput aria-label="a" length={4} /></div><p id="below">Below</p></main>
export const Beside = () => <main className="p-6"><GlassOtpInput aria-label="a" length={4} /> <button id="below">Send</button></main>
export const Field = () => <main className="p-6"><GlassField name="x"><GlassFieldLabel>Code</GlassFieldLabel><GlassOtpInput length={4} /><GlassFieldHint>Hint</GlassFieldHint></GlassField><p id="below">Below</p></main>
