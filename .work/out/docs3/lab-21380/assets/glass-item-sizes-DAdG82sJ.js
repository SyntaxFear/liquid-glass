import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as GlassFileThumb } from "./glass-file-CnOHCeKk.js";
import { t as GlassCopyButton } from "./glass-copy-button-BTKpyTWR.js";
import { n as GlassItemGroup, t as GlassItem } from "./glass-item-Rmg1cnYV.js";
import { t as Progress } from "./Progress-CDN5uKCt.js";
//#region src/docs/demos/glass-item-sizes.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-item-sizes.tsx";
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-md flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassItemGroup, {
				size: "sm",
				"aria-label": "Codes",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassItem, {
					title: "Gate",
					meta: "B14"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 13,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassItem, {
					title: "Booking",
					meta: "NX-4821",
					actions: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCopyButton, {
						variant: "soft",
						size: "sm",
						iconOnly: true,
						value: "NX-4821",
						label: "Copy the booking"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 14,
						columnNumber: 60
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 14,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 12,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassItemGroup, {
				"aria-label": "Files",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassItem, {
						media: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFileThumb, { file: { name: "Tickets.pdf" } }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 17,
							columnNumber: 27
						}, this),
						title: "Tickets.pdf",
						description: "2 pages, 340 KB",
						actions: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCopyButton, {
							variant: "soft",
							size: "md",
							value: "https://tide.app/f/7QK2",
							label: "Copy link"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 17,
							columnNumber: 137
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 17,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassItem, {
						media: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFileThumb, { file: { name: "Harbour at night.mov" } }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 18,
							columnNumber: 27
						}, this),
						title: "Harbour at night.mov",
						meta: "64%",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Progress, {
							size: "sm",
							value: 64,
							label: "",
							ariaLabel: "Harbour at night.mov",
							showValue: false
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 19,
							columnNumber: 11
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 18,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassItem, {
						disabled: true,
						media: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFileThumb, { file: { name: "Passport.jpg" } }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 21,
							columnNumber: 36
						}, this),
						title: "Passport.jpg",
						description: "Only Lucía can open it",
						meta: "1.2 MB"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 21,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 16,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassItemGroup, {
				size: "lg",
				"aria-label": "Next",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassItem, {
					href: "#ferry",
					title: "Ferry to Cacilhas",
					description: "Every twenty minutes, from pier two",
					meta: "14:20"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 24,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 23,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 11,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
