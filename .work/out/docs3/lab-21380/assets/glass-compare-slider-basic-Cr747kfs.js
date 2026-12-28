import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassCompareSlider } from "./glass-compare-slider-C902au12.js";
//#region src/docs/demos/glass-compare-slider-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-compare-slider-basic.tsx";
/** A flat picture where you would have a photo: the same bay, at noon and in the evening. */
var bay = (sky, haze, sun, far, near, sea, light, sail, hull, houses) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1200" viewBox="0 0 180 120"><path fill="${sky}" d="M0 0h180v120H0z"/><path fill="${haze}" d="M0 36h180v38H0z"/><circle cx="132" cy="38" r="13" fill="${sun}"/><path fill="${far}" d="m0 66 28-26 20 17 22-24 34 33 24-15 52 22v20H0z"/><path fill="${near}" d="m0 78 24-16 26 14 30-18 28 20z"/><path fill="${houses}" d="M12 66h7v10h-7zm10-4h6v14h-6zm9 5h7v9h-7z"/><path fill="${sea}" d="M0 74h180v46H0z"/><path fill="${light}" d="M112 80h38v2h-38zm6 7h26v2h-26zm-4 8h34v2h-34zM16 92h30v2H16zm12 10h24v2H28z"/><path fill="${sail}" d="M70 54v34h22c-2-15-10-28-22-34zm-3 8v26H53c1-11 6-20 14-26z"/><path fill="${hull}" d="M49 91h49c-3 7-8 9-13 9H60c-6 0-10-4-11-9z"/></svg>`)}`;
var noon = bay("#8fcbe8", "#c4e6f2", "#fff7dc", "#8aa88f", "#5d8a6b", "#2b8fb8", "#8fd3e8", "#ffffff", "#d9483a", "#fdf6ea");
var evening = bay("#4b3b73", "#e88a6a", "#ffe2a8", "#7b3f5e", "#4a2b4d", "#1f3f66", "#f2a878", "#f7d9c0", "#8a2f38", "#ffd27a");
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCompareSlider, {
		before: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
			src: noon,
			alt: "A boat in a bay, at noon"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 18,
			columnNumber: 15
		}, this),
		after: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
			src: evening,
			alt: "The same bay, in the evening"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 19,
			columnNumber: 14
		}, this),
		beforeLabel: "Noon",
		afterLabel: "Evening",
		className: "aspect-[3/2] max-w-xl"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 17,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
