import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { W as SURFACE_INK, u as FOCUS } from "./glass-parts-DyUxHPok.js";
import { r as GlassLayer, v as OPENED } from "./glass-layer-Cyo_Ij7I.js";
//#region src/components/liquid-glass/glass-panel.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-panel.tsx";
/** Accordion's glass: that of what opens, with a 0.3 px line, black at 8% on light glass and white at 79% on dark. */
var PANEL_GLASS = {
	tint: OPENED.tint,
	blur: OPENED.blur,
	optics: {
		bendMode: "radial",
		borderColor: "#000000",
		borderAlpha: .08,
		borderWidth: .3,
		frostMix: OPENED.frostMix,
		frostEdge: OPENED.frostEdge,
		saturation: OPENED.saturation,
		refraction: 1,
		bendDepth: OPENED.bendDepth,
		bendCurve: OPENED.bendCurve,
		dispersion: 0,
		magnify: 0,
		light: 0,
		cursorLight: false,
		shadow: 0,
		dark: {
			tintColor: "#000000",
			tint: OPENED.darkTint,
			borderColor: "#ffffff",
			borderAlpha: .79
		}
	}
};
/** Taller or wider than MOST (px), or larger than AREA (px²: twice as sharp and with the room around it, it stays under the 16.7 million pixels a canvas may have on an iPhone), it keeps its CSS frost. */
var MOST = 2400;
var AREA = 3e6;
/** It has its glass back only once it is this much smaller, so that a row that comes and goes at the limit changes nothing. */
var BACK = .9;
var FROST = "inset-ring inset-ring-black/8 bg-white/60 backdrop-blur-[10.25px] backdrop-saturate-150 dark:inset-ring-white/8 dark:bg-black/60";
var NESTED = "isolate before:pointer-events-none before:absolute before:inset-0 before:-z-1 before:rounded-[inherit] before:bg-current/5 before:content-['']";
var InPanel = (0, import_react.createContext)(false);
var useLayout = typeof window === "undefined" ? import_react.useEffect : import_react.useLayoutEffect;
function GlassPanel({ live = false, slack, className = "", children, ref, ...rest }) {
	const inPanel = (0, import_react.useContext)(InPanel);
	const own = (0, import_react.useRef)(null);
	const [pane, setPane] = (0, import_react.useState)(inPanel ? "nested" : "wait");
	const nested = pane === "nested";
	useLayout(() => {
		const el = own.current;
		if (!el) return;
		if (el.parentElement?.closest("[data-glass-host],[data-glass-panel],[data-glass-popup]")) return setPane("nested");
		const measure = () => setPane((was) => {
			const k = was === "large" ? BACK : 1;
			const { offsetWidth: w, offsetHeight: h } = el;
			return Math.max(w, h) > MOST * k || w * h > AREA * k ? "large" : "glass";
		});
		measure();
		const watch = new ResizeObserver(measure);
		watch.observe(el);
		return () => watch.disconnect();
	}, []);
	const hold = (0, import_react.useCallback)((el) => {
		own.current = el;
		if (typeof ref === "function") return ref(el);
		if (ref) ref.current = el;
	}, [ref]);
	const corners = /(^|\s)!?rounded-/.test(className) ? "" : "rounded-[20px]";
	const place = /(^|\s)!?(absolute|fixed|sticky)(\s|$)/.test(className) ? "" : "relative";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		...rest,
		ref: hold,
		"data-glass-host": nested ? void 0 : "",
		"data-glass-panel": "",
		className: `${place} ${corners} ${nested ? NESTED : `group/glass isolate ${FROST} ${SURFACE_INK}`} ${FOCUS} ${className}`,
		children: [
			pane === "glass" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
				tint: PANEL_GLASS.tint,
				blur: PANEL_GLASS.blur,
				optics: PANEL_GLASS.optics,
				swell: false,
				live,
				slack
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 109,
				columnNumber: 28
			}, this),
			!nested && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: "pointer-events-none absolute inset-0 rounded-[inherit] shadow-[0_1px_2px_rgb(0_0_0/0.05)]",
				style: { zIndex: -2 }
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 110,
				columnNumber: 19
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(InPanel, {
				value: true,
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 111,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 101,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassPanel as t };
