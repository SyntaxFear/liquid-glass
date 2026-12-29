import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
const pic = (w: number, h: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><path fill="#2b7a99" d="M0 0h${w}v${h}H0z"/><circle cx="${w / 2}" cy="${h / 2}" r="${w / 4}" fill="#f0b429"/></svg>`)}`
const all = [[600, 400], [600, 900], [600, 600], [600, 300], [600, 800], [600, 450]]
export const Masonry = () => <GlassMasonryGrid>{all.map(([w, h], i) => <GlassImage key={i} src={pic(w, h + i)} alt="" className="rounded-[20px]" />)}</GlassMasonryGrid>
export const Imgs = () => <GlassMasonryGrid>{all.map(([w, h], i) => <img key={i} src={pic(w, h + i)} alt="" className="w-full rounded-[20px]" />)}</GlassMasonryGrid>
export const Bento = () => <GlassBentoGrid columns={3}><GlassBentoTile across={2} title="House" media={<GlassImage src={pic(600, 600)} alt="" />} /><GlassBentoTile title="Tonight">x</GlassBentoTile><GlassBentoTile title="Plain" media={<img src={pic(600, 601)} alt="" />} /><GlassBentoTile title="Broken" media={<GlassImage src="data:image/png;base64,xx" alt="A house" />} /></GlassBentoGrid>
