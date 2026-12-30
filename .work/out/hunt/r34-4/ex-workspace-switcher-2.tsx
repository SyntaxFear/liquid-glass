import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'

export default function X() { return (<>
<GlassWorkspaceSwitcher
  workspaces={[
    { value: 'harbour', name: 'Harbour', detail: '24 members', src: '/harbour.png' },
    { value: 'home', name: 'Personal', detail: 'Just you' },
  ]}
  value={workspace}
  onValueChange={setWorkspace}
  onAdd={() => setCreating(true)}
/>

</>) }
