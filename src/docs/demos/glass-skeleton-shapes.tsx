import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'

const rows = ['w-1/2', 'w-2/3', 'w-2/5']

// A title, a paragraph, three rows and a chart, each a skeleton of its own. A line is as tall as a
// line of the text it stands for, so a larger text has a larger bar; and one light goes over them
// all, from one side of the window to the other.
export default function Demo() {
  return (
    <div className="grid w-full max-w-xl gap-8 text-neutral-900 sm:grid-cols-2 dark:text-white">
      <div>
        <GlassSkeleton className="w-3/4 text-[22px] leading-7" />
        <GlassSkeleton lines={4} className="mt-2 text-sm" />
      </div>
      <ul className="flex flex-col gap-4">
        {rows.map((width) => (
          <li key={width} className="flex items-center gap-3">
            <GlassSkeleton shape="circle" />
            <div className="flex-1">
              <GlassSkeleton className={`text-sm ${width}`} />
              <GlassSkeleton className="text-xs" />
            </div>
          </li>
        ))}
      </ul>
      <GlassSkeleton shape="block" className="h-32 sm:col-span-2" />
    </div>
  )
}
