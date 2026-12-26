import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { A as subscribe, f as usePart, m as require_jsx_runtime, n as createParts, p as usePrimitive, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { n as animateOut, t as animateIn } from "./presence-Cx7BgBB4.js";
import { n as selects } from "./selects-BpmvYoII.js";
import { p as isDisabled } from "./form-BsPiX7lj.js";
import { i as useGlassCap } from "./Checkbox-Dy3cCi1M.js";
import { a as FieldLabel, t as Field } from "./field-uSuf9HCA.js";
import { n as controlRender, o as useJoinField, t as FieldContext } from "./field-context-CjGgO5IE.js";
import { Lt as useInputShake, y as INK } from "./glass-parts-DyUxHPok.js";
import { a as useSyncedState, n as tellForm, t as focusRing } from "./shared-DukVHxrL.js";
import { a as itemState, c as syncRadioGroup, i as itemData, o as radioGroupApi, r as radioSlots, s as radioGroupState } from "./radio-parts-C1Ao5fNb.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/radio/radio.js
var radioGroup = /* @__PURE__ */ definePrimitive({
	name: "radio",
	options: {
		value: "string",
		defaultValue: "string",
		onValueChange: "callback",
		disabled: "boolean",
		readOnly: "boolean",
		required: "boolean",
		name: "string",
		form: "string",
		loop: "boolean",
		controller: "value"
	},
	state: radioGroupState,
	sync: syncRadioGroup,
	api: (context) => radioGroupApi(context),
	slots: (slot) => {
		const { group, item, input } = radioSlots(slot, (state) => ({
			value: state.value,
			disabled: isDisabled(state),
			readOnly: state.readOnly,
			required: state.required
		}));
		return {
			group,
			root: item,
			input,
			indicator: slot({
				props: {
					value: {
						kind: "string",
						from: "root"
					},
					keepMounted: "boolean"
				},
				selects: selects({
					value: ({ props }) => [props.value],
					stop: [],
					exiting: ({ props }) => [props.value]
				}),
				present: (state, { props: { value, keepMounted } }) => !!keepMounted || state.value === value || state.exiting.includes(value),
				state: (state, { props: { value }, api }) => itemState(state, value, api.internal.itemProps(value)),
				attrs: (state, { props: { value }, api }) => itemData(state, value, api.internal.itemProps(value)),
				bind(el, part) {
					const { api, store, props } = part;
					const key = props.value;
					let stop;
					let shown = store.get().value === key;
					if (shown && api.isChanged()) stop = animateIn(el);
					const unsubscribe = subscribe(part, () => {
						const { value, exiting } = store.get();
						if (value === key === shown) return;
						shown = value === key;
						stop?.();
						stop = void 0;
						el.toggleAttribute("data-checked", shown);
						el.toggleAttribute("data-unchecked", !shown);
						if (shown) stop = animateIn(el);
						else if (exiting.includes(key) || props.keepMounted) stop = animateOut(el, () => {
							stop = void 0;
							api.internal.finishExit(key);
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
	agent: {
		actions: ["setValue"],
		closed: true
	}
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/radio.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var parts = createParts(radioGroup, { indicator: "span" });
var GroupFieldContext = import_react.createContext(null);
function RadioGroup$1({ value, defaultValue, onValueChange, disabled, readOnly, required, name, form, loop, controller, debug, render, ...props }) {
	const groupField = import_react.useContext(FieldContext);
	const field = useJoinField(groupField);
	const group = usePrimitive(radioGroup, {
		value,
		defaultValue,
		onValueChange,
		disabled: disabled || field?.disabled,
		readOnly,
		required,
		name: name ?? field?.name,
		form,
		loop,
		controller,
		debug
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GroupFieldContext.Provider, {
		value: groupField,
		children: usePart(group, "group", {}, {
			...props,
			render: controlRender(field, "div", render)
		})
	});
}
function RadioInput(props) {
	return usePart(radioGroup, "input", props, {}, "input");
}
function Radio({ value, disabled, render, ...props }) {
	const nearest = import_react.useContext(FieldContext);
	const groupField = import_react.useContext(GroupFieldContext);
	const field = useJoinField(nearest === groupField ? null : nearest);
	const isDisabled = disabled || field?.disabled;
	const input = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioInput, {
		value,
		disabled: isDisabled
	});
	return usePart(radioGroup, "root", {
		value,
		disabled: isDisabled
	}, {
		...props,
		render: controlRender(field, "button", render, input)
	}, "button");
}
parts.Indicator;
//#endregion
//#region src/components/liquid-glass/controls/RadioGroup.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/controls/RadioGroup.tsx";
var wellSizes = {
	sm: 18,
	md: 22,
	lg: 28
};
/** The dot's radius (× the well). */
var DOT = .19;
/** A radio's well under its cap of glass, with the dot that grows in: what goes in the button (GlassChoiceCard's too). */
function useRadioCap(cap) {
	return useGlassCap({
		...cap,
		radius: 50,
		drawMark(ctx, progress, cx, cy, b) {
			if (progress <= .02) return;
			ctx.beginPath();
			ctx.arc(cx, cy, b * DOT * progress, 0, Math.PI * 2);
			ctx.fillStyle = "#ffffff";
			ctx.fill();
		},
		mark: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
			viewBox: "0 0 100 100",
			fill: "#ffffff",
			className: "absolute -inset-px forced-colors:fill-[HighlightText]",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
				cx: "50",
				cy: "50",
				r: 100 * DOT
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 57,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 56,
			columnNumber: 7
		}, this)
	});
}
/** One option: Checkbox's cap of glass over a round well, with a dot that grows in as it is chosen. */
function RadioItem({ option, selected, disabled, well, color, swell }) {
	const id = (0, import_react.useId)();
	const pressedRef = (0, import_react.useRef)(false);
	const canvas = useRadioCap({
		box: well,
		on: selected,
		pressed: () => pressedRef.current,
		swell,
		color
	});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "inline-flex max-w-full items-start gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Radio, {
			id,
			value: option.value,
			disabled,
			"aria-describedby": option.description ? `${id}-description` : void 0,
			onPointerDown: () => pressedRef.current = true,
			onPointerUp: () => pressedRef.current = false,
			onPointerLeave: () => pressedRef.current = false,
			onPointerCancel: () => pressedRef.current = false,
			className: `peer/box relative shrink-0 cursor-pointer rounded-full aria-disabled:cursor-not-allowed aria-disabled:opacity-40 ${focusRing}`,
			style: {
				width: well,
				height: well
			},
			children: canvas
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 73,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
			htmlFor: id,
			className: "relative flex min-w-0 cursor-pointer flex-col wrap-break-word justify-center select-none peer-aria-disabled/box:cursor-not-allowed peer-aria-disabled/box:opacity-40",
			style: { minHeight: well },
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `text-[13px] leading-5 font-medium ${INK}`,
				children: option.label
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 88,
				columnNumber: 9
			}, this), option.description && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				id: `${id}-description`,
				className: `text-xs text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
				children: option.description
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 90,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 87,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 72,
		columnNumber: 5
	}, this);
}
function RadioGroup({ options, value, onChange, label = null, ariaLabel, theme, color, direction = "vertical", size = "md", disabled = false, name, required, swell = 1.18 }) {
	const root = (0, import_react.useRef)(null);
	const [selected, setSelected] = useSyncedState(value ?? options[0]?.value ?? "", onChange, root, value !== void 0);
	useInputShake(root, true);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(label === null ? "div" : Field, {
		"data-theme": theme,
		className: "flex flex-col gap-3",
		children: [label && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FieldLabel, {
			className: `min-w-0 wrap-break-word text-sm font-medium text-neutral-900 dark:text-white in-data-[glass-tone]:text-inherit! ${disabled ? "opacity-40" : "group-data-[disabled]/field:opacity-40 in-[fieldset:disabled]:opacity-40"}`,
			children: label
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 121,
			columnNumber: 17
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RadioGroup$1, {
			ref: root,
			value: options.some((option) => option.value === selected) ? selected : null,
			onValueChange: (next) => {
				if (next === null) return;
				setSelected(next);
				if (!options.some((option) => option.value === selected)) tellForm(root.current?.querySelector("input"), "input", "change");
			},
			disabled,
			name,
			required,
			"aria-label": label ? void 0 : ariaLabel,
			className: `flex ${direction === "horizontal" ? "flex-row flex-wrap gap-x-6 gap-y-3.5" : "flex-col items-start gap-3.5"}`,
			children: options.map((option) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RadioItem, {
				option,
				selected: option.value === selected,
				disabled: disabled || !!option.disabled,
				well: wellSizes[size],
				color,
				swell
			}, option.value, false, {
				fileName: _jsxFileName,
				lineNumber: 139,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 122,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 120,
		columnNumber: 5
	}, this);
}
//#endregion
export { RadioGroup$1 as i, useRadioCap as n, Radio as r, RadioGroup as t };
