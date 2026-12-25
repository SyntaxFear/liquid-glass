import { GlassPoll } from '@/components/liquid-glass/glass-poll'

// Several answers for one person: with `voters` the shares are of the people. And one that has ended, where the
// own answer has a tick.
export default function Demo() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] items-start gap-4">
      <GlassPoll
        multiple
        question="Which evenings suit you?"
        options={[
          { value: 'tue', label: 'Tuesday', votes: 9 },
          { value: 'wed', label: 'Wednesday', votes: 14 },
          { value: 'thu', label: 'Thursday', votes: 6 },
        ]}
        defaultValue={['wed']}
        voters={18}
        votesLabel={(people) => `${people} people`}
        note="Choose as many as you like"
      />
      <GlassPoll
        ended
        question="What shall we read next?"
        options={[
          { value: 'sea', label: 'The one about the sea', votes: 12 },
          { value: 'trains', label: 'The one about trains', votes: 19 },
          { value: 'letters', label: 'The letters', votes: 5 },
        ]}
        defaultValue="trains"
        note="Ended yesterday"
      />
    </div>
  )
}
