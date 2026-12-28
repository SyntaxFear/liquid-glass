import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { T as stepSpring, _ as getGlassEngine } from "./engine-BkCMjP0V.js";
import { f as usePart, m as require_jsx_runtime, p as usePrimitive, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { i as orientationOf, r as moveIndex } from "./collection-C1b1s1N_.js";
import { r as isRTL } from "./env-BNJVh5id.js";
import { n as isTypeaheadKey, r as labelOf, t as createTypeahead } from "./typeahead-Beddo79X.js";
import { _ as MenubarContext, g as MenuTrigger, t as Menu, v as createMenuController, y as createSafeArea } from "./menu-CucYNL6h.js";
import { $ as fitWidth, Pt as useGoesAlong, ct as isFit, d as FOCUS_INSIDE, et as giveWay, g as Glyph, ht as noWider, m as FullWidth, z as SETTLE } from "./glass-parts-DyUxHPok.js";
import { S as useGlassSurface, g as DEFAULT_SURFACE, r as GlassLayer, s as OFF_AS_ONE } from "./glass-layer-Cyo_Ij7I.js";
import { t as BUTTON_FALLBACK } from "./glass-button-CZIWlU7M.js";
import { n as createRovingFocus } from "./roving-focus-CLWauBOg.js";
import { l as useGlassPopup, n as GlassPopupContext, t as GlassPopupAnchor } from "./glass-popup-BHLW51OH.js";
import { n as pointerModalAttribute } from "./modal-attribute-BNGAc5cC.js";
import { d as GlassMenuSub, f as GlassMenuSubContent, m as GlassMenuTrigger, p as GlassMenuSubTrigger, r as GlassMenuContent, t as GlassMenu } from "./glass-menu-B3wY9_5Z.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/menubar/menubar.js
function menubarApiBody(context) {
	const { store, options, element } = context;
	const members = /* @__PURE__ */ new Map();
	const typeahead = createTypeahead();
	const orientation = () => store.get().orientation;
	const loop = () => options().loop ?? true;
	const roving = createRovingFocus(context, {
		slot: "trigger",
		key: "stop",
		orientation,
		loop,
		claims: (state, trigger) => state.disabled || !trigger.props.disabled
	});
	let held = null;
	const release = (event) => {
		if (event.target === held) held = null;
	};
	const aim = createSafeArea();
	let pointerOn = null;
	const openMember = () => {
		const open = store.get().open;
		return open === null ? void 0 : members.get(open);
	};
	function moveTo(next, event, open) {
		if (!next) return;
		const member = members.get(next.key);
		if (open && member && !member.disabled()) member.open({
			focus: "first",
			reason: "trigger-press",
			event
		});
		else if (openMember()?.close({
			reason: "submenu-switch",
			event,
			focus: false
		}) !== false) next.el.focus();
		const current = store.get().open;
		if (current === null || current === next.key) roving.remember(next.key);
	}
	const api = {
		focus: () => roving.focus(),
		isOpen: () => store.get().open !== null,
		close: ({ reason = "imperative", event } = {}) => openMember()?.close({
			reason,
			event,
			focus: true
		}) ?? false,
		internal: {
			orientation,
			disabled: () => store.get().disabled,
			modal: () => store.get().modal,
			stop: () => store.get().stop,
			subscribe: store.subscribe,
			element: () => element("root"),
			isStop: (key, enabled) => roving.tabIndex(store.get(), {
				key,
				props: { disabled: !enabled }
			}) === "0",
			join(key, el, member) {
				members.set(key, member);
				const leave = roving.bind(el, {
					key,
					props: {}
				});
				return () => {
					if (members.get(key) === member) members.delete(key);
					leave();
				};
			},
			onTrigger: (target) => roving.items().some((item) => item.el.contains(target)),
			opening: (key, event) => [...members].every(([other, member]) => other === key || !member.isOpen() || member.close({
				reason: "submenu-switch",
				event,
				focus: false
			})),
			openChanged(key, open) {
				aim.stop();
				if (open) {
					held = null;
					store.set({ open: key });
				} else if (store.get().open === key) store.set({ open: null });
			},
			menuArrow(key, by, event) {
				if (orientation() === "vertical") return by === -1 ? "close" : void 0;
				const list = roving.items();
				const index = list.findIndex((item) => item.key === key);
				const next = list[moveIndex(index, by, list.length, loop())];
				if (next && next.key !== key) moveTo(next, event, true);
				return "moved";
			},
			triggerKeydown(event, key, el, disabled) {
				if (event.key === "Escape") held = null;
				const wasOpen = members.get(key)?.isOpen() ?? false;
				const moved = event.shiftKey ? void 0 : roving.keydown(event, el);
				if (moved) {
					if (wasOpen && moved.key !== moved.from) moveTo(roving.items().find((item) => item.key === moved.key), event, true);
					return;
				}
				if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
				if (isTypeaheadKey(event) && event.key !== " ") {
					const list = roving.items();
					const found = typeahead(event.key, list.map((item) => labelOf(item.el)), list.findIndex((item) => item.key === key));
					if (found === -1) return;
					event.preventDefault();
					return moveTo(list[found], event, wasOpen);
				}
				if (disabled) return;
				const vertical = orientation() === "vertical";
				const first = vertical ? event.key === (isRTL(el) ? "ArrowLeft" : "ArrowRight") : event.key === "ArrowDown";
				const last = !vertical && event.key === "ArrowUp";
				const activate = el.tagName !== "BUTTON" && (event.key === "Enter" || event.key === " ");
				if (!first && !last && !activate) return;
				event.preventDefault();
				return last ? "last" : "first";
			},
			hover(key, event) {
				const open = store.get().open;
				const member = members.get(key);
				if (open === null && !held || open === key || !member || event.pointerType === "touch") return;
				pointerOn = key;
				const rested = () => pointerOn === key && api.internal.hover(key, event);
				if (aim.contains({
					x: event.clientX,
					y: event.clientY
				}, rested)) return;
				aim.stop();
				if (member.disabled()) {
					const next = roving.items().find((item) => item.key === key);
					if (!next) return;
					moveTo(next, event, false);
					if (store.get().open !== null) return;
					held = next.el;
					next.el.addEventListener("blur", release, { once: true });
					return;
				}
				roving.remember(key);
				member.open({
					focus: "popup",
					reason: "trigger-hover",
					event,
					by: "pointer"
				});
			},
			hoverMove(key, event) {
				if (aim.active()) api.internal.hover(key, event);
			},
			leave(key, event, menu) {
				if (pointerOn === key) pointerOn = null;
				if (store.get().open !== key || !menu) return;
				aim.start({
					x: event.clientX,
					y: event.clientY
				}, menu, orientation() === "vertical" ? "x" : "y");
			},
			enterMenu: () => aim.stop()
		}
	};
	return api;
}
var menubar = /* @__PURE__ */ definePrimitive({
	name: "menubar",
	options: {
		orientation: "string",
		loop: "boolean",
		disabled: "boolean",
		modal: pointerModalAttribute,
		controller: "value"
	},
	state: (options) => ({
		orientation: orientationOf(options.orientation, "horizontal"),
		disabled: !!options.disabled,
		modal: options.modal ?? "pointer",
		stop: null,
		open: null
	}),
	controlled: [],
	sync: (options) => ({
		orientation: orientationOf(options.orientation, "horizontal"),
		disabled: !!options.disabled,
		modal: options.modal ?? "pointer"
	}),
	api: menubarApiBody,
	slots: (slot) => ({ root: slot({
		role: "menubar",
		keys: { none: "Each menu's trigger, an item of the menubar, handles them." },
		state: (state) => ({
			orientation: state.orientation,
			disabled: state.disabled,
			open: state.open !== null,
			modal: state.modal
		}),
		attrs: (state) => ({
			"aria-orientation": state.orientation,
			"data-orientation": state.orientation,
			"data-disabled": state.disabled ? "" : void 0,
			"data-open": state.open !== null ? "" : void 0
		})
	}) }),
	agent: { actions: ["close"] }
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/menubar.js
var import_jsx_runtime = require_jsx_runtime();
function Menubar({ orientation, loop, disabled, modal, controller, debug, ...props }) {
	const menubar$1 = usePrimitive(menubar, {
		orientation,
		loop,
		disabled,
		modal,
		controller,
		debug
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenubarContext.Provider, {
		value: menubar$1,
		children: usePart(menubar$1, "root", {}, props)
	});
}
//#endregion
//#region src/components/liquid-glass/glass-menubar.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-menubar.tsx";
var MENUBAR_SIZES = {
	sm: {
		pad: 2,
		body: "h-8 px-px",
		word: "h-7 gap-1.5 px-3 text-[13px] [&_svg]:size-3.5",
		folded: "h-8! gap-1.5! ps-4! pe-3! text-[13px]! [&_svg]:size-3.5!"
	},
	md: {
		pad: 4,
		body: "h-10 px-[3px]",
		word: "h-8 gap-2 px-3.5 text-sm [&_svg]:size-4",
		folded: "h-10! gap-1.5! ps-5! pe-3.5! text-sm!"
	},
	lg: {
		pad: 4,
		body: "h-12 px-[3px]",
		word: "h-10 gap-2 px-4.5 text-[15px] [&_svg]:size-[18px]",
		folded: "gap-1.5! ps-6! pe-4!"
	}
};
/**
* The one surface the menus of a bar share. UI SDK gives each menu a popup of its own; as one takes
* over from another under the pointer, the first is gone at once and the next is there at once, with
* its glass where the first one's was: it goes from there to its own box, each side on a spring that
* keeps its speed when one has already moved on to the next.
*/
function createJourney() {
	const sides = [
		0,
		1,
		2,
		3
	].map(() => ({
		x: 0,
		v: 0
	}));
	/** The menu that is out; what stops its glass on the way. */
	let out = null;
	let stop = null;
	/** A menu has just been left for another one. */
	let left = false;
	/** Those that were left: each stands as it is until the next one has its own glass. (More than one where the pointer runs along the bar faster than a menu gets there.) */
	const leaving = /* @__PURE__ */ new Set();
	const box = () => ({
		L: sides[0].x,
		T: sides[1].x,
		W: sides[2].x,
		H: sides[3].x
	});
	const goals = (el) => {
		const r = el.getBoundingClientRect();
		return [
			r.left,
			r.top,
			r.width,
			r.height
		];
	};
	const clear = () => {
		for (const popup of leaving) popup.atOnce();
		leaving.clear();
	};
	return {
		/** The pointer has left this menu for another: its glass is the next one's from here. */
		leave: (popup) => {
			if (!out || !getGlassEngine() || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
			if (!stop) goals(out).forEach((x, i) => Object.assign(sides[i], {
				x,
				v: 0
			}));
			stop?.();
			stop = null;
			left = true;
			leaving.add(popup);
			popup.keep(true);
			queueMicrotask(() => {
				if (left) for (const popup of leaving) popup.keep(false);
				if (left) leaving.clear();
				left = false;
			});
		},
		/** This one opens: does it take over? */
		enter: (popup) => {
			const takes = left;
			left = false;
			leaving.delete(popup);
			if (takes) popup.atOnce();
			return takes;
		},
		/** Once its glass is there, those before it go. (Not sooner: a menu that opens for the first time may take several frames to be drawn.) */
		ready: (popup) => popup.whenDrawn(() => {
			for (const before of leaving) {
				if (before === popup) return;
				leaving.delete(before);
				before.atOnce();
			}
		}),
		/** The menus are shut, and nothing comes after them. */
		clear,
		/** Its surface is on the page. (`fades`: what is on it fades up as it takes over; GlassNavigationMenu's does more.) */
		arrive: (el, popup, taken, fades = true) => {
			out = el;
			const engine = taken ? getGlassEngine() : null;
			if (engine) {
				const from = box();
				popup.setTrip({
					from,
					at: from
				});
				if (fades) el.querySelector("[data-glass-list]")?.animate({ opacity: [0, 1] }, {
					duration: 150,
					easing: "ease-out"
				});
				stop = engine.drive((dt) => {
					const to = goals(el);
					if (to[2] < 2) return true;
					const moving = to.map((goal, i) => stepSpring(sides[i], goal, SETTLE, Math.min(dt, 1 / 30))).some(Boolean);
					popup.setTrip(moving ? {
						from,
						at: box()
					} : null);
					if (!moving) stop = null;
					return moving;
				});
			}
			const mine = stop;
			return () => {
				if (mine && stop === mine) stop = null;
				mine?.();
				popup.setTrip(null);
				if (out === el) out = null;
			};
		}
	};
}
var BarContext = (0, import_react.createContext)(null);
var useBar = () => {
	const bar = (0, import_react.useContext)(BarContext);
	if (!bar) throw new Error("GlassMenubar’s parts stand in a <GlassMenubar>.");
	return bar;
};
/**
* Press a word, go on to another one, down to a command and let go: that runs it. (UI SDK hears this
* only within the menu that was pressed. In the capture phase, so that this menu has not answered yet.)
*/
function pressThrough(bar) {
	let end = null;
	const press = (down) => {
		const word = down.target instanceof Element ? down.target.closest("[aria-haspopup]") : null;
		end?.();
		if (!word || word.closest("[role=\"menu\"]") || down.button !== 0) return;
		const up = (event) => {
			end?.();
			if (event.type !== "pointerup" || event.timeStamp - down.timeStamp < 200 || word.getAttribute("aria-expanded") === "true") return;
			const item = event.target instanceof Element ? event.target.closest("[role^=\"menuitem\"]") : null;
			if (item && !item.matches("[aria-haspopup],[aria-disabled=\"true\"]") && bar.querySelector("[aria-expanded=\"true\"]")) item.click();
		};
		end = () => {
			end = null;
			window.removeEventListener("pointerup", up, true);
			window.removeEventListener("pointercancel", up, true);
		};
		window.addEventListener("pointerup", up, true);
		window.addEventListener("pointercancel", up, true);
	};
	bar.addEventListener("pointerdown", press);
	return () => {
		end?.();
		bar.removeEventListener("pointerdown", press);
	};
}
/** Whether the words have no room, measured before the first paint and again when the room or a word changes. Null until then. */
function useFold(room, words) {
	const [folded, setFolded] = (0, import_react.useState)(null);
	const width = (0, import_react.useRef)(0);
	const held = (0, import_react.useRef)(false);
	(0, import_react.useLayoutEffect)(() => {
		const el = room.current;
		if (!el) return;
		if (held.current && !el.contains(document.activeElement)) el.querySelector("[aria-haspopup]:not([tabindex=\"-1\"])")?.focus();
		const measure = () => {
			if (!el.clientWidth) return;
			if (words.current) width.current = words.current.offsetWidth;
			held.current = el.contains(document.activeElement);
			setFolded(width.current > el.clientWidth);
		};
		measure();
		const observer = new ResizeObserver(measure);
		observer.observe(el);
		if (words.current) observer.observe(words.current);
		return () => observer.disconnect();
	}, [
		room,
		words,
		folded
	]);
	return [folded, width.current];
}
function GlassMenubar({ children, size = "md", menuLabel = "Menu", disabled = false, loop, controller, tempo, surface, className = "", "aria-label": label = "Main menu", ...rest }) {
	const room = (0, import_react.useRef)(null);
	const words = (0, import_react.useRef)(null);
	const [folded, full] = useFold(room, words);
	const [journey] = (0, import_react.useState)(createJourney);
	const bar = (0, import_react.useMemo)(() => ({
		size,
		folded: !!folded,
		tempo,
		journey
	}), [
		size,
		folded,
		tempo,
		journey
	]);
	const glass = useGlassSurface(surface, DEFAULT_SURFACE);
	const width = `${fitWidth(className) ? "" : "w-full"} ${noWider(className)}`;
	(0, import_react.useEffect)(() => folded === false && words.current ? pressThrough(words.current) : void 0, [folded]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: room,
		className: `min-w-0 ${isFit(className) ? "grid grid-cols-[minmax(0,1fr)] justify-items-start" : "flex"} items-start ${folded === null ? "overflow-x-clip" : ""} ${width} ${className}`,
		...rest,
		children: [folded && isFit(className) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FullWidth, { of: full }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 261,
			columnNumber: 38
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(BarContext.Provider, {
			value: bar,
			children: folded ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenu, {
				loop,
				tempo,
				surface,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuTrigger, {
					disabled,
					className: MENUBAR_SIZES[size].folded,
					children: [menuLabel, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
						name: "chevron-down",
						className: "opacity-60"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 267,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 265,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuContent, { children }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 269,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 264,
				columnNumber: 11
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Menubar, {
				ref: words,
				"aria-label": label,
				disabled,
				loop,
				controller,
				"data-glass-host": "",
				className: `flex w-max shrink-0 ${OFF_AS_ONE} items-center rounded-full font-medium whitespace-nowrap select-none ${MENUBAR_SIZES[size].body} ${BUTTON_FALLBACK}`,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
					surface: glass,
					swell: false
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 282,
					columnNumber: 13
				}, this), children]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 272,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 262,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 260,
		columnNumber: 5
	}, this);
}
/** One menu: in the bar with the glass they all share, or a submenu where the bar has folded. */
function GlassMenubarMenu(props) {
	return useBar().folded ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuSub, { ...props }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 293,
		columnNumber: 28
	}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Word, { ...props }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 293,
		columnNumber: 58
	}, this);
}
/** Whether the menu that opens has taken over from another. */
var Taken = (0, import_react.createContext)(null);
function Word({ children, onOpenChange, ...options }) {
	const { tempo, journey } = useBar();
	const popup = useGlassPopup({
		opening: "grow",
		tempo
	});
	const taken = (0, import_react.useRef)(false);
	const change = (open, details) => {
		onOpenChange?.(open, details);
		const goes = !details.canceled && !(details.event instanceof KeyboardEvent);
		if (open) taken.current = goes && journey.enter(popup);
		else if (goes && details.reason === "submenu-switch") journey.leave(popup);
		else if (!details.canceled) journey.clear();
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Menu, {
		...useGoesAlong({
			onOpenChange: change,
			...options
		}, createMenuController),
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupContext.Provider, {
			value: popup,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Taken.Provider, {
				value: taken,
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 314,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 313,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 312,
		columnNumber: 5
	}, this);
}
/** The word in the bar that opens its menu. */
function GlassMenubarTrigger({ children, className = "", ...rest }) {
	const { size, folded } = useBar();
	const popup = (0, import_react.useContext)(GlassPopupContext);
	if (folded) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuSubTrigger, {
		disabled: rest.disabled,
		"aria-label": rest["aria-label"],
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 326,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MenuTrigger, {
		"data-glass-pick": "",
		className: `relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full transition-[background-color] duration-150 hover:bg-current/10 data-[disabled]:cursor-not-allowed data-[disabled]:bg-transparent data-[disabled]:opacity-40 data-[open]:bg-current/10 [&_svg]:shrink-0 ${giveWay(className, MENUBAR_SIZES[size].word)} ${FOCUS_INSIDE} ${className}`,
		...rest,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": true,
			className: "pointer-events-none absolute inset-x-0 top-1/2 h-full",
			children: popup && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupAnchor, {
				popup,
				bare: true
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 338,
				columnNumber: 19
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 337,
			columnNumber: 7
		}, this), children]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 331,
		columnNumber: 5
	}, this);
}
/** In a menu that has opened: says so to the others, and brings the glass over from the one before it. */
function Arrival({ popup }) {
	const { journey } = useBar();
	const taken = (0, import_react.useContext)(Taken);
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		const el = ref.current?.parentElement;
		if (el) return journey.arrive(el, popup, !!taken?.current);
	}, [
		journey,
		popup,
		taken
	]);
	(0, import_react.useEffect)(() => journey.ready(popup), [journey, popup]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		ref,
		hidden: true
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 355,
		columnNumber: 10
	}, this);
}
/** The menu under its word, in line with the bar. Longer than the screen, it scrolls. */
function GlassMenubarContent({ className = "", ...rest }) {
	const { size, folded } = useBar();
	const popup = (0, import_react.useContext)(GlassPopupContext);
	if (folded) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuSubContent, {
		className,
		children: rest.children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 362,
		columnNumber: 22
	}, this);
	const { pad } = MENUBAR_SIZES[size];
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuContent, {
		sideOffset: 8 + pad,
		alignOffset: -pad,
		className,
		behind: popup && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Arrival, { popup }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 364,
			columnNumber: 107
		}, this),
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 364,
		columnNumber: 10
	}, this);
}
//#endregion
export { MENUBAR_SIZES as a, GlassMenubarTrigger as i, GlassMenubarContent as n, createJourney as o, GlassMenubarMenu as r, GlassMenubar as t };
