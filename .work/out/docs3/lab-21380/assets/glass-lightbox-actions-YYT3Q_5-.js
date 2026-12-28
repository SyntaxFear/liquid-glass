import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Link01Icon } from "./Link01Icon-BcbfYK2d.js";
import { n as GlassLightboxAction, r as GlassLightboxImage, t as GlassLightbox } from "./glass-lightbox-C_NJDJpc.js";
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/Download04Icon.js
var Download04Icon = [["path", {
	d: "M16.9504 12.1817C17.1981 12.814 16.5076 13.5726 15.1267 15.0899C13.6702 16.6902 12.9201 17.4904 12 17.5C11.0799 17.4904 10.3298 16.6902 8.87331 15.0899C7.49239 13.5726 6.80193 12.814 7.04964 12.1817C7.05868 12.1586 7.06851 12.1359 7.0791 12.1135C7.34928 11.542 8.24477 11.5029 10 11.5002V4.99998C10 4.53501 10 4.30253 10.0511 4.11179C10.1898 3.59414 10.5941 3.1898 11.1118 3.05111C11.3025 3 11.535 3 12 3C12.4649 3 12.6974 3 12.8882 3.05111C13.4058 3.1898 13.8102 3.59414 13.9489 4.11179C14 4.30253 14 4.53501 14 4.99998V11.5002C15.7552 11.5029 16.6507 11.542 16.9209 12.1135C16.9315 12.1359 16.9413 12.1586 16.9504 12.1817Z",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "0"
}], ["path", {
	d: "M5.00006 21H19.0001",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "1"
}]];
//#endregion
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/Tick02Icon.js
var Tick02Icon = [["path", {
	d: "M5 14L8.5 17.5L19 6.5",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "0"
}]];
//#endregion
//#region src/docs/demos/glass-lightbox-actions.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-lightbox-actions.tsx";
/** A flat picture where you would have a photo: a chair, in the colours it is sold in. */
var chair = (wall, floor, seat, side, wood) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="1200" viewBox="0 0 150 120"><path fill="${wall}" d="M0 0h150v120H0z"/><path fill="${floor}" d="M0 88h150v32H0z"/><path fill="${wood}" d="m46 78-6 32h5l8-32zm52 0 8 32h5l-6-32zM56 78l-2 20h4l3-20zm34 0 3 20h4l-2-20z"/><path fill="${seat}" d="M48 22c0-6 4-9 10-9h34c6 0 10 3 10 9l3 42H45z"/><path fill="${side}" d="M36 48c6-2 11 1 12 8l1 10h52l1-10c1-7 6-10 12-8l-5 28c-1 5-4 8-9 8H50c-5 0-8-3-9-8z"/></svg>`)}`;
var views = [
	{
		alt: "The chair in red",
		caption: "Brick, in wool.",
		src: chair("#e9e2d6", "#cdbfa8", "#c8553d", "#a9442f", "#6b4a2b")
	},
	{
		alt: "The chair in green",
		caption: "Moss, in wool.",
		src: chair("#e4e8dd", "#c3c9b2", "#5d8a6b", "#47705a", "#6b4a2b")
	},
	{
		alt: "The chair in yellow",
		caption: "Straw, in linen.",
		src: chair("#dfe6ea", "#b9c6cc", "#d9a441", "#b9862c", "#4a3524")
	},
	{
		alt: "The chair in blue",
		caption: "Dusk, in linen.",
		src: chair("#efe3dc", "#d4beb1", "#3f6f9f", "#315a83", "#8a5a1c")
	},
	{
		alt: "The chair in dark grey",
		caption: "Slate, in wool.",
		src: chair("#e6e6e8", "#c5c5ca", "#4a4d57", "#393b44", "#8a5a1c")
	}
];
/** What stands beside Close, for the picture that is open. */
function Actions({ src, alt }) {
	const [copied, setCopied] = (0, import_react.useState)("");
	const copy = async () => {
		await navigator.clipboard.writeText(`https://example.com/chair#${alt.split(" ").at(-1)}`);
		setCopied(src);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLightboxAction, {
		label: "Copy link",
		onClick: copy,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: copied === src ? Tick02Icon : Link01Icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 31,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 30,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLightboxAction, {
		label: "Download",
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
			href: src,
			download: `${alt}.svg`,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Download04Icon }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 35,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 34,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 33,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 29,
		columnNumber: 5
	}, this);
}
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLightbox, {
		actions: (picture) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Actions, { ...picture }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 46,
			columnNumber: 42
		}, this),
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "grid w-full max-w-md grid-cols-3 grid-rows-2 gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLightboxImage, {
					...views[0],
					className: "col-span-2 row-span-2 aspect-square"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 48,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLightboxImage, { ...views[1] }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 49,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLightboxImage, {
					...views[2],
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
						src: views[2].src,
						alt: views[2].alt,
						className: "size-full object-cover"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 51,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "absolute inset-0 grid place-items-center bg-black/55 text-lg backdrop-blur-md font-semibold text-white",
						children: ["+", views.length - 3]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 52,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 50,
					columnNumber: 9
				}, this),
				views.slice(3).map((view) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLightboxImage, {
					...view,
					className: "hidden"
				}, view.alt, false, {
					fileName: _jsxFileName,
					lineNumber: 55,
					columnNumber: 11
				}, this))
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 47,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 46,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
