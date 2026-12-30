import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'

export default function X() { return (<>
<GlassDynamicIsland
  className="fixed inset-x-0 top-4 z-40"
  activities={[
    { id: 'timer', label: 'Pasta timer', leading: <ClockIcon />, trailing: '4:32', content: <Timer /> },
    { id: 'song', label: 'Now playing', leading: <MusicIcon />, content: <Player /> },
  ]}
/>

</>) }
