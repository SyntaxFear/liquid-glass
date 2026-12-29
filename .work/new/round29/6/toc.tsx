import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'
const items = ['one', 'two', 'three', 'four', 'five'].map((id) => ({ id, label: id }))
export const Toc = () => <main><GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>Terms</GlassSheetTitle><GlassSheetBody><GlassTableOfContents items={items as any} hash={false} />{items.map((i) => <section key={i.id}><h3 id={i.id}>{i.label} heading</h3><div style={{ height: 500 }}>Words</div></section>)}</GlassSheetBody></GlassSheetContent></GlassSheet></main>
export const Toc2 = () => <main className="h-[700px] overflow-y-auto"><GlassTableOfContents items={items as any} hash={false} />{items.map((i) => <section key={i.id}><h3 id={i.id}>{i.label} heading</h3><div style={{ height: 500 }}>Words</div></section>)}</main>
