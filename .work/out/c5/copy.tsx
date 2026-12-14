import { useState } from 'react'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassMessage, GlassMessageAction } from '@/components/liquid-glass/glass-message'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
const pic = (w = 800, h = 600, c = '#c8402f') => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><path fill="#cfe3ee" d="M0 0h${w}v${h}H0z"/><path fill="${c}" d="M${w / 8} ${h / 2}h${w / 2}v${h / 3}H${w / 8}z"/></svg>`)
const C = (p: any) => <GlassCopyButton variant="text" value="NX-4821" {...p} />
const act = <GlassMessageAction label="Copy" asChild><GlassCopyButton value="x" variant="soft" size="sm" iconOnly /></GlassMessageAction>
const P = ({ i, w = 'w-40', c }: any) => <GlassAttachment file={{ name: `IMG_${i}.jpg` }} src={pic(800, 600, c)} alt={'Harbour ' + i} className={`h-28 ${w}`} />
const all: any = {
  copy: () => { const [n, set] = useState(0); return <div className="w-full max-w-md text-[15px] leading-6"><p id="p">Your booking is <C />. Show it, or call <C value="+306900000000">690 000 0000</C>.</p>
    <p id="l"><a href="#gone">The booking <C /> on the site</a> <a href="#gone2">off <C disabled /></a></p>
    <label id="lab"><input id="chk" type="checkbox" /> Code <C /></label>
    <div id="row" onClick={() => set(n + 1)}>{n} <C onClick={() => ((window as any).own = 1)} /></div></div> },
  photos: () => { const [n, set] = useState(3); return <div className="w-full max-w-md"><button id="more" onClick={() => set(n + 1)}>more</button>
    <GlassMessage name="Ana" time="8:02" actions={act} attachments={<GlassAttachmentGroup><P i={2} w="w-20" c="#2f6f8f" /><P i={3} />{Array.from({ length: n - 2 }, (_, i) => <P key={i} i={4 + i} />)}</GlassAttachmentGroup>} />
    <GlassMessage from="me" time="8:05" status="read" actions={act} attachments={<GlassAttachmentGroup>{[5, 6, 7].map((i) => <P key={i} i={i} />)}</GlassAttachmentGroup>} />
    <GlassMessage from="me" time="8:06" actions={act} attachments={<GlassAttachmentGroup><P i={8} /></GlassAttachmentGroup>} />
    <GlassMessage name="Kofi" time="8:07" actions={act} attachments={<GlassAttachmentGroup layout="strip">{[1, 2, 3, 4].map((i) => <P key={i} i={i} />)}</GlassAttachmentGroup>} /></div> },
}
export default all
