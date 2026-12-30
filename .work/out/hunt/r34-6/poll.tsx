import { useState } from 'react'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
export { default as Basic } from '@/docs/demos/glass-poll-basic'
export { default as Multiple } from '@/docs/demos/glass-poll-multiple'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (...x: unknown[]) => void (w().said ??= []).push(x.join(' '))
const sendVote = (v: string) => say(typeof v, v)
export const Usage = () => (
<GlassPoll
  question="Where shall we meet?"
  options={[
    { value: 'lake', label: 'At the lake', votes: 20 },
    { value: 'park', label: 'In the park', votes: 13 },
  ]}
  onValueChange={(value) => sendVote(value)}
/>)
const O = [{ value: 'a', label: 'Aa', votes: 1000 }, { value: 'b', label: 'Bb', votes: 500, icon: <svg data-ic="" viewBox="0 0 9 9" /> }, { value: 'c', label: 'Cc', votes: 0, disabled: true }]
export const Kinds = () => {
  const [v, set] = useState<string | null>(null), [e, end] = useState(false), [live, more] = useState(0); Object.assign(w(), { end, more })
  return <div className="grid grid-cols-2 gap-4">
    <GlassPoll id="always" question="Always" options={O} results="always" locale="de" note="noch" votesLabel={(n) => `${n} Stimmen`} data-x="1" className="max-w-xs" />
    <GlassPoll id="ended" question="Ended" options={O} results="ended" ended={e} defaultValue="b" ownLabel="Mine" resultsLabel="Now" />
    <GlassPoll id="own" question="Own" options={O} value={v} onValueChange={(x) => { say('own', x); if (x === 'b') set(x) }} />
    <GlassPoll id="many" multiple voters={2000} question="Many" options={O} onValueChange={(x) => say(JSON.stringify(x))} />
    <GlassPoll id="off" disabled question="Off" options={O} />
    <GlassPoll id="live" question="Live" options={[{ value: 'a', label: 'Aa', votes: live }, { value: 'b', label: 'Bb', votes: 1 }]} />
  </div>
}
export const Form = () => <form onSubmit={(e) => { e.preventDefault(); say(JSON.stringify([...new FormData(e.currentTarget)])) }}>
  <GlassPoll question="Own name" name="one" required options={O} /><GlassPoll question="Two" name="two" multiple options={O} defaultValue={['a', 'b']} />
  <GlassField name="field"><GlassFieldLabel>Vote here</GlassFieldLabel><GlassPoll question="In a field" options={O} required /><GlassFieldError /></GlassField><button>Send</button><button type="reset">Reset</button></form>
