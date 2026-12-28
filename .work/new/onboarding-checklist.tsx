import { useEffect, useState } from 'react'

import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassOnboardingChecklist, type GlassOnboardingChecklistProps, type GlassOnboardingStep } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

type P = Partial<GlassOnboardingChecklistProps>
type W = Window & { el?: unknown; refs?: number; log?: string[][]; opened?: boolean[]; gone?: number; set?: (o: P) => void; answer?: string }
const w = () => window as W

const steps = ['One', 'Two', 'Three', 'Four'].map(
  (label): GlassOnboardingStep => ({ value: label.toLowerCase(), label, description: `About ${label}`, action: <GlassSoftButton data-go={label}>Do {label}</GlassSoftButton> }),
)
export const Basic = () => <GlassOnboardingChecklist title="Get started" steps={steps} defaultValue={['one']} onDismiss={() => {}} />
export const Empty = () => <GlassOnboardingChecklist title="Get started" steps={[]} />
export const Many = () => <GlassOnboardingChecklist title="Get started" steps={Array.from({ length: 40 }, (_, i) => ({ value: `${i}`, label: `Step ${i}`, description: i % 2 ? 'More' : undefined }))} defaultValue={['0', '1', '2']} />
export const Long = () => (
  <GlassOnboardingChecklist
    title="Donaudampfschifffahrtsgesellschaftskapitänsanwärter"
    onDismiss={() => {}}
    steps={[
      { value: 'a', label: 'Donaudampfschifffahrtsgesellschaftskapitänsanwärterprüfung bestehen', description: 'One line and then another one. '.repeat(8), action: <GlassSoftButton>Go to a place with a long name</GlassSoftButton> },
      { value: 'b', label: 'Say in a few more words than it takes what there is to do here' },
    ]}
  />
)
/** It keeps what is done itself. `set` gives other props. */
export function Own() {
  const [more, put] = useState<P>({})
  useEffect(() => void (w().set = (o) => put((was) => ({ ...was, ...o }))), [])
  return (
    <>
      <GlassOnboardingChecklist
        ref={(el) => void (el && ((w().el = el), (w().refs = (w().refs ?? 0) + 1)))}
        id="mine"
        title="Get started"
        doneTitle="All set"
        steps={steps}
        onValueChange={(value) => void (w().log = [...(w().log ?? []), value])}
        onOpenChange={(open) => void (w().opened = [...(w().opened ?? []), open])}
        {...more}
      />
      <button>After</button>
    </>
  )
}
/** The parent keeps it: `answer` is how many ms late, or `no`. The button in a step does it. */
export function Parent() {
  const [done, setDone] = useState<string[]>(['one'])
  useEffect(() => void (w().set = (o) => setDone(o.value as string[])), [])
  const take = (value: string[]) => {
    const how = w().answer ?? '0'
    if (how === 'no') return
    if (how === '0') setDone(value)
    else setTimeout(() => setDone(value), +how)
  }
  return (
    <GlassOnboardingChecklist
      id="mine"
      title="Get started"
      value={done}
      onValueChange={take}
      steps={steps.map((step) => ({ ...step, action: <GlassSoftButton data-go={step.label} onClick={() => setDone((was) => [...was, step.value])}>Do {step.label}</GlassSoftButton> }))}
    />
  )
}
export const Told = () => <GlassOnboardingChecklist id="mine" readOnly variant="glass" title="Get started" value={['one', 'two']} onDismiss={() => void (w().gone = (w().gone ?? 0) + 1)} steps={steps} />
/** A step that is done in a dialog, which closes with it. */
export function InDialog() {
  const [done, setDone] = useState<string[]>([])
  const [open, setOpen] = useState(false)
  return (
    <GlassOnboardingChecklist
      id="mine"
      title="Get started"
      value={done}
      onValueChange={setDone}
      steps={[
        {
          value: 'one',
          label: 'One',
          action: (
            <GlassDialog open={open} onOpenChange={setOpen}>
              <GlassDialogTrigger>Invite</GlassDialogTrigger>
              <GlassDialogContent>
                <GlassDialogTitle>Invite</GlassDialogTitle>
                <button
                  onClick={() => {
                    setDone(['one'])
                    setOpen(false)
                  }}
                >
                  Send
                </button>
              </GlassDialogContent>
            </GlassDialog>
          ),
        },
        ...steps.slice(1),
      ]}
    />
  )
}
/** The open step is taken away (`less`), and the one that opens in its place is done by its button. */
export function Fewer() {
  const [done, setDone] = useState<string[]>([])
  const [from, setFrom] = useState(0)
  useEffect(() => void ((window as Window & { less?: () => void }).less = () => setFrom(1)), [])
  return (
    <GlassOnboardingChecklist
      id="mine"
      title="Get started"
      value={done}
      onValueChange={setDone}
      steps={steps.slice(from).map((step) => ({ ...step, action: <GlassSoftButton onClick={() => setDone((was) => [...was, step.value])}>Do {step.label}</GlassSoftButton> }))}
    />
  )
}
