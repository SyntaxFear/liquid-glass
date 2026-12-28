import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { A as PICKED_GREEN, G as TONE, Ht as useWritten, Mt as useAsOpen, _ as Going, dt as keep, g as Glyph, j as PICKED_RED, k as PICKED, lt as isKept } from "./glass-parts-DyUxHPok.js";
import { a as GlassStyles } from "./glass-layer-Cyo_Ij7I.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { a as useFold, i as GlassAlertAction, t as FOLD } from "./glass-alert-ZK55O8LC.js";
//#region src/components/liquid-glass/glass-banner.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-banner.tsx";
/** The flat colours. White words of 14 px need a deeper green and red than the system's; its orange carries dark ones. */
var SOLID = {
	neutral: TONE.neutral.solid,
	blue: PICKED,
	green: PICKED_GREEN,
	orange: "bg-[#ff8d28] text-neutral-950 dark:bg-[#ff9230]",
	red: PICKED_RED
};
/** It pictures this much more of the page above and below itself, and reads from that as the page goes by. */
var SLACK = {
	y: 128,
	fixedWidth: true
};
var never = () => () => {};
/** Run by the browser as it reads the page, on the element it is written in: a banner that was closed is never drawn. */
var WAS_CLOSED = `try{var b=document.currentScript.parentNode;if(localStorage.getItem(b.dataset.glassBanner)==='closed')b.style.display='none'}catch(e){}`;
var Flat = (0, import_react.createContext)(false);
/** Which message is in front, and whether they take turns: not while they are held, unless that was asked for. */
function useTurns(count, interval, on) {
	const [turn, setTurn] = (0, import_react.useState)({
		at: 0,
		moved: false
	});
	const [over, setOver] = (0, import_react.useState)(false);
	const [within, setWithin] = (0, import_react.useState)(false);
	const [asked, setAsked] = (0, import_react.useState)();
	const held = (set) => (on) => {
		set(on);
		if (!on && asked) setAsked(void 0);
	};
	const at = turn.at < count ? turn.at : 0;
	const goes = asked ?? !(over || within);
	(0, import_react.useEffect)(() => {
		if (!on || !goes || count < 2) return;
		const timer = setTimeout(() => setTurn({
			at: (at + 1) % count,
			moved: true
		}), Math.max(1e3, interval || 6e3));
		return () => clearTimeout(timer);
	}, [
		on,
		goes,
		count,
		at,
		interval
	]);
	return {
		at,
		moved: turn.moved,
		show: (next) => next !== at && setTurn({
			at: next,
			moved: true
		}),
		setOver: held(setOver),
		setWithin: held(setWithin),
		plays: asked ?? true,
		setAsked
	};
}
function GlassBanner({ children, action, messages, interval = 6e3, tone: toneNow, side = "top", sticky = true, dismissible = false, storageKey, open: openNow, defaultOpen = true, onOpenChange, closeLabel = "Close", pauseLabel = "Pause", playLabel = "Play", surface, className = "", ...rest }) {
	const kept = (0, import_react.useSyncExternalStore)(never, () => isKept(storageKey), () => false);
	const [own, setOwn] = (0, import_react.useState)({
		key: storageKey,
		open: defaultOpen
	});
	const open = openNow ?? (own.key === storageKey ? own.open : defaultOpen);
	const asked = (0, import_react.useRef)(false);
	const close = () => {
		asked.current = true;
		setOwn({
			key: storageKey,
			open: false
		});
		onOpenChange?.(false);
	};
	(0, import_react.useEffect)(() => {
		if (open || !asked.current) return;
		asked.current = false;
		if (storageKey) keep(storageKey);
	}, [open, storageKey]);
	const given = messages ?? [{
		text: children,
		action
	}];
	const shown = open && !kept && given.length > 0;
	const { lines, tone } = useAsOpen(shown, {
		lines: given,
		tone: toneNow
	});
	const inner = (0, import_react.useRef)(null);
	const { there, folded } = useFold(inner, shown);
	const was = (0, import_react.useRef)(folded);
	(0, import_react.useLayoutEffect)(() => {
		const opens = was.current && !folded;
		was.current = folded;
		if (opens && side === "top") inner.current?.parentElement?.animate({ clipPath: ["inset(0 0 -6rem)", "inset(0 0 -6rem)"] }, 320);
	}, [folded, side]);
	const written = useWritten();
	const many = lines.length > 1;
	const { at, moved, show, setOver, setWithin, plays, setAsked } = useTurns(lines.length, interval, shown);
	if (!there) return null;
	const has = (what) => new RegExp(`(^|\\s)!?(${what})-`).test(className);
	const button = {
		size: "sm",
		variant: "bare",
		iconOnly: true,
		className: tone ? "opacity-100!" : ""
	};
	const List = many ? "ul" : "div";
	const Line = many ? "li" : "div";
	const row = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `flex min-h-11 items-center gap-2 px-2 ${has(side) ? "" : side === "top" ? "pt-[env(safe-area-inset-top)]" : "pb-[env(safe-area-inset-bottom)]"}`,
		children: [
			many ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
				...button,
				"aria-label": plays ? pauseLabel : playLabel,
				onClick: () => setAsked(!plays),
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: plays ? "pause" : "play" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 182,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 181,
				columnNumber: 9
			}, this) : dismissible && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: "w-7 shrink-0 max-sm:hidden"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 185,
				columnNumber: 24
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(List, {
				className: "grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)]",
				children: lines.map((line, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Line, {
					"data-glass-in": many && moved && i === at ? "" : void 0,
					onFocus: many ? () => show(i) : void 0,
					className: `col-start-1 row-start-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2 text-center ${many ? `transition-opacity duration-150 ${i === at ? "[animation-delay:.08s]!" : "pointer-events-none opacity-0"}` : ""}`,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "min-w-0 wrap-anywhere text-balance",
						children: line.text
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 196,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Going, {
						open: shown,
						children: line.action
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 197,
						columnNumber: 13
					}, this)]
				}, i, true, {
					fileName: _jsxFileName,
					lineNumber: 189,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 187,
				columnNumber: 7
			}, this),
			dismissible ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
				...button,
				"aria-label": closeLabel,
				onClick: close,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "close" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 203,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 202,
				columnNumber: 9
			}, this) : many && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: "w-7 shrink-0 max-sm:hidden"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 206,
				columnNumber: 17
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 178,
		columnNumber: 5
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		role: "region",
		"aria-label": "Announcement",
		...rest,
		"data-glass-skip": "",
		"data-glass-banner": storageKey ?? "",
		"data-folded": folded ? "" : void 0,
		inert: folded,
		suppressHydrationWarning: true,
		onPointerEnter: (event) => {
			rest.onPointerEnter?.(event);
			if (event.pointerType === "mouse") setOver(true);
		},
		onPointerLeave: (event) => {
			rest.onPointerLeave?.(event);
			setOver(false);
		},
		onFocus: (event) => {
			rest.onFocus?.(event);
			setWithin(true);
		},
		onBlur: (event) => {
			rest.onBlur?.(event);
			if (!event.currentTarget.contains(event.relatedTarget)) setWithin(false);
		},
		className: `${FOLD} w-full text-sm leading-5 font-medium ${side === "top" ? "content-end overflow-x-clip has-[[data-glass-ready]]:[clip-path:inset(0_0_-6rem)] data-folded:[clip-path:inset(0_0_-6rem)]" : "overflow-clip"} ${sticky ? "sticky" : "relative"} ${sticky && !has(side) ? side === "top" ? "top-0" : "bottom-0" : ""} ${has("z") ? "" : "z-40"} ${className}`,
		children: [
			written && storageKey && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("script", { dangerouslySetInnerHTML: { __html: WAS_CLOSED } }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 245,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStyles, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 247,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: inner,
				className: `flex min-h-0 flex-col ${side === "top" ? "justify-end" : ""}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Flat.Provider, {
					value: !!tone && tone !== "neutral",
					children: tone ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: `shrink-0 ${SOLID[tone]}`,
						children: row
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 252,
						columnNumber: 13
					}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
						surface,
						slack: SLACK,
						className: "-mx-6 shrink-0 rounded-none border-0! px-6 [--glass-card-blur:16px]! shadow-[0_0.5px_0_rgb(0_0_0/0.15)] dark:shadow-[0_0.5px_0_rgb(255_255_255/0.2)]",
						children: row
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 255,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 250,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 249,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 211,
		columnNumber: 5
	}, this);
}
/** The one thing to press in a banner: GlassSoftButton, 28 px tall. */
function GlassBannerAction({ className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAlertAction, {
		size: "sm",
		className: `${(0, import_react.useContext)(Flat) ? "bg-black/12! hover:bg-black/20!" : ""} ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 268,
		columnNumber: 10
	}, this);
}
//#endregion
export { GlassBannerAction as n, GlassBanner as t };
