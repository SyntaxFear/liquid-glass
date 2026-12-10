import { useState } from 'react'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassMessage, GlassMessageAction } from '@/components/liquid-glass/glass-message'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassVideoPlayer } from '@/components/liquid-glass/glass-video-player'
import { GlassQuestionnaire } from '@/components/liquid-glass/glass-questionnaire'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
const pic = (w = 800, h = 600, c = '#c8402f') => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><path fill="#cfe3ee" d="M0 0h${w}v${h}H0z"/><path fill="${c}" d="M${w / 8} ${h / 2}h${w / 2}v${h / 3}H${w / 8}z"/></svg>`)
const C = (p: any) => <GlassCopyButton variant="text" value="NX-4821" {...p} />
const W: any = typeof window === 'undefined' ? {} : window
const qs: any = [{ id: 'a', title: 'Who comes along?', options: [{ value: '1', label: 'Just me' }, { value: '2', label: 'Two of us', description: 'Rooms next to each other' }], other: true, optional: true }, { id: 'b', type: 'scale', title: 'How full?' }]
const act = <><GlassMessageAction label="Copy" asChild><GlassCopyButton value="x" variant="soft" size="sm" iconOnly /></GlassMessageAction></>
const all: any = {
  copy: () => <div className="w-full max-w-md text-[15px] leading-6"><p id="p">Your booking is <C />. Show it, or call <C value="+306900000000">690 000 0000</C>.</p>
    <p id="l"><a href="#gone">The booking <C /> on the site</a></p>
    <form onSubmit={(e) => { e.preventDefault(); W.sent = 1 }}><input defaultValue="a" /><label id="lab"><input id="chk" type="checkbox" /> Code <C /></label></form>
    <p id="off">Off: <C disabled />.</p>
    <GlassTooltip><GlassTooltipTrigger asChild><C /></GlassTooltipTrigger><GlassTooltipContent>Tip</GlassTooltipContent></GlassTooltip></div>,
  table: () => <GlassTable><GlassTableHeader><GlassTableRow><GlassTableHead>Name</GlassTableHead><GlassTableHead>Key</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{[1, 2, 3].map((i) => <GlassTableRow key={i}><GlassTableCell>Row {i}</GlassTableCell><GlassTableCell><C value={'sk_live_51H8xk2ABcdEFghIJklMNop' + i} /></GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable>,
  photos: () => { const [r, setR] = useState<any[]>([]); return <div className="w-full max-w-md">
    <GlassMessage name="Ana" time="8:01" actions={act} onReact={(e) => setR([{ emoji: e, mine: true }])} reactions={r} attachments={<GlassAttachmentGroup><GlassAttachment file={{ name: 'IMG_1.jpg' }} src={pic()} alt="Harbour" className="h-28 w-40" /></GlassAttachmentGroup>} />
    <GlassMessage name="Ana" time="8:02" actions={act} attachments={<GlassAttachmentGroup><GlassAttachment file={{ name: 'IMG_2.jpg' }} src={pic(600, 900, '#2f6f8f')} alt="Tower" className="h-28 w-20" /><GlassAttachment file={{ name: 'IMG_3.jpg' }} src={pic()} alt="Harbour 3" className="h-28 w-40" /><GlassAttachment file={{ name: 'IMG_4.jpg' }} src={pic()} alt="Harbour 4" className="h-28 w-40" /></GlassAttachmentGroup>} />
    <GlassMessage from="me" time="8:05" status="read" actions={act} onReact={() => {}} attachments={<GlassAttachmentGroup><GlassAttachment file={{ name: 'IMG_5.jpg' }} src={pic()} alt="Harbour 5" className="h-28 w-40" /></GlassAttachmentGroup>} />
    <GlassMessage from="me" time="8:06" status="failed" onRetry={() => {}} actions={act} attachments={<GlassAttachmentGroup><GlassAttachment file={{ name: 'walk.gpx', size: 3000 }} status="uploading" progress={0.4} /></GlassAttachmentGroup>} />
    <GlassMessage variant="plain" name="Guide" actions={act} attachments={<GlassAttachmentGroup><GlassAttachment file={{ name: 'IMG_6.jpg' }} src={pic()} alt="Harbour 6" className="h-28 w-40" /></GlassAttachmentGroup>} />
  </div> },
  video: () => <div className="grid w-full gap-4"><GlassVideoPlayer id="v1" muted src="./m.webm" poster={pic(400, 900)} label="Tall poster" /><GlassVideoPlayer id="v2" muted src="./m.webm" poster="./nope.jpg" label="Poster missing" /><GlassVideoPlayer id="v3" muted autoPlay src="./m.webm" poster={pic()} label="Autoplay" /></div>,
  quest: () => { const [off, setOff] = useState(true); return <div className="grid w-full justify-items-center gap-4"><GlassQuestionnaire disabled={off} aria-label="Q" questions={qs} onComplete={() => {}} /><button onClick={() => setOff(!off)}>toggle</button><fieldset disabled><GlassQuestionnaire aria-label="Q2" questions={qs} defaultAnswers={{ a: '2' } as any} onComplete={() => {}} /></fieldset></div> },
}
export default all
