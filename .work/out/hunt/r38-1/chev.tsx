import { useState } from 'react'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
const steps = ['a', 'b', 'c', 'd'].map((value) => ({ value, label: 'Step ' + value, description: 'About it', action: <GlassSoftButton>Go</GlassSoftButton> }))
export function One() { const [open, set] = useState(true); (window as any).fold = set; return <main className="p-6"><GlassOnboardingChecklist title="Begin" variant="glass" value={['a']} steps={steps} open={open} onOpenChange={set} readOnly /></main> }
