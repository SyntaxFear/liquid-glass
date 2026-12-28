import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as require_react_dom } from "./index-D1FPASuO.js";
import { _ as getGlassEngine } from "./engine-BkCMjP0V.js";
import { a as ToastRegion, c as toast, i as ToastDescription, n as ToastAction, o as ToastTitle, r as ToastClose, t as Toast } from "./toast-parts-DE_z5IBr.js";
import { B as SHAPED, bt as ownWidth, et as giveWay, ht as noWider, xt as ownsTap } from "./glass-parts-DyUxHPok.js";
import { i as GlassReveal, r as GlassLayer, t as GLASS_REVEAL } from "./glass-layer-Cyo_Ij7I.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { i as useCut, n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { n as canGather, r as gatherPage, t as GATHER } from "./glass-gather-BW-c9UYK.js";
//#region src/components/liquid-glass/glass-toast.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-toast.tsx";
/**
* The toast's own glass: that of every surface that opens over the page (Dialog's pane,
* GlassPopup's surfaces and the accordion have the same values). Card's saturation under a 60%
* tint (white, or black on a dark page), a 10.25 px frost that lets 11% of the sharp page through
* and is a little heavier at the rim, a bend that stays close to the edge, in the frame of a
* frosted Card (`frame`): the light on its rim, the dark line outside it, and its corners. No
* light of its own: a toast is a surface.
*/
var TINT = .6;
var BLUR = 10.25;
var OPTICS = {
	bendMode: "radial",
	frame: true,
	borderColor: "#000000",
	borderAlpha: 0,
	borderWidth: .3,
	frostMix: .89,
	frostEdge: 1.15,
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
var DARK = {
	tintColor: "#000000",
	borderColor: "#ffffff",
	borderAlpha: 0
};
/**
* The toasts travel over a page that stays where it is: back as a newer one arrives, apart as
* the stack opens, aside under a swipe. Each takes its picture of that page this many px wider
* than itself and reads from it while it moves, instead of picturing the page again on every
* frame; one that goes further takes one more. A toast keeps its width (`fixedWidth`), so its
* canvas ends 14 px past it: on a phone a toast stands 16 px from the edge of the screen, and
* nothing of it may reach past that edge (iOS would count it into the width of the page).
*/
var SLACK = {
	x: 96,
	y: 240,
	fixedWidth: true
};
/** The gap between the toasts of an open stack (px). (Closed, each toast behind the newest shows 10 px past the one before it and is 5% smaller: PLACE, below.) */
var GAP = 10;
/** The header of an open list: how tall its row is, and the room it takes with the gap under it (px). */
var ROW = 44;
var HEAD = 54;
/**
* The header's row has no glass to show: no tint, no line, no bend, no light and no shadow, and
* no edge. It only frosts the page behind it, so the list's name reads over whatever the list
* covers, and the frost has nowhere it begins: it reaches `x` px past the row on either side,
* `top` px above it and `bottom` px below, and grows from nothing at that edge to `peak` of the
* toasts' own blur `rampX` px in from the sides, `rampTop` px in from the top and `rampBottom`
* px in from the bottom. It is `layers` layers of the page's own backdrop blur, each more
* blurred than the one before it and begun a step further in, so the blur grows instead of a
* blurred page fading in over a sharp one. Each blurs what the ones before it left, so in the
* middle they add up to that blur (the square root of the sum of their squares). The least
* blurred stays near 2 px: WebKit draws a blur of under two device px badly. The stack stands
* 16 px from the edges of the screen, nearer than `x`: the frost is cut where the screen ends
* (iOS would count what reaches past the edge into the width of the page), and its masks keep the
* places they have uncut (`cut`). With no `rampBottom` it ends under the first toast. Read as the
* header renders, so /toast-lab can tune it.
*/
var HAZE = {
	x: 40,
	top: 50,
	bottom: 40,
	rampX: 143,
	rampTop: 120,
	rampBottom: 0,
	layers: 4,
	peak: 2
};
/** HAZE's layers for the toasts' blur of `blur` px, cut by `cut` px at the sides: how blurred each is, and its mask. */
function hazeLayers(blur, cut) {
	const n = Math.max(1, Math.round(HAZE.layers));
	const squares = n * (n + 1) * (2 * n + 1) / 6;
	const most = Math.max(0, blur * HAZE.peak);
	return Array.from({ length: n }, (_, i) => {
		const at = (length, step, less = 0) => `${(Math.max(0, length) * step / n - less).toFixed(1)}px`;
		const across = `linear-gradient(to right, transparent ${at(HAZE.rampX, i, cut.left)}, #000 ${at(HAZE.rampX, i + 1, cut.left)}, #000 calc(100% - ${at(HAZE.rampX, i + 1, cut.right)}), transparent calc(100% - ${at(HAZE.rampX, i, cut.right)}))`;
		const down = `linear-gradient(to bottom, transparent ${at(HAZE.rampTop, i)}, #000 ${at(HAZE.rampTop, i + 1)}, #000 calc(100% - ${at(HAZE.rampBottom, i + 1)}), transparent calc(100% - ${at(HAZE.rampBottom, i)}))`;
		return {
			blur: `blur(${(most * (i + 1) / Math.sqrt(squares)).toFixed(2)}px)`,
			mask: `${across}, ${down}`
		};
	});
}
/**
* A toast comes up once the page has leant in half way: `wait` is that share of the lean's time
* (GATHER.in). It then grows from `from` of its size on a spring, a little past its size and
* settled, while it fades up; the page lets go under it as it lands. The spring is the one
* Dialog's pane rises on: mass 1, stiffness 256, damping 19.2 (omega 16, zeta 0.6). The page
* softens around the place it leans in towards in a ring of blur `haze` px wide, wider for a
* toast than for anything else that leans the page (GATHER.haze in glass-gather.ts, which Sweep
* keeps). Read as each toast arrives, so /toast-lab can tune them.
*/
var ARRIVE = {
	wait: .5,
	from: .8,
	mass: 1,
	stiffness: 256,
	damping: 19.2,
	haze: 40
};
/**
* A toast goes where it stands, as a notification does when its cross is pressed: within `time`
* seconds what it says blurs away (to `blur` px, a fifth of that on the very first frame), and
* the glass fades as it grows to `scale` of its size, so the page shows sharp through it before
* it has gone. The cross in its corner is gone on that first frame. Closed from its corner or
* with a button, left by itself or cleared with the list, every toast goes this way; one that is
* swiped away does too, on its way off to the side. Read as each toast arrives, so /toast-lab
* can tune them.
*/
var LEAVE = {
	time: .15,
	blur: 10,
	scale: 1.03
};
/** How long after a toast is shown the page begins to lean in for it (ms): by then a toast that was only passing through has gone. */
var LEAD = 48;
/**
* A spring from 0 to 1 as a CSS `linear()` easing and the time it is sampled over (s): until it
* is within a five-hundredth of its rest, in 24 steps. CSS runs it, so the toast needs no frame
* of script to arrive.
*/
function springEasing({ mass, stiffness, damping }) {
	const omega = Math.sqrt(Math.max(1, stiffness) / Math.max(.05, mass));
	const zeta = Math.max(.05, damping / (2 * Math.sqrt(Math.max(1, stiffness) * Math.max(.05, mass))));
	const time = Math.min(3, Math.max(.15, Math.log(500) / (Math.min(zeta, 1) * omega)));
	const at = (t) => {
		if (zeta < 1) {
			const wd = omega * Math.sqrt(1 - zeta * zeta);
			return 1 - Math.exp(-zeta * omega * t) * (Math.cos(wd * t) + zeta * omega / wd * Math.sin(wd * t));
		}
		return 1 - Math.exp(-omega * t) * (1 + omega * t);
	};
	const steps = 24;
	return {
		time,
		easing: `linear(${Array.from({ length: 25 }, (_, i) => i === steps ? 1 : Number(at(time * i / steps).toFixed(3))).join(",")})`
	};
}
var FALLBACK = "border border-black/8 bg-white/(--glass-toast-tint) text-neutral-900 backdrop-blur-(--glass-toast-blur) backdrop-saturate-150 dark:border-white/8 dark:bg-black/(--glass-toast-tint) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900";
/**
* A toast's place in the stack, from what UI SDK measures (`--toast-index`, `--toast-offset`,
* `--toast-height`, `--toast-front-height`, and the region's `--toast-count` and
* `--toast-stack-height`). Closed, the toasts behind the newest are as tall as it, a little
* smaller each, and show 10 px under it; open, each stands under the ones before it, below the
* list's header. The stack looks the same on both sides of the screen, the newest on top and the
* rest under it: at the top it hangs from its place (FROM_TOP), at the bottom it stands on it
* (FROM_BOTTOM), so the newest is lifted by whatever is under it. Which of the two it
* is, pile or list, is one number the toaster writes (`--glass-toast-open`, 0 or 1): every measure here is
* mixed by it, so the stack opens and closes as one transition. A swipe moves a toast by
* `--toast-swipe-x` / `-y`, with no transition. It leaves the way it was swiped, or goes where
* it stands (LEAVE, above): a little larger than the size its place in the stack gives it.
* A toast on its way out keeps the place it had (`--glass-toast-index`, `--glass-toast-offset`,
* `--glass-toast-count` and `--glass-toast-stack`, written by GlassToast as it begins to leave): UI SDK lays out only the toasts that stay, and
* one dismissed along with those in front of it is handed the front's place as it goes.
*/
var PLACE = "absolute inset-x-0 origin-bottom z-[calc(100-var(--glass-toast-index,var(--toast-index)))] h-[calc(var(--glass-toast-open)*var(--toast-height)+(1-var(--glass-toast-open))*var(--toast-front-height))] data-[front]:h-(--toast-height) [translate:var(--toast-swipe-x,0px)_calc(var(--y)+var(--toast-swipe-y,0px))] [scale:calc(1-(1-var(--glass-toast-open))*var(--glass-toast-index,var(--toast-index))*0.05)]";
/** From the top of the region, downwards: by the toasts before it and the header (a list), or 10 px for each (a pile). */
var FROM_TOP = "top-0 [--y:calc(var(--glass-toast-open)*(var(--glass-toast-offset,var(--toast-offset))+var(--glass-toast-index,var(--toast-index))*var(--glass-toast-gap)+var(--glass-toast-head))+(1-var(--glass-toast-open))*var(--glass-toast-index,var(--toast-index))*10px)]";
/** From the bottom of the region, upwards: by the toasts after it (`--glass-toast-after` is how many), which is the stack less itself and those before it (a list), or 10 px for each (a pile). */
var FROM_BOTTOM = "bottom-0 [--glass-toast-after:max(0,var(--glass-toast-count,var(--toast-count))-1-var(--glass-toast-index,var(--toast-index)))] [--y:calc(-1*(var(--glass-toast-open)*(var(--glass-toast-stack,var(--toast-stack-height))-var(--glass-toast-offset,var(--toast-offset))-var(--toast-height,0px)+var(--glass-toast-after)*var(--glass-toast-gap))+(1-var(--glass-toast-open))*var(--glass-toast-after)*10px))]";
var MOTION = "[transition:translate_.45s_cubic-bezier(.22,1,.36,1),scale_.45s_cubic-bezier(.22,1,.36,1),height_.45s_cubic-bezier(.22,1,.36,1),opacity_.25s_ease-out] data-[arriving]:[transition:opacity_.2s_ease-out_var(--glass-toast-wait),scale_var(--glass-toast-time,.6s)_var(--glass-toast-spring,linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1))_var(--glass-toast-wait),translate_.45s_cubic-bezier(.22,1,.36,1),height_.45s_cubic-bezier(.22,1,.36,1)] data-[starting-style]:opacity-0 data-[starting-style]:[transition:none] data-[starting-style]:data-[front]:[scale:var(--glass-toast-from,0.8)] data-[ending-style]:opacity-0 motion-safe:data-[ending-style]:[scale:calc((1-(1-var(--glass-toast-open))*var(--glass-toast-index,var(--toast-index))*0.05)*var(--glass-toast-leave-scale,1.03))] data-[ending-style]:[transition:opacity_var(--glass-toast-leave,.15s)_ease-out,scale_var(--glass-toast-leave,.15s)_ease-out,translate_.3s_cubic-bezier(.32,.72,0,1)] data-[ending-style]:data-[swipe-direction=left]:[translate:-110%_var(--y)] data-[ending-style]:data-[swipe-direction=right]:[translate:110%_var(--y)] data-[ending-style]:data-[swipe-direction=up]:[translate:0_calc(var(--y)-100%)] data-[ending-style]:data-[swipe-direction=down]:[translate:0_calc(var(--y)+100%)] data-[swiping]:[transition:none] motion-reduce:[transition-property:opacity]! motion-reduce:[transition-delay:0s]!";
/** The buttons on a toast: the action is a soft pill in the toast's own tone, the cancel plain text. */
var BUTTON = "inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-[13px] font-semibold whitespace-nowrap outline-none transition-[background-color,scale,opacity] duration-150 select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] active:scale-[0.97] motion-reduce:active:scale-100 data-[pending]:opacity-60";
var GlassContext = (0, import_react.createContext)(null);
/**
* The glass follows its host. A toast is moved by CSS (the stack's transitions, a swipe), so
* nothing tells its glass: while any toast may be moving, every host is measured at the start of
* the engine's frame, before the glass draws, and one that changed is told (`glass-measure`): it
* is then drawn where it is on that same frame, from the picture it already has. A quarter of a
* second after the last of them came to rest, the measuring stops.
*/
function useFollow() {
	const hosts = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const placed = (0, import_react.useRef)(/* @__PURE__ */ new WeakMap());
	const state = (0, import_react.useRef)({
		running: false,
		still: 0,
		release: null
	});
	(0, import_react.useEffect)(() => () => state.current.release?.(), []);
	return (host) => {
		if (host) hosts.current.add(host);
		const s = state.current;
		s.still = 0;
		if (s.running) return;
		const engine = getGlassEngine();
		if (!engine) return;
		s.running = true;
		s.release = engine.drive((dt) => {
			let moved = false;
			for (const el of hosts.current) {
				if (!el.isConnected) {
					hosts.current.delete(el);
					continue;
				}
				const box = el.getBoundingClientRect();
				const at = `${box.left.toFixed(2)}|${box.top.toFixed(2)}|${box.width.toFixed(2)}|${box.height.toFixed(2)}`;
				if (at === placed.current.get(el)) continue;
				placed.current.set(el, at);
				el.dispatchEvent(new Event("glass-measure"));
				moved = true;
			}
			s.still = moved ? 0 : s.still + dt;
			s.running = s.still < .25;
			return s.running;
		});
	};
}
var stands = /* @__PURE__ */ new Set();
function useOneStand(toaster, place) {
	(0, import_react.useEffect)(() => {
		const stand = {
			toaster,
			place
		};
		stands.add(stand);
		let seen = new Set(toaster.toasts().map((item) => item.id));
		const stop = toaster.subscribe(() => {
			const ids = toaster.toasts().map((item) => item.id);
			const arrived = ids.some((id) => !seen.has(id));
			seen = new Set(ids);
			if (!arrived) return;
			for (const other of stands) if (other.place !== place && other.toaster !== toaster && other.toaster.toasts().length) other.toaster.dismiss();
		});
		return () => {
			stop();
			stands.delete(stand);
		};
	}, [toaster, place]);
}
/** What shuts as the focus leaves it: a pane UI SDK has open over the page (a dialog does not), and a control with something open. */
var OPENED = "[popover]:not([data-slot$=dialog-content],[data-slot=drawer-content]),[aria-expanded=true]";
/**
* A press on one of its buttons leaves the focus where it is: a popover that is open under the toast would take it for a press beside it, and shut.
* So does one on the pile while such a pane has the focus: the toasts may well have come from it.
*/
var keepFocus = (event, region) => {
	const at = document.activeElement;
	if (!region || region.contains(at)) return;
	const target = event.target;
	if (target.closest("button,a,[role=button]") || at?.closest(OPENED) && !target.closest("input,textarea,select,[contenteditable]")) event.preventDefault();
};
/**
* The stack of toasts. Place it once, near the root of your app; `toast()` then shows a toast
* from anywhere. It stands in the top layer, 16 px from the edges of the screen: at the end of the top
* edge (the top right corner), or on the side and the end you give it.
*/
function GlassToaster({ children, gather = true, offset = 16, title, labels, tint = TINT, blur = BLUR, optics, className = "", side = "top", align = "end", expanded = false, toaster, ...rest }) {
	const moved = useFollow();
	const close = labels?.close ?? "Close";
	useOneStand(toaster ?? toast, `${side} ${align}`);
	const [listed, setListed] = (0, import_react.useState)(false);
	const [region, setRegion] = (0, import_react.useState)(null);
	const [count, setCount] = (0, import_react.useState)(0);
	const [staying, setStaying] = (0, import_react.useState)(0);
	const open = expanded || listed && count > 1;
	const held = (0, import_react.useRef)({
		stack: 0,
		count: 1
	});
	(0, import_react.useEffect)(() => {
		const list = region?.querySelector("[data-slot=\"toast-list\"]");
		if (!region || !list) return;
		const read = () => {
			const stay = list.querySelectorAll(":scope > :not([data-ending-style])").length;
			setCount(list.children.length);
			setStaying(stay);
			const stack = parseFloat(region.style.getPropertyValue("--toast-stack-height"));
			if (stay > 1 && stack > 0 && Number(region.style.getPropertyValue("--toast-count")) === stay) held.current = {
				stack,
				count: stay
			};
		};
		read();
		const watch = new MutationObserver(read);
		watch.observe(list, {
			childList: true,
			subtree: true,
			attributes: true,
			attributeFilter: ["data-ending-style"]
		});
		watch.observe(region, {
			attributes: true,
			attributeFilter: ["style"]
		});
		return () => watch.disconnect();
	}, [region]);
	(0, import_react.useEffect)(() => {
		if (count < 2) setListed(false);
	}, [count]);
	const [kept, setKept] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (count > 1) return setKept(true);
		const timer = window.setTimeout(() => setKept(false), 320);
		return () => clearTimeout(timer);
	}, [count]);
	const line = (alpha) => ({
		...optics?.borderColor !== void 0 || optics?.borderWidth !== void 0 ? { borderAlpha: alpha } : null,
		...optics?.borderColor !== void 0 ? { borderColor: optics.borderColor } : null,
		...optics?.borderAlpha !== void 0 ? { borderAlpha: optics.borderAlpha } : null
	});
	const glass = (0, import_react.useMemo)(() => ({
		tint,
		blur,
		side,
		gather,
		close,
		moved,
		seen: setRegion,
		optics: {
			...OPTICS,
			...line(.08),
			...optics,
			dark: {
				...DARK,
				...line(.79),
				...optics?.dark
			}
		}
	}), [
		tint,
		blur,
		side,
		gather,
		close,
		optics
	]);
	const down = (0, import_react.useRef)({
		x: 0,
		y: 0
	});
	const press = (event) => {
		if (open || count < 2) return;
		if (event.target.closest("button, a, input, textarea, select, [role=button]")) return;
		if (Math.hypot(event.clientX - down.current.x, event.clientY - down.current.y) > 6) return;
		setListed(true);
	};
	const from = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const come = ({ relatedTarget: last }) => {
			if (last instanceof HTMLElement && !region?.contains(last)) from.current = last;
		};
		region?.addEventListener("focusin", come);
		return () => region?.removeEventListener("focusin", come);
	}, [region]);
	const giveBack = () => {
		const at = document.activeElement;
		if (!at || !region?.contains(at)) return;
		from.current?.focus({ preventScroll: true });
		if (document.activeElement === at && at.matches(":focus-visible")) region.querySelector("[data-glass-toast][data-front]")?.focus({ preventScroll: true });
	};
	const focus = (event) => {
		if (!open && count > 1 && event.target.matches(":focus-visible")) setListed(true);
	};
	const head = open && count > 1;
	const headed = head && staying > 1;
	const lift = side === "bottom" ? headed ? `calc(-1 * (var(--toast-stack-height, 0px) + (var(--toast-count, 1) - 1) * ${GAP}px + 10px))` : `${-(held.current.stack + (held.current.count - 1) * GAP + HEAD - ROW)}px` : void 0;
	const edge = `${Math.max(0, offset)}px`;
	const place = {
		inset: "auto",
		[side]: side === "top" ? `calc(env(safe-area-inset-top, 0px) + ${edge})` : `calc(var(--keyboard-inset, 0px) + env(safe-area-inset-bottom, 0px) + ${edge})`,
		...align === "center" ? {
			left: "50%",
			translate: "-50% 0"
		} : align === "start" ? { insetInlineStart: `calc(env(safe-area-inset-left, 0px) + ${edge})` } : { insetInlineEnd: `calc(env(safe-area-inset-right, 0px) + ${edge})` },
		"--glass-toast-gap": `${GAP}px`,
		"--glass-toast-open": open ? 1 : 0,
		"--glass-toast-head": head ? `${HEAD}px` : "0px",
		"--glass-toast-behind": open ? "visible" : "hidden",
		"--glass-toast-tint": `${Math.min(1, Math.max(0, tint)) * 100}%`,
		"--glass-toast-blur": `${Math.max(0, blur)}px`
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassContext.Provider, {
		value: glass,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToastRegion, {
			"data-glass-skip": "",
			"data-listed": open ? "" : void 0,
			toaster,
			side,
			align,
			expanded: open,
			style: place,
			onPointerDown: (event) => down.current = {
				x: event.clientX,
				y: event.clientY
			},
			onClick: press,
			onFocus: focus,
			onMouseDown: (event) => keepFocus(event, region),
			className: `group/toaster [:where(&)]:fixed m-0 h-(--toast-front-height) [contain:layout] [-webkit-tap-highlight-color:transparent] [interpolate-size:numeric-only] ${ownWidth(className) ? noWider(className, "max-w-[calc(100vw-2rem)]") : "w-[min(22.5rem,calc(100vw-2rem))]"} overflow-visible border-0 bg-transparent p-0 text-inherit data-[listed]:h-[calc(var(--toast-stack-height)+(var(--toast-count)-1)*var(--glass-toast-gap)+var(--glass-toast-head))] ${className}`,
			...rest,
			children: (item, state) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Dismissible.Provider, {
				value: item.dismissible !== false,
				children: children ? children(item, state) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToast, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					"data-glass-toast-words": "",
					className: "flex min-w-0 flex-[1_1_10rem] flex-col gap-0.5 py-0.5 wrap-anywhere",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToastTitle, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 474,
						columnNumber: 19
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToastDescription, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 475,
						columnNumber: 19
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 473,
					columnNumber: 17
				}, this), item.cancel ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "ms-auto flex max-w-full flex-wrap items-center justify-end gap-3 group-has-data-glass-cut/toast:-mt-1",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToastClose, {
						action: item.cancel.onCancel,
						children: item.cancel.label
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 479,
						columnNumber: 21
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToastAction, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 480,
						columnNumber: 21
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 478,
					columnNumber: 19
				}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToastAction, { className: "ms-auto" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 483,
					columnNumber: 19
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 472,
					columnNumber: 15
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 468,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 449,
			columnNumber: 7
		}, this), region && (count > 1 || kept) && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToastHead, {
			shown: headed,
			side,
			lift,
			title,
			less: expanded ? void 0 : labels?.less ?? "Show less",
			clear: labels?.clear ?? "Clear",
			moved,
			onPress: (event) => keepFocus(event, region),
			onLess: () => {
				giveBack();
				setListed(false);
			},
			onClear: () => {
				giveBack();
				const from = toaster ?? toast;
				const all = from.toasts();
				if (all.every((one) => one.dismissible !== false)) from.dismiss();
				else for (const one of all) if (one.dismissible !== false) from.dismiss(one.id);
			}
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 494,
			columnNumber: 11
		}, this), region)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 448,
		columnNumber: 5
	}, this);
}
/**
* What a header button shows: its word or its icon, changing as GlassReveal has it. `at` says
* when it shows the word: while the clear button is reached for (`reach`) or while it is not
* (`rest`). It reads that from the header (Reaching) and is not handed it: a button builds what
* it shows anew when that is given something else (GlassSwap), and a face built anew has
* nothing to change from.
*/
var Reaching = (0, import_react.createContext)(false);
function Face({ word, at, children }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassReveal, {
		word,
		shown: (0, import_react.useContext)(Reaching) === (at === "reach"),
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 533,
		columnNumber: 5
	}, this);
}
/**
* The header of an open list, as a notification centre has it: the list's name, a button that
* folds the list back into a pile, and one that clears it. The clear button is a cross until the
* pointer or focus is on it; then it opens into its word, and the other folds into an arrow.
* Both are GlassButtons, small and solid (tint 1), so they read over whatever the list covers:
* buttons, so they take the light of a press. The row they stand in frosts the page behind it,
* with no edge where the frost begins (HAZE), and is nothing else: the name reads on it, in the
* tone of the toasts' glass. It stands over the list on both sides of the screen: at the top of the
* region, or lifted from its bottom by the list under it (`lift`).
* (The row and its frost fade layer by layer: a backdrop blur inside an element that fades sees
* nothing of the page until the fade is over.)
*/
function ToastHead({ shown, side, lift, title, less, clear, moved, onPress, onLess, onClear }) {
	const row = (0, import_react.useRef)(null);
	const blur = (0, import_react.useContext)(GlassContext)?.blur ?? BLUR;
	const reach = Math.max(0, HAZE.x);
	const [cut, setCut] = (0, import_react.useState)({
		left: 0,
		right: 0
	});
	(0, import_react.useLayoutEffect)(() => {
		const el = row.current;
		if (!el) return;
		const measure = () => {
			const box = el.getBoundingClientRect();
			const left = Math.max(0, Math.ceil(reach - box.left));
			const right = Math.max(0, Math.ceil(reach - (document.documentElement.clientWidth - box.right)));
			setCut((was) => was.left === left && was.right === right ? was : {
				left,
				right
			});
		};
		measure();
		window.addEventListener("resize", measure);
		return () => window.removeEventListener("resize", measure);
	}, [reach]);
	const haze = hazeLayers(blur, cut);
	const [clearing, setClearing] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const el = row.current;
		if (!el) return;
		const follow = () => el.querySelectorAll("[data-glass-host]").forEach(moved);
		follow();
		el.addEventListener("transitionrun", follow);
		return () => el.removeEventListener("transitionrun", follow);
	}, [moved]);
	(0, import_react.useEffect)(() => {
		if (!shown) setClearing(false);
	}, [shown]);
	const icon = {
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 2.5,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": true,
		className: "pointer-events-none size-3"
	};
	const pill = `gap-0! transition-[padding] ${GLASS_REVEAL}`;
	const fade = `transition-opacity duration-300 ease-out ${shown ? "opacity-100" : "opacity-0"}`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: row,
		inert: !shown,
		onMouseDown: onPress,
		className: `absolute inset-x-0 h-11 transition-[translate] duration-300 ease-out motion-reduce:transition-none ${side === "top" ? "top-0" : "bottom-0"} ${shown ? "" : `pointer-events-none ${lift ? "" : "translate-y-2"}`}`,
		style: lift ? { translate: `0 calc(${lift} + ${shown ? 0 : 8}px)` } : void 0,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": true,
			className: "pointer-events-none absolute",
			style: {
				top: -HAZE.top,
				bottom: -HAZE.bottom,
				left: cut.left - reach,
				right: cut.right - reach
			},
			children: haze.map((layer, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `absolute inset-0 ${fade}`,
				style: {
					backdropFilter: layer.blur,
					WebkitBackdropFilter: layer.blur,
					maskImage: layer.mask,
					WebkitMaskImage: layer.mask,
					maskComposite: "intersect",
					WebkitMaskComposite: "source-in"
				}
			}, i, false, {
				fileName: _jsxFileName,
				lineNumber: 599,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 597,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: `relative flex h-full items-center gap-2 pr-1.5 pl-4 group-has-[[data-glass-toast][data-glass-tone=dark]]/toaster:text-white group-has-[[data-glass-toast][data-glass-tone=light]]/toaster:text-neutral-900 ${fade}`,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "min-w-0 flex-1 truncate text-[15px] font-semibold",
				children: title
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 604,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Reaching.Provider, {
				value: clearing,
				children: [less !== void 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
					size: "sm",
					tint: 1,
					pull: false,
					"aria-label": less,
					onClick: onLess,
					className: `${pill} ${clearing ? "px-2.5!" : "px-3.5!"}`,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Face, {
						word: less,
						at: "rest",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
							...icon,
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: side === "top" ? "M6 15l6-6 6 6" : "M6 9l6 6 6-6" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 611,
								columnNumber: 19
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 609,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 608,
						columnNumber: 15
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 607,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
					size: "sm",
					tint: 1,
					pull: false,
					"aria-label": clear,
					onClick: onClear,
					onPointerEnter: () => setClearing(true),
					onPointerLeave: () => setClearing(false),
					onFocus: (event) => event.target.matches(":focus-visible") && setClearing(true),
					onBlur: () => setClearing(false),
					className: `${pill} ${clearing ? "px-3.5!" : "px-2.5!"}`,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Face, {
						word: clear,
						at: "reach",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
							...icon,
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M6 6l12 12M18 6L6 18" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 630,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 629,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 628,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 616,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 605,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 603,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 589,
		columnNumber: 5
	}, this);
}
/** One toast: a pane of glass in the stack. Inside a `GlassToaster` only. */
function GlassToast({ children, icon, className = "", ...rest }) {
	const glass = (0, import_react.useContext)(GlassContext);
	if (!glass) throw new Error("GlassToast must be used inside <GlassToaster>.");
	const inner = (0, import_react.useRef)(null);
	const [arriving, setArriving] = (0, import_react.useState)(true);
	const { side, gather, moved, seen } = glass;
	(0, import_react.useEffect)(() => {
		const host = inner.current?.parentElement;
		if (!host) return;
		moved(host);
		ownsTap(host, () => host.hasAttribute("data-swipe-direction"));
		const follow = () => moved(host);
		const drag = (event) => event.buttons && moved(host);
		host.addEventListener("transitionrun", follow);
		host.addEventListener("pointerdown", follow);
		host.addEventListener("pointermove", drag);
		const region = host.closest("[data-slot=\"toast-region\"]");
		let stood = {
			index: "",
			offset: "",
			count: "",
			stack: ""
		};
		let frame = 0;
		const remember = () => {
			frame = 0;
			if (host.hasAttribute("data-ending-style")) return;
			stood = {
				index: host.style.getPropertyValue("--toast-index"),
				offset: host.style.getPropertyValue("--toast-offset"),
				count: region?.style.getPropertyValue("--toast-count") ?? "",
				stack: region?.style.getPropertyValue("--toast-stack-height") ?? ""
			};
		};
		const watch = new MutationObserver(() => {
			if (!host.hasAttribute("data-ending-style")) return void (frame ||= requestAnimationFrame(remember));
			if (!stood.index || host.style.getPropertyValue("--glass-toast-index")) return;
			host.style.setProperty("--glass-toast-index", stood.index);
			host.style.setProperty("--glass-toast-offset", stood.offset || "0px");
			if (stood.count) host.style.setProperty("--glass-toast-count", stood.count);
			if (stood.stack) host.style.setProperty("--glass-toast-stack", stood.stack);
		});
		watch.observe(host, {
			attributes: true,
			attributeFilter: ["style", "data-ending-style"]
		});
		if (region) watch.observe(region, {
			attributes: true,
			attributeFilter: ["style"]
		});
		remember();
		if (region) seen(region);
		const met = gather && !!region && host.hasAttribute("data-front") && !host.hasAttribute("data-ending-style") && canGather();
		const begin = window.setTimeout(() => {
			if (!met || !region || !host.isConnected || host.hasAttribute("data-ending-style")) return;
			const box = region.getBoundingClientRect();
			const height = host.offsetHeight;
			const behind = Math.max(0, (Number(region.style.getPropertyValue("--toast-count")) || 1) - 1);
			const y = side === "top" ? box.top + height / 2 : region.hasAttribute("data-listed") ? box.top + HEAD + height / 2 : box.bottom - behind * 10 - height / 2;
			gatherPage({
				x: box.left + box.width / 2,
				y
			}, {
				skip: (el) => el === region,
				haze: ARRIVE.haze
			});
		}, LEAD);
		const wait = met ? LEAD + Math.round(GATHER.in * ARRIVE.wait) : 0;
		const spring = springEasing(ARRIVE);
		host.style.setProperty("--glass-toast-wait", `${wait}ms`);
		host.style.setProperty("--glass-toast-from", String(ARRIVE.from));
		host.style.setProperty("--glass-toast-time", `${spring.time.toFixed(3)}s`);
		host.style.setProperty("--glass-toast-spring", spring.easing);
		host.style.setProperty("--glass-toast-leave", `${LEAVE.time}s`);
		host.style.setProperty("--glass-toast-leave-blur", `${LEAVE.blur}px`);
		host.style.setProperty("--glass-toast-leave-scale", String(LEAVE.scale));
		const timer = window.setTimeout(() => setArriving(false), wait + spring.time * 1e3 + 50);
		return () => {
			clearTimeout(timer);
			clearTimeout(begin);
			cancelAnimationFrame(frame);
			watch.disconnect();
			host.removeEventListener("transitionrun", follow);
			host.removeEventListener("pointerdown", follow);
			host.removeEventListener("pointermove", drag);
		};
	}, []);
	const corners = /(^|\s)!?rounded-/.test(className) ? "" : "rounded-[22px]";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Toast, {
		"data-glass-host": "",
		"data-glass-toast": "",
		"data-arriving": arriving ? "" : void 0,
		className: `group/toast pointer-events-auto ${side === "top" ? FROM_TOP : FROM_BOTTOM} ${PLACE} ${MOTION} ${corners} ${FALLBACK} text-sm outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] ${className}`,
		...rest,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
				material: "clear",
				tint: glass.tint,
				blur: glass.blur,
				swell: false,
				slack: SLACK,
				optics: glass.optics
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 737,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: "pointer-events-none absolute inset-0 rounded-[inherit] shadow-[0_10px_30px_rgb(0_0_0/0.1)]",
				style: { zIndex: -2 }
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 739,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: inner,
				className: "flex h-full has-[>[data-glass-toast-words]]:flex-wrap items-center gap-3 overflow-hidden rounded-[inherit] py-3 pr-3 pl-4 has-data-glass-cut:items-start has-data-glass-cut:[&>svg]:mt-0.5 has-data-glass-cut:[&>button]:-mt-1 transition-opacity duration-200 group-[:not([data-front])]/toast:opacity-(--glass-toast-open) group-[:not([data-front])]/toast:[transition-delay:calc((1-var(--glass-toast-open))*300ms)] motion-safe:group-data-[ending-style]/toast:[filter:blur(var(--glass-toast-leave-blur,10px))] motion-safe:group-data-[ending-style]/toast:[transition:filter_var(--glass-toast-leave,.15s)_linear(0.2,0.55,0.8,0.93,1)]",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToastContent, {
					icon,
					children
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 745,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 741,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToastCorner, { label: glass.close }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 747,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 729,
		columnNumber: 5
	}, this);
}
/** The icon, the text and the buttons, side by side. */
function ToastContent({ icon, children }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [icon === void 0 ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TypeIcon, {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 756,
		columnNumber: 29
	}, this) : icon, children ?? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"data-glass-toast-words": "",
		className: "flex min-w-0 flex-[1_1_10rem] flex-col gap-0.5 py-0.5 wrap-anywhere",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToastTitle, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 760,
			columnNumber: 13
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToastDescription, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 761,
			columnNumber: 13
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 759,
		columnNumber: 11
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToastAction, { className: "ms-auto" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 763,
		columnNumber: 11
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 758,
		columnNumber: 9
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 755,
		columnNumber: 5
	}, this);
}
/** The toast's title (a `div`); its `title` when it has no children. Put it in a column with the description. */
function GlassToastTitle({ className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToastTitle, {
		className: `leading-snug font-semibold ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 772,
		columnNumber: 10
	}, this);
}
/** More detail under the title (a `div`); the toast's `description` when it has no children. With more words than the window is tall, it scrolls. */
function GlassToastDescription({ className = "", ref, ...rest }) {
	const words = useCut(ref);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToastDescription, {
		ref: words.ref,
		"data-glass-cut": words.cut ? "" : void 0,
		className: `max-h-[calc(100dvh-7.5rem)] leading-snug opacity-70 ${words.cut ? `-me-3 touch-pan-y overflow-y-auto overscroll-contain pe-3 ${NO_BARS}` : ""} ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 781,
		columnNumber: 7
	}, this), words.cut && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 782,
		columnNumber: 21
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 779,
		columnNumber: 5
	}, this);
}
/**
* The toast's action, like Undo: a soft pill in the toast's own tone, a link when the action has
* an `href`. Its label is the action's own unless you give it children. A Promise from its
* handler keeps the toast open and the button pending. A press lights the toast where it lands.
*/
function GlassToastAction({ className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToastAction, {
		"data-glass-pick": "",
		className: `${giveWay(className, BUTTON)} ${SHAPED} bg-current/10 hover:bg-current/15 ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 793,
		columnNumber: 10
	}, this);
}
/** A button that closes the toast, as plain text beside the action (Dismiss, Got it). Its `action` runs first; a Promise from it keeps the toast open until it settles. */
function GlassToastClose({ className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToastClose, {
		"data-glass-pick": "",
		className: `${giveWay(className, `${BUTTON} px-2.5`)} -mx-1.5 opacity-70 hover:opacity-100 ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 798,
		columnNumber: 10
	}, this);
}
/** Whether the toast around may be put away by hand (`dismissible`). */
var Dismissible = (0, import_react.createContext)(true);
/**
* The close button in the toast's corner, as a notification has it: it shows while the pointer
* is on the toast or the keyboard's focus is in it, and always where there is no pointer to hover with.
* It is gone the moment the toast begins to leave.
*/
function ToastCorner({ label }) {
	if (!(0, import_react.useContext)(Dismissible)) return null;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToastClose, {
		"aria-label": label,
		className: "absolute -top-1.5 -left-1.5 z-[1] grid size-5.5 cursor-pointer place-items-center rounded-full bg-white text-neutral-600 opacity-0 shadow-[0_0_0_0.5px_rgb(0_0_0/0.12),0_2px_6px_rgb(0_0_0/0.12)] outline-none transition-[opacity,scale] duration-150 group-hover/toast:opacity-100 group-focus-visible/toast:opacity-100 group-has-[:focus-visible]/toast:opacity-100 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] active:scale-[0.92] motion-reduce:active:scale-100 group-[:not([data-front])]/toast:[visibility:var(--glass-toast-behind)] group-data-[ending-style]/toast:invisible! group-data-[glass-tone=dark]/toast:bg-neutral-800 group-data-[glass-tone=dark]/toast:text-neutral-300 group-data-[glass-tone=dark]/toast:shadow-[0_0_0_0.5px_rgb(255_255_255/0.2),0_2px_6px_rgb(0_0_0/0.3)] group-data-[glass-tone=dark]/toast:hover:text-white [@media(hover:none)]:opacity-100",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
			"aria-hidden": true,
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: 2.75,
			strokeLinecap: "round",
			className: "pointer-events-none size-2.5",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M6 6l12 12M18 6L6 18" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 817,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 816,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 812,
		columnNumber: 5
	}, this);
}
/** The icon of the toast's type: only the one that matches `data-type` shows. A plain toast has none. */
function TypeIcon() {
	const show = "hidden size-5 shrink-0";
	const stroke = {
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 2,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": true
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
			...stroke,
			className: `${show} group-data-[type=success]/toast:block`,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
				cx: "12",
				cy: "12",
				r: "9",
				opacity: "0.35"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 830,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				"data-glass-draw": "",
				d: "M8 12.5l2.75 2.75L16 9.5"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 831,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 829,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
			...stroke,
			className: `${show} group-data-[type=info]/toast:block`,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
				cx: "12",
				cy: "12",
				r: "9",
				opacity: "0.35"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 834,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M12 11v5.5M12 7.75v.01" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 835,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 833,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
			...stroke,
			className: `${show} group-data-[type=warning]/toast:block`,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				d: "M12 4.5l8.5 14.5h-17z",
				opacity: "0.35"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 838,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M12 10.5v3.75M12 16.9v.01" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 839,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 837,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
			...stroke,
			className: `${show} group-data-[type=error]/toast:block`,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
				cx: "12",
				cy: "12",
				r: "9",
				opacity: "0.35"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 842,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M9 9l6 6M15 9l-6 6" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 843,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 841,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
			...stroke,
			"data-glass-spin": "",
			className: `${show} group-data-[type=loading]/toast:block`,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
				cx: "12",
				cy: "12",
				r: "9",
				opacity: "0.2"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 846,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M21 12a9 9 0 0 0-9-9" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 847,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 845,
			columnNumber: 7
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 828,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassToaster as a, GlassToastTitle as i, GlassToastAction as n, GlassToastDescription as r, GlassToast as t };
