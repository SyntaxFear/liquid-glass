import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const line = 'rounded-full bg-neutral-300 dark:bg-neutral-600'
const block = 'rounded-md bg-[#8ec5ff] dark:bg-[#1d4f86]'

const layouts = [
  {
    value: 'cover',
    title: 'Cover',
    description: 'One large picture first',
    picture: (
      <>
        <span className={`h-14 ${block}`} />
        <span className={`h-1.5 w-3/5 ${line}`} />
        <span className={`h-1.5 w-2/5 ${line}`} />
      </>
    ),
  },
  {
    value: 'columns',
    title: 'Columns',
    description: 'Text beside pictures',
    picture: (
      <span className="grid flex-1 grid-cols-2 gap-2">
        <span className="flex flex-col gap-2 pt-1">
          <span className={`h-1.5 ${line}`} />
          <span className={`h-1.5 w-4/5 ${line}`} />
          <span className={`h-1.5 ${line}`} />
          <span className={`h-1.5 w-3/5 ${line}`} />
        </span>
        <span className={block} />
      </span>
    ),
  },
  {
    value: 'grid',
    title: 'Grid',
    description: 'Many pictures, few words',
    picture: (
      <span className="grid flex-1 grid-cols-3 gap-2">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className={block} />
        ))}
      </span>
    ),
  },
]

// `media` is a picture over the words, from edge to edge: a photo, a drawing or, as here, a few plain
// shapes. The label of the field names the group.
export default function Demo() {
  return (
    <GlassField name="layout" className="max-w-2xl">
      <GlassFieldLabel>Start your journal with</GlassFieldLabel>
      <GlassChoiceCardGroup defaultValue="cover">
        {layouts.map(({ picture, ...layout }) => (
          <GlassChoiceCard key={layout.value} {...layout} media={<div className="flex h-28 flex-col gap-2 border-b border-black/10 bg-neutral-100 p-4 dark:border-white/12 dark:bg-neutral-800">{picture}</div>} />
        ))}
      </GlassChoiceCardGroup>
    </GlassField>
  )
}
