import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassCommentThread } from '@/components/liquid-glass/glass-comment-thread'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassPdfViewer } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassChart } from '@/components/liquid-glass/glass-chart'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
const never = () => new Promise<any>(() => {})
const Page = ({ c }: { c: string }) => <div data-page="" className="-m-4">
  <div data-plain="" className={c}>Plain</div>
  <GlassTreemap className={c} height={80} aria-label="t" data={[{ label: 'A', value: 4 }, { label: 'B', value: 2 }]} />
  <GlassCommentThread className={c} comments={[{ id: 'a', author: 'Ana', body: 'By the lake' }]} />
  <GlassReceipt variant="bare" className={c} title="North" items={[{ id: 'a', title: 'Mug', price: 24 }]} />
  <GlassSignInButtons className={c}><GlassSignInButton value="a">Email</GlassSignInButton></GlassSignInButtons>
  <GlassPdfViewer className={`h-40 ${c}`} src="x" load={never} />
  <GlassPoll className={c} question="Where?" options={[{ value: 'a', label: 'Lake', votes: 2 }]} />
  <GlassStorageMeter className={`max-w-none ${c}`} label="Disk" max={9} data={[{ label: 'Photos', value: 4 }]} />
  <GlassLyrics className={c} lines={[{ time: 0, text: 'One' }]} value={0} />
  <GlassChart className={c} aria-label="c" data={[{ x: "a", y: 1 }, { x: "b", y: 2 }]} x="x" series={[{ key: "y", label: "Y" }]} />
  <GlassTransferList className={c} aria-label="r" options={[{ value: 'a', label: 'a' }]} />
</div>
/** Beside a side bar of 16rem that stands there from `md` on. */
export const Beside = () => <Page c="md:ml-64" />
export const Wide = () => <Page c="md:mx-8" />
export const Phone = () => <Page c="max-md:mx-4" />
/** (Right already, and stays so.) */
export const Plain = () => <Page c="mx-4 md:mx-0" />
/** Pinned to the foot of a phone, in its place on a desktop. */
export const Foot = () => <main><p>A page</p><GlassFlipClock timeZone="UTC" className="fixed inset-x-4 bottom-4 md:static" /></main>
export const Corner = () => <GlassFlipClock timeZone="UTC" className="fixed inset-x-4 bottom-4 md:inset-x-auto md:right-4" />
