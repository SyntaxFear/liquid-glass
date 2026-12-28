import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { B as SHAPED, G as TONE, Tt as slideHeight, V as SLIDE, Vt as useValue, a as EASE, at as heightOf, g as Glyph, ht as noWider, k as PICKED, kt as tellGlass, ot as hugs, st as inPlace, tt as givesWay, u as FOCUS } from "./glass-parts-DyUxHPok.js";
import { t as useRoving } from "./glass-roving-DuuCRqXK.js";
//#region src/components/liquid-glass/glass-chip.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-chip.tsx";
/**
* `shift` is how far the word steps aside for the check: the room at both ends is then the same as
* before, seen with the eye. A chip that can be taken away keeps room for the button (`end`).
*/
var SIZE = {
	sm: {
		box: "h-6 text-xs [&_svg]:size-3",
		pad: "px-3",
		tight: "ps-2 has-[[data-glass-avatar]]:ps-0.5",
		end: "pe-5.5",
		dot: "size-1.5",
		check: "size-2.5!",
		at: "start-[5px]",
		shift: "translate-x-[6px] rtl:-translate-x-[6px]",
		close: "end-1"
	},
	md: {
		box: "h-7 text-[13px] [&_svg]:size-3.5",
		pad: "px-3",
		tight: "ps-2 has-[[data-glass-avatar]]:ps-1",
		end: "pe-6",
		dot: "size-2",
		check: "size-2.5!",
		at: "start-[5px]",
		shift: "translate-x-[6px] rtl:-translate-x-[6px]",
		close: "end-1.5"
	},
	lg: {
		box: "h-8 text-sm [&_svg]:size-4",
		pad: "px-4",
		tight: "ps-3 has-[[data-glass-avatar]]:ps-1",
		end: "pe-6.5",
		dot: "size-2",
		check: "size-3.5!",
		at: "start-[6.5px]",
		shift: "translate-x-[7px] rtl:-translate-x-[7px]",
		close: "end-2"
	}
};
/** What a chip lies on where it is no tone: Search's, on the page and on glass alike. A press on any other colour is told by a shade more of its own words. */
var GROUND = "bg-current/10 has-[>[data-glass-chip-main]:enabled:hover]:bg-current/15";
/** On, as a solid soft button under the pointer. */
var LIT = "has-[>[data-glass-chip-main]:enabled:hover]:brightness-95 dark:has-[>[data-glass-chip-main]:enabled:hover]:brightness-110";
var SHADE = "before:absolute before:inset-0 before:rounded-[inherit] before:bg-current/5 before:opacity-0 before:transition-opacity before:duration-150 enabled:hover:before:opacity-100 group-data-on/chip:before:hidden";
/** The colours in a `className`: they are the chip's while it is off, and give way to `PICKED`. */
var COLOURS = /(^|\s)(\S+:)?!?(bg|text)-(?!\[?\d|xs|sm|base|lg|xl)\S+/g;
var Size = (0, import_react.createContext)("md");
/** Whether a chip with these props is a button that stays down. */
var turns = ({ pressed, defaultPressed, onPressedChange }) => pressed !== void 0 || defaultPressed !== void 0 || onPressedChange !== void 0;
function GlassChip(props) {
	const around = (0, import_react.useContext)(Size);
	const { children, tone = "neutral", size = around, dot = false, icon, pressed, defaultPressed = false, onPressedChange, onRemove, removeLabel = "Remove", tabStop = true, disabled = false, className = "", onClick, ...rest } = props;
	const [on, setOn] = useValue(pressed, defaultPressed, onPressedChange);
	const id = (0, import_react.useId)();
	const s = SIZE[size];
	const filters = turns(props);
	const lit = filters && on;
	const Main = filters || onClick ? "button" : "span";
	const lead = dot ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `rounded-full ${s.dot} ${TONE[tone].solid}` }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 100,
		columnNumber: 22
	}, this) : icon;
	const has = (what) => new RegExp(`(^|\\s)!?${what}-`).test(className);
	/** A chip of no colour. */
	const plain = tone === "neutral" && !has("bg");
	const check = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: `absolute grid place-content-center ${lead ? "inset-0" : `inset-y-0 ${s.at}`} opacity-0 transition-opacity duration-150 group-data-on/chip:opacity-100`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: `flex transition-[stroke-dashoffset] [stroke-dasharray:20] [stroke-dashoffset:20] group-data-on/chip:[stroke-dashoffset:0] ${EASE}`,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
				name: "check",
				strokeWidth: 3.4,
				className: s.check
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 109,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 108,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 107,
		columnNumber: 5
	}, this);
	const main = {
		className: `inline-flex min-w-0 items-center gap-1.5 rounded-[inherit] ${s.pad} ${onRemove ? s.end : ""} ${icon ? s.tight : ""} ${Main === "button" ? `relative cursor-pointer disabled:cursor-not-allowed ${plain ? "" : SHADE} ${FOCUS}` : ""}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
			lead && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "relative grid shrink-0 place-items-center",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: `grid transition-[opacity,scale] duration-150 ${filters ? "group-data-on/chip:scale-50 group-data-on/chip:opacity-0 motion-reduce:scale-100!" : ""}`,
					children: lead
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 119,
					columnNumber: 13
				}, this), filters && check]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 118,
				columnNumber: 11
			}, this),
			filters && !lead && check,
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				id,
				className: `truncate transition-[translate] ${filters && !lead && onRemove ? "me-1.5" : ""} ${EASE} ${lit && !lead ? s.shift : ""}`,
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 125,
				columnNumber: 9
			}, this)
		] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 116,
			columnNumber: 7
		}, this)
	};
	const removes = (event) => {
		if (event.key !== "Delete" && event.key !== "Backspace" || !(event.target instanceof HTMLButtonElement) || event.defaultPrevented) return;
		event.preventDefault();
		onRemove?.();
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"data-glass-chip": "",
		"data-on": lit ? "" : void 0,
		onKeyDown: onRemove && !disabled ? removes : void 0,
		className: `group/chip relative inline-flex ${SHAPED} ${hugs(className)} ${noWider(className)} shrink-0 ${givesWay(className)} align-middle font-medium whitespace-nowrap transition-[background-color,color,scale,filter] duration-150 motion-reduce:scale-100! ${s.box} ${has("rounded") ? "" : "rounded-full"} ${lit ? `${PICKED} ${LIT}` : `${plain ? GROUND : has("bg") ? "" : TONE[tone].wash} ${TONE[tone].text}`} ${Main === "button" ? "select-none has-[>[data-glass-chip-main]:enabled:active]:scale-[0.97]" : ""} has-[>:disabled]:opacity-40 ${disabled ? "opacity-40" : ""} ${lit ? className.replace(COLOURS, "") : className}`,
		children: [Main === "button" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
			...rest,
			...main,
			type: "button",
			"data-glass-pick": "",
			"data-glass-chip-main": "",
			disabled,
			"aria-pressed": filters ? on : void 0,
			onClick: (event) => {
				onClick?.(event);
				if (filters && !event.defaultPrevented) setOn(!on);
			}
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 145,
			columnNumber: 9
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			...rest,
			...main
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 159,
			columnNumber: 9
		}, this), onRemove && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
			type: "button",
			"data-glass-pick": "",
			id: `${id}x`,
			"aria-label": removeLabel,
			"aria-labelledby": `${id}x ${id}`,
			tabIndex: tabStop ? void 0 : -1,
			disabled,
			onClick: () => onRemove(),
			className: `absolute inset-y-0 my-auto grid size-4 cursor-pointer place-items-center rounded-full opacity-70 transition-[opacity,scale] duration-150 after:absolute after:-inset-1 hover:opacity-100 focus-visible:opacity-100 motion-safe:active:scale-[0.97] disabled:cursor-not-allowed ${s.close} outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF]`,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
				name: "close",
				className: "size-3!"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 174,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 163,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 137,
		columnNumber: 5
	}, this);
}
/** How a chip leaves, how the others take its place, and how one comes. */
var LEAVE = {
	duration: 150,
	easing: "cubic-bezier(0.23,1,0.32,1)",
	fill: "forwards"
};
/**
* Chips that come and go, in place of a list that jumps. The row remembers where each chip stands;
* when React has taken one away or put one in, before the page is drawn again, the ones that are
* now elsewhere start from where they were seen (a slide still on its way goes on from there), and
* the one that is gone is put back where it stood, out of reach, for as long as it takes to go.
* `lands`: one that comes has a way in of its own. `folds`: with a line more or less the row goes to
* its new height with them, and what stands under it goes along. (Not in a field, whose glass does that.)
* `ends`: the end of one is what is followed, where something before its chip comes and goes with the others (the "and" of a condition).
*/
function useComings(row, { lands = false, folds = false, ends = false } = {}) {
	(0, import_react.useLayoutEffect)(() => {
		const el = row.current;
		if (!el) return;
		const places = /* @__PURE__ */ new Map();
		const slides = /* @__PURE__ */ new WeakMap();
		const chips = () => [...el.children].filter((chip) => !chip.inert);
		let was = {
			width: "",
			rtl: false,
			out: 0
		};
		const look = () => {
			const { width, direction, marginLeft, marginRight } = getComputedStyle(el);
			const rtl = direction === "rtl";
			return {
				width,
				height: heightOf(el),
				rtl,
				out: Math.min(0, parseFloat(rtl ? marginRight : marginLeft)) || 0
			};
		};
		/**
		* How far the row itself has gone to the left by this change, in its own px: one as wide as its chips that stands
		* in the middle, one that stands out no more, one whose end was in sight in a box that scrolls. It is given
		* its old width for a moment and measured with it and without, here and now: where it was seen last says
		* nothing, since a window or what is beside it may have moved it since.
		*/
		const shift = () => {
			const { cssText } = el.style;
			Object.assign(el.style, {
				transition: "none",
				flex: "none",
				width: was.width,
				minWidth: "0",
				maxWidth: "none"
			});
			const before = el.getBoundingClientRect();
			el.style.cssText = `${cssText};transition:none`;
			const after = el.getBoundingClientRect();
			const now = look();
			el.style.cssText = cssText;
			if (!cssText) el.removeAttribute("style");
			return (before.left - after.left) / (after.width / el.offsetWidth || 1) + (was.out - now.out) * (now.rtl ? -1 : 1);
		};
		const note = () => {
			places.clear();
			was = look();
			for (const chip of chips()) {
				places.set(chip, {
					x: chip.offsetLeft,
					y: chip.offsetTop,
					w: chip.offsetWidth
				});
				size.observe(chip);
			}
		};
		const size = new ResizeObserver(note);
		size.observe(el);
		note();
		const watch = new MutationObserver((changes) => {
			if (changes.every(({ type, addedNodes, removedNodes }) => type === "childList" && [...addedNodes, ...removedNodes].every((node) => node.inert))) return;
			if (changes.every((change) => change.type === "attributes") || was.rtl !== (getComputedStyle(el).direction === "rtl")) return note();
			const seen = was.height;
			if (seen === void 0) return note();
			const gone = new Set(changes.flatMap((change) => [...change.removedNodes]));
			const { rtl } = was;
			const moved = shift();
			const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
			for (const chip of chips()) {
				const was = places.get(chip);
				if (!was) {
					if (!lands) chip.animate([{
						opacity: 0,
						...still ? {} : { scale: "0.8" }
					}, {}], {
						duration: LEAVE.duration,
						easing: "ease-out"
					});
					continue;
				}
				const [x = 0, y = 0] = getComputedStyle(chip).translate.split(" ").map((part) => parseFloat(part) || 0);
				const start = rtl !== ends ? was.w - chip.offsetWidth : 0;
				const from = {
					x: was.x + start + moved + x - chip.offsetLeft,
					y: was.y + y - chip.offsetTop
				};
				if (still || Math.abs(from.x) + Math.abs(from.y) < 1) continue;
				slides.get(chip)?.cancel();
				slides.set(chip, chip.animate([{ translate: `${from.x}px ${from.y}px` }, { translate: "0px 0px" }], SLIDE));
			}
			for (const chip of gone) {
				const was = places.get(chip);
				if (!was || chip.isConnected) continue;
				size.unobserve(chip);
				chip.inert = true;
				Object.assign(chip.style, {
					position: "absolute",
					left: `${was.x + moved}px`,
					top: `${was.y}px`,
					width: `${was.w}px`,
					maxWidth: "none",
					margin: "0"
				});
				el.append(chip);
				chip.animate([{}, {
					opacity: 0,
					...still ? {} : { scale: "0.8" }
				}], LEAVE).finished.then(() => chip.remove(), () => {});
			}
			note();
			if (folds && slideHeight(el, seen)) tellGlass(el);
		});
		watch.observe(el, {
			childList: true,
			attributeFilter: ["class"]
		});
		return () => {
			watch.disconnect();
			size.disconnect();
		};
	}, [
		row,
		lands,
		folds,
		ends
	]);
}
function GlassChipGroup({ children, size = "md", className = "", ...rest }) {
	const row = (0, import_react.useRef)(null);
	useRoving(row, "button:enabled:not([inert] *)");
	useComings(row, { folds: true });
	const pressed = import_react.Children.toArray(children).some((child) => (0, import_react.isValidElement)(child) && (turns(child.props) || child.props.onRemove || child.props.onClick));
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: row,
		role: pressed ? "toolbar" : "group",
		className: `relative flex ${inPlace(className)} min-w-0 flex-wrap ${/(^|\s)gap-/.test(className) ? "" : "gap-2"} ${className}`,
		...rest,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Size.Provider, {
			value: size,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 293,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 292,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassChipGroup as n, useComings as r, GlassChip as t };
