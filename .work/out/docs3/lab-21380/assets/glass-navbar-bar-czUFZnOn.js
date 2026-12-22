import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { d as FOCUS_INSIDE } from "./glass-parts-DyUxHPok.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { a as GlassNavbarLink, i as GlassNavbarBrand, n as GlassNavbarAction, o as GlassNavbarLinks, r as GlassNavbarActions, t as GlassNavbar } from "./glass-navbar-BlfBV5Dg.js";
//#region src/docs/demos/glass-navbar-bar.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-navbar-bar.tsx";
var issues = [
	"Night trains",
	"Harbours",
	"Borders"
];
var text = [
	"The 23:55 to Batumi leaves from the far platform, and everybody on it seems to know everybody else. Somebody has brought a watermelon. By Mtskheta it has been cut, and there is a slice of it on every knee in the carriage.",
	"You sleep in pieces. The train stops at stations that have a lamp, a bench and a dog, waits there for no reason that anybody can give, and goes on. At four the window is black, at five it is grey, and then all at once it is green and there are palms in it.",
	"Manana, who has worked this line for thirty-one years, wakes each compartment with tea and the same sentence: the sea is on the left. She has seen it, she says, about nine thousand times. She still looks.",
	"On the way back we took the day train. It is faster, it has screens, and nobody spoke to us at all."
];
function Demo() {
	const [at, setAt] = (0, import_react.useState)(issues[0]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "w-full max-w-2xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: `h-96 overflow-y-auto rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`,
			tabIndex: 0,
			role: "group",
			"aria-label": "The article",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbar, {
				variant: "bar",
				hideOnScroll: true,
				skipTo: "#slow-line",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbarBrand, {
						href: "#slow-line",
						children: "Slow Line"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 25,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbarLinks, {
						"aria-label": "Slow Line",
						children: issues.map((name) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbarLink, {
							href: "#slow-line",
							current: name === at,
							onClick: (event) => (event.preventDefault(), setAt(name)),
							children: name
						}, name, false, {
							fileName: _jsxFileName,
							lineNumber: 28,
							columnNumber: 15
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 26,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbarActions, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbarAction, { children: "Subscribe" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 34,
						columnNumber: 13
					}, this) }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 33,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 24,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
				id: "slow-line",
				className: "mx-auto max-w-lg px-6 pt-8 pb-12",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						"aria-hidden": true,
						className: "grid h-36 grid-cols-6 overflow-hidden rounded-2xl",
						children: [
							"#0b3b5c",
							"#0f766e",
							"#eab308",
							"#c2410c",
							"#be123c",
							"#4c1d95"
						].map((colour) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { style: { background: colour } }, colour, false, {
							fileName: _jsxFileName,
							lineNumber: 40,
							columnNumber: 15
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 38,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
						className: "mt-6 text-[28px] leading-9 font-semibold",
						children: "The sea is on the left"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 43,
						columnNumber: 11
					}, this),
					text.map((paragraph) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-4 text-[15px] leading-6 text-neutral-700 dark:text-neutral-300",
						children: paragraph
					}, paragraph, false, {
						fileName: _jsxFileName,
						lineNumber: 45,
						columnNumber: 13
					}, this))
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 37,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 23,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 51,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 22,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
