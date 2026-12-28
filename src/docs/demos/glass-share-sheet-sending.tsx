import { GlassShareSheet, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'

const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))

// Each person here is sent to by a server that takes its time: the one you choose is busy, the others
// hold still, and the sheet closes once it is sent. Omar cannot be reached: the sheet stays and says
// so under the name, and a press tries again.
export default function Demo() {
  return (
    <GlassShareSheet>
      <GlassShareSheetTrigger>Send the menu</GlassShareSheetTrigger>
      <GlassShareSheetContent title="Menu for Saturday" description="Three courses for eight" url="https://tide.app/menus/saturday">
        <GlassShareSheetRow label="People">
          <GlassShareSheetTarget label="Ana Beridze" shape="circle" onSelect={() => wait(1600)} />
          <GlassShareSheetTarget label="Kwame Mensah" shape="circle" onSelect={() => wait(1600)} />
          <GlassShareSheetTarget
            label="Omar Haddad"
            shape="circle"
            onSelect={async () => {
              await wait(1200)
              throw new Error('Nobody there')
            }}
          />
        </GlassShareSheetRow>
        <GlassShareSheetActions>
          <GlassShareSheetCopy />
        </GlassShareSheetActions>
      </GlassShareSheetContent>
    </GlassShareSheet>
  )
}
