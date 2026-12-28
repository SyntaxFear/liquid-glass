import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassSkeleton } from "./glass-skeleton-Ci6N_zrD.js";
import { n as GlassHoverCardContent, r as GlassHoverCardTrigger, t as GlassHoverCard } from "./glass-hover-card-ClVr6WvA.js";
//#region src/docs/demos/glass-hover-card-loading.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-hover-card-loading.tsx";
var place = {
	title: "The hut at 3,653 metres",
	about: "An old weather station under the glacier. Forty beds, one stove, and water from the snow. Nobody books: whoever comes first sleeps inside."
};
/** The hut under the mountain, in flat shapes. */
var Picture = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	"aria-hidden": true,
	viewBox: "0 0 256 112",
	preserveAspectRatio: "xMidYMid slice",
	className: "h-28 w-full rounded-[10px]",
	children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
			fill: "#bfe0f5",
			d: "M0 0h256v112H0z"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 15,
			columnNumber: 5
		}, void 0),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
			fill: "#8ea6bb",
			d: "M0 92 96 14l44 40 26-22 90 62v18H0z"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 16,
			columnNumber: 5
		}, void 0),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
			fill: "#fff",
			d: "m96 14 30 27-14 5-14-7-15 9-9-16z"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 17,
			columnNumber: 5
		}, void 0),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
			fill: "#c8553d",
			d: "M150 78h58l-8-14h-42z"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 18,
			columnNumber: 5
		}, void 0),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
			fill: "#f4ede1",
			d: "M154 78h50v20h-50z"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 19,
			columnNumber: 5
		}, void 0),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
			fill: "#3b4a57",
			d: "M172 84h12v14h-12z"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 20,
			columnNumber: 5
		}, void 0),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
			fill: "#fff",
			d: "M0 98c60-8 170-8 256 0v14H0z"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 21,
			columnNumber: 5
		}, void 0)
	]
}, void 0, true, {
	fileName: _jsxFileName,
	lineNumber: 14,
	columnNumber: 3
}, void 0);
/** What the card holds is made when it opens: this is the moment to ask for it. */
function Preview() {
	const [found, setFound] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const id = setTimeout(() => setFound(place), 900);
		return () => clearTimeout(id);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSkeleton, {
		loading: !found,
		lines: 2,
		label: "Loading the place",
		className: "text-sm",
		children: found && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "flex flex-col gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Picture, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 36,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "mt-1 font-semibold",
					children: found.title
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 37,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: found.about }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 38,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 35,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 33,
		columnNumber: 5
	}, this);
}
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex h-[22rem] w-full max-w-md justify-center pt-10",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassHoverCard, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
			className: "text-[17px] leading-7 text-neutral-900 dark:text-white",
			children: [
				"We sleep in ",
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassHoverCardTrigger, {
					href: "#hut",
					children: "the old weather station"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 52,
					columnNumber: 23
				}, this),
				"."
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 51,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassHoverCardContent, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Preview, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 55,
			columnNumber: 11
		}, this) }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 54,
			columnNumber: 9
		}, this)] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 50,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 49,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
