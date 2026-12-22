import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { d as FOCUS_INSIDE } from "./glass-parts-DyUxHPok.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { n as GlassBannerAction, t as GlassBanner } from "./glass-banner-DpoAz-Xv.js";
//#region src/docs/demos/glass-banner-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-banner-basic.tsx";
var trains = [
	{
		to: "Batumi",
		at: "23:55",
		colour: "#0a5fd6"
	},
	{
		to: "Zugdidi",
		at: "21:40",
		colour: "#0f766e"
	},
	{
		to: "Poti",
		at: "22:10",
		colour: "#b45309"
	},
	{
		to: "Ozurgeti",
		at: "20:15",
		colour: "#15803d"
	},
	{
		to: "Kutaisi",
		at: "19:30",
		colour: "#be123c"
	},
	{
		to: "Gori",
		at: "18:05",
		colour: "#7e22ce"
	}
];
function Demo() {
	const [open, setOpen] = (0, import_react.useState)(true);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "w-full max-w-xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: `h-96 overflow-y-auto rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`,
			tabIndex: 0,
			role: "group",
			"aria-label": "The page",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBanner, {
				open,
				onOpenChange: setOpen,
				dismissible: true,
				action: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBannerAction, { children: "Timetable" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 25,
					columnNumber: 77
				}, this),
				children: "Night trains are back"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 25,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "px-5 pt-5 pb-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
						className: "text-[22px] leading-7 font-semibold",
						children: "Tonight from Tbilisi"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 29,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-1 text-sm text-neutral-600 dark:text-neutral-400",
						children: "Six trains, all with places to lie down."
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 30,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
						className: "mt-4 grid grid-cols-2 gap-3",
						children: trains.map(({ to, at, colour }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
							className: "flex h-32 flex-col justify-between rounded-2xl p-4 text-white",
							style: { background: colour },
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "text-[17px] leading-6 font-semibold",
								children: to
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 34,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "text-[28px] leading-8 font-semibold tabular-nums",
								children: at
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 35,
								columnNumber: 17
							}, this)]
						}, to, true, {
							fileName: _jsxFileName,
							lineNumber: 33,
							columnNumber: 15
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 31,
						columnNumber: 11
					}, this),
					!open && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
						size: "sm",
						className: "mt-5",
						onClick: () => setOpen(true),
						children: "Show the banner again"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 40,
						columnNumber: 13
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 28,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 24,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 46,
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
