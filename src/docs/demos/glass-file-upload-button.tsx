import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'

const receipt = new File([''.padEnd(84_000)], 'Fish house, 8 May.pdf', { type: 'application/pdf' })

// Where there is no room for a well: `variant="button"` is a GlassButton and the rows under it. Files
// can be dropped on it and pasted all the same.
export default function Demo() {
  return (
    <section className="w-full max-w-sm">
      <h3 className="text-[17px] leading-6 font-semibold text-neutral-900 dark:text-white">Dinner in Batumi</h3>
      <p className="mt-0.5 mb-4 text-sm leading-5 text-neutral-600 dark:text-neutral-400">Shared by Mateo, Yuki and Ana. 186 GEL</p>
      <GlassFileUpload variant="button" multiple accept="image/*,.pdf" hint="Receipts, up to 5 MB" maxSize={5_000_000} defaultValue={[receipt]} locale="en" className="w-full" />
    </section>
  )
}
