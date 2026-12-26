import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassChip } from "./glass-chip-D4VuKj53.js";
import { n as GlassDescriptionList, t as GlassDescriptionItem } from "./glass-description-list-Bah2qcKH.js";
//#region src/docs/demos/glass-description-list-columns.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-description-list-columns.tsx";
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDescriptionList, {
		columns: 3,
		className: "max-w-3xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDescriptionItem, {
				label: "Status",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChip, {
					size: "sm",
					tone: "green",
					dot: true,
					children: "Paid"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 10,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 9,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDescriptionItem, {
				label: "Total",
				children: "$1,480.00"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 14,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDescriptionItem, {
				label: "Paid with",
				children: "Visa 4821"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 15,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDescriptionItem, {
				label: "Guest",
				children: "Mateo Silva"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 16,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDescriptionItem, {
				label: "Email",
				copy: true,
				children: "mateo@tide.app"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 17,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDescriptionItem, { label: "Phone" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 20,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDescriptionItem, {
				label: "Note",
				wide: true,
				children: "Two of us eat no meat, and one is afraid of dogs. We come with the last ferry on Friday, so please leave the key with the neighbour."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 21,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 8,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
