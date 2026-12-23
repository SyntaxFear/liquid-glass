import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { r as GlassLightboxImage, t as GlassLightbox } from "./glass-lightbox-C_NJDJpc.js";
//#region src/docs/demos/glass-lightbox-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-lightbox-basic.tsx";
/** A flat picture where you would have a photo. */
var picture = (width, height, shapes) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${width * 10}" height="${height * 10}" viewBox="0 0 ${width} ${height}">${shapes}</svg>`)}`;
var trip = [
	{
		alt: "A road over a mountain pass",
		caption: "The pass above Kazbegi, an hour before the snow.",
		src: picture(180, 120, "<path fill=\"#bfe0ea\" d=\"M0 0h180v120H0z\"/><circle cx=\"142\" cy=\"28\" r=\"11\" fill=\"#fff4d2\"/><path fill=\"#8fb3c4\" d=\"m0 74 34-38 24 24 30-42 38 46 22-18 32 30v44H0z\"/><path fill=\"#fff\" d=\"m34 36 10 10-7 2-5-4-6 5-4-1zM88 18l14 17-9-2-6 5-7-6-5 4z\"/><path fill=\"#5d8a6b\" d=\"M0 84c30-14 62-8 90 0s60 8 90-4v40H0z\"/><path fill=\"#41684f\" d=\"M0 98c40-8 80 2 110 6s50 0 70-6v22H0z\"/><path fill=\"#e9e2d0\" d=\"M70 120c8-10 34-12 34-20s-28-7-28-13 16-6 24-7l3 1c-6 2-16 3-16 6s30 4 30 13-26 12-28 20z\"/><path fill=\"#c8553d\" d=\"M92 95h11v5H92zm2-4h7v4h-7z\"/>")
	},
	{
		alt: "A red and white lighthouse",
		src: picture(100, 140, "<path fill=\"#f7c59f\" d=\"M0 0h100v140H0z\"/><path fill=\"#fbe0c3\" d=\"M0 52h100v30H0z\"/><path fill=\"#2f6f8f\" d=\"M0 92h100v48H0z\"/><path fill=\"#4487a5\" d=\"M0 99h100v3H0zm0 12h100v3H0z\"/><path fill=\"#4b3b47\" d=\"M22 140c2-20 12-32 30-32s30 14 34 32z\"/><path fill=\"#fff\" d=\"M43 44h16l6 66H37z\"/><path fill=\"#c8402f\" d=\"m41.700 58 18.600 0 1.300 14H40.400zM39 86h24l1.400 14H37.800z\"/><path fill=\"#2b2b33\" d=\"M40 40h22v5H40z\"/><path fill=\"#fff4d2\" d=\"M45 29h12v11H45z\"/><path fill=\"#c8402f\" d=\"m43 29 8-9 8 9z\"/><path fill=\"#fff\" d=\"M74 30c4-5 8-3 9 0 2-3 6-4 8 0-4-1-7 0-8 3-2-3-5-4-9-3z\"/>")
	},
	{
		alt: "Three houses on a street",
		caption: "Lunch was in the red one.",
		src: picture(160, 120, "<path fill=\"#a9d6e5\" d=\"M0 0h160v120H0z\"/><path fill=\"#fdf6ea\" d=\"M18 22a8 8 0 0 1 15-3 6 6 0 0 1 9 5 5 5 0 0 1-2 9H16a6 6 0 0 1 2-11zm96-8a7 7 0 0 1 13-2 6 6 0 0 1 8 5 4 4 0 0 1-1 8h-22a5 5 0 0 1 2-11z\"/><path fill=\"#d9a441\" d=\"M8 52h44v52H8z\"/><path fill=\"#c8553d\" d=\"M52 40h50v64H52z\"/><path fill=\"#588b8b\" d=\"M102 48h46v56h-46z\"/><path fill=\"#8a5a1c\" d=\"m4 52 26-16 26 16z\"/><path fill=\"#7d2f20\" d=\"M48 40h58v5H48z\"/><path fill=\"#2f5454\" d=\"m98 48 27-14 27 14z\"/><path fill=\"#fdf6ea\" d=\"M16 60h10v13H16zm18 0h10v13H34zm26-9h9v12h-9zm17 0h9v12h-9zm17 0h5v12h-5zM60 70h9v12h-9zm34 0h5v12h-5zM110 56h10v13h-10zm20 0h10v13h-10z\"/><path fill=\"#3a2417\" d=\"M25 84h12v20H25zm50-14h13v34H75zm43 14h14v20h-14z\"/><path fill=\"#6b7f5a\" d=\"M0 104h160v16H0z\"/><path fill=\"#8fa678\" d=\"M0 104h160v3H0z\"/>")
	},
	{
		alt: "A tent under the stars",
		caption: "No signal until Sunday.",
		src: picture(120, 120, "<path fill=\"#1f2a4d\" d=\"M0 0h120v120H0z\"/><path fill=\"#2c3a66\" d=\"m0 78 26-30 18 18 24-32 26 34 26-20v72H0z\"/><circle cx=\"92\" cy=\"24\" r=\"9\" fill=\"#fdf0c8\"/><circle cx=\"96\" cy=\"21\" r=\"8\" fill=\"#1f2a4d\"/><path fill=\"#fdf0c8\" d=\"M18 18h2v2h-2zm22 10h2v2h-2zm18-16h2v2h-2zm14 20h2v2h-2zm-42-2h1v1h-1zm76 14h2v2h-2zM8 38h2v2H8z\"/><path fill=\"#16321f\" d=\"M0 88h120v32H0z\"/><path fill=\"#e7a13a\" d=\"m60 60 30 38H30z\"/><path fill=\"#b9762a\" d=\"m60 60 30 38H72z\"/><path fill=\"#fdf0c8\" d=\"m56 74 9 24H48z\"/>")
	},
	{
		alt: "Fruit on a market stall",
		src: picture(160, 110, "<path fill=\"#f3ead7\" d=\"M0 0h160v110H0z\"/><path fill=\"#c8553d\" d=\"M0 0h20v26a10 10 0 0 1-20 0zm40 0h20v26a10 10 0 0 1-20 0zm40 0h20v26a10 10 0 0 1-20 0zm40 0h20v26a10 10 0 0 1-20 0z\"/><path fill=\"#fff\" d=\"M20 0h20v26a10 10 0 0 1-20 0zm40 0h20v26a10 10 0 0 1-20 0zm40 0h20v26a10 10 0 0 1-20 0zm40 0h20v26a10 10 0 0 1-20 0z\"/><path fill=\"#8a5a1c\" d=\"M8 76h144v34H8z\"/><path fill=\"#a8712b\" d=\"M8 76h46v34H8zm98 0h46v34h-46z\"/><g fill=\"#e7863a\"><circle cx=\"20\" cy=\"72\" r=\"8\"/><circle cx=\"35\" cy=\"71\" r=\"8\"/><circle cx=\"28\" cy=\"61\" r=\"8\"/></g><g fill=\"#7a9e3f\"><circle cx=\"68\" cy=\"72\" r=\"8\"/><circle cx=\"83\" cy=\"72\" r=\"8\"/><circle cx=\"76\" cy=\"61\" r=\"8\"/><circle cx=\"96\" cy=\"71\" r=\"7\"/></g><g fill=\"#b83b4b\"><circle cx=\"118\" cy=\"72\" r=\"7\"/><circle cx=\"131\" cy=\"72\" r=\"7\"/><circle cx=\"144\" cy=\"72\" r=\"7\"/><circle cx=\"125\" cy=\"62\" r=\"7\"/><circle cx=\"138\" cy=\"62\" r=\"7\"/></g>")
	},
	{
		alt: "A boat in a bay, in the evening",
		caption: "The last evening, from the pier at Batumi.",
		src: picture(200, 110, "<path fill=\"#f6b38b\" d=\"M0 0h200v110H0z\"/><path fill=\"#f9cba0\" d=\"M0 32h200v38H0z\"/><circle cx=\"146\" cy=\"38\" r=\"13\" fill=\"#fff1c9\"/><path fill=\"#b0607a\" d=\"m0 62 32-24 22 16 26-23 38 32 28-14 54 21v20H0z\"/><path fill=\"#2f6f8f\" d=\"M0 70h200v40H0z\"/><path fill=\"#3f86a6\" d=\"M0 78h200v4H0zm0 14h200v4H0z\"/><path fill=\"#fff1c9\" d=\"M128 74h36v2h-36zm6 6h24v2h-24zm-4 7h32v2h-32z\"/><path fill=\"#fdf6ea\" d=\"M72 48v34h22c-2-15-10-28-22-34zm-3 8v26H54c1-11 7-21 15-26z\"/><path fill=\"#c8402f\" d=\"M50 85h50c-3 7-8 9-13 9H61c-6 0-10-4-11-9z\"/>")
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLightbox, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "grid w-full max-w-lg grid-cols-3 gap-2 sm:gap-3",
		children: trip.map((shot) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLightboxImage, {
			...shot,
			className: "aspect-square"
		}, shot.alt, false, {
			fileName: _jsxFileName,
			lineNumber: 46,
			columnNumber: 11
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 44,
		columnNumber: 7
	}, this) }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 43,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
