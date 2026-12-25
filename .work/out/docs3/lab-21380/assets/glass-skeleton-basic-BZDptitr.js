import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { t as GlassSkeleton } from "./glass-skeleton-Ci6N_zrD.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
//#region src/docs/demos/glass-skeleton-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-skeleton-basic.tsx";
var trip = {
	title: "Three days under Kazbek",
	about: "By jeep to Stepantsminda, then on foot to the glacier and back over the Arsha pass, with two nights in a hut.",
	guide: "Nino Beridze",
	note: "Guide, speaks English"
};
/** The valley, in flat shapes. */
var Picture = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	"aria-hidden": true,
	viewBox: "0 0 320 144",
	preserveAspectRatio: "xMidYMid slice",
	className: "size-full",
	children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
			fill: "#bfe0f5",
			d: "M0 0h320v144H0z"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 19,
			columnNumber: 5
		}, void 0),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
			cx: "250",
			cy: "34",
			r: "14",
			fill: "#fff"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 20,
			columnNumber: 5
		}, void 0),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
			fill: "#7f9bb3",
			d: "m0 104 58-52 40 34 62-70 70 78 30-26 60 50v26H0z"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 21,
			columnNumber: 5
		}, void 0),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
			fill: "#fff",
			d: "m160 16 24 27-13 6-11-7-12 9-11-10z"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 22,
			columnNumber: 5
		}, void 0),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
			fill: "#4e8a5b",
			d: "M0 112c60-20 110-8 160 2s110 6 160-10v40H0z"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 23,
			columnNumber: 5
		}, void 0)
	]
}, void 0, true, {
	fileName: _jsxFileName,
	lineNumber: 18,
	columnNumber: 3
}, void 0);
function Demo() {
	const [shown, setShown] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (shown) return;
		const id = setTimeout(() => setShown(trip), 3e3);
		return () => clearTimeout(id);
	}, [shown]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-xs flex-col items-center gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
			className: "w-full p-2",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSkeleton, {
				loading: !shown,
				label: "Loading the trip",
				fallback: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSkeleton, {
					shape: "block",
					className: "h-36 rounded-[12px]"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 45,
					columnNumber: 15
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "block px-2 pt-4 pb-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSkeleton, { className: "w-4/5 text-[17px] leading-6" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 47,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSkeleton, {
							lines: 3,
							className: "mt-1 text-sm"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 48,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "mt-4 flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSkeleton, {
								shape: "circle",
								className: "size-10"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 50,
								columnNumber: 19
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSkeleton, { className: "w-1/2 text-sm" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 52,
									columnNumber: 21
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSkeleton, { className: "w-3/4 text-[13px] leading-5" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 53,
									columnNumber: 21
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 51,
								columnNumber: 19
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 49,
							columnNumber: 17
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 46,
					columnNumber: 15
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 44,
					columnNumber: 13
				}, this),
				children: shown && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "h-36 overflow-hidden rounded-[12px]",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Picture, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 63,
						columnNumber: 17
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 62,
					columnNumber: 15
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "px-2 pt-4 pb-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
							className: "text-[17px] leading-6 font-semibold",
							children: shown.title
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 66,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-1 text-sm opacity-70",
							children: shown.about
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 67,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-4 flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
								"aria-hidden": true,
								name: shown.guide,
								size: "lg"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 69,
								columnNumber: 19
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-sm font-medium",
								children: shown.guide
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 71,
								columnNumber: 21
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-[13px] leading-5 opacity-70",
								children: shown.note
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 72,
								columnNumber: 21
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 70,
								columnNumber: 19
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 68,
							columnNumber: 17
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 65,
					columnNumber: 15
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 61,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 40,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 39,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			size: "sm",
			onClick: () => setShown(null),
			children: "Load again"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 80,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 38,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
