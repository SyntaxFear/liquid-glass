import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { f as usePart, n as createParts, p as usePrimitive } from "./use-primitive-DejIAsVb.js";
import { i as FieldError } from "./field-uSuf9HCA.js";
import { i as useFieldControl, n as controlRender } from "./field-context-CjGgO5IE.js";
import { At as upTo, Dt as startNow, J as TypedInput, Lt as useInputShake, t as AUTOFILL, yt as ownHeight } from "./glass-parts-DyUxHPok.js";
import { S as useGlassSurface, g as DEFAULT_SURFACE, r as GlassLayer } from "./glass-layer-Cyo_Ij7I.js";
import { a as inputGroup, i as input, n as elementProps, r as createInputController, t as controlProps } from "./text-control-BBSaZtON.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/input.js
function Input({ value, defaultValue, onValueChange, controller, debug, render, ...props }) {
	const field = useFieldControl();
	const input$1 = usePrimitive(input, {
		value,
		defaultValue,
		onValueChange,
		controller,
		debug
	});
	const element = {
		...elementProps(props, field, value, defaultValue),
		render: controlRender(field, "input", render)
	};
	return usePart(input$1, "root", controlProps(props, field), element, "input");
}
var parts = createParts(inputGroup, { clear: "button" });
function InputGroup({ debug, ...props }) {
	return usePart(usePrimitive(inputGroup, { debug }), "group", {}, props, "div");
}
parts.Clear;
//#endregion
//#region src/components/liquid-glass/glass-input.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-input.tsx";
var sizes = {
	sm: {
		h: 32,
		pad: 12,
		text: "text-[16px] sm:text-[13px]",
		icon: "[&_svg]:size-3.5"
	},
	md: {
		h: 40,
		pad: 16,
		text: "text-[16px] sm:text-sm",
		icon: "[&_svg]:size-4"
	},
	lg: {
		h: 48,
		pad: 18,
		text: "text-[16px]",
		icon: "[&_svg]:size-[18px]"
	}
};
var APART = 1.25;
var OPTICS = {
	outlineColor: "#000000",
	outlineAlpha: .13,
	outlineWidth: .85,
	inner: .25,
	reflection: .25,
	caustic: .25,
	rim: .75,
	mirror: .25,
	saturation: 2,
	shadow: 1.74,
	shadowSoftness: 4.17,
	shadowOffset: 1.82,
	shadowFlush: true
};
var fallback = {
	clear: "border border-black/10 bg-white/70 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-neutral-900/70 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
};
var ease = "ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none";
/**
* GlassInputError's pill. It comes in from `from` on a spring (motion's `bounce` and
* `visualDuration`), stays `hideAfter` ms, and goes to `leave` in `leave.ms` on `leave.ease`
* (motion's easeOut). Lué Studio's numbers: do not tune them casually.
*/
var INPUT_ERROR = {
	from: {
		y: 20,
		scale: .9,
		blur: 4
	},
	spring: {
		bounce: .2,
		visualDuration: .2
	},
	hideAfter: 2e3,
	leave: {
		y: -20,
		scale: 1.4,
		blur: 12,
		ms: 300,
		ease: "cubic-bezier(0,0,.58,1)"
	}
};
/**
* motion's spring for `bounce` and `visualDuration`, as Web Animations take it: a `linear()` curve
* and the time it takes to settle. Stiffness (2π / (1.2 × visualDuration))², damping
* 2 × (1 − bounce) × √stiffness, mass 1: motion's own conversion. It overshoots (scale past 1, the
* pill a little above its place), as motion's does.
*/
function springCurve({ bounce, visualDuration }) {
	const omega = 2 * Math.PI / (visualDuration * 1.2);
	const zeta = Math.min(1, Math.max(.05, 1 - bounce));
	const damped = omega * Math.sqrt(Math.max(1e-6, 1 - zeta * zeta));
	const left = (t) => Math.exp(-zeta * omega * t) * (Math.cos(damped * t) + zeta * omega / damped * Math.sin(damped * t));
	const seconds = Math.log(1e3 * Math.hypot(1, zeta * omega / damped)) / (zeta * omega);
	const steps = 48;
	const points = Array.from({ length: 49 }, (_, i) => (i === steps ? 1 : 1 - left(seconds * i / steps)).toFixed(4));
	return {
		ms: Math.round(seconds * 1e3),
		easing: `linear(${points.join(", ")})`
	};
}
/** The field's own glass, for the field that is made of it too (GlassTextarea). */
var INPUT_GLASS = {
	tint: .74,
	blur: 3.5,
	optics: OPTICS,
	fallback
};
/** Its height, the room at its ends, its text and its icons at each size, for the same (GlassInputGroup). */
var INPUT_SIZES = sizes;
var reduced = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
var Cross = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2.25,
	strokeLinecap: "round",
	"aria-hidden": true,
	children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M7 7l10 10M17 7 7 17" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 164,
		columnNumber: 5
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 163,
	columnNumber: 3
}, void 0);
/** The text's room closes as the body pulls back from the droplet. (An element of its own, so the glass re-reading the host's colours never cuts its transition.) */
function GlassInputRoom({ size, out, className = "" }) {
	const s = sizes[size];
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		className: `shrink-0 transition-[width] duration-300 ${ease} ${className}`,
		style: { width: out ? s.h * APART - s.pad / 2 : 0 }
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 171,
		columnNumber: 10
	}, this);
}
/**
* The clear button in its droplet, for every field that has one (GlassInputGroup's `droplet`). The
* glass draws the droplet at the host's end while it is out; the button rides in it, and its cross
* comes in out of a blur once the droplet has pinched off. Its place at the host's end is yours to
* give, with classes; name it with an `aria-label`.
*/
function GlassInputDroplet({ size, out, as: Button = "button", className = "", ...rest }) {
	const { h, icon } = sizes[size];
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
		type: "button",
		"data-glass-drop": "",
		"aria-hidden": !out || void 0,
		tabIndex: out ? 0 : -1,
		style: {
			width: h,
			height: h
		},
		className: `absolute grid cursor-pointer place-items-center rounded-full outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] ${icon} ${out ? "" : "pointer-events-none"} ${className}`,
		...rest,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": true,
			className: `grid place-items-center transition-[opacity,scale,filter] ${ease} ${out ? "scale-100 opacity-70 blur-none delay-150 duration-300" : "scale-[.4] opacity-0 blur-[6px] duration-150 motion-reduce:scale-100 motion-reduce:blur-none"}`,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Cross, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 204,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 200,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 191,
		columnNumber: 5
	}, this);
}
function GlassInput({ size = "md", start, end, clearable = true, clearLabel = "Clear", shake = true, material = "clear", surface, tint: ownTint, blur: ownBlur, optics, className = "", inputClassName = "", controller, value, defaultValue, onValueChange, disabled, readOnly, ...rest }) {
	const s = sizes[size];
	const made = useGlassSurface(surface, ownTint === void 0 && ownBlur === void 0 && !optics ? DEFAULT_SURFACE : "liquid");
	const tint = ownTint ?? INPUT_GLASS.tint;
	const blur = ownBlur ?? INPUT_GLASS.blur;
	const glass = (0, import_react.useMemo)(() => ({
		...OPTICS,
		...optics,
		dark: {
			...OPTICS.dark,
			...optics?.dark
		}
	}), [optics]);
	const [own] = (0, import_react.useState)(createInputController);
	const field = controller ?? own;
	const [typed, setTyped] = (0, import_react.useState)(() => (defaultValue ?? "") !== "");
	const filled = value !== void 0 ? !!value : typed;
	(0, import_react.useEffect)(() => {
		if (!!field.getValue() !== typed) setTyped(!typed);
	});
	const off = !!useFieldControl()?.disabled || disabled;
	const out = clearable && filled && !off && !readOnly;
	const clear = (event) => {
		field.clear({
			reason: "clear-press",
			event: event.nativeEvent
		});
		field.focus();
	};
	const host = (0, import_react.useRef)(null);
	useInputShake(host, shake);
	const width = upTo(className, "w-72");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(InputGroup, {
		ref: host,
		"data-glass-host": "",
		style: {
			height: s.h,
			minHeight: ownHeight(className) ? void 0 : s.h,
			paddingLeft: s.pad,
			paddingRight: s.pad
		},
		className: `group/glass relative inline-flex ${ownHeight(className) ? "shrink-0" : ""} cursor-text items-center gap-2 rounded-full has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-40 ${s.text} ${s.icon} ${width} ${fallback[material]} ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
				material,
				surface: made,
				tint,
				blur,
				swell: false,
				droplet: clearable ? out ? "apart" : "merged" : "none",
				optics: glass
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 273,
				columnNumber: 7
			}, this),
			start && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "flex shrink-0 items-center whitespace-nowrap opacity-60 select-none",
				children: start
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 274,
				columnNumber: 17
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
				render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TypedInput, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 276,
					columnNumber: 17
				}, this),
				controller: field,
				value,
				defaultValue,
				disabled,
				readOnly,
				onValueChange: (next, details) => {
					onValueChange?.(next, details);
					queueMicrotask(() => setTyped(field.getValue() !== ""));
				},
				className: `h-full min-w-0 flex-1 bg-transparent font-medium outline-none placeholder:font-normal placeholder:text-current/50 disabled:cursor-not-allowed ${AUTOFILL} ${inputClassName}`,
				...rest
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 275,
				columnNumber: 7
			}, this),
			end && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "flex shrink-0 items-center whitespace-nowrap opacity-60 select-none",
				children: end
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 289,
				columnNumber: 15
			}, this),
			clearable && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputRoom, {
				size,
				out,
				className: "-ml-2 rtl:order-first"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 293,
				columnNumber: 11
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputDroplet, {
				size,
				out,
				"aria-label": clearLabel,
				onClick: clear,
				className: `top-1/2 -translate-y-1/2 ${material === "clear" ? "-right-px" : "right-0"}`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 296,
				columnNumber: 11
			}, this)] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 291,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 265,
		columnNumber: 5
	}, this);
}
/**
* The message of a GlassInput that failed its check, as a pill under the field. Put it right
* after the GlassInput inside UI SDK's Field: it takes no room of its own (the pill floats over
* what is below, as a tooltip does), and the Field decides when it shows.
*/
function GlassInputError({ children, match, hideAfter = INPUT_ERROR.hideAfter, onShownChange, onSaid, className = "" }) {
	const [carrier, setCarrier] = (0, import_react.useState)(null);
	const anchor = (0, import_react.useRef)(null);
	const [pills, setPills] = (0, import_react.useState)([]);
	const count = (0, import_react.useRef)(0);
	const newest = [...pills].reverse().find((p) => !p.leaving);
	const content = children ?? carrier?.textContent;
	const last = (0, import_react.useRef)(null);
	const leave = (p) => p.leaving ? p : {
		...p,
		content: last.current,
		leaving: true
	};
	const born = (0, import_react.useRef)(-Infinity);
	const replace = (says) => {
		if (says) born.current = performance.now();
		setPills((before) => [...before.map(leave), ...says ? [{
			key: ++count.current,
			content,
			leaving: false
		}] : []]);
	};
	const failed = ({ target }) => {
		const { validity } = target;
		if (anchor.current?.closest("[data-slot=\"field\"]")?.querySelector(":is(input,select,textarea):invalid") !== target) return;
		if ((match === void 0 ? validity?.valid === false : typeof match === "string" && (validity?.customError ? !!carrier : !!validity?.[match])) && children && performance.now() - born.current > 100) replace(true);
	};
	const said = (0, import_react.useRef)("");
	const follow = () => {
		const words = carrier?.textContent?.replace(/\p{Nd}+/gu, "0") ?? "";
		const before = said.current;
		said.current = words;
		if (words ? before ? words !== before && performance.now() - born.current > 100 : !newest : newest && (before || carrier)) replace(!!words);
		if (words) last.current = content;
		if (words && children == null) onSaid?.(carrier.textContent);
	};
	(0, import_react.useLayoutEffect)(follow);
	const latest = (0, import_react.useRef)({
		failed,
		follow
	});
	latest.current = {
		failed,
		follow
	};
	(0, import_react.useEffect)(() => {
		const field = anchor.current?.closest("[data-slot=\"field\"]");
		const hear = (event) => latest.current.failed(event);
		field?.addEventListener("invalid", hear, true);
		return () => field?.removeEventListener("invalid", hear, true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!carrier) return;
		const watch = new MutationObserver(() => latest.current.follow());
		watch.observe(carrier, {
			subtree: true,
			childList: true,
			characterData: true
		});
		return () => watch.disconnect();
	}, [carrier]);
	const stays = hideAfter || (carrier ? 0 : INPUT_ERROR.hideAfter);
	(0, import_react.useEffect)(() => {
		if (!newest || !stays) return;
		const id = setTimeout(() => setPills((before) => before.map((p) => p.key === newest.key ? leave(p) : p)), stays);
		return () => clearTimeout(id);
	}, [newest, stays]);
	const shown = !!newest;
	const tell = (0, import_react.useRef)(onShownChange);
	tell.current = onShownChange;
	const told = (0, import_react.useRef)(false);
	(0, import_react.useLayoutEffect)(() => {
		if (shown === told.current) return;
		told.current = shown;
		tell.current?.(shown);
	}, [shown]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: anchor,
		className: "relative h-0",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FieldError, {
			match,
			render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: setCarrier,
				className: "sr-only"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 411,
				columnNumber: 41
			}, this),
			children: children ?? (match === true ? null : void 0)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 411,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"aria-hidden": true,
			className: "pointer-events-none absolute inset-x-0 top-1 z-10 grid justify-items-center",
			children: pills.map((p) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ErrorPill, {
				content: p.leaving ? p.content : content,
				leaving: p.leaving,
				className,
				onGone: () => setPills((before) => before.filter((q) => q.key !== p.key))
			}, p.key, false, {
				fileName: _jsxFileName,
				lineNumber: 418,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 416,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 410,
		columnNumber: 5
	}, this);
}
/** The pill itself, for a message that is not a Field's (GlassEditableText's): it comes in as it is put there, goes once it is `leaving`, and says when it has gone. */
function ErrorPill({ content, leaving, className, onGone }) {
	const el = (0, import_react.useRef)(null);
	const arrival = (0, import_react.useRef)(null);
	const gone = (0, import_react.useRef)(onGone);
	gone.current = onGone;
	(0, import_react.useLayoutEffect)(() => {
		const node = el.current;
		if (!node) return;
		const { from, spring } = INPUT_ERROR;
		const curve = springCurve(spring);
		arrival.current = reduced() ? node.animate([{ opacity: 0 }, { opacity: 1 }], {
			duration: 150,
			easing: "ease-out"
		}) : startNow(node.animate([{
			opacity: 0,
			transform: `translateY(${from.y}px) scale(${from.scale})`,
			filter: `blur(${from.blur}px)`
		}, {
			opacity: 1,
			transform: "translateY(0px) scale(1)",
			filter: "blur(0px)"
		}], {
			duration: curve.ms,
			easing: curve.easing
		}));
	}, []);
	(0, import_react.useLayoutEffect)(() => {
		const node = el.current;
		if (!leaving || !node) return;
		const { leave } = INPUT_ERROR;
		const coming = arrival.current;
		if (coming && coming.playState !== "finished") coming.commitStyles();
		coming?.cancel();
		const out = reduced() ? node.animate([{ opacity: 0 }], {
			duration: 150,
			easing: "ease-out",
			fill: "forwards"
		}) : startNow(node.animate([{
			opacity: 0,
			transform: `translateY(${leave.y}px) scale(${leave.scale})`,
			filter: `blur(${leave.blur}px)`
		}], {
			duration: leave.ms,
			easing: leave.ease,
			fill: "forwards"
		}));
		out.onfinish = () => gone.current();
		return () => out.cancel();
	}, [leaving]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		ref: el,
		className: `[grid-area:1/1] rounded-full bg-[#CE2C3C1F] px-3.5 py-1.5 text-sm leading-5 tracking-[0.02em] whitespace-nowrap text-[#A12D39] backdrop-blur-[3px] dark:bg-[#FF5C6C29] dark:text-[#FFA3AC] ${className}`,
		children: content
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 465,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassInputRoom as a, INPUT_SIZES as c, GlassInputError as i, Input as l, GlassInput as n, INPUT_ERROR as o, GlassInputDroplet as r, INPUT_GLASS as s, ErrorPill as t, InputGroup as u };
