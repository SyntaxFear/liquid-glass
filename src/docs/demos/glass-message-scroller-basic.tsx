import { Fragment, useEffect, useRef, useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassTextarea, createInputController } from '@/components/liquid-glass/glass-textarea'

type Message = { id: number; day: string; time: string; text: string; name?: string }

const nino = 'Nino Beridze'
const kwame = 'Kwame Mensah'
const days: { day: string; said: [time: string, text: string, name?: string][] }[] = [
  { day: 'Monday', said: [['8:02', 'Who is in for Svaneti, from Friday to Sunday?', nino], ['8:10', 'Me, if I can leave work at noon.', kwame], ['8:31', 'In. I have a tent for three.'], ['8:33', 'No tent. My aunt has a house in Mestia', nino], ['8:33', 'With a stove', nino], ['8:40', 'Then I bring wood, not a tent.']] },
  { day: 'Tuesday', said: [['12:15', 'The pass is open. I called the ranger.', kwame], ['12:16', 'Snow above 2,700 m, so boots.', kwame], ['12:40', 'Boots it is.'], ['19:05', 'There are four seats in the minibus on Friday. Shall I take them?', nino], ['19:06', 'Yes, please.'], ['19:20', 'Take them', kwame]] },
  { day: 'Today', said: [['9:41', 'We have the seats. It leaves at seven, from platform 3.', nino], ['9:41', 'By the bakery', nino], ['9:43', 'I will be there at half past six.'], ['9:44', 'Then I bring the bread.', kwame]] },
]
const all: Message[] = days.flatMap(({ day, said }) => said.map(([time, text, name]) => ({ day, time, text, name }))).map((one, id) => ({ ...one, id }))
const answers = ['Did anybody ask about the dog?', 'She can come. My aunt likes dogs.', 'Has everybody got a torch?', 'I have two.']

// Write something: it lands at the end, and an answer comes. Then scroll up. What you read stays where it is,
// the day stays at the top, older messages are loaded as you get there, and once an answer has come a
// button says so and takes you back.
export default function Demo() {
  const [field] = useState(createInputController)
  const [from, setFrom] = useState(9)
  const [more, setMore] = useState<Message[]>([])
  const [typing, setTyping] = useState(false)
  const messages = [...all.slice(from), ...more]
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  const say = (text: string, name?: string) => setMore((before) => [...before, { id: all.length + before.length, day: 'Today', time: '9:45', text, name }])
  const send = (text: string) => {
    if (!text.trim()) return
    say(text.trim())
    field.clear()
    const answer = answers[timers.current.length % 8 >> 1]
    timers.current.push(
      window.setTimeout(setTyping, 700, true),
      window.setTimeout(() => {
        setTyping(false)
        say(answer, nino)
      }, 2400),
    )
  }
  const load = () => new Promise<void>((done) => setTimeout(() => (setFrom((before) => Math.max(0, before - 5)), done()), 700))
  const avatar = (name: string) => <GlassAvatar name={name} aria-hidden />
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      {/* kit-ok: a page, with a button of glass over it: flat, and no panel (grey, or their white bubbles would be lines alone) */}
      <GlassMessageScroller aria-label="Trip to Svaneti" onReachStart={from ? load : undefined} className="h-96 sm:h-91 rounded-[20px] border border-black/10 bg-neutral-100 dark:border-white/12 dark:bg-[#1c1d20]">
        {messages.map(({ id, day, ...message }, i) => (
          <Fragment key={id}>
            {day !== messages[i - 1]?.day && <GlassMarker sticky>{day}</GlassMarker>}
            <GlassMessage from={message.name ? 'them' : 'me'} name={message.name} time={message.time} avatar={message.name && avatar(message.name)}>
              {message.text}
            </GlassMessage>
          </Fragment>
        ))}
        {typing && <GlassMessage key="typing" streaming name={nino} avatar={avatar(nino)} />}
      </GlassMessageScroller>
      <GlassTextarea controller={field} rows={1} maxRows={4} submitShortcut="enter" onSubmit={send} aria-label="Message" placeholder="Message" className="w-full" />
    </div>
  )
}
