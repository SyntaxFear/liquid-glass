import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as GlassAttachmentGroup, t as GlassAttachment } from "./glass-attachment-C0eYMxJD.js";
//#region src/docs/demos/glass-attachment-states.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-attachment-states.tsx";
var tower = `data:image/svg+xml,${encodeURIComponent("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"800\" height=\"800\" viewBox=\"0 0 80 80\"><path fill=\"#cfe3ee\" d=\"M0 0h80v80H0z\"/><path fill=\"#7a9bb0\" d=\"m0 60 24-34 16 18 14-22 26 38v20H0z\"/><path fill=\"#6d5a45\" d=\"M33 26h16v54H33z\"/><path fill=\"#4d3f30\" d=\"M31 22h20v6H31zm7 14h6v8h-6z\"/></svg>")}`;
function Demo() {
	const [picture, setPicture] = (0, import_react.useState)({ status: "failed" });
	const [table, setTable] = (0, import_react.useState)({ status: "failed" });
	const timers = (0, import_react.useRef)([]);
	(0, import_react.useEffect)(() => () => timers.current.forEach(clearInterval), []);
	const send = (set) => {
		let progress = 0;
		set({
			status: "uploading",
			progress
		});
		const timer = window.setInterval(() => {
			progress = Math.min(1, progress + .07);
			set(progress < 1 ? {
				status: "uploading",
				progress
			} : {});
			if (progress === 1) clearInterval(timer);
		}, 120);
		timers.current.push(timer);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAttachmentGroup, {
		"aria-label": "On their way",
		className: "w-full max-w-lg justify-center text-neutral-900 dark:text-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAttachment, {
				file: { name: "Tower in Mestia.jpg" },
				src: tower,
				status: "uploading",
				progress: .6
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 28,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAttachment, {
				file: { name: "Tower, from the back.jpg" },
				src: tower,
				status: "uploading"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 29,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAttachment, {
				file: { name: "Tower at noon.jpg" },
				src: tower,
				...picture,
				onRetry: () => send(setPicture)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 30,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAttachment, {
				file: {
					name: "The walk.gpx",
					size: 48e3
				},
				variant: "tile"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 31,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAttachment, {
				file: {
					name: "Insurance.pdf",
					size: 86e4
				},
				status: "uploading",
				progress: .35
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 32,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAttachment, {
				file: {
					name: "Who pays for what.xlsx",
					size: 48e3
				},
				errorLabel: "No signal",
				...table,
				onRetry: () => send(setTable)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 33,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 27,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
