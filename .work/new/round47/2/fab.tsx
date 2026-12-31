import { useState } from 'react'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
const Page = ({ first = false }) => {
  const [said, say] = useState('')
  const up = <GlassBackToTop className="bottom-24" />
  return <main><p className="fixed top-2 z-50" id="said">{said}</p>{Array.from({ length: 90 }, (_, i) => <p key={i}>Line {i} of a long list of trips</p>)}
    {first && up}<GlassFloatingActionButton label="Add" actions={['Photo', 'Note', 'Place'].map((label) => ({ label, icon: <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="9" /></svg>, onSelect: () => say(label) }))} />{!first && up}</main>
}
export const After = () => <Page />
export const Before = () => <Page first />
