import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { n as signatureToPng, r as signatureToSvg, t as GlassSignaturePad } from "./glass-signature-pad-Clc_5bw0.js";
//#region src/docs/demos/glass-signature-pad-kept.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-signature-pad-kept.tsx";
/** Hands the browser a file to save. */
var save = (name, address) => Object.assign(document.createElement("a"), {
	download: name,
	href: address
}).click();
function Demo() {
	const [signature, setSignature] = (0, import_react.useState)({ text: "Lucía Ortega" });
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-2xl flex-col items-center gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSignaturePad, {
			"aria-label": "Signature of the tenant",
			value: signature,
			onValueChange: setSignature,
			className: "h-52 w-[28rem] max-w-full"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 15,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex max-w-full flex-wrap items-center justify-center gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSignaturePad, {
				readOnly: true,
				"aria-label": "The same, on the contract",
				value: signature,
				className: "h-32 w-56"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 17,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
					disabled: !signature,
					onClick: () => save("signature.png", signatureToPng(signature, { scale: 3 })),
					children: "PNG"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 19,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
					disabled: !signature,
					onClick: () => save("signature.svg", `data:image/svg+xml,${encodeURIComponent(signatureToSvg(signature))}`),
					children: "SVG"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 22,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 18,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 16,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 14,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
