import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { g as Glyph } from "./glass-parts-DyUxHPok.js";
import { n as GlassLightboxAction, r as GlassLightboxImage, t as GlassLightbox } from "./glass-lightbox-C_NJDJpc.js";
//#region src/docs/demos/glass-lightbox-video.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-lightbox-video.tsx";
var SEA = "<path fill=\"#f6b38b\" d=\"M0 0h160v90H0z\"/><path fill=\"#f9cba0\" d=\"M0 30h160v28H0z\"/><circle cx=\"118\" cy=\"34\" r=\"10\" fill=\"#fff1c9\"/>";
var BOAT = "<path fill=\"#fdf6ea\" d=\"M62 28v30h20c-2-14-10-25-20-30zm-3 7v23H46c1-10 6-18 13-23z\"/><path fill=\"#c8402f\" d=\"M42 61h46c-3 7-8 9-12 9H52c-5 0-9-4-10-9z\"/>";
var WAVES = "<path fill=\"#2f6f8f\" d=\"M-20 64c10-4 10 4 20 0s10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0 10 4 20 0v40H-20z\"/>";
/** The still: a flat picture where you would have the first frame. */
var still = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 160 90">${SEA}${BOAT}${WAVES}</svg>`)}`;
/** Where you would have `<video src="/boat.mp4" controls autoPlay />`: the same picture, moving. */
function Player() {
	const [plays, setPlays] = (0, import_react.useState)(true);
	const state = plays ? "" : "[animation-play-state:paused]!";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("style", { children: "@keyframes boat{50%{transform:translateY(3px) rotate(3deg)}}@keyframes waves{to{transform:translateX(20px)}}" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 19,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
				viewBox: "0 0 160 90",
				"aria-label": "A boat on the waves",
				role: "img",
				className: "size-full",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("g", { dangerouslySetInnerHTML: { __html: SEA } }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 21,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("g", {
						className: `origin-[64px_66px] motion-safe:[animation:boat_3s_ease-in-out_infinite] ${state}`,
						dangerouslySetInnerHTML: { __html: BOAT }
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 22,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("g", {
						className: `motion-safe:[animation:waves_2.4s_linear_infinite] ${state}`,
						dangerouslySetInnerHTML: { __html: WAVES }
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 23,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 20,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLightboxAction, {
				label: plays ? "Pause" : "Play",
				onClick: () => setPlays(!plays),
				className: "absolute! bottom-3 left-3",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: plays ? "pause" : "play" }, String(plays), false, {
					fileName: _jsxFileName,
					lineNumber: 26,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 25,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 18,
		columnNumber: 5
	}, this);
}
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLightbox, {
		label: "Video",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLightboxImage, {
			src: still,
			alt: "A boat on the waves",
			caption: "Off Batumi, twelve seconds.",
			video: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Player, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 37,
				columnNumber: 110
			}, this),
			className: "aspect-video w-full max-w-sm"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 37,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 36,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
