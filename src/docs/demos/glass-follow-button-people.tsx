import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const PEOPLE = [
  { name: 'Nino Kapanadze', does: 'Photographs lighthouses', followed: true, closed: false, fails: false },
  { name: 'Tomás Rivera', does: 'Paints ships, slowly', followed: false, closed: false, fails: false },
  { name: 'Aiko Mori', does: 'Lets in only people they know', followed: false, closed: true, fails: false },
  { name: 'Emre Demir', does: 'Not just now: press, and see', followed: false, closed: false, fails: true },
]

/** A request of yours. The last one's fails, as one does on a train. */
const save = (fails: boolean) => new Promise<void>((done, fail) => setTimeout(() => (fails ? fail(new Error('Offline')) : done()), 700))

// On a panel the button is `soft`. A press is shown at once, before the answer has come; where the
// answer is no, the button goes back and shakes. Somebody who lets people in one by one is Requested.
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-md p-2">
      <ul>
        {PEOPLE.map(({ name, does, followed, closed, fails }) => (
          <li key={name} className="flex items-center gap-3 p-3">
            <GlassAvatar name={name} size="sm" />
            <div className="min-w-0 flex-1 text-sm leading-5">
              <p className="font-semibold">{name}</p>
              <p className="opacity-70">{does}</p>
            </div>
            <GlassFollowButton
              variant="soft"
              icon={null}
              className="w-24"
              aria-label={`Follow ${name}`}
              defaultPressed={followed}
              pressedLabel={closed ? 'Requested' : 'Following'}
              undoLabel={closed ? 'Withdraw' : 'Unfollow'}
              onPressedChange={() => save(fails)}
            />
          </li>
        ))}
      </ul>
    </GlassPanel>
  )
}
