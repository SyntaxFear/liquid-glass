import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { h as clamp } from "./engine-BkCMjP0V.js";
import { At as upTo, B as SHAPED, Et as softButton, K as TRACED, c as FILLED, et as giveWay, gt as onlyChild, jt as useAnswers, mt as noContent } from "./glass-parts-DyUxHPok.js";
import { n as tellForm } from "./shared-DukVHxrL.js";
import { a as GlassStyles, o as GlassSwap, y as SURFACE_CARD } from "./glass-layer-Cyo_Ij7I.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { o as TooltipTrigger, r as GlassTooltipShared, s as createTooltipController } from "./glass-tooltip-C-xyy9L5.js";
import { a as Toggle, i as useFlood, r as TOGGLE_TONE, t as FLOODS } from "./glass-toggle-BtL71XFR.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { a as createSliderController, n as SliderThumb, r as SliderTrack, t as Slider } from "./slider-DpTLkOYf.js";
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/VolumeHighIcon.js
var VolumeHighIcon = [
	["path", {
		d: "M14 14.8135V9.18646C14 6.04126 14 4.46866 13.0747 4.0773C12.1494 3.68593 11.0603 4.79793 8.88232 7.02192C7.75439 8.17365 7.11085 8.42869 5.50604 8.42869C4.10257 8.42869 3.40084 8.42869 2.89675 8.77262C1.85035 9.48655 2.00852 10.882 2.00852 12C2.00852 13.118 1.85035 14.5134 2.89675 15.2274C3.40084 15.5713 4.10257 15.5713 5.50604 15.5713C7.11085 15.5713 7.75439 15.8264 8.88232 16.9781C11.0603 19.2021 12.1494 20.3141 13.0747 19.9227C14 19.5313 14 17.9587 14 14.8135Z",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "0"
	}],
	["path", {
		d: "M17 9C17.6254 9.81968 18 10.8634 18 12C18 13.1366 17.6254 14.1803 17 15",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "1"
	}],
	["path", {
		d: "M20 7C21.2508 8.36613 22 10.1057 22 12C22 13.8943 21.2508 15.6339 20 17",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "2"
	}]
];
//#endregion
//#region src/components/liquid-glass/glass-control-center.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-control-center.tsx";
var CenterContext = (0, import_react.createContext)({ inGroup: false });
/** The cells are square: as tall as the columns are wide, which is why the pane is a size container. (100cqw is its width inside the padding.) What is between and around them is px: larger text would leave them no room. */
var GRID = "grid grid-cols-4 justify-center gap-[12px] auto-rows-[calc((100cqw-36px)/4)] @md:grid-cols-6 @md:auto-rows-[calc((100cqw-60px)/6)] @2xl:grid-cols-[repeat(8,minmax(0,5.5rem))] @2xl:auto-rows-[min(5.5rem,calc((100cqw-84px)/8))]";
function GlassControlCenter({ children, variant = "panel", className = "", ...rest }) {
	const [tips] = (0, import_react.useState)(createTooltipController);
	const width = `${upTo(className, variant === "bare" ? "w-full" : "w-80")} ${noContent(className, "[--glass-own:20rem]")}`;
	const inside = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CenterContext, {
		value: {
			tips,
			inGroup: false
		},
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: GRID,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 154,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltipShared, { controller: tips }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 155,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 153,
		columnNumber: 5
	}, this);
	const named = rest["aria-label"] || rest["aria-labelledby"] ? "group" : void 0;
	if (variant === "bare") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		role: named,
		...rest,
		className: `not-prose @container ${width} ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStyles, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 162,
			columnNumber: 9
		}, this), inside]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 161,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(variant === "glass" ? GlassCard : GlassPanel, {
		...variant === "glass" ? SURFACE_CARD : {},
		role: named,
		...rest,
		className: `not-prose @container p-[14px] ${/(^|\s)!?rounded-/.test(className) ? "" : "rounded-[38px]"} ${width} ${className}`,
		children: inside
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 168,
		columnNumber: 5
	}, this);
}
/** Where a part stands: so many cells wide and tall. In a group the cells are its own, and a part is one of them. */
function usePlace(columns, rows, style) {
	const { inGroup } = (0, import_react.useContext)(CenterContext);
	return {
		style: inGroup ? style : {
			gridColumn: `span ${columns}`,
			gridRow: `span ${rows}`,
			...style
		},
		box: inGroup ? "aspect-square h-full w-auto max-w-full place-self-center" : "h-full w-full min-w-0"
	};
}
/** How a tile lies: `cell` is its icon alone, `row` has the words beside it, `block` under it. */
var shapeOf = (columns, rows, inGroup) => inGroup || columns < 2 ? "cell" : rows < 2 ? "row" : "block";
var LIES = {
	cell: "rounded-full px-0!",
	row: "justify-start! gap-[8px]! rounded-full p-[10px]! text-start",
	block: "flex-col items-start! justify-between! gap-[8px] rounded-3xl p-[14px]! text-start"
};
/** The disc the icon stands on. In a tile of one cell it is the whole tile, and has no fill of its own. */
var DISCS = {
	cell: "absolute inset-0",
	row: "relative aspect-square h-full bg-current/10",
	block: "relative size-[44px] bg-current/10"
};
var TILE = "relative isolate overflow-clip";
/** One element for the icon and one for the words, the same for a toggle and a button. */
function Face({ shape, label, description, icon, on = false, tone = "blue", fills = false }) {
	const { inGroup } = (0, import_react.useContext)(CenterContext);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": shape === "cell" || void 0,
		"data-pressed": on ? "" : void 0,
		className: `isolate grid shrink-0 place-items-center overflow-clip rounded-full transition-[color] duration-150 ${DISCS[shape]} ${TOGGLE_TONE[tone].ink} [&_svg]:shrink-0 ${inGroup || shape !== "cell" ? "[&_svg]:size-[20px]!" : "[&_svg]:size-[24px]!"}`,
		children: [fills && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Fill, {
			on,
			tone
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 211,
			columnNumber: 19
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children: icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 212,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 206,
		columnNumber: 7
	}, this), shape !== "cell" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "flex max-w-full min-w-0 flex-col leading-tight",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "line-clamp-2 text-[13px] font-semibold wrap-break-word whitespace-normal",
			children: label
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 216,
			columnNumber: 11
		}, this), description && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "truncate text-[12px] font-medium opacity-70",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children: description }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 219,
				columnNumber: 15
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 218,
			columnNumber: 13
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 215,
		columnNumber: 9
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 205,
		columnNumber: 5
	}, this);
}
/** What is on fills from where the press landed (GlassToggle's). */
function Fill({ on, tone }) {
	const fill = (0, import_react.useRef)(null);
	useFlood(fill, on);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		ref: fill,
		"aria-hidden": true,
		"data-off": on ? void 0 : "",
		"data-glass-skip": on ? void 0 : "",
		className: `${FLOODS} inset-0 rounded-full ${TOGGLE_TONE[tone].fill}`
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 232,
		columnNumber: 10
	}, this);
}
/** The name of what shows its icon alone, in the one tooltip of the pane. */
function Named({ label, children }) {
	const { tips } = (0, import_react.useContext)(CenterContext);
	if (!label || !tips) return children;
	const { children: _, ...props } = children.props;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TooltipTrigger, {
		...props,
		controller: tips,
		payload: label,
		render: ({ "aria-describedby": _, children: __, ...own }) => (0, import_react.cloneElement)(children, own)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 241,
		columnNumber: 10
	}, this);
}
/** Off, a tile can still be reached and its name read, as in a GlassDock. */
var offProps = (off) => off ? {
	"aria-disabled": true,
	"data-disabled": ""
} : void 0;
/** Something that is on or off. */
function GlassControlToggle({ label, icon, pressedIcon, description, tone = "blue", columns = 1, rows = 1, disabled = false, onPressedChange, onClick, className = "", style, ...rest }) {
	const { inGroup } = (0, import_react.useContext)(CenterContext);
	const place = usePlace(columns, rows, style);
	const shape = shapeOf(columns, rows, inGroup);
	const alone = shape === "cell";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Named, {
		label: alone ? label : void 0,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Toggle, {
			"aria-label": alone ? label : void 0,
			"data-glass-pick": "",
			...rest,
			...offProps(disabled),
			onClick: disabled ? void 0 : onClick,
			onPressedChange: (next, details) => disabled ? details.cancel() : onPressedChange?.(next, details),
			style: place.style,
			className: `${giveWay(`${LIES[shape]} ${place.box}`, softButton("xl"))} ${TILE} ${place.box} ${LIES[shape]} ${className}`,
			children: ({ pressed }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Face, {
				shape,
				label,
				description,
				icon: pressed ? pressedIcon ?? icon : icon,
				on: pressed,
				tone,
				fills: true
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 265,
				columnNumber: 27
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 255,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 254,
		columnNumber: 5
	}, this);
}
/** Something that is done at a press, or a link. */
function GlassControlButton({ label, icon, description, columns = 1, rows = 1, asChild = false, disabled = false, onClick, children, className = "", style, ...rest }) {
	const { inGroup } = (0, import_react.useContext)(CenterContext);
	const place = usePlace(columns, rows, style);
	const shape = shapeOf(columns, rows, inGroup);
	const alone = shape === "cell";
	const face = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Face, {
		shape,
		label,
		description,
		icon
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 277,
		columnNumber: 16
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Named, {
		label: alone ? label : void 0,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
			size: "xl",
			"aria-label": alone ? label : void 0,
			...rest,
			...asChild ? { disabled } : offProps(disabled),
			onClick: disabled ? (event) => event.preventDefault() : onClick,
			asChild: true,
			style: place.style,
			className: `${TILE} ${place.box} ${LIES[shape]} ${className}`,
			children: (0, import_react.cloneElement)(asChild ? onlyChild(children) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", { type: rest.type ?? "button" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 291,
				columnNumber: 55
			}, this), void 0, face)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 280,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 279,
		columnNumber: 5
	}, this);
}
/** Where the hand lies: the whole tile. (A sheet or a carousel around it does not move with it.) */
var Hand = (props) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
	"data-drawer-no-drag": "",
	"data-carousel-no-drag": "",
	...props
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 298,
	columnNumber: 51
}, void 0);
/** A press this short of a drag (px) sets it where it lands; from there on a finger that goes the other way means the page. */
var SLOP = {
	mouse: 3,
	touch: 6
};
/** How much of something: the whole tile is the slider. */
function GlassControlSlider({ label, icon, value, defaultValue, onValueChange, onValueCommit, min = 0, max = 100, step = 1, orientation = "vertical", tone = "blue", format, columns = orientation === "vertical" ? 1 : 4, rows = orientation === "vertical" ? 2 : 1, disabled, className = "", style, ...rest }) {
	const vertical = orientation === "vertical";
	const place = usePlace(columns, rows, style);
	const root = (0, import_react.useRef)(null);
	const [own] = (0, import_react.useState)(() => createSliderController());
	const hand = (0, import_react.useRef)(null);
	const span = max - min || 1;
	const [held, setHeld] = (0, import_react.useState)(value);
	const latest = (0, import_react.useRef)({
		held,
		value,
		onValueCommit
	});
	latest.current = {
		held,
		value,
		onValueCommit
	};
	const answers = useAnswers(value, () => latest.current.held, () => setHeld(latest.current.value));
	const move = (0, import_react.useRef)({
		before: null,
		left: false,
		asked: null,
		told: false
	});
	const hidden = () => root.current?.querySelector("[data-slot=\"slider-input\"]") ?? root.current;
	/** Tells what stands: the form of each step, and where it was left once you have it too. (UI SDK tells the form of the keys.) */
	const hear = () => {
		const m = move.current;
		const now = own.getValue();
		if (m.asked === now) {
			m.asked = null;
			m.told = true;
			tellForm(hidden(), "input");
		}
		const { held, value, onValueCommit } = latest.current;
		if (!m.left || !Object.is(held, value)) return;
		move.current = {
			before: null,
			left: false,
			asked: null,
			told: false
		};
		if (m.before !== null && m.before !== now) onValueCommit?.(now);
		if (m.told) tellForm(hidden(), "change");
	};
	(0, import_react.useEffect)(hear);
	const change = (next, { reason }) => {
		const m = move.current;
		if (reason !== "reset" && reason !== "restore") m.before ??= own.getValue();
		m.left = false;
		if (hand.current) m.asked = next;
		if (value !== void 0) {
			latest.current.held = next;
			answers(next);
			setHeld(next);
		}
		onValueChange?.(next);
	};
	const leave = () => {
		move.current.left = true;
		hear();
	};
	const off = () => !!root.current?.hasAttribute("data-disabled");
	/** How far the pointer is along it, from its least: 0–1 is in the tile. */
	const along = (event, x = event.clientX, y = event.clientY) => {
		const box = event.currentTarget.getBoundingClientRect();
		if (vertical) return (box.bottom - y) / box.height;
		const part = (x - box.left) / box.width;
		return getComputedStyle(event.currentTarget).direction === "rtl" ? 1 - part : part;
	};
	const set = (next) => {
		own.setValue(next);
		hear();
	};
	const put = (part) => set(min + clamp(part) * span);
	const letGo = () => {
		hand.current = null;
		root.current?.removeAttribute("data-held");
		root.current?.removeAttribute("data-follows");
		window.removeEventListener("keydown", escapes.current, true);
		leave();
	};
	const escapes = (0, import_react.useRef)((event) => {
		if (event.key === "Escape") drops.current(event);
	});
	const drops = (0, import_react.useRef)((_) => {});
	drops.current = (event) => {
		event.preventDefault();
		event.stopPropagation();
		if (hand.current) set(hand.current.before);
		letGo();
	};
	(0, import_react.useEffect)(() => {
		const heard = escapes.current;
		return () => window.removeEventListener("keydown", heard, true);
	}, []);
	const onPointerDown = (event) => {
		if (off() || event.button !== 0 || hand.current) return;
		event.preventDefault();
		event.currentTarget.setPointerCapture(event.pointerId);
		const now = own.getValue();
		hand.current = {
			id: event.pointerId,
			x: event.clientX,
			y: event.clientY,
			from: (now - min) / span - along(event),
			before: now,
			moved: false
		};
		root.current?.setAttribute("data-held", "");
		window.addEventListener("keydown", escapes.current, true);
	};
	const onPointerMove = (event) => {
		const h = hand.current;
		if (!h || event.pointerId !== h.id) return;
		if (off()) return onPointerUp(event);
		if (!h.moved) {
			const [dx, dy] = [Math.abs(event.clientX - h.x), Math.abs(event.clientY - h.y)];
			const [mine, other] = vertical ? [dy, dx] : [dx, dy];
			if (mine < (event.pointerType === "mouse" ? SLOP.mouse : SLOP.touch) || mine < other) return;
			h.moved = true;
			h.from += along(event, h.x, h.y) - along(event);
			if (step / span * (vertical ? event.currentTarget.offsetHeight : event.currentTarget.offsetWidth) < 4) root.current?.setAttribute("data-follows", "");
		}
		put(along(event) + h.from);
	};
	const onPointerUp = (event) => {
		const h = hand.current;
		if (!h || event.pointerId !== h.id) return;
		if (event.type === "pointerup" && !off()) {
			if (!h.moved && Math.hypot(event.clientX - h.x, event.clientY - h.y) < 10) put(along(event));
			root.current?.setAttribute("data-by-hand", "");
			event.currentTarget.querySelector("input")?.focus({ preventScroll: true });
		}
		letGo();
	};
	const block = !(0, import_react.useContext)(CenterContext).inGroup && columns > 1 && rows > 1;
	const at = {
		className: `absolute grid aspect-square place-items-center [&_svg]:size-[24px] [&_svg]:shrink-0 ${block ? "start-0 bottom-0" : vertical ? "inset-x-0 bottom-0" : "inset-y-0 start-0"}`,
		style: block ? { width: `calc((100% - ${(columns - 1) * 12}px) / ${columns})` } : void 0
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Slider, {
		ref: root,
		...rest,
		controller: own,
		value: value === void 0 ? void 0 : held,
		defaultValue,
		onValueChange: change,
		onValueCommit: leave,
		min,
		max,
		step,
		orientation,
		disabled,
		format: format ?? ((now) => `${Math.round((now - min) / span * 100)}%`),
		className: `group/slide relative isolate overflow-clip ${block ? "rounded-3xl" : "rounded-full"} bg-current/10 select-none ${SHAPED} transition-[scale] duration-150 data-held:scale-[1.03] motion-reduce:data-held:scale-100 data-disabled:opacity-40 not-data-by-hand:has-[:focus-visible]:outline-2 not-data-by-hand:has-[:focus-visible]:outline-offset-2 not-data-by-hand:has-[:focus-visible]:outline-solid not-data-by-hand:has-[:focus-visible]:outline-[#3291FF] ${place.box} ${className}`,
		style: place.style,
		render: (props, state) => {
			const part = clamp((state.value - min) / span);
			return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				...props,
				style: {
					...props.style,
					"--glass-rest": `${((1 - part) * 100).toFixed(2)}%`
				}
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 481,
				columnNumber: 11
			}, this);
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				...at,
				children: icon
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 485,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				"data-pressed": "",
				className: `absolute inset-0 transition-[clip-path] duration-150 ease-out group-data-follows/slide:transition-none motion-reduce:transition-none ${vertical ? "[clip-path:inset(var(--glass-rest)_0_0_0)]" : "[clip-path:inset(0_var(--glass-rest)_0_0)] rtl:[clip-path:inset(0_0_0_var(--glass-rest))]"} ${TOGGLE_TONE[tone].fill} ${TOGGLE_TONE[tone].ink} ${FILLED}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					...at,
					children: icon
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 494,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 489,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Named, {
				label,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Hand, {
					"aria-label": label,
					onPointerDown,
					onPointerMove,
					onPointerUp,
					onPointerCancel: onPointerUp,
					onLostPointerCapture: onPointerUp,
					onBlur: () => root.current?.removeAttribute("data-by-hand"),
					onKeyDownCapture: () => root.current?.removeAttribute("data-by-hand"),
					className: `absolute inset-0 [-webkit-tap-highlight-color:transparent] group-data-disabled/slide:cursor-not-allowed ${vertical ? "cursor-ns-resize touch-pan-x" : "cursor-ew-resize touch-pan-y"}`,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SliderTrack, {
						className: "size-full",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SliderThumb, {
							"aria-label": label,
							className: "pointer-events-none size-px"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 510,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 509,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 497,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 496,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 462,
		columnNumber: 5
	}, this);
}
/** Four controls that belong together, on a ground of their own. */
function GlassControlGroup({ label, columns = 2, rows = 2, children, className = "", style, ...rest }) {
	const center = (0, import_react.useContext)(CenterContext);
	const place = usePlace(columns, rows, style);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		role: "group",
		"aria-label": label,
		...rest,
		style: {
			...place.style,
			gridTemplateColumns: `repeat(${columns},minmax(0,1fr))`,
			gridTemplateRows: `repeat(${rows},minmax(0,1fr))`
		},
		className: `grid min-w-0 gap-[8px] rounded-3xl bg-current/5 p-[10px] ${TRACED} ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CenterContext, {
			value: {
				...center,
				inGroup: true
			},
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 524,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 523,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassControlToggle as a, GlassControlSlider as i, GlassControlCenter as n, VolumeHighIcon as o, GlassControlGroup as r, GlassControlButton as t };
