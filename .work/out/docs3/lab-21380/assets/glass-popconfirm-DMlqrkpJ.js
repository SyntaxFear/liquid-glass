import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { D as OPENED_ROOM, G as TONE, Mt as useAsOpen, N as POP, Rt as useOpenAlong, Vt as useValue, W as SURFACE_INK, g as Glyph, gt as onlyChild, it as heedlessClick, u as FOCUS } from "./glass-parts-DyUxHPok.js";
import { y as SURFACE_CARD } from "./glass-layer-Cyo_Ij7I.js";
import { n as BUTTON_SIZES, t as BUTTON_FALLBACK } from "./glass-button-CZIWlU7M.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { c as spellLabel, i as GlassPopupSurface, l as useGlassPopup, o as OVER_EDGE, s as OVER_ROOM, t as GlassPopupAnchor } from "./glass-popup-BHLW51OH.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { n as GlassSpinner } from "./glass-spinner-CrhSBxxL.js";
import { a as PopoverTitle, i as PopoverDescription, o as PopoverTrigger, r as PopoverContent, t as Popover } from "./popover-Do2Qpl-V.js";
//#region src/components/liquid-glass/glass-popconfirm.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-popconfirm.tsx";
/** Its words, by the tone of the glass; and nothing of the cell or the line it is written in. */
var WORDS = `text-start font-normal whitespace-normal ${SURFACE_INK}`;
/** The question: the answers are 40 px capsules 10 px from the edge, and its corners are theirs, grown by that. (30 and not a popover's 26, so that the two curves run together, as Dialog's do.) */
var QUESTION = "group/glass flex w-72 flex-col max-w-[calc(100vw-1rem)] rounded-[30px] p-2.5";
/** A press on the button this soon after it is asked (ms) is the second half of a double click: it does not take the question back. (On an answer that has come up under the pointer it is `heedlessClick`'s.) */
var TOO_SOON = 400;
function GlassPopconfirm({ children, title: titleNow, description: descriptionNow, confirmLabel: confirmNow = "Confirm", cancelLabel = "Cancel", tone: toneNow = "blue", onConfirm, pendingLabel = "Loading", errorLabel = "That did not work. Try again.", asChild = false, size = "md", side = "bottom", align = "center", open: given, defaultOpen = false, onOpenChange, disabled, surface, tempo, className = "", ...rest }) {
	const popup = useGlassPopup({
		opening: "morph",
		from: side === "top" ? "bottom" : "top",
		tempo,
		surface
	});
	const [asks, setOpen] = useValue(given, defaultOpen, onOpenChange);
	const open = useOpenAlong(asks, () => setOpen(false));
	const { title, description, confirmLabel, tone } = useAsOpen(open, {
		title: titleNow,
		description: descriptionNow,
		confirmLabel: confirmNow,
		tone: toneNow
	});
	const [state, setState] = (0, import_react.useState)("asked");
	const asked = (0, import_react.useRef)(0);
	const running = (0, import_react.useRef)(false);
	const alive = (0, import_react.useRef)(true);
	(0, import_react.useEffect)(() => {
		alive.current = true;
		return () => void (alive.current = false);
	}, []);
	(0, import_react.useLayoutEffect)(() => {
		if (!open) return;
		asked.current = performance.now();
		if (!running.current) setState("asked");
	}, [open]);
	(0, import_react.useEffect)(() => {
		if (disabled && open && !running.current) setOpen(false);
	}, [
		disabled,
		open,
		setOpen
	]);
	const tooSoon = (event) => event?.isTrusted !== false && performance.now() - asked.current < TOO_SOON;
	const press = { onMouseDown: (event) => {
		rest.onMouseDown?.(event);
		if (open && tooSoon(event.nativeEvent)) event.preventDefault();
	} };
	const answer = (agreed) => {
		if (running.current) return;
		if (!agreed) return setOpen(false);
		const settle = (worked) => {
			running.current = false;
			if (!alive.current) return;
			setState(worked ? "done" : "failed");
			if (worked) setOpen(false);
		};
		try {
			const work = onConfirm?.();
			if (!work || typeof work.then !== "function") return setOpen(false);
			running.current = true;
			setState("busy");
			Promise.resolve(work).then(() => settle(true), () => settle(false));
		} catch {
			settle(false);
		}
	};
	const busy = state === "busy";
	const inside = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"data-glass-list": "",
		className: "flex min-h-0 flex-col gap-3 [filter:var(--glass-soft,)]!",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: `-mx-2.5 flex min-h-0 flex-col gap-1 overflow-y-auto overscroll-contain px-4.5 pt-1.5 wrap-break-word *:shrink-0 ${NO_BARS}`,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverTitle, {
					className: "text-base leading-[22px] font-semibold tracking-tight text-pretty",
					children: title
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 177,
					columnNumber: 9
				}, this), state === "failed" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					role: "alert",
					className: `text-sm leading-5 text-pretty ${TONE.red.text}`,
					children: errorLabel
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 179,
					columnNumber: 11
				}, this) : description && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverDescription, {
					className: "text-sm leading-5 text-pretty opacity-70",
					children: description
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 183,
					columnNumber: 26
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 176,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 186,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex shrink-0 flex-wrap-reverse gap-2.5 *:grow *:basis-[calc(50%-5px)]",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
					size: "lg",
					"aria-disabled": busy || void 0,
					onClick: () => answer(false),
					children: cancelLabel
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 190,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
					size: "lg",
					variant: tone === "red" ? "destructive" : "solid",
					"aria-disabled": busy || void 0,
					"aria-busy": busy || void 0,
					onClick: () => answer(true),
					className: "aria-busy:cursor-progress! aria-busy:opacity-100!",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "grid place-items-center *:col-start-1 *:row-start-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: `transition-opacity duration-150 ${busy || state === "done" ? "opacity-0" : ""}`,
								children: confirmLabel
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 196,
								columnNumber: 13
							}, this),
							busy && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSpinner, {
								size: "sm",
								label: ""
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 197,
								columnNumber: 22
							}, this),
							state === "done" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "check" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 199,
								columnNumber: 34
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 195,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 194,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 188,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				role: "status",
				className: "sr-only",
				children: busy ? pendingLabel : ""
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 203,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 174,
		columnNumber: 5
	}, this);
	const content = {
		"data-glass-skip": "",
		side,
		align,
		onClick: (event) => event.stopPropagation()
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Popover, {
		open,
		onOpenChange: (next, { reason, event }) => (next || reason !== "trigger-press" || !tooSoon(event)) && setOpen(next),
		dismissible: !busy,
		children: asChild ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverTrigger, {
			disabled,
			render: onlyChild(children),
			className: className || void 0,
			...rest,
			...press
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 219,
			columnNumber: 11
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverContent, {
			...content,
			onClickCapture: heedlessClick,
			sideOffset: 8,
			render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
				...SURFACE_CARD,
				className: `${QUESTION} ${WORDS} ${OPENED_ROOM} overflow-visible! ${POP}`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 220,
				columnNumber: 94
			}, this),
			children: inside
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 220,
			columnNumber: 11
		}, this)] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 218,
			columnNumber: 9
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverTrigger, {
			"data-glass-host": "",
			disabled,
			className: `inline-flex shrink-0 cursor-pointer items-center justify-center font-semibold whitespace-nowrap select-none ${FOCUS} disabled:cursor-not-allowed disabled:opacity-40 [&_svg]:shrink-0 ${/(^|\s)!?rounded-/.test(className) ? "" : "rounded-full"} ${BUTTON_SIZES[size]} ${BUTTON_FALLBACK} ${className}`,
			...rest,
			...press,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupAnchor, { popup }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 233,
				columnNumber: 13
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "inline-flex items-center gap-[inherit]",
				children: spellLabel(children)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 235,
				columnNumber: 13
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 226,
			columnNumber: 11
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverContent, {
			...content,
			"data-glass-popup": "",
			sideOffset: 0,
			className: `${QUESTION} ${WORDS} ${OVER_EDGE} ${OVER_ROOM.edge}`,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupSurface, { popup }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 238,
				columnNumber: 13
			}, this), inside]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 237,
			columnNumber: 11
		}, this)] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 225,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 216,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassPopconfirm as t };
