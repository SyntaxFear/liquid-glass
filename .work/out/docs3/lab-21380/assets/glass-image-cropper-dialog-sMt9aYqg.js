import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassFileUpload } from "./glass-file-upload-zDR2Gc2g.js";
import { t as GlassImageCropper } from "./glass-image-cropper-D5ksclTd.js";
import { a as GlassDialogFooter, c as GlassDialogTrigger, n as GlassDialogClose, r as GlassDialogContent, s as GlassDialogTitle, t as GlassDialog } from "./glass-dialog-BFibqQsu.js";
//#region src/docs/demos/glass-image-cropper-dialog.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-image-cropper-dialog.tsx";
/** A flat portrait where you would have a photo: a guide on a hill, 1200 by 900. */
var portrait = `data:image/svg+xml,${encodeURIComponent("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1200\" height=\"900\" viewBox=\"0 0 120 90\"><path fill=\"#f2c14e\" d=\"M0 0h120v90H0z\"/><path fill=\"#e0a93b\" d=\"M0 60 34 34l24 18 26-26 36 30v34H0z\"/><path fill=\"#7a9e7e\" d=\"M0 74c30-10 80-12 120-2v18H0z\"/><path fill=\"#3b2417\" d=\"M64 40c0-11 5-16 12-16s13 5 13 16v17H64z\"/><path fill=\"#f1c9a5\" d=\"M71 47h10v10H71z\"/><ellipse cx=\"76.500\" cy=\"40\" rx=\"9\" ry=\"11\" fill=\"#f1c9a5\"/><path fill=\"#3b2417\" d=\"M67 39c0-9 4-13 10-13s10 4 10 13c-3-1-5-4-5-6-4 3-10 3-15 6z\"/><path fill=\"#2f6f8f\" d=\"M56 90c0-20 6-31 15-33 2 3 8 3 10 0 10 2 16 13 16 33z\"/></svg>")}`;
function Demo() {
	const cropper = (0, import_react.useRef)(null);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [source, setSource] = (0, import_react.useState)(portrait);
	const [picture, setPicture] = (0, import_react.useState)([]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex flex-col items-center gap-5",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFileUpload, {
			variant: "avatar",
			size: "lg",
			src: portrait,
			value: picture,
			onValueChange: ([file]) => {
				setSource(file ?? portrait);
				if (file) setOpen(true);
				else setPicture([]);
			},
			children: "Change your picture"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 22,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDialog, {
			open,
			onOpenChange: setOpen,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDialogTrigger, { children: "Crop" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 36,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDialogContent, { children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDialogTitle, { children: "Your Picture" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 38,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassImageCropper, {
					ref: cropper,
					src: source,
					shape: "round",
					minWidth: 128,
					className: "-mx-2 w-auto",
					stageClassName: "rounded-[24px]"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 40,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDialogClose, { children: "Cancel" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 42,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDialogClose, {
					variant: "solid",
					action: async () => {
						const file = await cropper.current?.getCropped({
							type: "image/webp",
							width: 512
						});
						if (file) setPicture([file]);
					},
					children: "Save"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 43,
					columnNumber: 13
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 41,
					columnNumber: 11
				}, this)
			] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 37,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 35,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 21,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
