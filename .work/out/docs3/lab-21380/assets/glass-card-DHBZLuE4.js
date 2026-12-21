import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { S as useGlassSurface, r as GlassLayer } from "./glass-layer-Cyo_Ij7I.js";
//#region src/components/liquid-glass/glass-card.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-card.tsx";
var CARD_OPTICS = {
	bendMode: "radial",
	borderColor: "#000000",
	borderAlpha: 0,
	borderWidth: .95,
	outlineColor: "#000000",
	outlineAlpha: 0,
	outlineWidth: .1,
	frostMix: 1,
	frostEdge: 1,
	saturation: 1.5,
	refraction: 1,
	bendDepth: .7,
	bendCurve: 12,
	dispersion: 0,
	magnify: 0,
	light: 0,
	cursorLight: false,
	shadow: 0
};
var SHADOW = "0 16.5px 36px rgba(0, 0, 0, 0.08), 0 26.4px 55.9px rgba(0, 0, 0, 0.08)";
var TINT = .85;
/** Dark glass: its own tint colour and cover, a white line just inside the rim and a faint black outline on the very edge. */
var DARK = {
	tintColor: "#282828",
	tint: .62,
	borderColor: "#ffffff",
	borderAlpha: .45,
	outlineColor: "#000000",
	outlineAlpha: .17
};
var BLUR = 3;
var fallback = {
	clear: "border border-transparent bg-white/(--glass-card-tint) text-neutral-900 backdrop-blur-(--glass-card-blur) backdrop-saturate-150 dark:border-white/45 dark:bg-[#282828]/(--glass-card-tint-dark) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
};
var AMOUNT = {
	clear: 0,
	default: .5,
	tinted: 1
};
function GlassCard({ children, material = "clear", surface: ownSurface, tintAmount = "default", tintColor, adaptive = true, tint, blur: ownBlur, live = false, slack, optics, className = "", style, ...rest }) {
	const around = useGlassSurface(ownSurface === "clear" ? void 0 : ownSurface, tint === void 0 && ownBlur === void 0 && !optics ? "frosted" : "liquid");
	const surface = ownSurface === "clear" ? ownSurface : around;
	const made = {
		amount: typeof tintAmount === "number" ? tintAmount : AMOUNT[tintAmount],
		color: tintColor,
		adaptive
	};
	const blur = ownBlur ?? BLUR;
	const corners = /(^|\s)!?rounded-/.test(className) ? "" : "rounded-[28px]";
	const look = {
		"--glass-card-tint": `${Math.min(1, Math.max(0, tint ?? TINT)) * 100}%`,
		"--glass-card-tint-dark": `${Math.min(1, Math.max(0, tint ?? DARK.tint)) * 100}%`,
		"--glass-card-blur": `${Math.max(0, blur)}px`
	};
	const glass = (0, import_react.useMemo)(() => ({
		...CARD_OPTICS,
		...optics,
		dark: {
			tintColor: DARK.tintColor,
			tint: tint ?? DARK.tint,
			borderColor: optics?.borderColor ?? DARK.borderColor,
			borderAlpha: optics?.borderAlpha ?? DARK.borderAlpha,
			outlineColor: optics?.outlineColor ?? DARK.outlineColor,
			outlineAlpha: optics?.outlineAlpha ?? DARK.outlineAlpha,
			...optics?.dark
		}
	}), [optics, tint]);
	const ground = surface === "frosted" && material === "clear" && !tintColor ? "[--glass-surface-dark:#2c2d30]" : "";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"data-glass-host": "",
		className: `${corners} ${fallback[material]} ${ground} ${className}`,
		style: {
			...look,
			...style
		},
		...rest,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
				material,
				surface,
				darkSurface: surface === "hybrid" ? "liquid" : void 0,
				look: made,
				tint: tint ?? TINT,
				blur,
				live,
				slack,
				swell: false,
				optics: glass
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 133,
				columnNumber: 7
			}, this),
			(surface !== "frosted" && surface !== "clear" || material !== "clear") && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: `pointer-events-none absolute inset-0 rounded-[inherit] ${surface === "hybrid" && material === "clear" ? "hidden dark:block [[data-glass-tone=dark]>&]:block [[data-glass-tone=light]>&]:hidden" : ""}`,
				style: {
					zIndex: -2,
					boxShadow: SHADOW
				}
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 136,
				columnNumber: 9
			}, this),
			children
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 131,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassCard as t };
