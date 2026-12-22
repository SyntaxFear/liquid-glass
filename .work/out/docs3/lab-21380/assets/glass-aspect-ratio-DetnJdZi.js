import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { _ as getGlassEngine } from "./engine-BkCMjP0V.js";
import { Q as fills, bt as ownWidth, yt as ownHeight } from "./glass-parts-DyUxHPok.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { t as GlassEmptyState } from "./glass-empty-state-B4CdT5wv.js";
import { t as GlassSkeleton } from "./glass-skeleton-Ci6N_zrD.js";
//#region src/components/liquid-glass/glass-aspect-ratio.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-aspect-ratio.tsx";
/** How long a picture takes to come in, and what waited for it to go (ms): `duration-200`, below. */
var FADE = 200;
/** `fit` and `position`, for whatever in the frame can have them. (`--glass-foot` is the room a strip of one line takes.) */
var FITS = "[object-fit:var(--glass-fit,cover)] [object-position:var(--glass-position,center)]";
/** The one child fills the frame, and so does the picture in a `<picture>`. */
var FILLS = "*:block *:size-full *:border-0 *:[object-fit:var(--glass-fit)] *:[object-position:var(--glass-position)] [&>picture>img]:size-full [&>picture>img]:[object-fit:var(--glass-fit)] [&>picture>img]:[object-position:var(--glass-position)]";
/** The strip's glass, over a picture that nobody has seen yet: frosted, and heavy enough for its words on a white one and on a black one (4.5:1). */
var STRIP = {
	surface: "liquid",
	tint: .68,
	blur: 8
};
function GlassAspectRatio({ ratio = 16 / 9, fit = "cover", position = "center", caption, children, className = "", style, ...rest }) {
	const has = (what) => new RegExp(`(^|\\s)!?${what}-`).test(className);
	const words = caption != null && typeof caption !== "boolean" && caption !== "";
	const Frame = words ? "figure" : "div";
	const shape = typeof ratio === "number" && !(ratio > 0 && ratio < Infinity) ? 16 / 9 : ratio;
	const strip = (0, import_react.useRef)(null);
	const looks = (0, import_react.useRef)(0);
	const look = () => {
		const card = strip.current?.firstElementChild;
		if (!card) return;
		const already = looks.current > 0;
		looks.current = .30000000000000004;
		if (already) return;
		getGlassEngine()?.drive((dt) => {
			card.dispatchEvent(new Event("glass-measure"));
			looks.current = card.isConnected ? looks.current - dt : 0;
			return looks.current > 0;
		});
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Frame, {
		className: `not-prose relative isolate overflow-clip ${fills(className)} ${has("rounded") ? "" : "rounded-3xl"} ${className}`,
		style: {
			...has("aspect") ? void 0 : { aspectRatio: shape },
			"--glass-fit": fit,
			"--glass-position": position,
			"--glass-foot": words ? "54px" : void 0,
			...style
		},
		...rest,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: `absolute inset-0 rounded-[inherit] bg-current/5 ${FILLS}`,
				onTransitionRun: look,
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 102,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: "pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.1)] dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.15)]"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 106,
				columnNumber: 7
			}, this),
			words && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("figcaption", {
				ref: strip,
				className: "absolute inset-x-2 bottom-2",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
					...STRIP,
					className: "rounded-[16px] px-3.5 py-2.5 text-[13px] leading-[18px] font-medium text-pretty wrap-anywhere",
					children: caption
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 110,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 109,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 96,
		columnNumber: 5
	}, this);
}
/** A picture that keeps its place while it loads: what waits for it, how it comes, and what is said when it does not. */
function GlassImage(props) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Loading, { ...props }, `${props.src} ${props.srcSet}`, false, {
		fileName: _jsxFileName,
		lineNumber: 120,
		columnNumber: 10
	}, this);
}
function Loading({ src, alt, placeholder, errorLabel = "Not loaded", className = "", onLoad, onError, ref, ...rest }) {
	const image = (0, import_react.useRef)(null);
	(0, import_react.useImperativeHandle)(ref, () => image.current, []);
	const [phase, setPhase] = (0, import_react.useState)("written");
	const known = !!src || !!rest.srcSet;
	(0, import_react.useLayoutEffect)(() => {
		const el = image.current;
		if (!known || !el.complete) return setPhase("waiting");
		if (el.naturalWidth) return setPhase("there");
		let on = true;
		el.decode().then(() => on && setPhase("there"), () => on && setPhase("failed"));
		return () => {
			on = false;
		};
	}, [known]);
	const done = phase === "there" || phase === "failed";
	const [waits, setWaits] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		if (!done) return;
		const timer = setTimeout(() => setWaits(false), FADE);
		return () => clearTimeout(timer);
	}, [done]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"data-glass-image": "",
		className: `not-prose relative ${fills(className)} ${ownHeight(className) ? "" : "h-full"} ${ownWidth(className) && ownHeight(className) ? "shrink-0" : ""} overflow-clip ${phase === "failed" ? "@container [contain-intrinsic-inline-size:8rem] grid! grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)]" : "block"} ${className}`,
		children: [
			waits && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: `absolute inset-0 transition-opacity duration-200 ease-in ${done ? "opacity-0" : ""}`,
				children: placeholder === void 0 ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSkeleton, {
					shape: "block",
					label: "",
					className: "size-full rounded-none"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 159,
					columnNumber: 13
				}, this) : /^(data:|blob:|https?:|\.*\/)/.test(placeholder) ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
					src: placeholder,
					alt: "",
					className: `absolute -inset-10 size-[calc(100%+5rem)] max-w-none blur-[20px] ${FITS}`
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 162,
					columnNumber: 13
				}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "block size-full",
					style: { background: placeholder }
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 164,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 157,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
				...rest,
				ref: image,
				src,
				alt,
				onLoad: (event) => {
					setPhase("there");
					onLoad?.(event);
				},
				onError: (event) => {
					setPhase("failed");
					onError?.(event);
				},
				className: `relative block size-full ${FITS} ${phase === "waiting" ? "opacity-0" : "transition-opacity duration-200 ease-out"} ${phase === "failed" ? "col-start-1 row-start-1 min-h-0 opacity-0" : ""}`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 168,
				columnNumber: 7
			}, this),
			phase === "failed" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyState, {
				size: "sm",
				kind: "error",
				role: void 0,
				title: errorLabel,
				className: `relative col-start-1 row-start-1 min-h-0 p-4 @max-[200px]:px-2 pb-[var(--glass-foot,1rem)] transition-opacity duration-200 starting:opacity-0 @max-[120px]:[&>div:first-of-type]:sr-only @max-[200px]:[&>div:nth-of-type(2)]:hidden text-neutral-900 dark:text-white in-data-[glass-tone]:text-inherit!`,
				children: alt && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-hidden": true,
					className: "line-clamp-2",
					children: alt
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 194,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 186,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 154,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassImage as n, GlassAspectRatio as t };
