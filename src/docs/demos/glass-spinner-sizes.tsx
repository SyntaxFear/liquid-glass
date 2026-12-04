import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

// 12 to 32 px, in the colour of the text around it, and beside its words (`showLabel`).
export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-10 text-neutral-900 dark:text-white">
      <div className="flex items-center gap-8">
        {sizes.map((size) => (
          <GlassSpinner key={size} size={size} />
        ))}
      </div>
      <GlassSpinner size="sm" label="Looking for flights to Tbilisi" showLabel className="text-sm text-neutral-600 dark:text-neutral-400" />
      <GlassSpinner size="sm" label="Taking the payment" showLabel className="text-sm font-medium text-blue-700 dark:text-blue-400" />
    </div>
  )
}
