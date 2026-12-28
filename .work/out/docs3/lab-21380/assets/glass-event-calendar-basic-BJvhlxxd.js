import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassEventCalendar } from "./glass-event-calendar-CM2x3ywk.js";
//#region src/docs/demos/glass-event-calendar-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-event-calendar-basic.tsx";
var week = [
	{
		value: "porto",
		label: "Mei is in Porto",
		start: "2026-10-14",
		end: "2026-10-16",
		tone: "green"
	},
	{
		value: "standup-1",
		label: "Stand-up",
		start: "2026-10-12T09:00",
		end: "2026-10-12T09:15"
	},
	{
		value: "kickoff",
		label: "Kick-off",
		description: "Room 2, with the printers",
		start: "2026-10-12T10:00",
		end: "2026-10-12T11:30",
		tone: "orange"
	},
	{
		value: "kofi",
		label: "Call Kofi",
		start: "2026-10-12T12:00",
		end: "2026-10-12T13:00"
	},
	{
		value: "dentist",
		label: "Dentist",
		start: "2026-10-13T10:00",
		end: "2026-10-13T10:45",
		tone: "red"
	},
	{
		value: "lunch",
		label: "Lunch with Priya",
		description: "The place by the canal",
		start: "2026-10-13T12:30",
		end: "2026-10-13T14:00",
		tone: "green"
	},
	{
		value: "review",
		label: "Review",
		start: "2026-10-14T09:00",
		end: "2026-10-14T11:00"
	},
	{
		value: "tomas",
		label: "Interview, Tomás",
		start: "2026-10-14T09:30",
		end: "2026-10-14T10:30",
		tone: "orange"
	},
	{
		value: "printer",
		label: "Proofs",
		start: "2026-10-14T11:30",
		end: "2026-10-14T13:00",
		tone: "green"
	},
	{
		value: "standup-2",
		label: "Stand-up",
		start: "2026-10-15T09:00",
		end: "2026-10-15T09:15"
	},
	{
		value: "budget",
		label: "Budget",
		start: "2026-10-15T10:30",
		end: "2026-10-15T12:00",
		tone: "neutral"
	},
	{
		value: "visit",
		label: "Site visit",
		description: "Bring boots",
		start: "2026-10-16T10:00",
		end: "2026-10-16T13:00",
		tone: "orange"
	},
	{
		value: "birthday",
		label: "Ana turns 30",
		start: "2026-10-16T21:00",
		end: "2026-10-17T01:00",
		tone: "red"
	},
	{
		value: "market",
		label: "Flower market",
		start: "2026-10-17T09:30",
		end: "2026-10-17T11:00",
		tone: "green"
	}
];
function Demo() {
	const [events, setEvents] = (0, import_react.useState)(week);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEventCalendar, {
		events,
		onEventsChange: setEvents,
		onCreate: (slot) => ({
			value: crypto.randomUUID(),
			label: "New event",
			...slot
		}),
		now: "2026-10-14T10:24",
		weekStartsOn: 1,
		hourCycle: 24
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 29,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
