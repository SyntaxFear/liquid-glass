import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
const on = 'fixed inset-x-4 bottom-4 md:static'
const Page = ({ children }: any) => <div className="bg-sky-300 p-6 pt-32"><h1 className="text-2xl">Rooms</h1><div className="w-[440px] max-w-full">{children}</div></div>
export const Card = () => <Page><GlassCard className={on + ' p-4'}>Two nights, 240 euros</GlassCard></Page>
export const Input = () => <Page><GlassInput aria-label="Find" placeholder="Find" className={on} /></Page>
export const Area = () => <Page><GlassTextarea aria-label="Say" placeholder="Write to Ana" className={on} /></Page>
export const Button = () => <Page><GlassButton className="fixed right-4 bottom-4 md:static">Book</GlassButton></Page>
