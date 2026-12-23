import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { Et as softButton, G as TONE, Ht as useWritten, M as PLATE, Mt as useAsOpen, Vt as useValue, _ as Going, g as Glyph, y as INK } from "./glass-parts-DyUxHPok.js";
import { l as followGlass } from "./glass-layer-Cyo_Ij7I.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { t as useGlide } from "./glass-grow-BFu8OtyA.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
//#region src/components/liquid-glass/glass-alert.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-alert.tsx";
var MARK = {
	neutral: "info",
	blue: "info",
	green: "success",
	orange: "warning",
	red: "error"
};
/** The tones as coloured glass: enough to tell them apart over a picture, and clear enough to see it. */
var GLASS = {
	neutral: void 0,
	blue: "#0070e040",
	green: "#34c75940",
	orange: "#ff8d2840",
	red: "#ff383c40"
};
/** How long it takes to fold (ms): the transition of `FOLD`, below. (It opens in 320.) */
var FOLD_TIME = 250;
/**
* A part of the page that folds away, and back: a grid of one row, whose one child is `min-h-0`; one
* of the two cuts what they hold. Its margins go with it, and so does the gap it has in the column it
* stands in (`--glass-fold-gap`): when it is taken out, nothing under it moves any more. Its words are
* gone before it has folded. Under reduced motion it only fades. (GlassBanner's too.)
*/
var FOLD = "grid grid-rows-[minmax(0,1fr)] grid-cols-[minmax(0,1fr)] [transition:grid-template-rows_.32s_cubic-bezier(0.2,0.8,0.2,1),margin_.32s_cubic-bezier(0.2,0.8,0.2,1),opacity_.2s_ease-out] data-folded:opacity-0 data-folded:[transition:grid-template-rows_.25s_cubic-bezier(0.2,0.8,0.2,1),margin_.25s_cubic-bezier(0.2,0.8,0.2,1),opacity_.15s_ease-out] motion-safe:data-folded:mt-0! motion-safe:data-folded:mb-[calc(-1*var(--glass-fold-gap,0px))]! motion-safe:data-folded:grid-rows-[minmax(0,0fr)] motion-reduce:[transition:opacity_.15s_ease-out]!";
/** The same for what is folded and opened again and again and stays in the page (a group of Sidebar, a row of Data Table): Tree View's times, 250 ms to open and 200 to fold. Under reduced motion it fades, and then gives back its room at once: nobody takes it out of the page. */
var FOLD_QUICK = "grid grid-rows-[minmax(0,1fr)] grid-cols-[minmax(0,1fr)] [transition:grid-template-rows_.25s_cubic-bezier(0.2,0.8,0.2,1),margin_.25s_cubic-bezier(0.2,0.8,0.2,1),opacity_.15s_ease-out] data-folded:opacity-0 data-folded:[transition:grid-template-rows_.2s_cubic-bezier(0.2,0.8,0.2,1),margin_.2s_cubic-bezier(0.2,0.8,0.2,1),opacity_.15s_ease-out] motion-safe:data-folded:mt-0! motion-safe:data-folded:mb-[calc(-1*var(--glass-fold-gap,0px))]! motion-safe:data-folded:grid-rows-[minmax(0,0fr)] motion-reduce:[transition:opacity_.15s_ease-out]! motion-reduce:data-folded:[transition:opacity_.15s_ease-out,grid-template-rows_0s_.15s,margin_0s_.15s]! motion-reduce:data-folded:mt-0! motion-reduce:data-folded:mb-[calc(-1*var(--glass-fold-gap,0px))]! motion-reduce:data-folded:grid-rows-[minmax(0,0fr)]";
/**
* Whether a part with `FOLD` is in the page (`there`) and whether it is folded. `inner` is its one
* child. Closed, it stays until it has folded; opened, it comes in folded and opens from there, and
* one that is still on its way turns round where it is. Nothing plays for what was there from the start.
*/
function useFold(inner, open) {
	const [there, setThere] = (0, import_react.useState)(open);
	const [folded, setFolded] = (0, import_react.useState)(!open);
	if (open && !there) setThere(true);
	(0, import_react.useLayoutEffect)(() => {
		const el = inner.current?.parentElement;
		if (folded !== open || !el?.parentElement) return;
		const { display, flexDirection, rowGap } = getComputedStyle(el.parentElement);
		const gap = (display.endsWith("grid") || display.endsWith("flex") && flexDirection.startsWith("column")) && el.parentElement.childElementCount > 1 ? parseFloat(rowGap) || 0 : 0;
		const fresh = open && !el.style.getPropertyValue("--glass-fold-gap");
		const { transition } = el.style;
		if (fresh) el.style.transition = "none";
		el.style.setProperty("--glass-fold-gap", `${gap + el.offsetHeight - el.clientHeight}px`);
		if (fresh) {
			el.offsetHeight;
			el.style.transition = transition;
		}
		setFolded(!open);
		followGlass(document.body);
	}, [
		inner,
		open,
		there,
		folded
	]);
	(0, import_react.useEffect)(() => {
		if (open || !there) return;
		const timer = setTimeout(() => setThere(false), FOLD_TIME);
		return () => clearTimeout(timer);
	}, [open, there]);
	return {
		there,
		folded
	};
}
/**
* One that says something else now (the trouble, then the answer) is another height: it goes there from
* the one it was seen at, also while it still opens, and with another `tone` its words come in. `words` is
* what it holds, as tall as it wants to be.
*/
function useTurn(words, inner, tone, there, folded) {
	const { glide, stop } = useGlide(() => inner.current?.parentElement, there);
	const last = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		const el = words.current;
		const root = inner.current?.parentElement;
		if (!el || !root) return void (last.current = null);
		const was = last.current;
		const now = {
			height: el.offsetHeight,
			width: el.offsetWidth,
			tone
		};
		last.current = now;
		if (folded || !was) return stop();
		if (was.tone !== tone) el.animate({ opacity: [0, 1] }, {
			duration: 200,
			easing: "ease-out"
		});
		if (was.height === now.height || was.width !== now.width) return;
		const { paddingTop, paddingBottom } = getComputedStyle(root);
		glide(now.height + parseFloat(paddingTop) + parseFloat(paddingBottom) + root.offsetHeight - root.clientHeight);
	});
	(0, import_react.useEffect)(() => {
		const el = words.current;
		if (!el) return;
		const size = new ResizeObserver(() => {
			if (last.current) Object.assign(last.current, {
				height: el.offsetHeight,
				width: el.offsetWidth
			});
		});
		size.observe(el);
		return () => size.disconnect();
	}, [words, there]);
}
softButton("sm", "bare", true);
function GlassAlert({ tone: toneNow = "neutral", variant = "plain", icon: iconNow, title: titleNow, children: childrenNow, actions: actionsNow, dismissible = false, closeLabel = "Close", open: given, defaultOpen = true, onOpenChange, className = "", ...rest }) {
	const [open, setOpen] = useValue(given, defaultOpen, onOpenChange);
	const inner = (0, import_react.useRef)(null);
	const { there, folded } = useFold(inner, open);
	const words = (0, import_react.useRef)(null);
	const { tone, icon, title, children, actions } = useAsOpen(open, {
		tone: toneNow,
		icon: iconNow,
		title: titleNow,
		children: childrenNow,
		actions: actionsNow
	});
	useTurn(words, inner, tone, there, folded);
	const written = useWritten();
	const [first, setFirst] = (0, import_react.useState)(written && open);
	if (first && !open) setFirst(false);
	const urgent = (tone === "orange" || tone === "red") && !first;
	if (!there) return null;
	const glass = variant === "glass";
	const mark = icon === void 0 ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
		name: MARK[tone],
		className: "size-5!"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 197,
		columnNumber: 37
	}, this) : icon;
	const corners = /(^|\s)!?rounded-/.test(className) ? "" : "rounded-[20px]";
	const root = {
		...rest,
		role: rest.role ?? (urgent ? "alert" : "status"),
		"data-folded": folded ? "" : void 0,
		inert: folded,
		className: `${FOLD} text-sm leading-5 ${corners} ${glass ? "" : `isolate overflow-clip ${PLATE} ${INK}`} ${className}`
	};
	const alone = !children || !title;
	const content = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: inner,
		className: `relative min-h-0 ${glass ? "overflow-clip rounded-[inherit]" : ""}`,
		children: [
			tone !== "neutral" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				"data-glass-fallback": glass ? "" : void 0,
				className: `absolute -z-1 ${glass ? "inset-0" : "inset-x-0 top-0 h-screen min-h-full"} ${TONE[tone].wash}`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 212,
				columnNumber: 30
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: words,
				className: `flex gap-3 py-3.5 ps-4 ${dismissible ? "pe-12" : "pe-4"}`,
				children: [mark !== null && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: `flex h-5 shrink-0 items-center [&_svg]:size-5 ${glass ? "" : TONE[tone].text}`,
					children: mark
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 214,
					columnNumber: 27
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: `flex min-w-0 flex-1 gap-x-4 ${alone ? "flex-wrap items-center gap-y-2.5" : "flex-col items-start gap-y-3"}`,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: `min-w-0 wrap-anywhere ${alone ? "grow basis-40" : "w-full"}`,
						children: [title && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "font-semibold text-pretty",
							children: title
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 217,
							columnNumber: 23
						}, this), children && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: `text-pretty ${title ? `mt-0.5 ${glass ? "" : "opacity-70"}` : ""}`,
							children
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 219,
							columnNumber: 26
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 216,
						columnNumber: 11
					}, this), actions && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: `flex flex-wrap gap-x-2 gap-y-3 ${alone ? "-my-1.5" : ""}`,
						children: actions
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 222,
						columnNumber: 23
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 215,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 213,
				columnNumber: 7
			}, this),
			dismissible && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
				size: "sm",
				variant: "bare",
				iconOnly: true,
				"aria-label": closeLabel,
				onClick: () => setOpen(false),
				className: "absolute! end-2.5 top-2.5",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "close" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 227,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 226,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 210,
		columnNumber: 5
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Going, {
		open,
		children: glass ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
			tintColor: GLASS[tone],
			tintAmount: "tinted",
			...root,
			children: content
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 235,
			columnNumber: 9
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			...root,
			children: content
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 239,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 233,
		columnNumber: 5
	}, this);
}
/** A button in an alert: GlassSoftButton, which lies on the wash and on the glass alike. */
function GlassAlertAction(props) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, { ...props }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 247,
		columnNumber: 10
	}, this);
}
//#endregion
export { useFold as a, GlassAlertAction as i, FOLD_QUICK as n, GlassAlert as r, FOLD as t };
