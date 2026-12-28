import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { L as createDetails, f as usePart, m as require_jsx_runtime, n as createParts, o as reading, p as usePrimitive, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { C as watchFormDisabled } from "./form-BsPiX7lj.js";
import { n as createOrder } from "./trusted-fmhufAZS.js";
import { n as createChange, t as changeSource } from "./input-source-DasRPhVJ.js";
import { i as orientationOf, n as inOrder } from "./collection-C1b1s1N_.js";
import { n as itemIconPart } from "./item-icon-C6Ec0KXT.js";
import { a as buttonRole, i as buttonKeyup, n as buttonElementAttrs, r as buttonKeydown, t as buttonElement } from "./button-w9aM5w-I.js";
import { V as SLIDE, f as FRAMED, j as PICKED_RED, k as PICKED } from "./glass-parts-DyUxHPok.js";
import { r as GlassLayer } from "./glass-layer-Cyo_Ij7I.js";
import { i as GlassButton, r as BUTTON_SQUARE } from "./glass-button-CZIWlU7M.js";
import { n as createRovingFocus } from "./roving-focus-CLWauBOg.js";
import { a as memberDisabled, i as followStop, o as memberFocusable, r as useToolbarScope, s as queued } from "./toolbar-context-CptFRArR.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/toggle/toggle-group.js
var isGroupDisabled = (state) => state.disabled || state.formDisabled || state.scopeDisabled;
function nextValue(value, key, pressed, { multiple, order }) {
	if (!multiple) return pressed ? [key] : [];
	const others = value.filter((item) => item !== key);
	return inOrder(pressed ? [...others, key] : others, order);
}
function toggleGroupApiBody(context) {
	const { store, options } = context;
	const change = createChange(context);
	const items = createOrder();
	const ordered = items.list;
	const isPressed = (key) => store.get().value.includes(key);
	const roving = createRovingFocus(context, {
		slot: "toggle",
		key: "stop",
		orientation: () => store.get().orientation,
		loop: () => options().loop ?? true,
		disabled: memberDisabled,
		focusable: memberFocusable,
		preferred: (toggle) => !!toggle.props.preferred?.(),
		claims: (state, toggle) => isGroupDisabled(state) || !memberDisabled(toggle) && (!state.value.length || !!toggle.props.preferred?.())
	});
	const own = {
		bind: roving.bind,
		claim: (toggle) => roving.tabIndex(store.get(), toggle) === "0",
		queueCheck: queued(roving.check),
		keydown(event, el) {
			if (!event.shiftKey) roving.keydown(event, el);
		},
		stop: () => store.get().stop,
		follow: (key, listener) => followStop(store, key, listener),
		orientation: () => store.get().orientation,
		disabled: () => isGroupDisabled(store.get())
	};
	const scope = () => options().toolbar?.() ?? own;
	let previous = store.get();
	store.subscribe(() => {
		const state = store.get();
		if (scope() !== own && (state.value !== previous.value || isGroupDisabled(state) !== isGroupDisabled(previous) || state.scopeDisabled !== previous.scopeDisabled)) scope().queueCheck();
		previous = state;
	});
	function allows(key, pressed) {
		const { multiple, deselectable } = store.get();
		if (api.internal.disabled() || items.get(key)?.disabled()) return false;
		if (pressed === isPressed(key)) return false;
		return pressed || multiple || deselectable;
	}
	function press(key, pressed, details) {
		if (!allows(key, pressed)) return false;
		const { value, multiple } = store.get();
		const order = ordered().map((item) => item.key);
		return change("value", nextValue(value, key, pressed, {
			multiple,
			order
		}), {
			reason: details.reason ?? "imperative",
			event: details.event
		});
	}
	const api = {
		getValue: () => store.get().value,
		setValue(value, { reason = "imperative", event } = {}) {
			const order = ordered().map((item) => item.key);
			return change("value", store.get().multiple ? inOrder(value, order) : value.slice(0, 1), {
				reason,
				event
			});
		},
		isPressed,
		toggle: (value, details = {}) => press(value, !isPressed(value), details),
		focus(value) {
			if (value !== void 0) items.get(value)?.el.focus();
			else if (scope() === own) roving.focus();
			else ordered()[0]?.el.focus();
		},
		internal: {
			allows,
			press,
			disabled: () => isGroupDisabled(store.get()),
			orientation: () => store.get().orientation,
			subscribe: store.subscribe,
			scope,
			inToolbar: () => scope() !== own,
			elementOf: (key) => items.get(key)?.el,
			register(key, rovingKey, el, disabled) {
				const remove = items.add({
					key,
					el,
					disabled
				});
				const leave = scope().bind(el, {
					key: rovingKey,
					props: {
						disabled,
						preferred: () => isPressed(key)
					}
				});
				return () => {
					remove();
					leave();
				};
			}
		}
	};
	return api;
}
var toggleGroup = /* @__PURE__ */ definePrimitive({
	name: "toggle",
	options: {
		value: "list",
		defaultValue: "list",
		onValueChange: "callback",
		multiple: "boolean",
		deselectable: "boolean",
		disabled: "boolean",
		orientation: "string",
		loop: "boolean",
		controller: "value",
		toolbar: "value"
	},
	state: (options) => ({
		value: options.value ?? options.defaultValue ?? [],
		multiple: !!options.multiple,
		deselectable: options.deselectable ?? true,
		disabled: !!options.disabled,
		formDisabled: false,
		orientation: orientationOf(options.orientation, "horizontal"),
		stop: null,
		scopeDisabled: !!options.toolbar?.()?.disabled()
	}),
	sync: (options) => ({
		multiple: !!options.multiple,
		deselectable: options.deselectable ?? true,
		disabled: !!options.disabled,
		orientation: orientationOf(options.orientation, "horizontal"),
		scopeDisabled: !!options.toolbar?.()?.disabled(),
		...options.value === void 0 ? {} : { value: options.value }
	}),
	api: toggleGroupApiBody,
	slots: (slot) => ({ group: slot({
		role: "group",
		state: (state) => ({
			value: state.value,
			multiple: state.multiple,
			disabled: isGroupDisabled(state),
			orientation: state.orientation
		}),
		attrs: (state) => ({
			"data-orientation": state.orientation,
			"data-disabled": isGroupDisabled(state) ? "" : void 0
		}),
		bind: (el, { store }) => watchFormDisabled(el, store)
	}) }),
	agent: {
		actions: ["setValue", "toggle"],
		closed: true
	}
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/toggle/toggle.js
var isDisabled = (state) => state.disabled || state.groupDisabled || state.formDisabled;
var keyOf = (options) => options.value ?? options.id;
var scopeOf = (options) => options.group?.()?.internal.scope() ?? options.toolbar?.();
function fromGroup(group, key, toolbar) {
	return {
		roving: true,
		focusableWhenDisabled: true,
		pressed: group.isPressed(key),
		groupDisabled: group.internal.disabled() || !!toolbar?.disabled(),
		orientation: group.internal.orientation()
	};
}
function fromToolbar(toolbar) {
	return {
		roving: true,
		focusableWhenDisabled: true,
		groupDisabled: toolbar.disabled(),
		orientation: toolbar.orientation()
	};
}
function toggleState(options) {
	const group = options.group?.();
	const toolbar = options.toolbar?.();
	const disabled = !!options.disabled;
	const scope = scopeOf(options);
	const own = {
		pressed: options.pressed ?? options.defaultPressed ?? false,
		disabled,
		formDisabled: false,
		focusableWhenDisabled: !!options.focusableWhenDisabled,
		element: "unknown",
		roving: false,
		groupDisabled: false,
		tabStop: false,
		orientation: void 0
	};
	if (!scope) return own;
	const joined = group ? fromGroup(group, keyOf(options), toolbar) : {
		...own,
		...fromToolbar(toolbar)
	};
	return {
		...own,
		...joined,
		tabStop: scope.claim({
			key: options.id,
			props: {
				disabled: () => disabled,
				preferred: () => !!joined.pressed
			}
		})
	};
}
function toggleApiBody(context) {
	const { id, store, options, element } = context;
	const change = createChange(context);
	const group = () => options().group?.();
	const scope = () => scopeOf(options());
	const key = () => options().value ?? id;
	const api = {
		isPressed: () => store.get().pressed,
		setPressed(pressed, { reason = "imperative", event } = {}) {
			if (isDisabled(store.get())) return false;
			const owner = group();
			if (!owner) return change("pressed", pressed, {
				reason,
				event
			});
			if (!owner.internal.allows(key(), pressed)) return false;
			const details = createDetails({
				reason,
				event
			}, changeSource(reason, event));
			options().onPressedChange?.(pressed, details);
			if (details.canceled) return false;
			return owner.internal.press(key(), pressed, {
				reason: reason === "press" ? "item-press" : reason,
				event
			});
		},
		toggle: (details) => api.setPressed(!store.get().pressed, details),
		focus: () => element("root")?.focus(),
		internal: {
			join(el) {
				const roving = scope();
				if (!roving) return () => {};
				const owner = group();
				const disabled = () => isDisabled(store.get());
				const follow = () => {
					const stop = roving.stop();
					const toolbar = options().toolbar?.();
					store.set({
						...owner ? fromGroup(owner, key(), toolbar) : fromToolbar(toolbar ?? roving),
						tabStop: stop === null ? store.get().tabStop : stop === id
					});
				};
				const leave = owner ? owner.internal.register(key(), id, el, disabled) : roving.bind(el, {
					key: id,
					props: { disabled }
				});
				const unfollow = [roving.follow(id, follow)];
				if (owner?.internal.inToolbar()) unfollow.push(owner.internal.subscribe(follow));
				let wasDisabled = disabled();
				const unwatch = store.subscribe(() => {
					if (disabled() === wasDisabled) return;
					wasDisabled = disabled();
					roving.queueCheck();
				});
				follow();
				return () => {
					leave();
					unfollow.forEach((stop) => stop());
					unwatch();
				};
			},
			keydown(event, el) {
				buttonKeydown(event, el);
				scope()?.keydown(event, el);
			}
		}
	};
	return api;
}
var toggle = /* @__PURE__ */ definePrimitive({
	name: "toggle",
	options: {
		pressed: "boolean",
		defaultPressed: "boolean",
		onPressedChange: "callback",
		value: "string",
		disabled: "boolean",
		focusableWhenDisabled: "boolean",
		controller: "value",
		group: "value",
		toolbar: "value"
	},
	state: toggleState,
	controlled: ["pressed"],
	sync: (options) => {
		const group = options.group?.();
		if (group) return {
			...fromGroup(group, keyOf(options), options.toolbar?.()),
			disabled: !!options.disabled
		};
		const toolbar = options.toolbar?.();
		if (toolbar) return {
			...fromToolbar(toolbar),
			disabled: !!options.disabled,
			...options.pressed === void 0 ? {} : { pressed: options.pressed }
		};
		return {
			disabled: !!options.disabled,
			focusableWhenDisabled: !!options.focusableWhenDisabled,
			...options.pressed === void 0 ? {} : { pressed: options.pressed }
		};
	},
	api: toggleApiBody,
	slots: (slot) => ({
		root: slot({
			...buttonRole((state) => state.element),
			focus: "tab-stop",
			state: (state) => ({
				pressed: state.pressed,
				disabled: isDisabled(state)
			}),
			attrs: (state) => ({
				...buttonElementAttrs(state.element, {
					type: "button",
					disabled: isDisabled(state),
					focusable: state.focusableWhenDisabled,
					tabindex: state.roving ? state.tabStop ? "0" : "-1" : void 0
				}),
				"aria-pressed": String(state.pressed),
				"data-pressed": state.pressed ? "" : void 0,
				"data-disabled": isDisabled(state) ? "" : void 0,
				"data-orientation": state.orientation
			}),
			press({ api, el, store }, event) {
				if (isDisabled(store.get())) return event?.preventDefault();
				if (store.get().roving && el && document.activeElement !== el) el.focus({ preventScroll: true });
				api.toggle({
					reason: "press",
					event
				});
			},
			on: {
				keydown: (event, { api, el }) => api.internal.keydown(event, el),
				keyup: (event, { el }) => buttonKeyup(event, el)
			},
			bind(el, { api, store }) {
				store.set({ element: buttonElement(el) });
				const cleanups = [watchFormDisabled(el, store), api.internal.join(el)];
				return () => cleanups.forEach((cleanup) => cleanup());
			}
		}),
		icon: slot(itemIconPart({
			component: "toggle",
			item: "[data-slot=\"toggle\"]",
			list: "[data-slot=\"toggle-group\"]"
		}))
	}),
	agent: { actions: ["setPressed"] }
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/toggle.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var parts = createParts(toggle, {
	root: "button",
	icon: "span"
});
var ToggleGroupContext = import_react.createContext(null);
function Toggle(props) {
	const group = import_react.useContext(ToggleGroupContext);
	const toolbar = useToolbarScope();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(parts.Root, {
		...props,
		group: group ? reading(group, () => group.api) : void 0,
		toolbar
	});
}
parts.Icon;
function ToggleGroup({ value, defaultValue, onValueChange, multiple, deselectable, disabled, orientation, loop, controller, debug, ...props }) {
	const toolbar = useToolbarScope();
	const group = usePrimitive(toggleGroup, {
		value,
		defaultValue,
		onValueChange,
		multiple,
		deselectable,
		disabled,
		orientation,
		loop,
		controller,
		debug,
		toolbar
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleGroupContext, {
		value: group,
		children: usePart(group, "group", {}, props, "div")
	});
}
//#endregion
//#region src/components/liquid-glass/glass-toggle.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-toggle.tsx";
/** The colour of what is pressed, and the words on it (4.5:1 on each): GlassToggleGroup's too. */
var TOGGLE_TONE = {
	neutral: {
		fill: "bg-neutral-900 dark:bg-white",
		ink: "data-pressed:text-white! dark:data-pressed:text-neutral-900!"
	},
	blue: {
		fill: PICKED,
		ink: "data-pressed:text-white!"
	},
	green: {
		fill: "bg-[#34c759] dark:bg-[#30d158]",
		ink: "data-pressed:text-neutral-950!"
	},
	orange: {
		fill: "bg-[#ff8d28] dark:bg-[#ff9230]",
		ink: "data-pressed:text-neutral-950!"
	},
	red: {
		fill: PICKED_RED,
		ink: "data-pressed:text-white!"
	}
};
/** In as a plain part that moves (EASE), out as whatever leaves. */
var FLOOD = {
	in: SLIDE,
	out: {
		duration: 150,
		easing: "cubic-bezier(0.23,1,0.32,1)"
	}
};
/** A change that comes this long after a press (ms) is that press's. */
var ITS_OWN = 500;
/**
* What fills a pressed control lies under its words. Off (`data-off`) it is not there, but for a
* control about to be pressed: it is cut to nothing then, and glass in it is drawn in time.
*/
var FLOODS = `${FRAMED} pointer-events-none absolute -z-1 data-off:hidden data-off:[clip-path:circle(0)] [:is(:hover,:active,:focus-visible)>&]:block`;
/**
* How it comes and goes (`fill`, the control's child with `FLOODS`): a circle that grows from where
* the press landed until it covers the control, and closes on the point of the press that lets go.
* From the middle for a key, or a change your code made. One turned round half way goes on from
* where it is; what was pressed from the start is there from the start.
*/
function useFlood(fill, on) {
	const was = (0, import_react.useRef)(on);
	const landed = (0, import_react.useRef)({
		x: 0,
		y: 0,
		at: -Infinity
	});
	const run = (0, import_react.useRef)(void 0);
	(0, import_react.useLayoutEffect)(() => {
		const control = fill.current?.parentElement;
		const press = (event) => {
			landed.current = {
				x: event.clientX,
				y: event.clientY,
				at: event.detail ? performance.now() : -Infinity
			};
		};
		control?.addEventListener("click", press, true);
		return () => control?.removeEventListener("click", press, true);
	}, [fill]);
	(0, import_react.useLayoutEffect)(() => {
		const el = fill.current;
		if (!el || was.current === on) return;
		was.current = on;
		el.style.display = "block";
		const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
		const running = run.current?.playState === "running";
		const now = getComputedStyle(el);
		const from = still ? running ? now.opacity : on ? "0" : "1" : running ? now.clipPath : "";
		const box = el.getBoundingClientRect();
		const press = landed.current;
		const scale = box.width / Math.max(1, el.offsetWidth);
		const own = performance.now() - press.at < ITS_OWN;
		const x = own ? (press.x - box.left) / scale : el.offsetWidth / 2;
		const y = own ? (press.y - box.top) / scale : el.offsetHeight / 2;
		const far = Math.hypot(Math.max(x, el.offsetWidth - x), Math.max(y, el.offsetHeight - y)) + 8;
		const circle = (r) => `circle(${r}px at ${x}px ${y}px)`;
		const frames = still ? [{
			opacity: from,
			clipPath: "none"
		}, {
			opacity: on ? "1" : "0",
			clipPath: "none"
		}] : [{ clipPath: from || circle(on ? 0 : far) }, { clipPath: circle(on ? far : 0) }];
		run.current?.cancel();
		const next = el.animate(frames, {
			...on ? FLOOD.in : FLOOD.out,
			...still ? { duration: 150 } : {},
			fill: "forwards"
		});
		run.current = next;
		next.onfinish = () => {
			el.style.display = "";
			next.cancel();
		};
	}, [fill, on]);
	(0, import_react.useLayoutEffect)(() => () => run.current?.cancel(), []);
}
/**
* The blue glass over the clear one: a second glass in the same button, which hears the button's
* pointer and so swells exactly as the first does (its own scale is the button's already, hence
* none). Off, it is in no other glass's picture of the page, and the flash of a press belongs to the
* clear glass (`data-disabled`).
*/
function Flood() {
	const { on, tone } = (0, import_react.useContext)(Pressed);
	const fill = (0, import_react.useRef)(null);
	useFlood(fill, on);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		ref: fill,
		"aria-hidden": true,
		"data-glass-host": "",
		"data-off": on ? void 0 : "",
		"data-glass-skip": on ? void 0 : "",
		"data-disabled": on ? void 0 : "",
		className: `${FLOODS} -inset-px rounded-[inherit] [scale:none]! ${TOGGLE_TONE[tone].fill}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
			material: "tinted",
			trigger: "button",
			pull: false
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 148,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 147,
		columnNumber: 5
	}, this);
}
/** By context, not by props: GlassButton's GlassSwap builds anew whatever is given something else. */
var Pressed = (0, import_react.createContext)({
	on: false,
	tone: "blue"
});
/** Covered, the clear glass goes: its shadow and its rim would show round the blue. It is back at once as the blue runs out. */
var COVERED = "[&>glass-canvas]:transition-opacity [&>glass-canvas]:duration-0 data-pressed:[&>glass-canvas]:opacity-0 data-pressed:[&>glass-canvas]:delay-150 data-pressed:[&>glass-canvas]:duration-150";
function GlassToggle({ children, icon, pressedIcon, iconPosition = "start", tone = "blue", size = "md", surface, tint, pull, tempo, className = "", ...rest }) {
	const alone = children === void 0 || children === null;
	const square = alone && !/(^|\s)!?w-/.test(className) ? BUTTON_SQUARE[size] : "";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Toggle, {
		...rest,
		render: (props, { pressed }) => {
			const mark = pressed ? pressedIcon ?? icon : icon;
			return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Pressed.Provider, {
				value: {
					on: pressed,
					tone
				},
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
					...props,
					size,
					icon: alone ? void 0 : mark,
					iconPosition,
					surface,
					tint,
					pull,
					tempo,
					className: `transition-[color] duration-150 ${COVERED} ${TOGGLE_TONE[tone].ink} ${square} ${className}`,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Flood, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 179,
						columnNumber: 15
					}, this), alone ? mark : children]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 168,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 167,
				columnNumber: 11
			}, this);
		}
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 162,
		columnNumber: 5
	}, this);
}
//#endregion
export { Toggle as a, useFlood as i, GlassToggle as n, ToggleGroup as o, TOGGLE_TONE as r, FLOODS as t };
