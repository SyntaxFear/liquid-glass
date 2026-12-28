import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as BookOpen01Icon } from "./BookOpen01Icon-f_wmhLhW.js";
import { t as Home01Icon } from "./Home01Icon-CcjiKnda.js";
import { t as Moon02Icon } from "./Moon02Icon-DUCDJKLn.js";
import { t as Sun03Icon } from "./Sun03Icon-CpHOqlo-.js";
import { a as GlassControlToggle, i as GlassControlSlider, n as GlassControlCenter, o as VolumeHighIcon } from "./glass-control-center-CkzlVKRE.js";
import { a as GlassPopoverTitle, o as GlassPopoverTrigger, r as GlassPopoverContent, t as GlassPopover } from "./glass-popover-DKfIDNEr.js";
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/Door01Icon.js
var Door01Icon = [
	["path", {
		d: "M18 20C19.1046 20 20 19.1046 20 18V6C20 4.89543 19.1046 4 18 4",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "0"
	}],
	["path", {
		d: "M4 6.84771V17.1523C4 18.7454 4 19.542 4.4645 20.0976C4.92899 20.6531 5.71415 20.7956 7.28446 21.0806L10.2845 21.6251C12.4701 22.0217 13.563 22.2201 14.2815 21.6215C15 21.023 15 19.9142 15 17.6968V6.30325C15 4.08578 15 2.97704 14.2815 2.37849C13.563 1.77994 12.4701 1.97827 10.2845 2.37495L7.28446 2.91941C5.71415 3.2044 4.92899 3.34689 4.4645 3.90244C4 4.45799 4 5.25457 4 6.84771Z",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "1"
	}],
	["path", {
		d: "M11.625 12H11.5M11.75 12C11.75 12.1381 11.6381 12.25 11.5 12.25C11.3619 12.25 11.25 12.1381 11.25 12C11.25 11.8619 11.3619 11.75 11.5 11.75C11.6381 11.75 11.75 11.8619 11.75 12Z",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeWidth: "1.5",
		key: "2"
	}]
];
//#endregion
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/KitchenUtensilsIcon.js
var KitchenUtensilsIcon = [
	["path", {
		d: "M11.9831 14.0001V3.00006M11.9831 14.0001C10.3247 14.0001 8.98038 15.4355 8.98038 16.6251C8.98038 18.3751 10.3247 21.0001 11.9831 21.0001C13.6414 21.0001 14.9857 18.3751 14.9857 16.6251C14.9857 15.4355 13.6414 14.0001 11.9831 14.0001Z",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeWidth: "1.5",
		key: "0"
	}],
	["path", {
		d: "M4.97841 10.0283L4.97841 21M3.68615 3.12945L2.90347 3.20753C2.33225 3.26452 1.92596 3.78885 2.01382 4.35564L2.6828 8.67118C2.79612 9.40225 3.426 10.0106 4.16644 10.0106H5.7904C6.53083 10.0106 7.16071 9.40225 7.27404 8.67118L7.94301 4.35564C8.03087 3.78885 7.62458 3.26452 7.05336 3.20753L6.27337 3.12962C5.41311 3.04368 4.54642 3.04363 3.68615 3.12945Z",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeWidth: "1.5",
		key: "1"
	}],
	["path", {
		d: "M17.996 13.8182L17.996 3.02594C19.1545 3.34592 21.0815 4.55268 21.4006 7.52842L21.9737 12.0424C22.0743 12.8351 21.8727 13.6261 21.0846 13.7616C20.4244 13.8751 19.4229 13.9122 17.996 13.8182ZM17.996 13.8182L17.996 21.0001",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "2"
	}]
];
//#endregion
//#region src/docs/demos/glass-control-center-popover.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-control-center-popover.tsx";
var rooms = [
	{
		id: "kitchen",
		label: "Kitchen",
		icon: KitchenUtensilsIcon,
		light: 80
	},
	{
		id: "hall",
		label: "Hall",
		icon: Door01Icon,
		light: 0
	},
	{
		id: "study",
		label: "Study",
		icon: BookOpen01Icon,
		light: 35
	}
];
function Demo() {
	const [light, setLight] = (0, import_react.useState)(Object.fromEntries(rooms.map((room) => [room.id, room.light])));
	const lit = rooms.filter((room) => light[room.id] > 0).length;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate flex h-[32rem] w-full max-w-md items-center justify-center overflow-clip rounded-[28px] bg-[#f0dcc4] dark:bg-[#33271b]",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: "absolute -bottom-16 -left-16 -z-10 size-72 rounded-full bg-[#e08a4f]"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 21,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: "absolute top-24 -right-12 -z-10 size-52 rounded-full bg-[#3f7f8c]"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 22,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopover, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopoverTrigger, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Home01Icon }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 25,
				columnNumber: 11
			}, this), lit ? `${lit} lights on` : "All dark"] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 24,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopoverContent, {
				className: "w-80",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopoverTitle, { children: "Home" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 29,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassControlCenter, {
					variant: "bare",
					"aria-label": "Home",
					children: [
						rooms.map(({ id, label, icon }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassControlSlider, {
							label,
							tone: "orange",
							icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 32,
								columnNumber: 78
							}, this),
							value: light[id],
							onValueChange: (next) => setLight((was) => ({
								...was,
								[id]: next
							}))
						}, id, false, {
							fileName: _jsxFileName,
							lineNumber: 32,
							columnNumber: 15
						}, this)),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassControlToggle, {
							label: "Night",
							icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Moon02Icon }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 34,
								columnNumber: 53
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 34,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassControlToggle, {
							label: "Blinds",
							icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Sun03Icon }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 35,
								columnNumber: 54
							}, this),
							defaultPressed: true
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 35,
							columnNumber: 13
						}, this),
						rooms.slice(0, 2).map(({ id, label, icon }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassControlToggle, {
							columns: 2,
							tone: "orange",
							label,
							description: light[id] ? `${light[id]}%` : "Off",
							icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 37,
								columnNumber: 140
							}, this),
							pressed: light[id] > 0,
							onPressedChange: (on) => setLight((was) => ({
								...was,
								[id]: on ? 80 : 0
							}))
						}, id, false, {
							fileName: _jsxFileName,
							lineNumber: 37,
							columnNumber: 15
						}, this)),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassControlSlider, {
							orientation: "horizontal",
							label: "Music",
							icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: VolumeHighIcon }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 39,
								columnNumber: 78
							}, this),
							defaultValue: 30
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 39,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 30,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 28,
				columnNumber: 9
			}, this)] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 23,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 20,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
