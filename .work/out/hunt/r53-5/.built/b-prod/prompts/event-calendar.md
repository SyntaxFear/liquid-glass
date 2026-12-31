Show my bookings on a week, where they can be moved and made longer by hand and the change is saved.

Use `GlassEventCalendar` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/event-calendar.md (or `get_component` "event-calendar" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/event-calendar.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassEventCalendar, type GlassEventCalendarEvent } from '@/components/liquid-glass/glass-event-calendar'

   const [events, setEvents] = useState<GlassEventCalendarEvent[]>([
     { value: 'dentist', label: 'Dentist', start: '2026-10-13T10:00', end: '2026-10-13T10:45', tone: 'red' },
     { value: 'porto', label: 'Mei is in Porto', start: '2026-10-14', end: '2026-10-16', tone: 'green' }, // whole days
   ])

   <GlassEventCalendar
     events={events}
     onEventsChange={setEvents}
     onEventChange={(event) => save(event)}
     onCreate={(slot) => ({ value: crypto.randomUUID(), label: 'New event', ...slot })}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Choosing a day or a range: use Calendar, or Date Picker in a form.
- Things to do that have no hour: use Kanban or Sortable List.
- What has happened, in order: use Timeline.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
