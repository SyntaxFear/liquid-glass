import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as glassTokens } from "./tokens-D9DN4iTY.js";
import { V as deriveFromOptions, f as usePart, m as require_jsx_runtime, n as createParts, nt as warn, o as reading, p as usePrimitive, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { n as animateOut, t as animateIn } from "./presence-Cx7BgBB4.js";
import { T as keepsValueOnReset, d as hiddenInputStyle, n as bindHiddenInput, p as isDisabled, r as bindInternals, u as formInternals, x as valueMissingMessage } from "./form-BsPiX7lj.js";
import { r as documentOrder } from "./trusted-fmhufAZS.js";
import { a as toggleDataAttrs, i as toggleControl, n as switchState, o as toggleSlots, r as syncToggle, s as toggleState, t as checkedAttribute } from "./toggle-control--OcnzZ18.js";
import { r as live } from "./live-DZF8lU4H.js";
import { n as createChange } from "./input-source-DasRPhVJ.js";
import { n as inOrder } from "./collection-C1b1s1N_.js";
import { i as useFieldControl, n as controlRender } from "./field-context-CjGgO5IE.js";
import { n as roundRect, r as scaleOptics } from "./draw-B85AwiFD.js";
import { a as saturate, i as pressedLens, n as useGlassCanvas, o as sliderOptics, r as PRESS, s as stepSpring, t as ControlCanvas } from "./useGlassCanvas-DC5XxyZk.js";
import { Lt as useInputShake } from "./glass-parts-DyUxHPok.js";
import { a as useSyncedState, t as focusRing } from "./shared-DukVHxrL.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/checkbox/checkbox-group.js
function groupChecked(selected, all) {
	const count = all.filter((value) => selected.includes(value)).length;
	if (count === 0) return false;
	return count === all.length ? true : "indeterminate";
}
var same = (a, b) => a.length === b.length && a.every((value, index) => value === b[index]);
var submitted = (state) => state.enabled.filter((value) => state.value.includes(value));
function checkboxGroupApiBody(context) {
	const { id, store, element } = context;
	const change = createChange(context);
	const children = /* @__PURE__ */ new Map();
	const disabled = () => isDisabled(store.get());
	const all = () => store.get().allValues ?? store.get().children;
	function firstEnabled() {
		for (const value of store.get().children) {
			const child = children.get(value);
			if (child?.el.isConnected && !child.disabled()) return child.el;
		}
	}
	function setValue(value, details) {
		if (same(value, store.get().value)) return true;
		return change("value", inOrder(value, all()), details);
	}
	function refreshChildren() {
		const ordered = [...children.entries()].filter(([, child]) => child.el.isConnected).sort(([, a], [, b]) => documentOrder(a.el, b.el)).map(([value]) => value);
		const enabled = ordered.filter((value) => !children.get(value).disabled());
		const ids = ordered.map((value) => children.get(value).el.id).join(" ");
		const state = store.get();
		store.set({
			...same(ordered, state.children) ? {} : { children: ordered },
			...same(enabled, state.enabled) ? {} : { enabled },
			ids
		});
	}
	return {
		id,
		getValue: () => store.get().value,
		setValue: (value, { reason = "imperative", event } = {}) => !disabled() && setValue(value, {
			reason,
			event
		}),
		focus: () => firstEnabled()?.focus(),
		name: () => store.get().name,
		form: () => store.get().form,
		disabled,
		readOnly: () => store.get().readOnly,
		checked: (value) => store.get().value.includes(value),
		parentChecked: () => groupChecked(store.get().value, all()),
		setChild(value, checked, details) {
			if (disabled()) return false;
			const current = store.get().value;
			return setValue(checked ? [...current.filter((item) => item !== value), value] : current.filter((item) => item !== value), details);
		},
		allEnabledChecked() {
			const current = store.get().value;
			return all().every((value) => children.get(value)?.disabled() || current.includes(value));
		},
		formOwner: () => formInternals(element("group"))?.form ?? element("group-input")?.form ?? null,
		setAll(checked, details) {
			if (disabled()) return false;
			const locked = (value) => children.get(value)?.disabled() ?? false;
			const current = store.get().value;
			return setValue(checked ? [.../* @__PURE__ */ new Set([...current, ...all().filter((value) => !locked(value))])] : current.filter((value) => locked(value)), details);
		},
		childIds: () => store.get().ids,
		register(value, el, isDisabled2) {
			if (!el.id) el.id = `${id}-${value.replace(/[\s%]/g, encodeURIComponent)}`;
			{
				const other = children.get(value)?.el;
				if (other && other !== el && other.isConnected) warn(`two checkboxes in a group share the value "${value}". Give each its own \`value\`.`, {
					component: "checkbox-group",
					id
				});
			}
			children.set(value, {
				el,
				disabled: isDisabled2
			});
			queueMicrotask(refreshChildren);
			return () => {
				if (children.get(value)?.el === el) children.delete(value);
				queueMicrotask(refreshChildren);
			};
		},
		subscribe: store.subscribe,
		internal: {
			reset() {
				const { value, defaultValue } = context.options();
				if (keepsValueOnReset(value, defaultValue)) return;
				change("value", store.get().initial, { reason: "reset" });
			},
			restore(saved) {
				setValue(saved ? saved.split("\n") : [], { reason: "restore" });
			},
			setFormDisabled(formDisabled) {
				store.set({ formDisabled });
			},
			refreshChildren: () => queueMicrotask(refreshChildren),
			anchor: firstEnabled
		}
	};
}
var checkboxGroup = /* @__PURE__ */ definePrimitive({
	name: "checkbox",
	label: "checkbox-group",
	options: {
		value: "list",
		defaultValue: "list",
		onValueChange: "callback",
		allValues: "list",
		disabled: "boolean",
		readOnly: "boolean",
		required: "boolean",
		name: "string",
		form: "string",
		controller: "value"
	},
	state: (options) => {
		const value = options.value ?? options.defaultValue ?? [];
		return {
			value,
			initial: value,
			allValues: options.allValues,
			disabled: !!options.disabled,
			readOnly: !!options.readOnly,
			required: !!options.required,
			name: options.name,
			form: options.form,
			formDisabled: false,
			children: [],
			enabled: [],
			ids: ""
		};
	},
	sync: (options) => ({
		allValues: options.allValues,
		disabled: !!options.disabled,
		readOnly: !!options.readOnly,
		required: !!options.required,
		name: options.name,
		form: options.form,
		...options.defaultValue === void 0 ? {} : { initial: options.defaultValue },
		...options.value === void 0 ? {} : { value: options.value }
	}),
	live: ["ids"],
	api: checkboxGroupApiBody,
	slots: (slot) => ({
		group: slot({
			role: "group",
			state: (state) => ({
				value: state.value,
				disabled: isDisabled(state),
				readOnly: state.readOnly,
				required: state.required
			}),
			attrs: (state) => ({
				"aria-disabled": isDisabled(state) ? "true" : void 0,
				"data-disabled": isDisabled(state) ? "" : void 0,
				"data-readonly": state.readOnly ? "" : void 0,
				"data-required": state.required ? "" : void 0
			}),
			bind: (el, { api, store }) => bindInternals(el, {
				value: () => submitted(store.get()),
				name: () => store.get().name,
				state: () => store.get().value.join("\n"),
				restore: api.internal.restore,
				valueMissing: () => store.get().required && submitted(store.get()).length === 0,
				message: () => valueMissingMessage("checkbox"),
				anchor: api.internal.anchor,
				focus: api.focus,
				reset: api.internal.reset,
				disabled: api.internal.setFormDisabled,
				subscribe: store.subscribe
			})
		}),
		"group-input": slot({
			attrs: (state) => ({
				type: "checkbox",
				form: state.form,
				checked: state.initial.length ? "" : void 0,
				required: state.required ? "" : void 0,
				disabled: state.disabled ? "" : void 0,
				"aria-hidden": "true",
				tabindex: "-1",
				style: hiddenInputStyle
			}),
			bind: (el, { api, store }) => bindHiddenInput(el, {
				checked: () => submitted(store.get()).length > 0,
				subscribe: store.subscribe,
				focus: api.focus,
				reset: api.internal.reset,
				disabled: api.internal.setFormDisabled
			})
		})
	}),
	agent: { actions: ["setValue", "setAll"] }
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/checkbox/checkbox.js
function fromGroup(options) {
	const group = options.group?.();
	if (!group) return;
	const parent = !!options.parent;
	return {
		checked: parent ? group.parentChecked() : group.checked(options.value ?? "on"),
		name: parent ? void 0 : options.name ?? group.name(),
		disabled: !!options.disabled || group.disabled(),
		readOnly: !!options.readOnly || group.readOnly(),
		form: options.form ?? group.form()
	};
}
function checkboxSync(options) {
	const group = fromGroup(options);
	if (!group) return syncToggle(options);
	return {
		...group,
		required: !!options.required,
		value: options.value ?? "on"
	};
}
function checkboxApiBody(context) {
	const { store, element, options } = context;
	const change = createChange(context);
	const group = () => options().group?.();
	const isParent = () => !!options().parent;
	const control = toggleControl(context, change, {
		owner: group,
		write(owner, checked, details) {
			const { reason, event } = details;
			const forGroup = {
				reason: reason === "press" ? "item-press" : reason,
				event
			};
			if (!(isParent() ? owner.setAll(checked === true && !owner.allEnabledChecked(), forGroup) : owner.setChild(store.get().value, checked === true, forGroup))) return false;
			change("checked", isParent() ? owner.parentChecked() : owner.checked(store.get().value), details);
			return true;
		}
	});
	let changed = false;
	const exitingAfter = (was, checked) => checked === false && was !== false && !!element("indicator");
	deriveFromOptions(context, ["exiting"], (synced, state) => "checked" in synced && synced.checked !== state.checked ? { exiting: exitingAfter(state.checked, synced.checked) } : void 0);
	let previous = store.get().checked;
	store.subscribe(() => {
		const { checked } = store.get();
		if (checked === previous) return;
		const was = previous;
		previous = checked;
		changed = true;
		store.set({ exiting: exitingAfter(was, checked) });
	});
	return {
		...control,
		isChanged: () => changed,
		internal: {
			...control.internal,
			joinGroup(el) {
				const owner = group();
				if (!owner) return () => {};
				const follow = () => {
					const { name, disabled: disabled2, readOnly, form } = fromGroup(options());
					store.set({
						checked: isParent() ? owner.parentChecked() : owner.checked(store.get().value),
						controls: isParent() ? owner.childIds() || void 0 : void 0,
						name,
						disabled: disabled2,
						readOnly,
						form
					});
				};
				const unsubscribe = owner.subscribe(follow);
				follow();
				if (isParent()) return unsubscribe;
				const join = () => owner.register(store.get().value, el, () => isDisabled(store.get()));
				let leave = join();
				let { value } = store.get();
				let disabled = isDisabled(store.get());
				const unsubscribeSelf = store.subscribe(() => {
					const state = store.get();
					if (state.value !== value) {
						value = state.value;
						leave();
						leave = join();
					} else if (isDisabled(state) !== disabled) owner.internal.refreshChildren();
					disabled = isDisabled(state);
				});
				return () => {
					unsubscribe();
					unsubscribeSelf();
					leave();
				};
			},
			finishExit() {
				store.set({ exiting: false });
			}
		}
	};
}
var checkboxApi = checkboxApiBody;
var checkboxState = (state) => ({
	...switchState(state),
	indeterminate: state.checked === "indeterminate"
});
var checkbox = /* @__PURE__ */ definePrimitive({
	name: "checkbox",
	options: {
		checked: checkedAttribute,
		defaultChecked: checkedAttribute,
		onCheckedChange: "callback",
		disabled: "boolean",
		readOnly: "boolean",
		required: "boolean",
		name: "string",
		value: "string",
		form: "string",
		controller: "value",
		parent: "boolean",
		group: "value"
	},
	state: (options) => {
		const group = fromGroup(options);
		return {
			...toggleState(group ? {
				...options,
				...group
			} : options),
			exiting: false,
			controls: void 0
		};
	},
	controlled: ["checked"],
	live: ["controls"],
	sync: checkboxSync,
	api: checkboxApi,
	slots: (slot) => {
		const { root, input } = toggleSlots("checkbox", slot, checkboxState);
		return {
			root: slot({
				...root,
				live: live((state) => ({ "aria-controls": state.controls })),
				bind: (el, part) => {
					const leave = part.api.internal.joinGroup(el);
					const unbind = root.bind?.(el, part);
					return () => {
						unbind?.();
						leave();
					};
				}
			}),
			input,
			indicator: slot({
				props: { keepMounted: "boolean" },
				present: (state, { props }) => !!props.keepMounted || state.checked !== false || state.exiting,
				state: checkboxState,
				attrs: (state) => toggleDataAttrs(state),
				bind(el, { api, store, props }) {
					let stop;
					let shown = store.get().checked !== false;
					if (shown && api.isChanged()) stop = animateIn(el);
					const unsubscribe = store.subscribe(() => {
						const { checked, exiting } = store.get();
						el.toggleAttribute("data-checked", checked === true);
						el.toggleAttribute("data-unchecked", checked === false);
						el.toggleAttribute("data-indeterminate", checked === "indeterminate");
						if (checked !== false === shown) return;
						shown = checked !== false;
						stop?.();
						stop = void 0;
						if (shown) stop = animateIn(el);
						else if (exiting || props.keepMounted) stop = animateOut(el, () => {
							stop = void 0;
							api.internal.finishExit();
						});
					});
					return () => {
						unsubscribe();
						stop?.();
					};
				}
			})
		};
	},
	agent: { actions: ["setChecked"] }
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/checkbox.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var parts = createParts(checkbox, {
	root: "button",
	indicator: "span"
});
var CheckboxGroupContext = import_react.createContext(null);
function CheckboxInput() {
	return usePart(checkbox, "input", {}, {}, "input");
}
function GroupInput() {
	return usePart(checkboxGroup, "group-input", {}, {}, "input");
}
function Checkbox$1({ disabled, name, render, ...props }) {
	const group = import_react.useContext(CheckboxGroupContext);
	const field = useFieldControl();
	const fieldControl = group ? null : field;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(parts.Root, {
		...props,
		disabled: disabled || fieldControl?.disabled,
		name: name ?? fieldControl?.name,
		group: group ? reading(group, () => group.api) : void 0,
		render: controlRender(fieldControl, "button", render, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckboxInput, {}))
	});
}
parts.Indicator;
function CheckboxGroup({ value, defaultValue, onValueChange, allValues, readOnly, disabled, required, name, form, controller, debug, render, ...props }) {
	const field = useFieldControl();
	const group = usePrimitive(checkboxGroup, {
		value,
		defaultValue,
		onValueChange,
		allValues,
		disabled: disabled || field?.disabled,
		readOnly,
		required,
		name: name ?? field?.name,
		form,
		controller,
		debug
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckboxGroupContext, {
		value: group,
		children: usePart(group, "group", {}, {
			...props,
			render: controlRender(field, "div", render, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GroupInput, {}))
		}, "div")
	});
}
//#endregion
//#region src/components/liquid-glass/controls/Checkbox.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/controls/Checkbox.tsx";
var boxSizes = {
	sm: 18,
	md: 22,
	lg: 28
};
/** The check of the plain look, in a box of 100. */
var CHECK = "M23 52 42 70 79 30";
var BOX = 100;
var MARGIN = {
	x: 40,
	top: 40,
	bottom: 120
};
var CAP = 1.2;
var REST_BEND = .55;
/** Shared by Checkbox and RadioGroup: a glass cap over a recessed box whose mark draws beneath it. */
function useGlassCap({ box, radius, on, pressed, swell, color, drawMark, mark }) {
	const unit = box / BOX;
	const sim = (0, import_react.useRef)({
		fill: {
			x: on ? 1 : 0,
			v: 0
		},
		press: {
			x: 0,
			v: 0
		}
	});
	const size = {
		width: (BOX + MARGIN.x * 2) * unit,
		height: (BOX + MARGIN.top + MARGIN.bottom) * unit
	};
	const { canvasRef, failed } = useGlassCanvas({
		...size,
		unit,
		cursorLight: true,
		step(dt, reduced) {
			const s = sim.current;
			if (reduced) {
				s.fill = {
					x: on ? 1 : 0,
					v: 0
				};
				s.press = {
					x: pressed() ? 1 : 0,
					v: 0
				};
				return false;
			}
			const a = stepSpring(s.fill, on ? 1 : 0, 18, 1, dt);
			const b = stepSpring(s.press, pressed() ? 1 : 0, PRESS.omega, PRESS.zeta, dt);
			return a || b;
		},
		draw(bg, _fg, tokens) {
			const s = sim.current;
			const x = MARGIN.x * unit;
			const y = MARGIN.top * unit;
			const r = radius / BOX * box;
			roundRect(bg, x, y, box, box, r);
			bg.fillStyle = tokens.well;
			bg.fill();
			const p = saturate(s.fill.x);
			if (p > 0) {
				bg.save();
				bg.globalAlpha = p;
				roundRect(bg, x, y, box, box, r);
				bg.fillStyle = color ?? tokens.accent;
				bg.fill();
				drawMark(bg, p, x + box / 2, y + box / 2, box, tokens);
				bg.restore();
			}
			const scaled = scaleOptics(sliderOptics, BOX * CAP * swell / 120);
			const o = {
				...scaled,
				restRefraction: scaled.refraction * REST_BEND,
				cornerRadius: radius * CAP * swell
			};
			const lens = pressedLens(s.press.x, {
				w: BOX * CAP,
				h: BOX * CAP
			}, {
				w: BOX * CAP * swell,
				h: BOX * CAP * swell
			}, 0, o);
			lens.radius = radius * (lens.hy / (BOX / 2));
			return {
				...lens,
				x: MARGIN.x + BOX / 2,
				y: MARGIN.top + BOX / 2,
				stretchX: 1,
				stretchY: 1,
				shiftX: 0
			};
		}
	});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ControlCanvas, {
		ref: canvasRef,
		"aria-hidden": "true",
		className: "pointer-events-none absolute",
		style: {
			left: -MARGIN.x * unit,
			top: -MARGIN.top * unit,
			...size,
			visibility: failed ? "hidden" : void 0
		}
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 115,
		columnNumber: 7
	}, this), failed && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": "true",
		className: `pointer-events-none absolute inset-0 border ${on ? `border-transparent forced-colors:bg-[Highlight]! [print-color-adjust:exact]` : "border-black/45 dark:border-white/45"}`,
		style: {
			borderRadius: radius / BOX * box,
			backgroundColor: on ? color ?? glassTokens.light.accent : void 0
		},
		children: on && mark
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 123,
		columnNumber: 9
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 114,
		columnNumber: 5
	}, this);
}
/** The corners of a box (× 1/100 of it). */
var ROUND = 30;
/** A checkbox' box under its cap of glass, with the check that draws itself in: what goes in the button (GlassChoiceCard's too). */
function useCheckCap(cap) {
	return useGlassCap({
		radius: ROUND,
		...cap,
		drawMark(ctx, progress, cx, cy, b) {
			if (progress <= .02) return;
			const pts = [
				[-.27, .02],
				[-.08, .2],
				[.29, -.2]
			].map(([px, py]) => [cx + px * b, cy + py * b]);
			const l1 = Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]);
			const l2 = Math.hypot(pts[2][0] - pts[1][0], pts[2][1] - pts[1][1]);
			ctx.save();
			ctx.strokeStyle = "#ffffff";
			ctx.lineWidth = b * .13;
			ctx.lineCap = "round";
			ctx.lineJoin = "round";
			ctx.setLineDash([l1 + l2, l1 + l2]);
			ctx.lineDashOffset = (l1 + l2) * (1 - progress);
			ctx.beginPath();
			ctx.moveTo(pts[0][0], pts[0][1]);
			ctx.lineTo(pts[1][0], pts[1][1]);
			ctx.lineTo(pts[2][0], pts[2][1]);
			ctx.stroke();
			ctx.restore();
		},
		mark: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
			viewBox: "0 0 100 100",
			fill: "none",
			stroke: "#ffffff",
			strokeWidth: "13",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			className: "absolute -inset-px forced-colors:stroke-[HighlightText]",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: CHECK }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 170,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 169,
			columnNumber: 7
		}, this)
	});
}
function Checkbox({ checked: own, onChange, label, description, theme, color, shape = "rounded", size = "md", disabled = false, name, required, swell = 1.18 }) {
	const id = (0, import_react.useId)();
	const root = (0, import_react.useRef)(null);
	const [on, setOn] = useSyncedState(own === void 0 ? true : own, onChange, root, own !== void 0);
	useInputShake(root, true);
	const box = boxSizes[size];
	const pressedRef = (0, import_react.useRef)(false);
	const canvas = useCheckCap({
		box,
		radius: shape === "circle" ? BOX / 2 : ROUND,
		on,
		pressed: () => pressedRef.current,
		swell,
		color
	});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: root,
		"data-theme": theme,
		className: "inline-flex max-w-full items-start gap-3 align-middle",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Checkbox$1, {
			id,
			checked: on,
			onCheckedChange: (next) => setOn(next === true),
			disabled,
			name,
			required,
			onPointerDown: () => pressedRef.current = true,
			onPointerUp: () => pressedRef.current = false,
			onPointerLeave: () => pressedRef.current = false,
			onPointerCancel: () => pressedRef.current = false,
			className: `peer/box relative shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${focusRing}`,
			style: {
				width: box,
				height: box,
				borderRadius: shape === "circle" ? box / 2 : box * .3
			},
			children: canvas
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 200,
			columnNumber: 7
		}, this), label && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
			htmlFor: id,
			className: "relative flex min-w-0 cursor-pointer flex-col wrap-break-word justify-center select-none peer-aria-disabled/box:cursor-not-allowed peer-aria-disabled/box:opacity-40",
			style: { minHeight: box },
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `text-[13px] leading-5 font-medium text-neutral-900 dark:text-white in-data-[glass-tone]:text-inherit!`,
				children: label
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 218,
				columnNumber: 11
			}, this), description && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `text-[12px] text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
				children: description
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 219,
				columnNumber: 27
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 217,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 199,
		columnNumber: 5
	}, this);
}
/**
* The `sm` box in plain DOM, for where there are many of them (the rows of a table): the browser's own
* input under the look the glass has at rest, with no canvas and no renderer. A hundred are there in a
* seventh of the time. It has no label beside it: name it with `aria-label` or `aria-labelledby`.
*/
function CheckboxPlain({ mixed = false, className = "", onChange, ref, ...rest }) {
	const input = (0, import_react.useRef)(null);
	const line = () => {
		if (!input.current) return;
		input.current.indeterminate = mixed;
		if (rest.checked !== void 0) input.current.defaultChecked = rest.checked;
	};
	(0, import_react.useLayoutEffect)(line);
	(0, import_react.useImperativeHandle)(ref, () => input.current, []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: `relative inline-block size-[18px] shrink-0 ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
				ref: input,
				type: "checkbox",
				onChange: (event) => {
					onChange?.(event);
					line();
				},
				className: "peer absolute -inset-[13px] m-0 size-11 cursor-pointer appearance-none outline-none disabled:cursor-not-allowed",
				...rest
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 252,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: "pointer-events-none absolute -inset-[1.8px] rounded-[6.5px] bg-[#cdcdd2] shadow-[inset_0_1px_1px_rgb(0_0_0/0.2),inset_1px_0_0.75px_rgb(200_222_255/0.85),inset_-1px_0_0.75px_rgb(255_255_255/0.85),inset_0_-1px_0.75px_rgb(255_255_255/0.5),inset_0_4px_4px_rgb(0_20_60/0.07),0_3px_4px_rgb(0_0_0/0.07)] dark:shadow-[inset_1px_0_0.75px_rgb(110_160_230/0.5),inset_-1px_0_0.75px_rgb(255_255_255/0.45),inset_0_-1px_0.75px_rgb(255_255_255/0.3),inset_0_0_0_0.5px_rgb(255_255_255/0.22),inset_0_4px_4px_rgb(0_20_60/0.12)] transition-[background-color,scale] duration-150 peer-checked:bg-[#3291FF] peer-indeterminate:bg-[#3291FF] peer-enabled:peer-active:scale-110 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#3291FF] peer-disabled:opacity-40 motion-reduce:scale-100! dark:bg-[#1f2023] forced-colors:border forced-colors:peer-checked:bg-[Highlight]! forced-colors:peer-indeterminate:bg-[Highlight]! peer-checked:[print-color-adjust:exact] peer-indeterminate:[print-color-adjust:exact]"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 262,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
				"aria-hidden": true,
				viewBox: "0 0 100 100",
				fill: "none",
				stroke: "#fff",
				strokeWidth: "13",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				className: "pointer-events-none absolute inset-0 size-full! opacity-0 transition-opacity duration-150 peer-checked:opacity-100 peer-indeterminate:opacity-100 forced-colors:stroke-[HighlightText]",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: mixed ? "M28 50h44" : CHECK }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 267,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 266,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 250,
		columnNumber: 5
	}, this);
}
//#endregion
export { Checkbox$1 as a, useGlassCap as i, CheckboxPlain as n, CheckboxGroup as o, useCheckCap as r, Checkbox as t };
