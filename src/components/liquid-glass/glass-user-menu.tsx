'use client'

// GlassUserMenu — who is signed in, on a round button of glass that grows into a menu.
//
//                  ( AB )              the picture, in a rim of the glass that opens
//      ( AB  Ana Beridze        )
//      (     ana@example.com    )      who it is, at the head of the menu
//      ( ────────────────────── )
//      ( Settings               )      what follows is yours: GlassMenu's items
//      ( Sign out               )
//
//   <GlassUserMenu user={{ name: 'Ana Beridze', email: 'ana@example.com', src: '/ana.jpg' }}>
//     <GlassMenuItem onSelect={openSettings}>Settings</GlassMenuItem>
//     <GlassMenuSeparator />
//     <GlassMenuItem onSelect={signOut}>Sign out</GlassMenuItem>
//   </GlassUserMenu>
//
// `details` writes the name and the email beside the picture. In a bar or a panel, which is glass already,
// `variant="plain"` leaves the button's own away, and `trigger` puts the menu on a control of yours: a row of a
// GlassSidebar. Several accounts of one person are a GlassUserMenuAccounts among the items.
//
// It is GlassMenu (the glass, its motion, the keys, the focus, ARIA) with GlassAvatar on its button; an item is any part
// of Menu's. The menu is named by whose it is, so a screen reader says that as it opens. Without a user it is a
// figure and no head: signed out, or not known yet. Needs @ui-sdk/core and @ui-sdk/react. Without WebGL2 it is a
// plain frosted list. COPY VERBATIM. MIT, see LICENSE.

import { MenuGroup, MenuGroupLabel } from '@ui-sdk/react/menu'
import { Children, type ButtonHTMLAttributes, type ReactElement, type ReactNode, type Ref } from 'react'

import { GlassAvatar, type GlassAvatarProps } from './glass-avatar'
import { GlassMenu, GlassMenuContent, GlassMenuGroup, GlassMenuLabel, GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuSeparator, GlassMenuTrigger, type GlassMenuContentProps, type GlassMenuProps } from './glass-menu'
import { FITS_PLACE, FOCUS, Glyph, PRESS } from './glass-parts'

export type GlassUser = {
  name?: string
  email?: string
  /** The picture. Without one: the initials, on a colour of their own. */
  src?: string
} & Pick<GlassAvatarProps, 'status' | 'statusLabel'>

export type GlassUserMenuProps = {
  /** Who is signed in. `null`: nobody, or not known yet. */
  user?: GlassUser | null
  /** What stands under the head: GlassMenuItem, GlassMenuSeparator, GlassUserMenuAccounts, any part of Menu's. */
  children?: ReactNode
  /** The button for a screen reader, before the name. Default `Account`. */
  label?: string
  /** The name and the email beside the picture. Default `false`. */
  details?: boolean
  /** 32, 40 or 48 px. Default `md`. */
  size?: 'sm' | 'md' | 'lg'
  /** `plain`: no glass of its own, for a bar or a panel that is glass already. Default `glass`. */
  variant?: 'glass' | 'plain'
  /** A control of yours in place of the button: a row of a GlassSidebar. Its `className`, its name and its `ref` go on it, not here. */
  trigger?: ReactElement
  /** Who it is, at the head of the menu. Default `true`; with `details` it is seen already, and may go. */
  head?: boolean
  disabled?: boolean
  /** On the button. */
  className?: string
  ref?: Ref<HTMLButtonElement>
} & Pick<GlassMenuProps, 'open' | 'defaultOpen' | 'onOpenChange' | 'controller' | 'tempo' | 'surface'> &
  Pick<GlassMenuContentProps, 'side' | 'align'> &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className' | 'disabled'>

const SIZES = {
  sm: { disc: 'size-8 p-0', row: 'h-8 gap-2 ps-1 pe-2.5', avatar: 'sm', name: 'text-[13px] leading-4', chevron: 'size-3.5!' },
  md: { disc: 'size-10 p-0', row: 'h-10 gap-2 ps-1 pe-3', avatar: 'md', name: 'text-sm leading-4', chevron: 'size-4' },
  lg: { disc: 'size-12 p-0', row: 'h-12 gap-2.5 ps-1 pe-3.5', avatar: 'lg', name: 'text-[15px] leading-[18px]', chevron: 'size-4' },
} as const

/** The name over the email, each cut where it has no more room; the one there is, where there is one. */
const Who = ({ user, look = '', second = true, status }: { user: GlassUser; look?: string; second?: boolean; /** Say the status, which the picture only shows. */ status?: boolean }) => (
  <span className="min-w-0 flex-1 text-start">
    <span dir="auto" className={`block truncate font-medium rtl:text-right ltr:text-left ${look}`}>
      {user.name || user.email}
    </span>
    {second && user.name && user.email && <span className="block truncate text-xs leading-4 font-normal opacity-70">{user.email}</span>}
    {status && user.status && <span className="sr-only fixed!">{user.statusLabel ?? user.status}</span>}
  </span>
)
const Picture = ({ user, ...rest }: { user?: GlassUser | null } & Pick<GlassAvatarProps, 'size'>) => (
  <GlassAvatar aria-hidden name={user?.name || user?.email} src={user?.src} status={user?.status} {...rest} />
)

export function GlassUserMenu({
  user,
  children,
  label = 'Account',
  details = false,
  size = 'md',
  variant = 'glass',
  trigger,
  head = true,
  side,
  align = 'end',
  disabled,
  className = '',
  ref,
  open,
  defaultOpen,
  onOpenChange,
  controller,
  tempo,
  surface,
  ...rest
}: GlassUserMenuProps) {
  const s = SIZES[size]
  const known = !!(user?.name || user?.email)
  const written = details && known
  const status = user?.status && (user.statusLabel ?? user.status)
  const name = [`${label}${known ? `: ${user.name || user.email}` : ''}`, status].filter(Boolean).join(', ')
  const inside = (
    <>
      <Picture user={user} size={s.avatar} />
      {written && (
        <>
          <Who user={user} look={s.name} second={size !== 'sm'} />
          <Glyph name="chevron-down" className={`${s.chevron} opacity-60`} />
        </>
      )}
    </>
  )
  // (No wider than its place: a long name gives way.)
  const shape = `${written ? `${s.row} ${FITS_PLACE}` : s.disc} ${className}`
  return (
    <GlassMenu {...{ open, defaultOpen, onOpenChange, controller, tempo, surface }}>
      {trigger ? (
        <GlassMenuTrigger asChild disabled={disabled}>
          {trigger}
        </GlassMenuTrigger>
      ) : variant === 'plain' ? (
        <GlassMenuTrigger asChild disabled={disabled}>
          {/* kit-ok: the picture is the button; a soft button's fill and its 70% would lie over a face */}
          <button
            type="button"
            aria-label={name}
            {...rest}
            ref={ref}
            data-glass-pick=""
            className={`[:where(&)]:inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full whitespace-nowrap select-none hover:bg-current/10 disabled:cursor-not-allowed disabled:opacity-40 data-[open]:bg-current/10 ${PRESS} ${FOCUS} ${shape}`}
          >
            {written ? <span className="flex w-full min-w-0 items-center gap-[inherit]">{inside}</span> : inside}
          </button>
        </GlassMenuTrigger>
      ) : (
        <GlassMenuTrigger aria-label={name} disabled={disabled} {...rest} ref={ref} className={`${shape} ${written ? 'ps-[3px]! [&>span]:w-full [&>span]:min-w-0' : ''}`}>
          {inside}
        </GlassMenuTrigger>
      )}
      <GlassMenuContent side={side} align={align} className="max-w-[min(20rem,calc(100vw-1rem))]">
        {/* (One group with a head and without, so that the items stay, and the focus on them, when the user comes or goes.) */}
        <MenuGroup className="flex min-w-0 flex-col">
          {/* (The group's name, so that a screen reader says whose menu it is; nothing to press.) */}
          {known && head && (
            <MenuGroupLabel className="flex min-w-0 items-center gap-2.5 px-2 pt-1.5 pb-2 select-none">
              <Picture user={user} size="lg" />
              <Who user={user} look="text-[15px] leading-5 font-semibold" status />
            </MenuGroupLabel>
          )}
          {known && head && Children.toArray(children).length > 0 && <GlassMenuSeparator />}
          {children}
        </MenuGroup>
      </GlassMenuContent>
    </GlassMenu>
  )
}

export type GlassUserMenuAccount = { value: string; disabled?: boolean } & GlassUser

export type GlassUserMenuAccountsProps = {
  accounts: readonly GlassUserMenuAccount[]
  /** The one that is signed in, as the button's `user` is: yours to keep. */
  value?: string
  /** Runs with the account that was chosen; the menu closes. */
  onValueChange?: (value: string) => void
  /** The quiet heading over them. Default `Accounts`. */
  label?: ReactNode
}

/** Several accounts of one person, one of them signed in: choose another to go over to it. */
export function GlassUserMenuAccounts({ accounts, value, onValueChange, label = 'Accounts' }: GlassUserMenuAccountsProps) {
  if (!accounts.length) return null
  return (
    <GlassMenuGroup>
      {label != null && <GlassMenuLabel>{label}</GlassMenuLabel>}
      <GlassMenuRadioGroup value={value ?? ''} onValueChange={onValueChange}>
        {accounts.map(({ value: key, disabled, ...user }) => (
          <GlassMenuRadioItem key={key} value={key} disabled={disabled} closeOnSelect className={`ps-2! pe-3.5! ${user.name && user.email ? 'h-13!' : ''}`}>
            <Picture user={user} size="md" />
            <Who user={user.name || user.email ? user : { name: key }} look="leading-5" status />
          </GlassMenuRadioItem>
        ))}
      </GlassMenuRadioGroup>
    </GlassMenuGroup>
  )
}

export default GlassUserMenu
