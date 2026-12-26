import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as glassTokens } from "./tokens-D9DN4iTY.js";
import { f as usePart, m as require_jsx_runtime, n as createParts, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { a as toggleDataAttrs, i as toggleControl, n as switchState, o as toggleSlots, r as syncToggle, s as toggleState } from "./toggle-control--OcnzZ18.js";
import { n as createChange } from "./input-source-DasRPhVJ.js";
import { i as useFieldControl, n as controlRender } from "./field-context-CjGgO5IE.js";
import { r as scaleOptics, t as drawTrack } from "./draw-B85AwiFD.js";
import { a as saturate, i as pressedLens, n as useGlassCanvas, o as sliderOptics, r as PRESS, s as stepSpring, t as ControlCanvas } from "./useGlassCanvas-DC5XxyZk.js";
import { K as TRACED, Lt as useInputShake, ft as keepsTap, y as INK } from "./glass-parts-DyUxHPok.js";
import { a as useSyncedState, n as tellForm, t as focusRing } from "./shared-DukVHxrL.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/switch/switch.js
var switchPrimitive = /* @__PURE__ */ definePrimitive({
	name: "switch",
	options: {
		checked: "boolean",
		defaultChecked: "boolean",
		onCheckedChange: "callback",
		disabled: "boolean",
		readOnly: "boolean",
		required: "boolean",
		name: "string",
		value: "string",
		form: "string",
		controller: "value"
	},
	state: (options) => toggleState(options),
	controlled: ["checked"],
	sync: syncToggle,
	api: (context) => toggleControl(context, createChange(context)),
	slots: (slot) => ({
		...toggleSlots("switch", slot, switchState),
		thumb: slot({
			state: switchState,
			attrs: (state) => toggleDataAttrs(state)
		})
	}),
	agent: { actions: ["setChecked"] }
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/switch.js
var import_jsx_runtime = require_jsx_runtime();
var parts = createParts(switchPrimitive, {
	root: "button",
	thumb: "span"
});
function SwitchInput() {
	return usePart(switchPrimitive, "input", {}, {}, "input");
}
function Switch$1({ disabled, name, render, ...props }) {
	const field = useFieldControl();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(parts.Root, {
		...props,
		disabled: disabled || field?.disabled,
		name: name ?? field?.name,
		render: controlRender(field, "button", render, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchInput, {}))
	});
}
parts.Thumb;
//#endregion
//#region src/components/liquid-glass/controls/Switch.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/controls/Switch.tsx";
var TRACK = {
	w: 137,
	h: 60
};
var KNOB = {
	w: 81,
	h: 51
};
var PAD = (TRACK.h - KNOB.h) / 2;
var MARGIN = {
	x: 60,
	top: 50,
	bottom: 130
};
var heights = {
	sm: 22,
	md: 28,
	lg: 36
};
/** A flick: let go while the knob still moves at least `speed` px per ms (over the last `window` ms), and it goes the way it was flicked. */
var FLICK = {
	speed: .11,
	window: 80
};
function Switch({ checked: own, onChange, label, description, theme, color, size = "md", labelSide = "right", disabled = false, name, required, lensScale = 1.55, refraction = 26, knobBounce = .3 }) {
	const id = (0, import_react.useId)();
	const root = (0, import_react.useRef)(null);
	const [on, setOn] = useSyncedState(own ?? false, onChange, root, own !== void 0);
	useInputShake(root, true);
	const unit = heights[size] / TRACK.h;
	const w = TRACK.w * unit;
	const h = TRACK.h * unit;
	const travel = TRACK.w - KNOB.w - PAD * 2;
	const sim = (0, import_react.useRef)({
		pos: {
			x: on ? 1 : 0,
			v: 0
		},
		press: {
			x: 0,
			v: 0
		},
		pressed: false,
		dragPos: null
	});
	const drag = (0, import_react.useRef)(null);
	const pointerToggled = (0, import_react.useRef)(false);
	const { canvasRef, failed } = useGlassCanvas({
		width: (TRACK.w + MARGIN.x * 2) * unit,
		height: (TRACK.h + MARGIN.top + MARGIN.bottom) * unit,
		unit,
		cursorLight: true,
		step(dt, reduced) {
			const s = sim.current;
			const target = s.dragPos ?? (on ? 1 : 0);
			if (reduced) {
				s.pos = {
					x: target,
					v: 0
				};
				s.press = {
					x: s.pressed ? 1 : 0,
					v: 0
				};
				return false;
			}
			const travelling = s.dragPos === null && Math.abs(s.pos.x - target) > .08;
			const a = s.dragPos !== null ? stepSpring(s.pos, target, 40, 1, dt) : stepSpring(s.pos, target, 15, 1 - knobBounce, dt);
			const b = stepSpring(s.press, s.pressed || travelling ? 1 : 0, PRESS.omega, PRESS.zeta, dt);
			return a || b;
		},
		draw(bg, _fg, tokens) {
			const s = sim.current;
			drawTrack(bg, {
				x: MARGIN.x * unit,
				y: (MARGIN.top + TRACK.h / 2) * unit,
				length: w,
				height: h,
				fillEnd: (MARGIN.x + TRACK.w) * unit,
				track: tokens.track,
				accent: color ?? tokens.accent,
				fillOpacity: saturate(s.pos.x)
			});
			const k = KNOB.h * lensScale / 120;
			const o = {
				...scaleOptics(sliderOptics, k),
				refraction,
				cornerRadius: 999
			};
			return {
				...pressedLens(s.press.x, KNOB, {
					w: KNOB.w * lensScale,
					h: KNOB.h * lensScale
				}, 1, o),
				x: MARGIN.x + PAD + KNOB.w / 2 + s.pos.x * travel,
				y: MARGIN.top + TRACK.h / 2,
				stretchX: 1,
				stretchY: 1,
				shiftX: 0,
				frostCenter: "#ffffff",
				frostEdge: "#e9ebef"
			};
		}
	});
	(0, import_react.useEffect)(() => keepsTap(canvasRef.current?.closest("button") ?? null), [canvasRef]);
	const localX = (e) => e.clientX - e.currentTarget.getBoundingClientRect().left;
	const onPointerDown = (e) => {
		if (e.currentTarget.matches(":disabled") || e.button !== 0 || drag.current) return;
		e.currentTarget.setPointerCapture(e.pointerId);
		sim.current.pressed = true;
		drag.current = {
			id: e.pointerId,
			startX: localX(e),
			startPos: on ? 1 : 0,
			moved: false,
			trail: [{
				x: localX(e),
				t: e.timeStamp
			}]
		};
	};
	const onPointerMove = (e) => {
		const d = drag.current;
		if (!d || e.pointerId !== d.id) return;
		d.trail.push({
			x: localX(e),
			t: e.timeStamp
		});
		while (d.trail.length > 2 && e.timeStamp - d.trail[0].t > FLICK.window) d.trail.shift();
		const dx = localX(e) - d.startX;
		if (!d.moved && Math.abs(dx) < 3) return;
		d.moved = true;
		sim.current.dragPos = saturate(d.startPos + dx / (travel * unit));
	};
	const onPointerUp = (e) => {
		const d = drag.current;
		if (d && e.pointerId !== d.id) return;
		drag.current = null;
		const s = sim.current;
		s.pressed = false;
		if (!d) return;
		if (disabled || e.type === "pointercancel") {
			s.dragPos = null;
			return;
		}
		const first = d.trail[0];
		const span = e.timeStamp - first.t;
		const speed = span > 0 && span <= FLICK.window * 2 ? (localX(e) - first.x) / span : 0;
		const next = !d.moved ? !on : Math.abs(speed) >= FLICK.speed ? speed > 0 : (s.dragPos ?? 0) > .5;
		s.dragPos = null;
		pointerToggled.current = true;
		setTimeout(() => pointerToggled.current = false, 300);
		setOn(next);
		if (next !== on) tellForm(e.currentTarget.parentElement?.querySelector("[data-slot=\"switch-input\"]") ?? e.currentTarget, "input", "change");
	};
	const control = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Switch$1, {
		id,
		checked: on,
		onCheckedChange: (next, details) => {
			if (!pointerToggled.current) return setOn(next);
			pointerToggled.current = false;
			details.cancel();
		},
		disabled,
		name,
		required,
		"data-drawer-no-drag": "",
		"data-carousel-no-drag": "",
		onPointerDown,
		onPointerMove,
		onPointerUp,
		onPointerCancel: onPointerUp,
		className: `peer/box relative shrink-0 cursor-pointer touch-pan-y rounded-full disabled:cursor-not-allowed disabled:opacity-40 ${focusRing}`,
		style: {
			width: w,
			height: h
		},
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ControlCanvas, {
			ref: canvasRef,
			"aria-hidden": "true",
			className: "pointer-events-none absolute",
			style: {
				left: -MARGIN.x * unit,
				top: -MARGIN.top * unit,
				width: (TRACK.w + MARGIN.x * 2) * unit,
				height: (TRACK.h + MARGIN.top + MARGIN.bottom) * unit,
				visibility: failed ? "hidden" : void 0
			}
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 196,
			columnNumber: 7
		}, this), failed && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": "true",
			className: `pointer-events-none absolute inset-0 overflow-hidden rounded-full bg-[#c6c5c9] dark:bg-[#34353b] ${TRACED}`,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `absolute inset-0 motion-safe:transition-opacity motion-safe:duration-200 forced-colors:bg-[Highlight]! [print-color-adjust:exact]`,
				style: {
					background: color ?? glassTokens.light.accent,
					opacity: on ? 1 : 0
				}
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 211,
				columnNumber: 11
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "absolute rounded-full border border-black/10 bg-white motion-safe:transition-transform motion-safe:duration-200",
				style: {
					left: PAD * unit,
					top: PAD * unit,
					width: KNOB.w * unit,
					height: KNOB.h * unit,
					transform: `translateX(${on ? travel * unit : 0}px)`
				}
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 212,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 210,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 175,
		columnNumber: 5
	}, this);
	if (!label) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		ref: root,
		"data-theme": theme,
		className: "inline-flex align-middle",
		children: control
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 221,
		columnNumber: 22
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: root,
		"data-theme": theme,
		className: `inline-flex max-w-full items-center gap-3 align-middle ${labelSide === "left" ? "flex-row-reverse" : ""}`,
		children: [control, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
			htmlFor: id,
			className: "relative flex min-w-0 wrap-break-word cursor-pointer flex-col select-none peer-aria-disabled/box:cursor-not-allowed peer-aria-disabled/box:opacity-40",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `text-[13px] font-medium ${INK}`,
				children: label
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 227,
				columnNumber: 9
			}, this), description && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `text-[12px] text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
				children: description
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 228,
				columnNumber: 25
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 226,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 224,
		columnNumber: 5
	}, this);
}
//#endregion
export { Switch as t };
