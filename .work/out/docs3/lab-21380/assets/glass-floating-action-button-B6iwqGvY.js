import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { T as stepSpring, _ as getGlassEngine, p as SPRINGS, t as BUD, w as smooth, y as lerp } from "./engine-BkCMjP0V.js";
import { n as isTypeaheadKey, t as createTypeahead } from "./typeahead-Beddo79X.js";
import { Bt as useScrolledDown, U as SPRING, Vt as useValue, g as Glyph } from "./glass-parts-DyUxHPok.js";
import { i as GlassReveal, l as followGlass, o as GlassSwap } from "./glass-layer-Cyo_Ij7I.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
//#region src/components/liquid-glass/glass-floating-action-button.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-floating-action-button.tsx";
/** The button (`sm` is GlassButton's `lg`); the size of an action's GlassButton, its height, and how far in it stands to have its icon over the button's. */
var SIZE = {
	sm: {
		button: "min-w-12 px-[14px]!",
		across: 48,
		action: "md",
		pad: "px-[11px]!",
		tall: 40,
		inset: "mx-1"
	},
	md: {
		button: "h-14! min-w-14 px-[15px]! text-base! [&_svg]:size-6!",
		across: 56,
		action: "lg",
		pad: "px-[14px]!",
		tall: 48,
		inset: "mx-1"
	}
};
var EDGE = "bottom-[max(1rem,env(safe-area-inset-bottom))]";
var PLACE = {
	"bottom-start": "start-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))]",
	"bottom-center": "inset-x-0 mx-auto w-fit",
	"bottom-end": "end-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))]"
};
var LIST = {
	"bottom-start": "start-0 items-start",
	"bottom-center": "start-1/2 -translate-x-1/2 items-center rtl:translate-x-1/2",
	"bottom-end": "end-0 items-end"
};
/** In a low window they stand in several columns (`fitIn`): the first over the button, the next beside it, or with the button in the middle all of them about it. */
var COLUMNS = {
	"bottom-start": "data-columns:w-0 data-columns:flex-wrap data-columns:content-start",
	"bottom-center": "data-columns:w-0 data-columns:flex-wrap data-columns:content-center",
	"bottom-end": "data-columns:w-0 data-columns:flex-wrap-reverse data-columns:content-start data-columns:items-start"
};
/** Lets the list be no taller than the room over the button: under the top of the window and of every box that cuts it. */
function fitIn(list) {
	delete list.dataset.columns;
	list.style.maxHeight = "";
	let top = visualViewport?.offsetTop ?? 0;
	for (let el = list.parentElement; el && el !== document.body && getComputedStyle(el).position !== "fixed"; el = el.parentElement) {
		const box = el.parentElement;
		if (box && box !== document.body && getComputedStyle(box).overflowY !== "visible") top = Math.max(top, box.getBoundingClientRect().top);
	}
	const room = (list.parentElement?.getBoundingClientRect().top ?? 0) - top - 8;
	if (list.offsetHeight <= room) return;
	const first = list.firstElementChild;
	list.style.maxHeight = `${Math.max(room, first.offsetHeight + parseFloat(getComputedStyle(list).paddingBottom))}px`;
	list.dataset.columns = "";
}
/** The page goes by under it: it reads from one picture of it for this long a way (px), and so do its droplets. */
var SLACK = { y: 256 };
/** The one that goes furthest sets off first, so that none passes another, and the next this long after it (s). A droplet's word opens over the end of its way, from here on (0–1). */
var DROPLETS = {
	stagger: .035,
	opens: .45
};
/**
* The droplets' way out of the button and back in. Each stands where CSS has it; on the way it is
* drawn between the button's middle and there, small at first, a circle until near the end, when it
* opens into its word. (One of a second column comes from the button too, sideways.) All of it is written on the engine's frame, and turns round from where it is.
*/
function useBudding(list, mounted, open, across, tall, onGone) {
	const springs = (0, import_react.useRef)(/* @__PURE__ */ new WeakMap());
	const gone = (0, import_react.useRef)(onGone);
	gone.current = onGone;
	(0, import_react.useLayoutEffect)(() => {
		const el = list.current;
		if (!el) return;
		if (open) fitIn(el);
		if (!mounted.current && open) return el.childNodes.forEach((item) => springs.current.set(item, {
			x: 1,
			v: 0
		}));
		const engine = getGlassEngine();
		if (!engine || matchMedia("(prefers-reduced-motion: reduce)").matches) {
			const fade = el.animate([{ opacity: open ? 0 : 1 }, { opacity: open ? 1 : 0 }], {
				duration: 150,
				easing: "ease-out",
				fill: "forwards"
			});
			fade.onfinish = () => open ? fade.cancel() : gone.current();
			return () => fade.cancel();
		}
		const items = [...el.children];
		for (const item of items) item.style.width = item.firstElementChild.style.width = "";
		const button = el.parentElement.firstElementChild;
		const buds = items.map((item) => {
			const spring = springs.current.get(item) ?? {
				x: open ? 0 : 1,
				v: 0
			};
			springs.current.set(item, spring);
			const glass = item.firstElementChild;
			const [icon, word] = ["[data-icon]", "[data-word]"].map((part) => glass.querySelector(part));
			return {
				item,
				glass,
				icon,
				word,
				spring,
				aside: "columns" in el.dataset ? button.offsetLeft + button.offsetWidth / 2 - el.offsetLeft - item.offsetLeft - parseFloat(getComputedStyle(item).transformOrigin) : 0,
				wide: glass.offsetWidth,
				far: el.offsetHeight + across / 2 - item.offsetTop - item.offsetHeight / 2
			};
		});
		for (const { item, wide } of buds) item.style.width = `${wide}px`;
		const write = ({ item, glass, icon, word, spring, wide, far, aside }) => {
			const x = Math.min(spring.x, 1 + BUD.overshoot);
			item.style.transform = `translate(${((1 - x) * aside).toFixed(2)}px, ${((1 - x) * far).toFixed(2)}px) scale(${lerp(BUD.seed, 1, smooth(0, BUD.grown, x)).toFixed(4)})`;
			glass.style.width = `${lerp(tall, wide, smooth(DROPLETS.opens, 1, x)).toFixed(2)}px`;
			if (icon) icon.style.opacity = smooth(.3, .7, x).toFixed(3);
			if (word) word.style.opacity = smooth(.6, 1, x).toFixed(3);
			glass.dispatchEvent(new Event("glass-measure"));
		};
		const land = () => {
			for (const { item, glass, icon, word } of buds) {
				item.style.transform = item.style.width = glass.style.width = "";
				for (const part of [icon, word]) if (part) part.style.opacity = "";
				glass.dispatchEvent(new Event("glass-measure"));
			}
		};
		let clock = 0;
		buds.forEach(write);
		return engine.drive((dt) => {
			clock += dt;
			let moving = false;
			buds.forEach((bud, i) => {
				if (open && clock < (buds.length - 1 - i) * DROPLETS.stagger || stepSpring(bud.spring, open ? 1 : 0, open ? SPRINGS.budOut : SPRINGS.budIn, Math.min(dt, 1 / 30))) moving = true;
				write(bud);
			});
			if (!moving) {
				if (open) land();
				else gone.current();
			}
			return moving;
		});
	}, [
		list,
		mounted,
		open,
		across,
		tall
	]);
	(0, import_react.useEffect)(() => {
		const again = () => list.current && open && fitIn(list.current);
		addEventListener("resize", again);
		return () => removeEventListener("resize", again);
	}, [list, open]);
}
var Shown = (0, import_react.createContext)({
	icon: null,
	label: "",
	word: false,
	open: false
});
/** The icon and its word. (By context, not by props: GlassButton's GlassSwap builds anew whatever is given something else.) */
function Face() {
	const { icon, label, word, open } = (0, import_react.useContext)(Shown);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassReveal, {
		keep: true,
		shown: word,
		word: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "block ps-0.5 pe-1",
			children: label
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 200,
			columnNumber: 42
		}, this),
		children: icon ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children: open ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "close" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 202,
			columnNumber: 28
		}, this) : icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 202,
			columnNumber: 9
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "inline-flex motion-reduce:transition-none!",
			style: {
				rotate: open ? "45deg" : "0deg",
				transition: open ? `rotate .6s ${SPRING}` : "rotate .25s cubic-bezier(0.2,0.8,0.2,1)"
			},
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "plus" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 205,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 204,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 200,
		columnNumber: 5
	}, this);
}
function GlassFloatingActionButton({ label, icon, extended = false, foldOnScroll = true, actions, open: ownOpen, defaultOpen = false, onOpenChange, size = "md", position = "bottom-end", className = "", buttonClassName = "", onClick, material, surface, tint, pull, tempo, disabled, ...rest }) {
	const s = SIZE[size];
	const id = (0, import_react.useId)();
	const root = (0, import_react.useRef)(null);
	const list = (0, import_react.useRef)(null);
	const mounted = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => void (mounted.current = true), []);
	const dial = !!actions?.length;
	const [find] = (0, import_react.useState)(() => createTypeahead());
	const [asked, setOpen] = useValue(ownOpen, defaultOpen, onOpenChange);
	const open = dial && asked && !disabled;
	const down = useScrolledDown(root, extended && foldOnScroll);
	const word = extended && !down && !open;
	const [there, setThere] = (0, import_react.useState)(open);
	if (open && !there) setThere(true);
	const glass = {
		material,
		surface,
		tint,
		tempo
	};
	const settled = (0, import_react.useRef)(word);
	(0, import_react.useLayoutEffect)(() => {
		if (settled.current === word || !root.current) return;
		settled.current = word;
		followGlass(root.current);
	}, [word]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const press = (event) => {
			if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
		};
		document.addEventListener("pointerdown", press, true);
		return () => document.removeEventListener("pointerdown", press, true);
	}, [open, setOpen]);
	const button = () => root.current?.querySelector(":scope > button");
	const items = () => [...list.current?.querySelectorAll("[role=menuitem]") ?? []];
	/** Which action has the focus once they are out: opened by a key, one of them does. */
	const wanted = (0, import_react.useRef)(void 0);
	(0, import_react.useEffect)(() => {
		if (open && wanted.current !== void 0) items().at(wanted.current)?.focus({ preventScroll: true });
		wanted.current = void 0;
	}, [open]);
	const keys = (event) => {
		if (!dial || disabled || event.altKey || event.ctrlKey || event.metaKey) return;
		const { key } = event;
		const step = key === "ArrowUp" ? 1 : key === "ArrowDown" ? -1 : 0;
		if (!open) {
			if (!step) return;
			wanted.current = step > 0 ? 0 : -1;
			setOpen(true);
		} else if (key === "Escape") {
			event.stopPropagation();
			setOpen(false);
			button()?.focus();
		} else if (key === "Tab") return setOpen(false);
		else {
			const all = items();
			const at = all.indexOf(document.activeElement);
			const to = key === "Home" ? 0 : key === "End" ? all.length - 1 : step ? at < 0 ? step > 0 ? 0 : all.length - 1 : (at + step + all.length) % all.length : -1;
			if (to < 0) {
				if (isTypeaheadKey(event.nativeEvent)) all[find(key, all.map((item) => item.textContent ?? ""), at)]?.focus();
				return;
			}
			all[to]?.focus();
		}
		event.preventDefault();
	};
	const select = (action) => {
		if (action.disabled || !open) return;
		setOpen(false);
		if (list.current?.contains(document.activeElement)) button()?.focus();
		action.onSelect?.();
	};
	const placed = /(^|\s)!?(absolute|relative|sticky|static)(\s|$)/.test(className) ? "" : "fixed";
	const has = (side) => new RegExp(`(^|\\s)!?-?${side}-`).test(className);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: root,
		"data-glass-skip": "",
		onKeyDown: keys,
		onBlur: (event) => open && event.relatedTarget && !root.current?.contains(event.relatedTarget) && setOpen(false),
		className: `isolate ${has("z") ? "" : "z-40"} ${placed} ${has("bottom") || has("top") ? "" : EDGE} ${has("start") || has("end") || has("left") || has("right") || has("inset") ? "" : PLACE[position]} ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Shown.Provider, {
			value: {
				icon,
				label,
				word,
				open
			},
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
				...glass,
				pull,
				slack: SLACK,
				size: "lg",
				disabled,
				"aria-label": label,
				"aria-haspopup": dial ? "menu" : void 0,
				"aria-expanded": dial ? open : void 0,
				"aria-controls": dial && there ? id : void 0,
				onClick: (event, details) => {
					const done = onClick?.(event, details);
					if (!dial) return done;
					if (!open && event.detail === 0) wanted.current = 0;
					else event.currentTarget.focus({ preventScroll: true });
					setOpen(!open);
				},
				className: `${s.button} ${buttonClassName}`,
				...rest,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Face, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 345,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 324,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 323,
			columnNumber: 7
		}, this), there && actions && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Dial, {
			id,
			label,
			actions,
			open,
			size,
			position,
			list,
			mounted,
			glass: {
				...glass,
				className: buttonClassName
			},
			onSelect: select,
			onGone: () => setThere(false)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 349,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 316,
		columnNumber: 5
	}, this);
}
function Dial({ id, label, actions, open, size, position, list, mounted, glass, onSelect, onGone }) {
	const s = SIZE[size];
	useBudding(list, mounted, open, s.across, s.tall, onGone);
	const last = position === "bottom-end";
	const origin = position === "bottom-center" ? "origin-center" : last ? "ltr:origin-[calc(100%-var(--half))_50%] rtl:origin-[var(--half)_50%]" : "ltr:origin-[var(--half)_50%] rtl:origin-[calc(100%-var(--half))_50%]";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: list,
		id,
		role: "menu",
		"aria-label": label,
		"aria-orientation": "vertical",
		inert: !open,
		className: `absolute bottom-full -z-1 flex w-max flex-col-reverse gap-3 pb-3 ${LIST[position]} ${COLUMNS[position]}`,
		style: { "--half": `${s.tall / 2}px` },
		children: actions.map((action) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			role: "none",
			className: `flex w-max *:shrink-0 ${position === "bottom-center" ? "justify-center" : last ? "justify-end" : ""} ${s.inset} ${origin}`,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
				...glass,
				slack: SLACK,
				size: s.action,
				role: "menuitem",
				tabIndex: -1,
				"aria-disabled": action.disabled || void 0,
				onClick: () => onSelect(action),
				className: `gap-0! ${s.pad} ${position === "bottom-center" ? "" : last ? "justify-end!" : "justify-start!"} aria-disabled:cursor-not-allowed ${glass.className}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: `flex min-w-0 items-center ${last ? "flex-row-reverse" : ""}`,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"data-icon": "",
						className: "flex shrink-0",
						children: action.icon
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 391,
						columnNumber: 15
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"data-word": "",
						className: `flex min-w-0 overflow-x-clip ${last ? "justify-end" : ""}`,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: `shrink-0 ${last ? "ps-1.5 pe-2" : "ps-2 pe-1.5"}`,
							children: action.label
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 396,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 395,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 390,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 380,
				columnNumber: 11
			}, this)
		}, action.label, false, {
			fileName: _jsxFileName,
			lineNumber: 379,
			columnNumber: 9
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 377,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassFloatingActionButton as t };
