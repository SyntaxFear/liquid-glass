import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassFileUpload } from "./glass-file-upload-zDR2Gc2g.js";
//#region src/docs/demos/glass-file-upload-avatar.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-file-upload-avatar.tsx";
/** A flat portrait: hair, skin and shirt on one colour. Yours is a photo. */
var portrait = `data:image/svg+xml,${encodeURIComponent("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 80 80\"><path fill=\"#f2c14e\" d=\"M0 0h80v80H0z\"/><path fill=\"#3b2417\" d=\"M22 36c0-16 8-23 18-23s18 7 18 23v24H22z\"/><path fill=\"#f1c9a5\" d=\"M33 46h14v14H33z\"/><ellipse cx=\"40\" cy=\"36\" rx=\"13\" ry=\"15.5\" fill=\"#f1c9a5\"/><path fill=\"#3b2417\" d=\"M26 34c0-12 6-18 14-18s14 6 14 18c-4-2-6-6-7-9-5 4-14 5-21 9z\"/><path fill=\"#2f6f8f\" d=\"M12 80c1-14 11-22 21-23 3 4 11 4 14 0 10 1 20 9 21 23z\"/></svg>")}`;
/** The server: it takes two seconds. */
var send = (_, { signal, onProgress }) => new Promise((done) => {
	let share = 0;
	const timer = setInterval(() => {
		share += .05;
		if (share < 1) return onProgress(share);
		clearInterval(timer);
		done();
	}, 100);
	signal.addEventListener("abort", () => clearInterval(timer));
});
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex flex-wrap items-start justify-center gap-x-6 gap-y-10",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFileUpload, {
			variant: "avatar",
			size: "lg",
			src: portrait,
			hint: "Ana Beridze, guide",
			maxSize: 5e6,
			upload: send,
			children: "Change Ana's picture"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 27,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFileUpload, {
			variant: "avatar",
			size: "lg",
			hint: "A picture of the boat, up to 5 MB",
			maxSize: 5e6,
			upload: send,
			children: "Choose a picture of the boat"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 30,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 26,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
