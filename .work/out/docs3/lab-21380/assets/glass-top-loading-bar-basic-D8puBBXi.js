import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { n as createLoadingBar, t as GlassTopLoadingBar } from "./glass-top-loading-bar-jWSTRdR2.js";
//#region src/docs/demos/glass-top-loading-bar-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-top-loading-bar-basic.tsx";
var bar = createLoadingBar();
var pages = [
	{
		name: "Trips",
		title: "Three days in Svaneti",
		text: "Mestia, the towers of Ushguli, and the glacier under Shkhara.",
		sky: "#0f766e",
		hill: "#134e4a",
		snow: "#ccfbf1",
		takes: 1700
	},
	{
		name: "Guides",
		title: "Nino, Tariku and Ana",
		text: "They know every path, and which of them is under snow.",
		sky: "#b45309",
		hill: "#7c2d12",
		snow: "#fde68a",
		takes: 3200
	},
	{
		name: "Prices",
		title: "From 240 lari a day",
		text: "With a guide, two meals and a bed. Children pay half.",
		sky: "#1d4ed8",
		hill: "#1e3a8a",
		snow: "#dbeafe",
		takes: 60
	}
];
/** As your router or your fetch does: here is the page, after a while. */
var load = (page) => new Promise((done) => setTimeout(() => done(page), page.takes));
function Demo() {
	const [page, setPage] = (0, import_react.useState)(pages[0]);
	(0, import_react.useEffect)(() => void bar.track(load(pages[0])), []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative w-full max-w-md overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTopLoadingBar, {
				controller: bar,
				className: "absolute"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 26,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: "relative h-36 overflow-hidden",
				style: { background: page.sky },
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "absolute top-3 right-14 size-14 rounded-full",
						style: { background: page.snow }
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 28,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "absolute -bottom-20 -left-6 size-52 rounded-full",
						style: { background: page.hill }
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 29,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "absolute top-0 left-24 h-24 w-3",
						style: { background: page.snow }
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 30,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "absolute top-0 left-40 h-14 w-3",
						style: { background: page.hill }
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 31,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 27,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
						className: "text-[17px] leading-6 font-semibold",
						children: page.title
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 34,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-1 min-h-10 text-sm text-neutral-600 dark:text-neutral-400",
						children: page.text
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 35,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("nav", {
						"aria-label": "Site",
						className: "mt-4 flex gap-1",
						children: pages.map((to) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
							variant: to === page ? "quiet" : "bare",
							"aria-current": to === page ? "page" : void 0,
							onClick: async () => setPage(await bar.track(load(to))),
							children: to.name
						}, to.name, false, {
							fileName: _jsxFileName,
							lineNumber: 38,
							columnNumber: 13
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 36,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 33,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 25,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
