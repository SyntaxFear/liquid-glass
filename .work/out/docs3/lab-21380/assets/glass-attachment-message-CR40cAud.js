import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassLightbox } from "./glass-lightbox-C_NJDJpc.js";
import { n as GlassAttachmentGroup, t as GlassAttachment } from "./glass-attachment-C0eYMxJD.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
import { t as GlassMessage } from "./glass-message-BI6AT6g6.js";
//#region src/docs/demos/glass-attachment-message.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-attachment-message.tsx";
/** Flat pictures where you would have photos. */
var picture = (shapes) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 120 90">${shapes}</svg>`)}`;
var pass = picture("<path fill=\"#bfe0ea\" d=\"M0 0h120v90H0z\"/><circle cx=\"94\" cy=\"20\" r=\"8\" fill=\"#fff4d2\"/><path fill=\"#8fb3c4\" d=\"m0 58 24-30 16 18 20-32 26 36 14-14 20 24v30H0z\"/><path fill=\"#fff\" d=\"m60 14 9 13-6-1-4 4-5-5-3 3z\"/><path fill=\"#5d8a6b\" d=\"M0 64c30-10 80 8 120-4v30H0z\"/>");
var hut = picture("<path fill=\"#1f2a4d\" d=\"M0 0h120v90H0z\"/><path fill=\"#2c3a66\" d=\"m0 60 30-28 20 16 22-26 48 38v30H0z\"/><circle cx=\"96\" cy=\"18\" r=\"7\" fill=\"#fdf0c8\"/><path fill=\"#16321f\" d=\"M0 68h120v22H0z\"/><path fill=\"#6d4a35\" d=\"M42 50h36v22H42z\"/><path fill=\"#8a3b2c\" d=\"m36 50 24-16 24 16z\"/><path fill=\"#fdf0c8\" d=\"M54 56h12v16H54z\"/>");
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLightbox, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "w-full max-w-md",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessage, {
			name: "Kwame Mensah",
			avatar: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
				name: "Kwame Mensah",
				"aria-hidden": true
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 19,
				columnNumber: 19
			}, this),
			time: "17:20",
			attachments: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAttachmentGroup, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAttachment, {
				file: { name: "IMG_2041.jpg" },
				src: pass,
				alt: "The pass, with a little snow",
				className: "h-36 w-48"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 23,
				columnNumber: 15
			}, this) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 22,
				columnNumber: 13
			}, this),
			children: "The pass is behind us."
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 17,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessage, {
			from: "me",
			time: "17:32",
			status: "sent",
			attachments: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAttachmentGroup, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAttachment, {
				file: { name: "IMG_0077.jpg" },
				src: hut,
				alt: "The hut at night",
				size: "lg"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 35,
				columnNumber: 15
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAttachment, {
				file: {
					name: "Beds for three.pdf",
					size: 86e3
				},
				href: "#beds"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 36,
				columnNumber: 15
			}, this)] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 34,
				columnNumber: 13
			}, this),
			children: "And this is where you sleep"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 29,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 16,
		columnNumber: 7
	}, this) }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 15,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
