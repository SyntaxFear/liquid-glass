import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

const APPS = [
  { value: 'write', label: 'Write', color: '#1e6ef4' },
  { value: 'count', label: 'Count', color: '#168529' },
  { value: 'plan', label: 'Plan', color: '#7c3aed' },
  { value: 'draw', label: 'Draw', color: '#b45309' },
]

// In a bar that is glass already the button is `plain`: no glass lies on glass, and the pane swells out of it.
// Without an icon an app shows the first letter of its name. What you put inside stands under the grid.
export default function Demo() {
  return (
    <div className="h-[22rem] w-full max-w-xl pt-4">
      <GlassNavbar>
        <GlassNavbarBrand href="#">Studio</GlassNavbarBrand>
        <GlassNavbarActions>
          <GlassAppSwitcher variant="plain" align="end" apps={APPS} defaultValue="write" columns={2}>
            <GlassSoftButton>All apps</GlassSoftButton>
          </GlassAppSwitcher>
          <GlassNavbarAction>Share</GlassNavbarAction>
        </GlassNavbarActions>
      </GlassNavbar>
    </div>
  )
}
