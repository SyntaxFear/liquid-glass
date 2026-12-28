import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassTraceSources, n as GlassCitations, t as GlassCitation } from "./glass-trace-OhHH2Cqr.js";
//#region src/docs/demos/glass-trace-citations.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-trace-citations.tsx";
/** Yours is an `<img>` of the page's favicon. */
var icon = (letter, colour) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
	className: `grid size-full place-items-center text-[10px] leading-none font-bold text-white ${colour}`,
	children: letter
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 6,
	columnNumber: 61
}, void 0);
var sources = [
	{
		title: "State of the Georgian Military Road",
		url: "https://example.com/georoad",
		site: "georoad.ge",
		icon: icon("G", "bg-red-700"),
		excerpt: "Jvari pass: open for all vehicles. Winter tyres are required above Pasanauri from the first of November."
	},
	{
		title: "Forecast for Gudauri and Stepantsminda",
		url: "https://example.com/meteo",
		site: "meteo.gov.ge",
		icon: icon("M", "bg-sky-700"),
		excerpt: "Friday: clear, −2° at sunrise, 9° at noon. Light wind from the north."
	},
	{
		title: "Kazbek in October, a week by week guide",
		url: "https://example.com/caucasus",
		icon: icon("C", "bg-emerald-700"),
		excerpt: "The last week is quiet: the huts are shut, the village is not. Bring something warm for the evening."
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-[24rem] w-full max-w-md flex-col gap-4 text-[15px] leading-6 text-neutral-900 dark:text-white",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCitations, {
			sources,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: [
				"Yes, but not early. The road is open ",
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCitation, { n: 1 }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 21,
					columnNumber: 48
				}, this),
				", and the pass is below zero until nine ",
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCitation, { n: 2 }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 21,
					columnNumber: 111
				}, this),
				". Leave Tbilisi at eight and you cross it in the sun. The huts are shut by then ",
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCitation, { n: 3 }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 21,
					columnNumber: 214
				}, this),
				", so book a room in the village."
			] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 20,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTraceSources, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 23,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 19,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 18,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
