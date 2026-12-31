'use client'
import { GlassBreadcrumb, GlassBreadcrumbItem as B } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'
import { GlassToolbar, GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
const story = 'Bridge open again'
export const Page = () => <div className="grid gap-6">
  <GlassBreadcrumb><B href="#">Stories</B>{story ? <><B href="#">City</B><B>{story}</B></> : <B>All</B>}</GlassBreadcrumb>
  <GlassAvatarGroup aria-label="W"><GlassAvatar name="Ana Beridze" />{story && <><GlassAvatar name="Kofi Mensah" /><GlassAvatar name="Yuki Tanaka" /></>}</GlassAvatarGroup>
  <GlassToolbar aria-label="T"><GlassToolbarButton label="One" />{story && <><GlassToolbarButton label="Two" /><GlassToolbarButton label="Three" /></>}</GlassToolbar>
  <GlassButtonGroup aria-label="G"><GlassButtonGroupItem>One</GlassButtonGroupItem>{story && <><GlassButtonGroupItem>Two</GlassButtonGroupItem><GlassButtonGroupItem>Three</GlassButtonGroupItem></>}</GlassButtonGroup>
</div>
