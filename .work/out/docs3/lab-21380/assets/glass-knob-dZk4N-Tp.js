import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as glassTokens } from "./tokens-D9DN4iTY.js";
import { a as FieldLabel, t as Field } from "./field-uSuf9HCA.js";
import { r as scaleOptics } from "./draw-B85AwiFD.js";
import { a as saturate, i as pressedLens, n as useGlassCanvas, o as sliderOptics, r as PRESS, s as stepSpring, t as ControlCanvas } from "./useGlassCanvas-DC5XxyZk.js";
import { ht as noWider, y as INK } from "./glass-parts-DyUxHPok.js";
import { n as tellForm } from "./shared-DukVHxrL.js";
import { t as GlassCounter } from "./glass-counter-Cap6y9NZ.js";
import { a as usePageLocale } from "./glass-dates-CewpiWqR.js";
import { a as createSliderController, i as SliderValue, n as SliderThumb, r as SliderTrack, t as Slider } from "./slider-DpTLkOYf.js";
//#region src/components/liquid-glass/glass-knob.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-knob.tsx";
/** Each size in px: the disc, the box with the ring round it, how thick the ring is, and the figure. */
var SIZES = {
	sm: {
		disc: 56,
		box: 68,
		ring: 5,
		text: "text-[13px]",
		label: "text-xs"
	},
	md: {
		disc: 80,
		box: 96,
		ring: 7,
		text: "text-[17px]",
		label: "text-[13px]"
	},
	lg: {
		disc: 112,
		box: 132,
		ring: 9,
		text: "text-2xl",
		label: "text-sm"
	}
};
/** The slider's design units: the disc is as tall as its lens. */
var DISC = 120;
var MARGIN = {
	x: 40,
	top: 40,
	bottom: 110
};
/** The disc swells this much while it is held, over the ring, and at rest bends this much of what it bends then. */
var SWELL = 1.09;
var REST_BEND = .55;
/** The ring: three quarters of the way round, open at the bottom. */
var START = Math.PI * .75;
var SWEEP = Math.PI * 1.5;
/** The mark on the disc, from the middle and in units. */
var HAND = {
	from: 35,
	to: 45,
	width: 5
};
/** Up or down over this many px is all of the way; with Shift ten times as many. */
var TRAVEL = 200;
var FINE = .1;
/** It clicks into a mark that is this near (× all of the way). */
var CATCH = .022;
/** How it follows (RangeSlider's), and the push it gets as it clicks: about a degree and a half past, and back. */
var FOLLOW = 30;
var NUDGE = .45;
/** Past its end the hand may lead it by `slack`, and it gives `most` (× all of the way). */
var STOP = {
	slack: .15,
	most: .03
};
var give = (over) => Math.sign(over) * STOP.most * (1 - Math.exp(-Math.abs(over) / .05));
/** A second press in this long (ms), within this many px, is a double press. */
var DOUBLE = {
	ms: 350,
	px: 12
};
/** The wheel: this many px are all of the way, and it rests after this long (ms). */
var WHEEL = {
	px: 2e3,
	rest: 200
};
/** A point of the ring, `part` of the way round. */
var point = (part, radius) => [Math.cos(START + part * SWEEP) * radius, Math.sin(START + part * SWEEP) * radius];
/** The ring, and the disc over it. */
function Dial({ size, part, dots, hand, wake, color }) {
	const { disc, box, ring } = SIZES[size];
	const unit = disc / DISC;
	const middle = box / 2;
	const radius = (box - ring) / 2;
	const sim = (0, import_react.useRef)({
		turn: {
			x: part,
			v: 0
		},
		press: {
			x: 0,
			v: 0
		}
	});
	const canvas = {
		width: box + MARGIN.x * 2 * unit,
		height: box + (MARGIN.top + MARGIN.bottom) * unit
	};
	const { canvasRef, invalidate, failed } = useGlassCanvas({
		...canvas,
		unit,
		cursorLight: true,
		step(dt, reduced) {
			const s = sim.current;
			const h = hand.current;
			if (reduced) {
				s.turn = {
					x: part,
					v: 0
				};
				s.press = {
					x: h.held ? 1 : 0,
					v: 0
				};
				h.nudge = 0;
				return false;
			}
			if (h.nudge && Math.abs(s.turn.x - part) < .008) {
				s.turn.v += h.nudge * NUDGE;
				h.nudge = 0;
			}
			const turning = stepSpring(s.turn, part + give(h.over), FOLLOW, 1, dt);
			return stepSpring(s.press, h.held ? 1 : 0, PRESS.omega, PRESS.zeta, dt) || turning;
		},
		draw(bg, fg, tokens) {
			const s = sim.current;
			const x = MARGIN.x * unit + middle;
			const y = MARGIN.top * unit + middle;
			const arc = (to, colour) => {
				bg.beginPath();
				bg.arc(x, y, radius, START, START + to * SWEEP);
				bg.strokeStyle = colour;
				bg.stroke();
			};
			bg.lineWidth = ring;
			bg.lineCap = "round";
			arc(1, tokens.track);
			const full = saturate(s.turn.x);
			if (full > .001) arc(full, color ?? tokens.accent);
			for (const dot of dots) {
				const [dx, dy] = point(dot, radius);
				bg.beginPath();
				bg.arc(x + dx, y + dy, ring * .22, 0, Math.PI * 2);
				bg.fillStyle = dot <= full + .001 ? "#ffffff" : tokens.textMuted;
				bg.fill();
			}
			const o = scaleOptics({
				...sliderOptics,
				refraction: -sliderOptics.refraction
			}, SWELL);
			const lens = pressedLens(s.press.x, {
				w: DISC,
				h: DISC
			}, {
				w: DISC * SWELL,
				h: DISC * SWELL
			}, 0, {
				...o,
				restRefraction: o.refraction * REST_BEND
			});
			const swollen = lens.hx / (DISC / 2);
			fg.beginPath();
			for (const [i, at] of [HAND.from, HAND.to].entries()) {
				const [dx, dy] = point(s.turn.x, at * unit * swollen);
				fg[i ? "lineTo" : "moveTo"](x + dx, y + dy);
			}
			fg.lineWidth = HAND.width * unit;
			fg.lineCap = "round";
			fg.strokeStyle = tokens.text;
			fg.stroke();
			return {
				...lens,
				radius: lens.hx,
				x: x / unit,
				y: y / unit,
				stretchX: 1,
				stretchY: 1,
				shiftX: 0
			};
		}
	});
	(0, import_react.useLayoutEffect)(() => {
		wake.current = invalidate;
	}, [wake, invalidate]);
	const [x0, y0] = point(0, radius);
	const [x1, y1] = point(1, radius);
	const way = `M${x0} ${y0}A${radius} ${radius} 0 1 1 ${x1} ${y1}`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ControlCanvas, {
		ref: canvasRef,
		"aria-hidden": "true",
		className: "pointer-events-none absolute",
		style: {
			left: -MARGIN.x * unit,
			top: -MARGIN.top * unit,
			...canvas,
			visibility: failed ? "hidden" : void 0
		}
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 213,
		columnNumber: 7
	}, this), failed && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
		"aria-hidden": "true",
		viewBox: `${-middle} ${-middle} ${box} ${box}`,
		fill: "none",
		strokeLinecap: "round",
		className: "pointer-events-none absolute inset-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				d: way,
				strokeWidth: ring,
				className: "stroke-[#c6c5c9] dark:stroke-[#34353b]"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 217,
				columnNumber: 11
			}, this),
			part > .001 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				d: way,
				strokeWidth: ring,
				pathLength: 1,
				strokeDasharray: `${part} 2`,
				stroke: color ?? glassTokens.light.accent
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 218,
				columnNumber: 28
			}, this),
			dots.map((dot) => {
				const [cx, cy] = point(dot, radius);
				return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
					cx,
					cy,
					r: ring * .22,
					className: dot <= part + .001 ? "fill-white" : "fill-neutral-600 dark:fill-neutral-400"
				}, dot, false, {
					fileName: _jsxFileName,
					lineNumber: 221,
					columnNumber: 20
				}, this);
			}),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
				r: disc / 2 - .5,
				className: "fill-white stroke-black/10 dark:fill-[#2a2c31] dark:stroke-white/15"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 223,
				columnNumber: 11
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				d: `M${point(part, HAND.from * unit)}L${point(part, HAND.to * unit)}`,
				strokeWidth: HAND.width * unit,
				className: "stroke-neutral-900 dark:stroke-white"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 224,
				columnNumber: 11
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 216,
		columnNumber: 9
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 212,
		columnNumber: 5
	}, this);
}
function GlassKnob({ value, defaultValue, onValueChange, onValueCommit, min = 0, max = 100, step = 1, marks = [], gesture = "vertical", size = "md", format, locale: ownLocale, showValue = true, label, color, disabled = false, readOnly = false, name, form, "aria-label": ariaLabel, "aria-labelledby": labelledBy, "aria-describedby": describedBy, className = "", style, ...others }) {
	const locale = usePageLocale(ownLocale);
	const { disc, box, text, label: words } = SIZES[size];
	const [control] = (0, import_react.useState)(() => createSliderController());
	const pad = (0, import_react.useRef)(null);
	const hand = (0, import_react.useRef)({
		over: 0,
		held: false,
		nudge: 0
	});
	const wake = (0, import_react.useRef)(() => {});
	const drag = (0, import_react.useRef)(null);
	const tapped = (0, import_react.useRef)({
		at: -Infinity,
		x: 0,
		y: 0
	});
	const range = max - min > 0 ? max - min : 1;
	const partOf = (at) => (at - min) / range;
	const own = (0, import_react.useRef)({
		asked: null,
		told: false,
		end: null,
		timer: 0
	});
	const hidden = () => pad.current?.parentElement?.querySelector("[data-slot=\"slider-input\"]");
	const now = () => control.getValue();
	const hear = () => {
		const o = own.current;
		if (o.asked === null || o.asked !== now()) return;
		o.asked = null;
		o.told = true;
		tellForm(hidden(), "input");
		o.end?.();
	};
	(0, import_react.useEffect)(hear);
	const set = (next, reason, event) => {
		control.setValue(next, {
			reason,
			event
		});
		hear();
	};
	const commit = (before) => {
		const o = own.current;
		const end = () => {
			window.clearTimeout(o.timer);
			o.end = o.asked = null;
			if (now() !== before) onValueCommit?.(now());
			if (o.told) tellForm(hidden(), "change");
			o.told = false;
		};
		if (o.asked === null) return end();
		o.end = end;
		o.timer = window.setTimeout(end, 50);
	};
	/** Turned to `raw`, which may lie past an end: what it gives there is only shown. */
	const turn = (raw, event, fine = false) => {
		const near = marks.find((mark) => Math.abs(mark - raw) < CATCH * range * (fine ? FINE : 1));
		set(near ?? Math.min(max, Math.max(min, raw)), "drag", event);
		hand.current.over = partOf(raw) - saturate(partOf(raw));
		wake.current();
	};
	const held = (raw) => Math.min(max + STOP.slack * range, Math.max(min - STOP.slack * range, raw));
	const locked = () => readOnly || !pad.current || pad.current.hasAttribute("data-disabled");
	const angleOf = (event, el) => {
		const { left, top, width, height } = el.getBoundingClientRect();
		const [x, y] = [event.clientX - left - width / 2, event.clientY - top - height / 2];
		return {
			angle: Math.atan2(y, x),
			out: Math.hypot(x, y) / width * box
		};
	};
	const onPointerDown = (event) => {
		if (locked() || event.button !== 0 || drag.current) return;
		const el = event.currentTarget;
		event.preventDefault();
		el.setPointerCapture(event.pointerId);
		el.dataset.byHand = "";
		el.querySelector("input")?.focus({ preventScroll: true });
		const before = now();
		const { angle, out } = angleOf(event, el);
		const again = event.timeStamp - tapped.current.at < DOUBLE.ms && Math.hypot(event.clientX - tapped.current.x, event.clientY - tapped.current.y) < DOUBLE.px;
		tapped.current.at = -Infinity;
		if (again && (defaultValue !== void 0 || value === void 0)) set(defaultValue ?? min, "imperative", event.nativeEvent);
		else if (out > disc / 2 && event.pointerType !== "touch") {
			const part = (angle - START + Math.PI * 4) % (Math.PI * 2) / SWEEP;
			if (part <= 1) set(min + part * range, "track-press", event.nativeEvent);
		}
		hand.current.held = true;
		drag.current = {
			id: event.pointerId,
			x: event.clientX,
			y: event.clientY,
			angle,
			raw: now(),
			before,
			moved: false
		};
		wake.current();
	};
	const onPointerMove = (event) => {
		const d = drag.current;
		if (!d || event.pointerId !== d.id) return;
		if (locked()) return onPointerUp(event);
		if (!d.moved && Math.hypot(event.clientX - d.x, event.clientY - d.y) < 3) return;
		let by = (d.y - event.clientY) / TRAVEL;
		if (gesture === "around") {
			const { angle, out } = angleOf(event, event.currentTarget);
			const far = angle - d.angle;
			by = out < 6 ? 0 : (far - Math.round(far / (Math.PI * 2)) * Math.PI * 2) / SWEEP;
			d.angle = angle;
		}
		d.moved = true;
		d.x = event.clientX;
		d.y = event.clientY;
		d.raw = held(d.raw + by * range * (event.shiftKey ? FINE : 1));
		turn(d.raw, event.nativeEvent, event.shiftKey);
	};
	const onPointerUp = (event) => {
		const d = drag.current;
		if (!d || event.pointerId !== d.id) return;
		drag.current = null;
		hand.current.held = false;
		hand.current.over = 0;
		if (!d.moved && event.type === "pointerup") tapped.current = {
			at: event.timeStamp,
			x: event.clientX,
			y: event.clientY
		};
		commit(d.before);
		wake.current();
	};
	const spin = (0, import_react.useRef)(null);
	const rest = () => {
		const s = spin.current;
		spin.current = null;
		if (s) commit(s.before);
	};
	const onWheel = (event) => {
		if (locked() || drag.current || event.ctrlKey || !pad.current?.contains(document.activeElement)) return;
		event.preventDefault();
		const by = -(event.deltaY || event.deltaX) * (event.deltaMode === 1 ? 16 : 1);
		const s = spin.current ??= {
			raw: now(),
			before: now(),
			timer: 0
		};
		window.clearTimeout(s.timer);
		s.raw = Math.min(max, Math.max(min, s.raw + by / WHEEL.px * range * (event.shiftKey ? FINE : 1)));
		turn(s.raw, event, event.shiftKey);
		s.timer = window.setTimeout(rest, WHEEL.rest);
	};
	const latest = (0, import_react.useRef)(onWheel);
	latest.current = onWheel;
	(0, import_react.useEffect)(() => {
		const el = pad.current;
		const wheel = (event) => latest.current(event);
		el?.addEventListener("wheel", wheel, { passive: false });
		return () => {
			el?.removeEventListener("wheel", wheel);
			window.clearTimeout(spin.current?.timer);
			window.clearTimeout(own.current.timer);
		};
	}, []);
	const dots = marks.map(partOf).filter((part) => part >= 0 && part <= 1);
	const knob = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Slider, {
		...label === void 0 ? others : void 0,
		controller: control,
		value: value !== void 0 && Number.isNaN(value) ? min : value,
		defaultValue: value === void 0 ? defaultValue ?? min : void 0,
		onValueChange: (next, { reason }) => {
			hand.current.nudge = reason !== "reset" && reason !== "restore" && marks.includes(next) ? Math.sign(next - now()) : 0;
			if (reason === "drag" || reason === "track-press" || reason === "imperative") own.current.asked = next;
			onValueChange?.(next);
		},
		onValueCommit,
		min,
		max,
		step,
		largeStep: Math.max(step, range / 10),
		format,
		locale,
		disabled,
		readOnly,
		name,
		form,
		className: `shrink-0 data-[disabled]:opacity-40 ${label === void 0 ? className : ""}`,
		style: {
			...label === void 0 ? style : void 0,
			width: box,
			height: box
		},
		children: ({ value: at }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SliderTrack, {
			ref: pad,
			dir: "ltr",
			"data-drawer-no-drag": "",
			"data-carousel-no-drag": "",
			onPointerDown,
			onPointerMove,
			onPointerUp,
			onPointerCancel: onPointerUp,
			onLostPointerCapture: onPointerUp,
			onKeyDown: (event) => delete event.currentTarget.dataset.byHand,
			onBlur: (event) => delete event.currentTarget.dataset.byHand,
			className: `relative grid size-full cursor-grab touch-none place-items-center rounded-full select-none [-webkit-tap-highlight-color:transparent] active:cursor-grabbing data-[disabled]:cursor-not-allowed data-[readonly]:cursor-default not-data-by-hand:has-[:focus-visible]:outline-2 not-data-by-hand:has-[:focus-visible]:outline-offset-2 not-data-by-hand:has-[:focus-visible]:outline-[#3291FF]`,
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Dial, {
					size,
					part: saturate(partOf(at)) || 0,
					dots,
					hand,
					wake,
					color
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 449,
					columnNumber: 11
				}, this),
				showValue && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SliderValue, {
					"aria-hidden": true,
					render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 453,
						columnNumber: 46
					}, this),
					className: `pointer-events-none relative leading-none font-semibold text-neutral-900 dark:text-white ${text}`,
					children: ({ text }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCounter, {
						value: at,
						text,
						follow: true,
						className: "block"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 454,
						columnNumber: 30
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 453,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SliderThumb, {
					"aria-label": ariaLabel,
					"aria-labelledby": labelledBy,
					"aria-describedby": describedBy,
					className: "pointer-events-none size-px"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 458,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 434,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 407,
		columnNumber: 5
	}, this);
	if (label === void 0) return knob;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Field, {
		...others,
		style,
		disabled,
		className: `inline-flex ${noWider(className)} min-w-min flex-col items-center gap-1.5 ${className}`,
		children: [knob, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FieldLabel, {
			className: `text-center font-medium text-balance select-none data-[disabled]:opacity-40 ${INK} ${words}`,
			children: label
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 468,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 466,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassKnob as t };
