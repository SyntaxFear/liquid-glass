import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { t as GlassTableOfContents } from "./glass-table-of-contents-CmpSp8xL.js";
//#region src/docs/demos/glass-table-of-contents-long.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-table-of-contents-long.tsx";
var DAYS = [
	"Tbilisi",
	"Mtskheta",
	"Gori",
	"Kutaisi",
	"Mestia",
	"Ushguli",
	"Zugdidi",
	"Batumi",
	"Akhaltsikhe",
	"Vardzia",
	"Borjomi",
	"Telavi"
];
var HOURS = ["Morning", "Evening"];
var chapters = DAYS.flatMap((town, day) => [{
	id: `day-${day + 1}`,
	label: `Day ${day + 1}, ${town}`,
	level: 2
}, ...HOURS.map((hour) => ({
	id: `day-${day + 1}-${hour.toLowerCase()}`,
	label: hour,
	level: 3
}))]);
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
		className: "h-96 w-full max-w-2xl overflow-clip",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: `flex h-full gap-6 overflow-y-auto px-5 sm:gap-8 sm:px-7 ${NO_BARS}`,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
				id: "itinerary",
				className: "min-w-0 flex-1 pt-6 pb-10",
				children: chapters.map(({ id, label, level }, i) => {
					return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
						className: "mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(level === 2 ? "h2" : "h3", {
							id,
							className: `scroll-mt-6 text-pretty ${level === 2 ? "text-lg leading-6 font-semibold" : "text-[15px] leading-5 font-medium"}`,
							children: label
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 24,
							columnNumber: 17
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							"aria-hidden": true,
							className: "mt-3 space-y-2.5",
							children: [
								100,
								92,
								97,
								60
							].slice(0, 2 + i % 3).map((width, line) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "block h-2 rounded-full bg-current/10",
								style: { width: `${width}%` }
							}, line, false, {
								fileName: _jsxFileName,
								lineNumber: 30,
								columnNumber: 21
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 28,
							columnNumber: 17
						}, this)]
					}, id, true, {
						fileName: _jsxFileName,
						lineNumber: 23,
						columnNumber: 15
					}, this);
				})
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 19,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableOfContents, {
				items: chapters,
				from: "#itinerary",
				label: "The trip",
				progress: true,
				size: "sm",
				hash: false,
				className: "max-h-[21rem] w-36 sm:w-44"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 37,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 18,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 39,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 17,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
