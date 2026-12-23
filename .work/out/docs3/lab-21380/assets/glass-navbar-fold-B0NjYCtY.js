import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { d as FOCUS_INSIDE } from "./glass-parts-DyUxHPok.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
import { a as GlassNavbarLink, i as GlassNavbarBrand, n as GlassNavbarAction, o as GlassNavbarLinks, r as GlassNavbarActions, t as GlassNavbar } from "./glass-navbar-BlfBV5Dg.js";
//#region src/docs/demos/glass-navbar-fold.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-navbar-fold.tsx";
var rooms = [
	{
		name: "Today",
		beds: [
			"Room 4, Ines",
			"Room 7, Kofi",
			"Room 9, Aiko"
		]
	},
	{
		name: "Bookings",
		beds: [
			"2 May, Lars",
			"4 May, Priya",
			"11 May, Tomas"
		]
	},
	{
		name: "Guests",
		beds: [
			"Aiko, from Kobe",
			"Kofi, from Accra",
			"Ines, from Porto"
		]
	},
	{
		name: "Prices",
		beds: [
			"Single, €64",
			"Double, €92",
			"Family, €130"
		]
	}
];
function Demo() {
	const [at, setAt] = (0, import_react.useState)("Today");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "w-full max-w-[22.5rem] overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: `h-[22rem] overflow-y-auto rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`,
			tabIndex: 0,
			role: "group",
			"aria-label": "The app",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbar, {
				skipTo: null,
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbarBrand, {
						href: "#guest-house",
						children: "Casa Lume"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 24,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbarLinks, {
						"aria-label": "Casa Lume",
						children: rooms.map(({ name }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbarLink, {
							href: "#guest-house",
							current: name === at,
							onClick: (event) => (event.preventDefault(), setAt(name)),
							children: name
						}, name, false, {
							fileName: _jsxFileName,
							lineNumber: 27,
							columnNumber: 15
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 25,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbarActions, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbarAction, {
						"aria-label": "Ines Duarte",
						className: "px-0",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
							name: "Ines Duarte",
							className: "size-8"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 34,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 33,
						columnNumber: 13
					}, this) }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 32,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 23,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				id: "guest-house",
				className: "px-5 pt-6 pb-6",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
					className: "text-[22px] leading-7 font-semibold",
					children: at
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 39,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
					className: "mt-4 flex flex-col gap-3",
					children: rooms.find(({ name }) => name === at).beds.map((bed, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
						className: "flex h-24 items-end rounded-2xl p-4 font-medium text-white",
						style: { background: [
							"#0f766e",
							"#7e22ce",
							"#b45309"
						][i] },
						children: bed
					}, bed, false, {
						fileName: _jsxFileName,
						lineNumber: 42,
						columnNumber: 15
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 40,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 38,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 22,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 49,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 21,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
