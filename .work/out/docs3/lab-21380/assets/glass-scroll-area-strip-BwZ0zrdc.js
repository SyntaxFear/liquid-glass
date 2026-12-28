import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassScrollArea } from "./glass-scroll-area-ieZp-h5y.js";
//#region src/docs/demos/glass-scroll-area-strip.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-scroll-area-strip.tsx";
/** A flat picture where you would have a photo: a window, and what is seen from it. */
var view = (wall, sky, far, near, sun) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 120 80"><path fill="${wall}" d="M0 0h120v80H0z"/><path fill="${sky}" d="M28 12h64v48H28z"/><circle cx="74" cy="26" r="6" fill="${sun}"/><path fill="${far}" d="m28 46 14-13 12 9 14-15 24 21v12H28z"/><path fill="${near}" d="M28 52h64v8H28z"/><path fill="#fff" d="M26 10h68v3H26zm0 49h68v4H26zm0-49h3v52h-3zm65 0h3v52h-3zM58.500 12h3v48h-3z"/></svg>`)}`;
var rooms = [
	{
		name: "Harbour room",
		price: "€120",
		src: view("#e9d8c4", "#a9d6e5", "#7fa3a8", "#2f6f8f", "#fff4d2")
	},
	{
		name: "Room at the back",
		price: "€95",
		src: view("#d5dfcf", "#dcebd8", "#8fb08a", "#56805c", "#fff4d2")
	},
	{
		name: "Under the roof",
		price: "€110",
		src: view("#e6c9bd", "#f6b38b", "#b0607a", "#6b3f63", "#fff1c9")
	},
	{
		name: "The corner",
		price: "€140",
		src: view("#cfd8e6", "#bcd3f0", "#8a9cc4", "#4d5f8f", "#ffffff")
	},
	{
		name: "Garden room",
		price: "€105",
		src: view("#e8e0c6", "#cfe8dc", "#9dbd7c", "#5d7f3f", "#fff4d2")
	},
	{
		name: "Old kitchen",
		price: "€130",
		src: view("#dccfe0", "#4b3b73", "#7b5a9c", "#31264f", "#ffe2a8")
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "w-full max-w-xl text-sm leading-5 text-neutral-900 dark:text-white",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
			id: "rooms",
			className: "mb-3 text-[17px] leading-6 font-semibold",
			children: "Rooms from 12 June"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 24,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollArea, {
			orientation: "horizontal",
			arrows: true,
			snap: "start",
			"aria-labelledby": "rooms",
			contentClassName: "gap-3",
			children: rooms.map(({ name, price, src }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("figure", {
				className: "w-44",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
					src,
					alt: `The view from the window of ${name}`,
					className: "aspect-[3/2] w-full rounded-2xl object-cover"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 30,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("figcaption", {
					className: "mt-2 px-1",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "block font-medium",
						children: name
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 32,
						columnNumber: 15
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "block text-neutral-600 dark:text-neutral-400",
						children: [price, " a night"]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 33,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 31,
					columnNumber: 13
				}, this)]
			}, name, true, {
				fileName: _jsxFileName,
				lineNumber: 29,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 27,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 23,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
