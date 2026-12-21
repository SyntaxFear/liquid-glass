import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassEventCalendar } from "./glass-event-calendar-CM2x3ywk.js";
//#region src/docs/demos/glass-event-calendar-month.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-event-calendar-month.tsx";
var season = [
	{
		value: "rehearse",
		label: "Rehearsals",
		start: "2026-10-05",
		end: "2026-10-09",
		tone: "blue"
	},
	{
		value: "posters",
		label: "Posters",
		description: "Kofi, 200 of them",
		start: "2026-10-07T10:00",
		end: "2026-10-07T11:00",
		tone: "orange"
	},
	{
		value: "lights",
		label: "Lights",
		start: "2026-10-08T14:00",
		end: "2026-10-08T17:00",
		tone: "orange"
	},
	{
		value: "sound",
		label: "Sound",
		start: "2026-10-08T18:00",
		end: "2026-10-08T19:30",
		tone: "orange"
	},
	{
		value: "opening",
		label: "Opening night",
		description: "Doors at seven",
		start: "2026-10-10T19:30",
		end: "2026-10-10T22:00",
		tone: "red"
	},
	{
		value: "tour",
		label: "On tour, Ghent",
		start: "2026-10-15",
		end: "2026-10-20",
		tone: "green"
	},
	{
		value: "truck",
		label: "Truck",
		start: "2026-10-15T07:00",
		end: "2026-10-15T08:00",
		tone: "orange"
	},
	{
		value: "load",
		label: "Load in",
		start: "2026-10-15T13:00",
		end: "2026-10-15T18:00",
		tone: "orange"
	},
	{
		value: "press",
		label: "Press, Yuki",
		start: "2026-10-15T18:30",
		end: "2026-10-15T19:00"
	},
	{
		value: "supper",
		label: "Supper",
		start: "2026-10-15T20:00",
		end: "2026-10-15T22:00",
		tone: "red"
	},
	{
		value: "rest",
		label: "Theatre closed",
		start: "2026-10-22",
		end: "2026-10-25",
		tone: "neutral"
	},
	{
		value: "reading",
		label: "First reading",
		start: "2026-10-27T11:00",
		end: "2026-10-27T13:00"
	},
	{
		value: "school",
		label: "Schools",
		start: "2026-10-28T09:30",
		end: "2026-10-28T11:00",
		tone: "red"
	}
];
function Demo() {
	const [events, setEvents] = (0, import_react.useState)(season);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEventCalendar, {
		defaultView: "month",
		events,
		onEventsChange: setEvents,
		now: "2026-10-15T09:24",
		weekStartsOn: 1,
		hourCycle: 24
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 26,
		columnNumber: 10
	}, this);
}
//#endregion
export { Demo as default };
