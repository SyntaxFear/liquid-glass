import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'

const [tabs, setTabs] = useState<GlassBrowserTab[]>([
  { value: 'trip', label: 'Trip to Lisbon' },
  { value: 'map', label: 'Map' },
])
const [tab, setTab] = useState<string | null>('trip')

export default function X() { return (<>
<GlassBrowserTabs
  aria-label="Open pages"
  items={tabs}
  onItemsChange={setTabs}
  value={tab}
  onValueChange={setTab}
  onAdd={() => {
    const value = crypto.randomUUID()
    setTabs((all) => [...all, { value, label: 'Untitled' }])
    setTab(value)
  }}
>
  {tabs.map((page) => (
    <GlassBrowserTabsPanel key={page.value} value={page.value}>{page.label}</GlassBrowserTabsPanel>
  ))}
</GlassBrowserTabs>

</>) }
