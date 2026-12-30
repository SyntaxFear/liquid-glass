import { P } from './parts'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { Switch } from '@/components/liquid-glass/controls/Switch'
const T = ['We were open again by noon.', 'I changed the date twice and never had to call anyone. The second time was half past eleven at night, from a bus with one bar of signal.', 'It says what it will cost, and then it costs that.', 'Quiet, clean, and the coffee is better than at home. We came for two nights and stayed for six.', 'They remembered my son.']
export const Wall = () => <main className="p-5"><div className="columns-2 gap-4 space-y-4">{T.map((t, i) => <GlassTestimonial key={t} name={'Name ' + i} description="Somewhere" rating={5} lines={3} className="break-inside-avoid">{t}</GlassTestimonial>)}</div></main>
export const Plain = () => <main className="p-5"><div className="columns-2 gap-4 space-y-4">{T.map((t, i) => <GlassTestimonial key={t} name={'Name ' + i} description="Somewhere" rating={5}>{t}</GlassTestimonial>)}</div></main>
export const Glassy = () => <main className="p-5"><div className="columns-2 gap-4 space-y-4">{T.map((t, i) => <GlassTestimonial key={t} variant="glass" name={'Name ' + i} className="break-inside-avoid">{t}</GlassTestimonial>)}</div></main>
export const Mixed = () => <main className="p-5"><div className="columns-2 gap-4"><div className="break-inside-avoid pb-3">{P.poll()}</div><div className="break-inside-avoid">{P.world()}</div><div className="break-inside-avoid">{P.weather()}</div><div className="break-inside-avoid"><GlassButton>Save</GlassButton></div></div><div className="columns-2 gap-4 pt-10"><div className="break-inside-avoid"><Switch label="One" checked onChange={() => {}} /></div><div className="break-inside-avoid"><Switch label="Two" checked onChange={() => {}} /></div></div></main>
