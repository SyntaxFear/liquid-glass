import { Progress } from '@/components/liquid-glass/controls/Progress'

// Three sizes, each in a colour of its own. Without `color` the fill is the kit's blue.
export default function Demo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Progress label="Photos" size="sm" value={82} />
      <Progress label="Music" size="md" value={46} color="#ff2d55" />
      <Progress label="Backup" size="lg" value={24} color="#34c759" />
    </div>
  )
}
