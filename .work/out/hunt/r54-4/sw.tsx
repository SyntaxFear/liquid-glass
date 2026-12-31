import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
const N = ['Merchandise', 'Spreadsheets', 'Presentations', 'Subscriptions', 'Infrastructure', 'Documents', 'Calendar', 'Administration', 'Conversations', 'Integrations', 'Kalender', 'Einstellungen', 'Dokumentation', 'Marketplace', 'Whiteboard', 'Accounting', 'Automations', 'Permissions', 'Development', 'Newsletters']
export const Many = () => <div className="p-6"><GlassAppSwitcher defaultOpen value="Calendar" apps={N.map((n) => ({ value: n, label: n, color: '#1e6ef4', icon: <b>x</b> }))} /></div>
