import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { R as ROW_CORNERS, d as FOCUS_INSIDE, w as LIST_ROWS } from "./glass-parts-DyUxHPok.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { t as GlassChip } from "./glass-chip-D4VuKj53.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
import { n as GlassHoverCardContent, r as GlassHoverCardTrigger, t as GlassHoverCard } from "./glass-hover-card-ClVr6WvA.js";
//#region src/docs/demos/glass-hover-card-list.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-hover-card-list.tsx";
var guests = [
	{
		id: "mateo",
		name: "Mateo Silva",
		trip: "Tbilisi to Batumi",
		from: "4 Jun",
		nights: 7,
		paid: true,
		note: "Allergic to walnuts. Asks for a room that faces the yard."
	},
	{
		id: "farah",
		name: "Farah Aziz",
		trip: "Wine in Kakheti",
		from: "6 Jun",
		nights: 2,
		paid: false,
		note: "Lands at 03:40."
	},
	{
		id: "tomasz",
		name: "Tomasz Nowak",
		trip: "Kazbek on foot",
		from: "9 Jun",
		nights: 3,
		paid: true,
		note: "Brings his own tent, and a dog who has been here before."
	},
	{
		id: "leilani",
		name: "Leilani Kahale",
		trip: "Black Sea coast",
		from: "11 Jun",
		nights: 4,
		paid: false,
		note: "Travels with her mother: ground floor, please."
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-xl pt-4 pb-20",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassHoverCard, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
			className: "w-60 p-1.5",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", { children: guests.map((guest) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassHoverCardTrigger, {
				asChild: true,
				payload: guest,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
					href: `#${guest.id}`,
					"data-glass-item": "",
					className: `flex items-center font-medium hover:bg-current/10 data-open:bg-current/10 ${LIST_ROWS.md.row} ${LIST_ROWS.md.two} ps-2! ${ROW_CORNERS} ${FOCUS_INSIDE}`,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
						"aria-hidden": true,
						name: guest.name
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 28,
						columnNumber: 21
					}, this), guest.name]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 27,
					columnNumber: 19
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 26,
				columnNumber: 17
			}, this) }, guest.id, false, {
				fileName: _jsxFileName,
				lineNumber: 25,
				columnNumber: 15
			}, this)) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 23,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 22,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassHoverCardContent, {
			side: "right",
			align: "start",
			sideOffset: 14,
			className: "w-64",
			children: ({ trip, from, nights, paid, note }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex flex-col gap-2.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "min-w-0 truncate font-semibold",
							children: trip
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 40,
							columnNumber: 17
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChip, {
							size: "sm",
							tone: paid ? "green" : "orange",
							dot: true,
							children: paid ? "Paid" : "Due"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 41,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 39,
						columnNumber: 15
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "text-sm",
						children: note
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 45,
						columnNumber: 15
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "text-[13px] opacity-70",
						children: [
							from,
							" · ",
							nights,
							" nights"
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 46,
						columnNumber: 15
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 38,
				columnNumber: 13
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 36,
			columnNumber: 9
		}, this)] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 21,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 20,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
