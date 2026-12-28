import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { n as GlassAttachmentGroup, t as GlassAttachment } from "./glass-attachment-C0eYMxJD.js";
//#region src/docs/demos/glass-attachment-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-attachment-basic.tsx";
/** A flat picture where you would have a photo. */
var picture = (shapes) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 120 90">${shapes}</svg>`)}`;
var all = [
	{
		file: {
			name: "Harbour in the evening.jpg",
			size: 24e5
		},
		alt: "A harbour in the evening",
		src: picture("<path fill=\"#f6b38b\" d=\"M0 0h120v90H0z\"/><circle cx=\"84\" cy=\"34\" r=\"10\" fill=\"#fff1c9\"/><path fill=\"#b0607a\" d=\"m0 54 22-20 16 14 20-22 28 28 34-14v20H0z\"/><path fill=\"#2f6f8f\" d=\"M0 58h120v32H0z\"/><path fill=\"#fdf6ea\" d=\"M44 38v26h18c-2-12-9-22-18-26z\"/><path fill=\"#c8402f\" d=\"M30 66h38c-3 6-7 8-11 8H41c-6 0-9-3-11-8z\"/>")
	},
	{
		file: {
			name: "The street.png",
			size: 11e5
		},
		alt: "Three houses on a street",
		src: picture("<path fill=\"#a9d6e5\" d=\"M0 0h120v90H0z\"/><path fill=\"#d9a441\" d=\"M6 36h34v42H6z\"/><path fill=\"#c8553d\" d=\"M40 26h38v52H40z\"/><path fill=\"#588b8b\" d=\"M78 34h36v44H78z\"/><path fill=\"#fdf6ea\" d=\"M13 44h8v10h-8zm14 0h8v10h-8zm20-8h8v10h-8zm15 0h8v10h-8zm22 8h8v10h-8zm15 0h8v10h-8z\"/><path fill=\"#3a2417\" d=\"M18 62h10v16H18zm36-10h11v26H54zm36 12h11v14H90z\"/><path fill=\"#6b7f5a\" d=\"M0 78h120v12H0z\"/>")
	},
	{ file: {
		name: "Boarding passes, Ana and Mateo, Tbilisi to Lisbon.pdf",
		size: 312e3
	} }
];
function Demo() {
	const [files, setFiles] = (0, import_react.useState)(all);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-36 w-full max-w-md items-center justify-center text-neutral-900 dark:text-white",
		children: files.length ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAttachmentGroup, {
			"aria-label": "Attachments",
			children: files.map((one) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAttachment, {
				...one,
				onRemove: () => setFiles((before) => before.filter((other) => other !== one))
			}, one.file.name, false, {
				fileName: _jsxFileName,
				lineNumber: 32,
				columnNumber: 13
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 30,
			columnNumber: 9
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			size: "sm",
			onClick: () => setFiles(all),
			children: "Bring them back"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 36,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 28,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
