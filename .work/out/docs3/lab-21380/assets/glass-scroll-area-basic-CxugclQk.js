import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
import { t as GlassScrollArea } from "./glass-scroll-area-ieZp-h5y.js";
//#region src/docs/demos/glass-scroll-area-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-scroll-area-basic.tsx";
var guests = [
	{
		name: "Aiko Tanaka",
		room: "Room 4",
		at: "14:20"
	},
	{
		name: "Tariq Aziz",
		room: "Room 7",
		at: "15:00"
	},
	{
		name: "Lena Fischer",
		room: "Room 2",
		at: "15:45"
	},
	{
		name: "Mei Chen",
		room: "Room 11",
		at: "16:05"
	},
	{
		name: "Mateo Rojas",
		room: "Room 9",
		at: "17:30"
	},
	{
		name: "Nino Beridze",
		room: "Room 1",
		at: "18:10"
	},
	{
		name: "Kwame Mensah",
		room: "Room 6",
		at: "19:00"
	},
	{
		name: "Elif Demir",
		room: "Room 3",
		at: "20:25"
	},
	{
		name: "Jonas Berg",
		room: "Room 12",
		at: "21:40"
	},
	{
		name: "Priya Nair",
		room: "Room 8",
		at: "23:15"
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
		className: "w-full max-w-sm text-sm leading-5",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
			id: "arrivals",
			className: "px-5 pt-4 pb-2 text-[17px] leading-6 font-semibold",
			children: "Arriving today"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 24,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollArea, {
			"aria-labelledby": "arrivals",
			className: "h-72 rounded-b-[20px]",
			contentClassName: "px-5 pb-3",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", { children: guests.map(({ name, room, at }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
				className: "flex h-14 items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
						name,
						"aria-hidden": true
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 31,
						columnNumber: 15
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "block font-medium",
						children: name
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 33,
						columnNumber: 17
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "block opacity-70",
						children: room
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 34,
						columnNumber: 17
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 32,
						columnNumber: 15
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "ms-auto tabular-nums opacity-70",
						children: at
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 36,
						columnNumber: 15
					}, this)
				]
			}, name, true, {
				fileName: _jsxFileName,
				lineNumber: 30,
				columnNumber: 13
			}, this)) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 28,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 27,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 23,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
