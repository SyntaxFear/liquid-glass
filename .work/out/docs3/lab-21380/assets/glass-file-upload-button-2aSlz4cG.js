import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassFileUpload } from "./glass-file-upload-zDR2Gc2g.js";
//#region src/docs/demos/glass-file-upload-button.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-file-upload-button.tsx";
var receipt = new File(["".padEnd(84e3)], "Fish house, 8 May.pdf", { type: "application/pdf" });
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		className: "w-full max-w-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
				className: "text-[17px] leading-6 font-semibold text-neutral-900 dark:text-white",
				children: "Dinner in Batumi"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 10,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "mt-0.5 mb-4 text-sm leading-5 text-neutral-600 dark:text-neutral-400",
				children: "Shared by Mateo, Yuki and Ana. 186 GEL"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 11,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFileUpload, {
				variant: "button",
				multiple: true,
				accept: "image/*,.pdf",
				hint: "Receipts, up to 5 MB",
				maxSize: 5e6,
				defaultValue: [receipt],
				className: "w-full"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 12,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 9,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
