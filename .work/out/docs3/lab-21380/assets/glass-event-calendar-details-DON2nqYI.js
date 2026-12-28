import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { n as GlassPopoverClose } from "./glass-popover-DKfIDNEr.js";
import { t as GlassEventCalendar } from "./glass-event-calendar-CM2x3ywk.js";
//#region src/docs/demos/glass-event-calendar-details.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-event-calendar-details.tsx";
var tones = [
	{
		value: "blue",
		color: "bg-[#0088ff]"
	},
	{
		value: "green",
		color: "bg-[#34c759]"
	},
	{
		value: "orange",
		color: "bg-[#ff8d28]"
	},
	{
		value: "red",
		color: "bg-[#ff383c]"
	}
];
var bookings = [
	{
		value: "yoga",
		label: "Yoga, Ines",
		start: "2026-10-14T08:30",
		end: "2026-10-14T09:30",
		tone: "green"
	},
	{
		value: "choir",
		label: "Choir",
		start: "2026-10-14T10:00",
		end: "2026-10-14T12:00",
		tone: "orange"
	},
	{
		value: "chess",
		label: "Chess club",
		start: "2026-10-14T11:00",
		end: "2026-10-14T12:30"
	},
	{
		value: "boiler",
		label: "Boiler check",
		start: "2026-10-14T13:00",
		end: "2026-10-14T13:45",
		tone: "red",
		locked: true
	}
];
function Demo() {
	const [events, setEvents] = (0, import_react.useState)(bookings);
	const change = (value, now) => setEvents((all) => all.map((one) => one.value === value ? {
		...one,
		...now
	} : one));
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEventCalendar, {
		events,
		onEventsChange: setEvents,
		onCreate: (slot) => ({
			value: crypto.randomUUID(),
			label: "New booking",
			...slot
		}),
		renderEvent: (event) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex flex-col gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
					"aria-label": "Name",
					value: event.label,
					onChange: (e) => change(event.value, { label: e.target.value }),
					onFocus: (e) => e.target.select(),
					className: "h-10 rounded-full bg-current/5 px-4 text-base font-medium outline-none"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 34,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					role: "group",
					"aria-label": "Colour",
					className: "flex gap-1",
					children: tones.map(({ value, color }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
						size: "lg",
						iconOnly: true,
						className: "opacity-100!",
						variant: (event.tone ?? "blue") === value ? "quiet" : "bare",
						"aria-label": value,
						"aria-pressed": (event.tone ?? "blue") === value,
						onClick: () => change(event.value, { tone: value }),
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `size-5 rounded-full ${color}` }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 53,
							columnNumber: 17
						}, this)
					}, value, false, {
						fileName: _jsxFileName,
						lineNumber: 43,
						columnNumber: 15
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 41,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopoverClose, {
						onClick: () => setEvents((all) => all.filter((one) => one.value !== event.value)),
						children: "Remove"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 58,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopoverClose, {
						variant: "solid",
						children: "Done"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 59,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 57,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 33,
			columnNumber: 9
		}, this),
		view: "day",
		views: ["day"],
		from: "08:00",
		to: "18:00",
		now: "2026-10-14T09:40",
		weekStartsOn: 1,
		className: "h-[34rem] max-w-xl"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 28,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
