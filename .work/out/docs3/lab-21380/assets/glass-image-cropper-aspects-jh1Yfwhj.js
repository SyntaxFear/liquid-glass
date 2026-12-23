import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as GlassImageCropper } from "./glass-image-cropper-D5ksclTd.js";
import { o as GlassTabs } from "./glass-tabs-D7UXpsOF.js";
//#region src/docs/demos/glass-image-cropper-aspects.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-image-cropper-aspects.tsx";
/** A flat picture where you would have a photo: a street with three houses, 1600 by 1200. */
var street = `data:image/svg+xml,${encodeURIComponent("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1600\" height=\"1200\" viewBox=\"0 0 160 120\"><path fill=\"#a9d6e5\" d=\"M0 0h160v120H0z\"/><path fill=\"#fdf6ea\" d=\"M18 22a8 8 0 0 1 15-3 6 6 0 0 1 9 5 5 5 0 0 1-2 9H16a6 6 0 0 1 2-11zm96-8a7 7 0 0 1 13-2 6 6 0 0 1 8 5 4 4 0 0 1-1 8h-22a5 5 0 0 1 2-11z\"/><path fill=\"#d9a441\" d=\"M8 52h44v52H8z\"/><path fill=\"#c8553d\" d=\"M52 40h50v64H52z\"/><path fill=\"#588b8b\" d=\"M102 48h46v56h-46z\"/><path fill=\"#8a5a1c\" d=\"m4 52 26-16 26 16z\"/><path fill=\"#7d2f20\" d=\"M48 40h58v5H48z\"/><path fill=\"#2f5454\" d=\"m98 48 27-14 27 14z\"/><path fill=\"#fdf6ea\" d=\"M16 60h10v13H16zm18 0h10v13H34zm26-9h9v12h-9zm17 0h9v12h-9zm17 0h5v12h-5zM60 70h9v12h-9zm34 0h5v12h-5zM110 56h10v13h-10zm20 0h10v13h-10z\"/><path fill=\"#3a2417\" d=\"M25 84h12v20H25zm50-14h13v34H75zm43 14h14v20h-14z\"/><path fill=\"#6b7f5a\" d=\"M0 104h160v16H0z\"/><path fill=\"#8fa678\" d=\"M0 104h160v3H0z\"/></svg>")}`;
var frames = [
	{
		value: "free",
		label: "Free"
	},
	{
		value: "1",
		label: "1:1"
	},
	{
		value: "4/3",
		label: "4:3"
	},
	{
		value: "16/9",
		label: "16:9"
	}
];
var aspect = {
	free: "free",
	"1": 1,
	"4/3": 4 / 3,
	"16/9": 16 / 9
};
function Demo() {
	const cropper = (0, import_react.useRef)(null);
	const [frame, setFrame] = (0, import_react.useState)("16/9");
	const [cut, setCut] = (0, import_react.useState)();
	(0, import_react.useEffect)(() => () => void (cut && URL.revokeObjectURL(cut.url)), [cut]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-96 max-w-full flex-col items-center gap-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTabs, {
				"aria-label": "Frame",
				options: frames,
				value: frame,
				onValueChange: setFrame
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 30,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassImageCropper, {
				ref: cropper,
				src: street,
				alt: "A street with three houses",
				aspect: aspect[frame],
				className: "w-full"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 31,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex h-14 items-center gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
					onClick: async () => {
						const file = await cropper.current?.getCropped({
							type: "image/jpeg",
							quality: .9,
							width: 800
						});
						if (file) setCut({
							url: URL.createObjectURL(file),
							size: `${Math.round(file.size / 1e3)} kB`
						});
					},
					children: "Cut"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 33,
					columnNumber: 9
				}, this), cut && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
					src: cut.url,
					alt: "What was in the frame",
					className: "h-14 max-w-32 rounded-[10px] object-contain"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 43,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "text-sm text-neutral-600 dark:text-neutral-400",
					children: cut.size
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 44,
					columnNumber: 13
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 42,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 32,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 29,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
