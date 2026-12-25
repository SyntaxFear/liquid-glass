import { GlassPoll } from '@/components/liquid-glass/glass-poll'

// Vote, and each answer fills up to its share, with your vote among them. Change your mind and the bars move
// along. With the keyboard, the arrows go from answer to answer and Space votes.
export default function Demo() {
  return (
    <GlassPoll
      className="w-full max-w-sm"
      question="Where shall the summer party be?"
      options={[
        { value: 'lake', label: 'At the lake', votes: 41 },
        { value: 'roof', label: 'On the roof', votes: 28 },
        { value: 'garden', label: 'In the botanical garden', votes: 17 },
        { value: 'office', label: 'At the office', votes: 3 },
      ]}
      note="2 days left"
    />
  )
}
