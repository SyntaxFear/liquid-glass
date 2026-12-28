import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { G as isDestroying, U as createController, V as deriveFromOptions, f as usePart, m as require_jsx_runtime, n as createParts, p as usePrimitive, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { t as isComposing } from "./events-CO15QhpM.js";
import { T as keepsValueOnReset, a as bindValueInput, b as takeTypedText, c as dispatchChange, p as isDisabled, r as bindInternals, u as formInternals } from "./form-BsPiX7lj.js";
import { n as createChange, r as createCommit } from "./input-source-DasRPhVJ.js";
import { a as radioStep, r as moveIndex } from "./collection-C1b1s1N_.js";
import { r as isRTL } from "./env-BNJVh5id.js";
import { n as createDragSession } from "./pointer-YFuS2H-L.js";
import { o as snapToStep } from "./steps-DfgwMQZX.js";
import { i as useFieldControl, n as controlRender } from "./field-context-CjGgO5IE.js";
import { n as roundRect } from "./draw-B85AwiFD.js";
import { i as pressedLens, n as useGlassCanvas, o as sliderOptics, r as PRESS, s as stepSpring, t as ControlCanvas } from "./useGlassCanvas-DC5XxyZk.js";
import { D as OPENED_ROOM, Et as softButton, Pt as useGoesAlong, Vt as useValue, W as SURFACE_INK, _t as onlyMost, b as INPUT_SHAKE, bt as ownWidth, g as Glyph, ht as noWider, l as FITS_PLACE, o as FIELD_BOX, s as FIELD_TEXT, tt as givesWay, u as FOCUS } from "./glass-parts-DyUxHPok.js";
import { n as tellForm, r as useElementSize } from "./shared-DukVHxrL.js";
import { y as SURFACE_CARD } from "./glass-layer-Cyo_Ij7I.js";
import { t as BUTTON_FALLBACK } from "./glass-button-CZIWlU7M.js";
import { n as createRovingFocus } from "./roving-focus-CLWauBOg.js";
import { t as css$1 } from "./inline-style-D5z9WZdd.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { i as GlassPopupSurface, l as useGlassPopup, t as GlassPopupAnchor } from "./glass-popup-BHLW51OH.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import "./glass-input-DF8dWODo.js";
import { o as PopoverTrigger, r as PopoverContent, s as createPopoverController, t as Popover } from "./popover-Do2Qpl-V.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/direct-manipulation/area.js
var axisOf = (axis) => ({
	min: axis?.min ?? 0,
	max: axis?.max ?? 1,
	step: axis?.step ?? .01,
	label: axis?.label
});
function createArea(context, options) {
	const { store } = context;
	const x = () => axisOf(options.x?.());
	const y = () => axisOf(options.y?.());
	const value = () => options.value(store.get());
	const drags = createDragSession(context.onDestroy);
	const fraction = (n, axis) => axis.max === axis.min ? 0 : (n - axis.min) / (axis.max - axis.min);
	function set(next, details) {
		const snapped = {
			x: snapToStep(next.x, x()),
			y: snapToStep(next.y, y())
		};
		const current = value();
		if (snapped.x === current.x && snapped.y === current.y) return false;
		return options.set(snapped, details);
	}
	function at(el, clientX, clientY) {
		const rect = el.getBoundingClientRect();
		let fx = rect.width ? (clientX - rect.left) / rect.width : 0;
		if (isRTL(el)) fx = 1 - fx;
		const fy = rect.height ? 1 - (clientY - rect.top) / rect.height : 0;
		const ax = x();
		const ay = y();
		return {
			x: ax.min + Math.min(1, Math.max(0, fx)) * (ax.max - ax.min),
			y: ay.min + Math.min(1, Math.max(0, fy)) * (ay.max - ay.min)
		};
	}
	const api = {
		/** Sets the value, snapped to each axis's step. Returns whether it changed. */
		set: (next) => set(next, { reason: "imperative" }),
		/** Jumps the thumb under the pointer and follows it until it lifts. Call from the surface's `pointerdown`. */
		pointerdown(event, el) {
			if (!drags.accepts(event) || options.disabled?.()) return;
			event.preventDefault();
			set(at(el, event.clientX, event.clientY), {
				reason: "track-press",
				event
			});
			el.querySelector("[data-area-thumb]")?.focus({ preventScroll: true });
			let reason = "track-press";
			const unsubscribe = store.subscribe(() => options.disabled?.() && drags.cancel());
			drags.start(el, event, {
				onMove: (sample) => {
					if (set(at(el, sample.x, sample.y), {
						reason: "drag",
						event: sample.event
					})) reason = "drag";
				},
				onEnd: (end) => {
					unsubscribe();
					if (!isDestroying()) options.onCommit?.(value(), {
						reason,
						event: end
					});
				}
			});
		},
		/**
		* Handles a key on the thumb and returns whether it did. Arrows step an
		* axis, Shift ten steps; Page Up and Page Down step y by a tenth of its
		* range; Home and End go to x's ends.
		*/
		keydown(event) {
			if (event.defaultPrevented || options.disabled?.() || event.altKey || event.ctrlKey || event.metaKey) return false;
			const ax = x();
			const ay = y();
			const current = value();
			const times = event.shiftKey ? 10 : 1;
			const rtl = event.target instanceof Element && isRTL(event.target);
			let next;
			if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
				const sign = (event.key === "ArrowRight" ? 1 : -1) * (rtl ? -1 : 1);
				next = {
					...current,
					x: current.x + sign * ax.step * times
				};
			} else if (event.key === "ArrowUp" || event.key === "ArrowDown") next = {
				...current,
				y: current.y + (event.key === "ArrowUp" ? 1 : -1) * ay.step * times
			};
			else if (event.key === "PageUp" || event.key === "PageDown") next = {
				...current,
				y: current.y + (event.key === "PageUp" ? 1 : -1) * (ay.max - ay.min) / 10
			};
			else if (event.key === "Home") next = {
				...current,
				x: ax.min
			};
			else if (event.key === "End") next = {
				...current,
				x: ax.max
			};
			if (!next) return false;
			event.preventDefault();
			if (set(next, {
				reason: "step-key",
				event
			})) options.onCommit?.(value(), {
				reason: "step-key",
				event
			});
			return true;
		},
		/** Where the value sits, from 0 to 1 on each axis, with y from the bottom. */
		fractions(state) {
			const current = options.value(state);
			return {
				x: fraction(current.x, x()),
				y: fraction(current.y, y())
			};
		},
		/** The thumb's position, as a `style` attribute. */
		thumbStyle(state) {
			const { x: fx, y: fy } = api.fractions(state);
			const percent = (n) => Math.round(n * 1e4) / 100;
			return `position:absolute;inset-inline-start:${percent(fx)}%;top:${percent(1 - fy)}%;--area-x:${fx};--area-y:${fy}`;
		},
		/** The thumb's role and value for screen readers, and `data-area-thumb` for the surface to find it. */
		thumbAttrs(state) {
			const current = options.value(state);
			const ax = x();
			const ay = y();
			const percent = (n, axis) => `${Math.round(fraction(n, axis) * 100)}%`;
			const text = options.valueText?.(current) ?? `${ax.label ?? "X"} ${percent(current.x, ax)}, ${ay.label ?? "Y"} ${percent(current.y, ay)}`;
			return {
				role: "slider",
				tabindex: options.disabled?.() ? "-1" : "0",
				"aria-roledescription": "2D slider",
				"aria-valuemin": String(ax.min),
				"aria-valuemax": String(ax.max),
				"aria-valuenow": String(current.x),
				"aria-valuetext": text,
				"aria-disabled": options.disabled?.() ? "true" : void 0,
				"data-area-thumb": ""
			};
		}
	};
	return api;
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/color/convert.js
var linearSrgbToXyz = [
	[
		506752 / 1228815,
		87881 / 245763,
		12673 / 70218
	],
	[
		87098 / 409605,
		175762 / 245763,
		12673 / 175545
	],
	[
		7918 / 409605,
		87881 / 737289,
		1001167 / 1053270
	]
];
var xyzToLinearSrgb = [
	[
		12831 / 3959,
		-329 / 214,
		-1974 / 3959
	],
	[
		-851781 / 878810,
		1648619 / 878810,
		36519 / 878810
	],
	[
		705 / 12673,
		-2585 / 12673,
		705 / 667
	]
];
var linearP3ToXyz = [
	[
		608311 / 1250200,
		189793 / 714400,
		198249 / 1000160
	],
	[
		35783 / 156275,
		247089 / 357200,
		198249 / 2500400
	],
	[
		0,
		32229 / 714400,
		5220557 / 5000800
	]
];
var xyzToLinearP3 = [
	[
		446124 / 178915,
		-333277 / 357830,
		-72051 / 178915
	],
	[
		-14852 / 17905,
		63121 / 35810,
		423 / 17905
	],
	[
		11844 / 330415,
		-50337 / 660830,
		316169 / 330415
	]
];
var d65ToD50 = [
	[
		1.0479297925449969,
		.022946870601609652,
		-.05019226628920524
	],
	[
		.02962780877005599,
		.9904344267538799,
		-.017073799063418826
	],
	[
		-.009243040646204504,
		.015055191490298152,
		.7518742814281371
	]
];
var d50ToD65 = [
	[
		.955473421488075,
		-.02309845494876471,
		.06325924320057072
	],
	[
		-.0283697093338637,
		1.0099953980813041,
		.021041441191917323
	],
	[
		.012314014864481998,
		-.020507649298898964,
		1.330365926242124
	]
];
var xyzToLms = [
	[
		.819022437996703,
		.3619062600528904,
		-.1288737815209879
	],
	[
		.0329836539323885,
		.9292868615863434,
		.0361446663506424
	],
	[
		.0481771893596242,
		.2642395317527308,
		.6335478284694309
	]
];
var lmsToOklab = [
	[
		.210454268309314,
		.7936177747023054,
		-.0040720430116193
	],
	[
		1.9779985324311684,
		-2.42859224204858,
		.450593709617411
	],
	[
		.0259040424655478,
		.7827717124575296,
		-.8086757548750474
	]
];
var oklabToLms = [
	[
		1,
		.3963377773761749,
		.2158037573099136
	],
	[
		1,
		-.1055613458156586,
		-.0638541728258133
	],
	[
		1,
		-.0894841775298119,
		-1.2914855480194092
	]
];
var lmsToXyz = [
	[
		1.2268798758459243,
		-.5578149944602171,
		.2813910456659647
	],
	[
		-.0405757452148008,
		1.112286803280317,
		-.0717110580655164
	],
	[
		-.0763729366746601,
		-.4214933324022432,
		1.5869240198367816
	]
];
var d50White = [
	.3457 / .3585,
	1,
	.2958 / .3585
];
var kappa = 24389 / 27;
var epsilon = 216 / 24389;
var achromatic = {
	lch: .0015,
	oklch: 4e-6,
	rgb: 1e-7
};
var multiply = (matrix, [a, b, c]) => [
	matrix[0][0] * a + matrix[0][1] * b + matrix[0][2] * c,
	matrix[1][0] * a + matrix[1][1] * b + matrix[1][2] * c,
	matrix[2][0] * a + matrix[2][1] * b + matrix[2][2] * c
];
var toLinear = (value) => {
	const size = Math.abs(value);
	return size <= .04045 ? value / 12.92 : Math.sign(value) * ((size + .055) / 1.055) ** 2.4;
};
var fromLinear = (value) => {
	const size = Math.abs(value);
	return size > .0031308 ? Math.sign(value) * (1.055 * size ** (1 / 2.4) - .055) : 12.92 * value;
};
var normalizeHue = (hue) => (hue % 360 + 360) % 360;
function rgbHue([red, green, blue], max, delta) {
	if (delta < achromatic.rgb) return NaN;
	if (max === red) return 60 * ((green - blue) / delta + (green < blue ? 6 : 0));
	if (max === green) return 60 * ((blue - red) / delta + 2);
	return 60 * ((red - green) / delta + 4);
}
function srgbToHsl(rgb) {
	const max = Math.max(...rgb);
	const min = Math.min(...rgb);
	const lightness = (max + min) / 2;
	let hue = rgbHue(rgb, max, max - min);
	let saturation = Number.isNaN(hue) || lightness === 0 || lightness === 1 ? 0 : (max - lightness) / Math.min(lightness, 1 - lightness);
	if (saturation < 0) {
		hue += 180;
		saturation = -saturation;
	}
	return [
		normalizeHue(hue),
		saturation * 100,
		lightness * 100
	];
}
function hslToSrgb([hue, saturation, lightness]) {
	const s = saturation / 100;
	const l = lightness / 100;
	const channel = (n) => {
		const k = (n + hue / 30) % 12;
		return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
	};
	return [
		channel(0),
		channel(8),
		channel(4)
	];
}
function srgbToHsv(rgb) {
	const max = Math.max(...rgb);
	const delta = max - Math.min(...rgb);
	const hue = rgbHue(rgb, max, delta);
	return [
		normalizeHue(hue),
		Number.isNaN(hue) || max === 0 ? 0 : delta / max * 100,
		max * 100
	];
}
function hsvToSrgb([hue, saturation, value]) {
	const s = saturation / 100;
	const v = value / 100;
	const channel = (n) => {
		const k = (n + hue / 60) % 6;
		return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
	};
	return [
		channel(5),
		channel(3),
		channel(1)
	];
}
function hsvToHwb([hue, saturation, value]) {
	return [
		hue,
		(100 - saturation) * (value / 100),
		100 - value
	];
}
function hwbToHsv([hue, whiteness, blackness]) {
	const total = whiteness + blackness;
	if (total >= 100) return [
		hue,
		0,
		whiteness / total * 100
	];
	const value = 100 - blackness;
	return [
		hue,
		value === 0 ? 0 : (1 - whiteness / value) * 100,
		value
	];
}
function xyzToLab(xyz) {
	const [x, y, z] = xyz.map((value, index) => {
		const scaled = value / d50White[index];
		return scaled > epsilon ? Math.cbrt(scaled) : (kappa * scaled + 16) / 116;
	});
	return [
		116 * y - 16,
		500 * (x - y),
		200 * (y - z)
	];
}
function labToXyz([lightness, a, b]) {
	const y = (lightness + 16) / 116;
	const x = a / 500 + y;
	const z = y - b / 200;
	return [
		(x ** 3 > epsilon ? x ** 3 : (116 * x - 16) / kappa) * d50White[0],
		(lightness > kappa * epsilon ? y ** 3 : lightness / kappa) * d50White[1],
		(z ** 3 > epsilon ? z ** 3 : (116 * z - 16) / kappa) * d50White[2]
	];
}
var toPolar = (threshold) => ([lightness, a, b]) => {
	const chroma = Math.hypot(a, b);
	return [
		lightness,
		chroma,
		chroma < threshold ? NaN : normalizeHue(Math.atan2(b, a) * 180 / Math.PI)
	];
};
function fromPolar([lightness, chroma, hue]) {
	const angle = (Number.isNaN(hue) ? 0 : hue) * Math.PI / 180;
	return [
		lightness,
		chroma * Math.cos(angle),
		chroma * Math.sin(angle)
	];
}
var spaces$1 = {
	"xyz-d50": {
		base: "xyz-d65",
		toBase: (xyz) => multiply(d50ToD65, xyz),
		fromBase: (xyz) => multiply(d65ToD50, xyz)
	},
	"srgb-linear": {
		base: "xyz-d65",
		toBase: (rgb) => multiply(linearSrgbToXyz, rgb),
		fromBase: (xyz) => multiply(xyzToLinearSrgb, xyz)
	},
	srgb: {
		base: "srgb-linear",
		toBase: (rgb) => rgb.map(toLinear),
		fromBase: (rgb) => rgb.map(fromLinear)
	},
	"display-p3": {
		base: "xyz-d65",
		toBase: (rgb) => multiply(linearP3ToXyz, rgb.map(toLinear)),
		fromBase: (xyz) => multiply(xyzToLinearP3, xyz).map(fromLinear)
	},
	hsl: {
		base: "srgb",
		toBase: hslToSrgb,
		fromBase: srgbToHsl
	},
	hsv: {
		base: "srgb",
		toBase: hsvToSrgb,
		fromBase: srgbToHsv
	},
	hwb: {
		base: "hsv",
		toBase: hwbToHsv,
		fromBase: hsvToHwb
	},
	lab: {
		base: "xyz-d50",
		toBase: labToXyz,
		fromBase: xyzToLab
	},
	lch: {
		base: "lab",
		toBase: fromPolar,
		fromBase: toPolar(achromatic.lch)
	},
	oklab: {
		base: "xyz-d65",
		toBase: (lab) => multiply(lmsToXyz, multiply(oklabToLms, lab).map((value) => value ** 3)),
		fromBase: (xyz) => multiply(lmsToOklab, multiply(xyzToLms, xyz).map(Math.cbrt))
	},
	oklch: {
		base: "oklab",
		toBase: fromPolar,
		fromBase: toPolar(achromatic.oklch)
	}
};
function lineage(space) {
	const path = [space];
	while (path[path.length - 1] !== "xyz-d65") path.push(spaces$1[path[path.length - 1]].base);
	return path;
}
function convertColor(color, space) {
	if (color.space === space) return color;
	const from = lineage(color.space);
	const to = lineage(space);
	const meeting = from.find((step) => to.includes(step));
	let coords = color.coords.map((value) => value ?? 0);
	for (const step of from.slice(0, from.indexOf(meeting))) coords = spaces$1[step].toBase(coords);
	for (const step of to.slice(0, to.indexOf(meeting)).reverse()) coords = spaces$1[step].fromBase(coords);
	return {
		space,
		coords: coords.map((value) => Number.isNaN(value) ? null : value),
		alpha: color.alpha
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/color/compare.js
function colorDistance(first, second) {
	const [l1, a1, b1] = convertColor(first, "oklab").coords;
	const [l2, a2, b2] = convertColor(second, "oklab").coords;
	return Math.hypot((l1 ?? 0) - (l2 ?? 0), (a1 ?? 0) - (a2 ?? 0), (b1 ?? 0) - (b2 ?? 0));
}
var luminance = (color) => Math.max(0, convertColor(color, "xyz-d65").coords[1] ?? 0);
function contrastRatio(first, second) {
	const [lighter, darker] = [luminance(first), luminance(second)].sort((a, b) => b - a);
	return (lighter + .05) / (darker + .05);
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/color/format.js
var syntaxes = {
	srgb: {
		name: "rgb",
		scale: 255,
		ranges: [
			255,
			255,
			255
		]
	},
	hsl: {
		name: "hsl",
		scale: 1,
		ranges: [
			360,
			100,
			100
		],
		percent: true
	},
	hwb: {
		name: "hwb",
		scale: 1,
		ranges: [
			360,
			100,
			100
		],
		percent: true
	},
	lab: {
		name: "lab",
		scale: 1,
		ranges: [
			100,
			125,
			125
		]
	},
	lch: {
		name: "lch",
		scale: 1,
		ranges: [
			100,
			150,
			360
		]
	},
	oklab: {
		name: "oklab",
		scale: 1,
		ranges: [
			1,
			.4,
			.4
		]
	},
	oklch: {
		name: "oklch",
		scale: 1,
		ranges: [
			1,
			.4,
			360
		]
	},
	"srgb-linear": {
		name: "color(srgb-linear",
		scale: 1,
		ranges: [
			1,
			1,
			1
		]
	},
	"display-p3": {
		name: "color(display-p3",
		scale: 1,
		ranges: [
			1,
			1,
			1
		]
	},
	"xyz-d65": {
		name: "color(xyz-d65",
		scale: 1,
		ranges: [
			1,
			1,
			1
		]
	},
	"xyz-d50": {
		name: "color(xyz-d50",
		scale: 1,
		ranges: [
			1,
			1,
			1
		]
	}
};
var srgbBound = /* @__PURE__ */ new Set([
	"hex",
	"srgb",
	"hsl",
	"hwb"
]);
var clamp = (value, max) => Math.min(max, Math.max(0, value));
function writeNumber(value, range, precision) {
	const digits = range < 1 ? 1 : Math.floor(Math.log10(range)) + 1;
	const text = value.toFixed(Math.max(0, precision - digits));
	const trimmed = text.includes(".") ? text.replace(/\.?0+$/, "") : text;
	return trimmed === "-0" ? "0" : trimmed;
}
var clampChannel = (value, max) => value === null ? null : clamp(value, max);
function fit(color, format) {
	const space = format === "hex" ? "srgb" : format;
	const bound = srgbBound.has(format);
	if (color.space === space) {
		if (!bound) return color;
		const [first, second, third] = color.coords;
		const max = space === "srgb" ? 1 : 100;
		const coords = [
			space === "srgb" ? clampChannel(first, 1) : first,
			clampChannel(second, max),
			clampChannel(third, max)
		];
		return {
			...color,
			coords
		};
	}
	let source = color;
	if (bound) {
		const srgb = convertColor(color, "srgb");
		source = {
			...srgb,
			coords: srgb.coords.map((value) => clamp(value ?? 0, 1))
		};
	}
	const converted = convertColor(source, space);
	return {
		...converted,
		coords: converted.coords.map((value) => value ?? 0)
	};
}
function writeHex({ coords, alpha }) {
	return `#${[...coords.map((value) => value ?? 0), ...alpha < 1 ? [alpha] : []].map((value) => Math.round(value * 255).toString(16).padStart(2, "0")).join("")}`;
}
function formatColor(color, format, options = {}) {
	const target = format ?? (color.space === "hsv" ? "hsl" : color.space);
	const { precision = 5 } = options;
	const fitted = fit(color, target);
	if (target === "hex") return writeHex(fitted);
	const { name, scale, ranges, percent } = syntaxes[target];
	const channels = fitted.coords.map((value, index) => {
		if (value === null) return "none";
		const text = writeNumber(value * scale, ranges[index], precision);
		return percent && index > 0 ? `${text}%` : text;
	});
	const alpha = fitted.alpha < 1 ? ` / ${writeNumber(fitted.alpha, 1, precision)}` : "";
	return `${name}${name.startsWith("color(") ? " " : "("}${channels.join(" ")}${alpha})`;
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/color/gamut.js
var spaceOf$1 = (gamut) => gamut === "p3" ? "display-p3" : "srgb";
var tolerance = 75e-6;
var justNoticeable = .02;
var clip = (color) => ({
	...color,
	coords: color.coords.map((value) => Math.min(1, Math.max(0, value ?? 0)))
});
function isInGamut(color, gamut = "srgb") {
	return convertColor(color, spaceOf$1(gamut)).coords.every((value) => (value ?? 0) >= -tolerance && (value ?? 0) <= 1 + tolerance);
}
function toGamut(color, gamut = "srgb") {
	return convertColor(mapToGamut(color, gamut), color.space);
}
function mapToGamut(color, gamut) {
	const space = spaceOf$1(gamut);
	const origin = convertColor(color, "oklch");
	const [lightness, chroma, hue] = origin.coords;
	if ((lightness ?? 0) >= 1) return {
		space,
		coords: [
			1,
			1,
			1
		],
		alpha: color.alpha
	};
	if ((lightness ?? 0) <= 0) return {
		space,
		coords: [
			0,
			0,
			0
		],
		alpha: color.alpha
	};
	if (isInGamut(origin, gamut)) return color;
	const withChroma = (value) => ({
		...origin,
		coords: [
			lightness,
			value,
			hue
		]
	});
	let clipped = clip(convertColor(origin, space));
	if (colorDistance(clipped, origin) < justNoticeable) return clipped;
	let min = 0;
	let max = chroma ?? 0;
	let minInGamut = true;
	while (max - min > 1e-4) {
		const middle = (min + max) / 2;
		const current = withChroma(middle);
		if (minInGamut && isInGamut(current, gamut)) {
			min = middle;
			continue;
		}
		clipped = clip(convertColor(current, space));
		const distance = colorDistance(clipped, current);
		if (distance >= justNoticeable) max = middle;
		else if (justNoticeable - distance < 1e-4) return clipped;
		else {
			minInGamut = false;
			min = middle;
		}
	}
	return clipped;
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/color/names.js
var namedColors = " aliceblue:f0f8ff antiquewhite:faebd7 aqua:00ffff aquamarine:7fffd4 azure:f0ffff beige:f5f5dc bisque:ffe4c4 black:000000 blanchedalmond:ffebcd blue:0000ff blueviolet:8a2be2 brown:a52a2a burlywood:deb887 cadetblue:5f9ea0 chartreuse:7fff00 chocolate:d2691e coral:ff7f50 cornflowerblue:6495ed cornsilk:fff8dc crimson:dc143c cyan:00ffff darkblue:00008b darkcyan:008b8b darkgoldenrod:b8860b darkgray:a9a9a9 darkgreen:006400 darkgrey:a9a9a9 darkkhaki:bdb76b darkmagenta:8b008b darkolivegreen:556b2f darkorange:ff8c00 darkorchid:9932cc darkred:8b0000 darksalmon:e9967a darkseagreen:8fbc8f darkslateblue:483d8b darkslategray:2f4f4f darkslategrey:2f4f4f darkturquoise:00ced1 darkviolet:9400d3 deeppink:ff1493 deepskyblue:00bfff dimgray:696969 dimgrey:696969 dodgerblue:1e90ff firebrick:b22222 floralwhite:fffaf0 forestgreen:228b22 fuchsia:ff00ff gainsboro:dcdcdc ghostwhite:f8f8ff gold:ffd700 goldenrod:daa520 gray:808080 green:008000 greenyellow:adff2f grey:808080 honeydew:f0fff0 hotpink:ff69b4 indianred:cd5c5c indigo:4b0082 ivory:fffff0 khaki:f0e68c lavender:e6e6fa lavenderblush:fff0f5 lawngreen:7cfc00 lemonchiffon:fffacd lightblue:add8e6 lightcoral:f08080 lightcyan:e0ffff lightgoldenrodyellow:fafad2 lightgray:d3d3d3 lightgreen:90ee90 lightgrey:d3d3d3 lightpink:ffb6c1 lightsalmon:ffa07a lightseagreen:20b2aa lightskyblue:87cefa lightslategray:778899 lightslategrey:778899 lightsteelblue:b0c4de lightyellow:ffffe0 lime:00ff00 limegreen:32cd32 linen:faf0e6 magenta:ff00ff maroon:800000 mediumaquamarine:66cdaa mediumblue:0000cd mediumorchid:ba55d3 mediumpurple:9370db mediumseagreen:3cb371 mediumslateblue:7b68ee mediumspringgreen:00fa9a mediumturquoise:48d1cc mediumvioletred:c71585 midnightblue:191970 mintcream:f5fffa mistyrose:ffe4e1 moccasin:ffe4b5 navajowhite:ffdead navy:000080 oldlace:fdf5e6 olive:808000 olivedrab:6b8e23 orange:ffa500 orangered:ff4500 orchid:da70d6 palegoldenrod:eee8aa palegreen:98fb98 paleturquoise:afeeee palevioletred:db7093 papayawhip:ffefd5 peachpuff:ffdab9 peru:cd853f pink:ffc0cb plum:dda0dd powderblue:b0e0e6 purple:800080 rebeccapurple:663399 red:ff0000 rosybrown:bc8f8f royalblue:4169e1 saddlebrown:8b4513 salmon:fa8072 sandybrown:f4a460 seagreen:2e8b57 seashell:fff5ee sienna:a0522d silver:c0c0c0 skyblue:87ceeb slateblue:6a5acd slategray:708090 slategrey:708090 snow:fffafa springgreen:00ff7f steelblue:4682b4 tan:d2b48c teal:008080 thistle:d8bfd8 tomato:ff6347 turquoise:40e0d0 violet:ee82ee wheat:f5deb3 white:ffffff whitesmoke:f5f5f5 yellow:ffff00 yellowgreen:9acd32";
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/color/parse.js
var rgb = {
	number: 1 / 255,
	percent: 1,
	min: 0,
	max: 1
};
var percentage = {
	number: 1,
	percent: 100
};
var unit = {
	number: 1,
	percent: 1
};
var alpha$1 = {
	number: 1,
	percent: 1,
	min: 0,
	max: 1
};
var functions = {
	rgb: {
		space: "srgb",
		channels: [
			rgb,
			rgb,
			rgb
		]
	},
	hsl: {
		space: "hsl",
		channels: [
			"hue",
			{
				number: 1,
				percent: 100,
				min: 0
			},
			percentage
		]
	},
	hwb: {
		space: "hwb",
		channels: [
			"hue",
			percentage,
			percentage
		]
	},
	lab: {
		space: "lab",
		channels: [
			{
				number: 1,
				percent: 100,
				min: 0,
				max: 100
			},
			{
				number: 1,
				percent: 125
			},
			{
				number: 1,
				percent: 125
			}
		]
	},
	lch: {
		space: "lch",
		channels: [
			{
				number: 1,
				percent: 100,
				min: 0,
				max: 100
			},
			{
				number: 1,
				percent: 150,
				min: 0
			},
			"hue"
		]
	},
	oklab: {
		space: "oklab",
		channels: [
			{
				number: 1,
				percent: 1,
				min: 0,
				max: 1
			},
			{
				number: 1,
				percent: .4
			},
			{
				number: 1,
				percent: .4
			}
		]
	},
	oklch: {
		space: "oklch",
		channels: [
			{
				number: 1,
				percent: 1,
				min: 0,
				max: 1
			},
			{
				number: 1,
				percent: .4,
				min: 0
			},
			"hue"
		]
	}
};
var predefined = {
	srgb: "srgb",
	"srgb-linear": "srgb-linear",
	"display-p3": "display-p3",
	xyz: "xyz-d65",
	"xyz-d65": "xyz-d65",
	"xyz-d50": "xyz-d50"
};
var angles = {
	"": 1,
	deg: 1,
	grad: .9,
	rad: 180 / Math.PI,
	turn: 360
};
var token = /^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)(%|deg|grad|rad|turn)?$/;
function readChannel$1(text, channel) {
	if (text === "none") return null;
	const match = token.exec(text);
	if (!match) return;
	const [, digits, suffix = ""] = match;
	const value = Number(digits);
	if (channel === "hue") return suffix in angles ? (value * angles[suffix] % 360 + 360) % 360 : void 0;
	if (suffix && suffix !== "%") return;
	const scaled = suffix ? value / 100 * channel.percent : value * channel.number;
	return Math.min(channel.max ?? Infinity, Math.max(channel.min ?? -Infinity, scaled));
}
function readChannels(texts, channels, alphaText, space) {
	if (texts.length !== 3) return null;
	const coords = texts.map((text, index) => readChannel$1(text, channels[index]));
	const opacity = alphaText === void 0 ? 1 : readChannel$1(alphaText, alpha$1);
	if (coords.includes(void 0) || opacity === void 0) return null;
	return {
		space,
		coords,
		alpha: opacity ?? 0
	};
}
function parseHex(digits) {
	const bytes = (digits.length < 5 ? [...digits].map((digit) => digit + digit).join("") : digits).match(/../g).map((pair) => parseInt(pair, 16) / 255);
	return {
		space: "srgb",
		coords: [
			bytes[0],
			bytes[1],
			bytes[2]
		],
		alpha: bytes[3] ?? 1
	};
}
function parseFunction(name, body) {
	if (name === "color") {
		const [channels2, alphaText2, extra2] = body.split("/").map((part) => part.trim());
		const [spaceName, ...texts] = channels2.split(/\s+/);
		if (extra2 !== void 0 || !Object.hasOwn(predefined, spaceName)) return null;
		return readChannels(texts, [
			unit,
			unit,
			unit
		], alphaText2, predefined[spaceName]);
	}
	const legacyName = name === "rgba" || name === "hsla" ? name.slice(0, 3) : name;
	if (!Object.hasOwn(functions, legacyName)) return null;
	const definition = functions[legacyName];
	if (body.includes(",")) {
		if (definition.space !== "srgb" && definition.space !== "hsl") return null;
		const parts = body.split(",").map((part) => part.trim());
		if (parts.length > 4 || parts.includes("none")) return null;
		return readChannels(parts.slice(0, 3), definition.channels, parts[3], definition.space);
	}
	const [channels, alphaText, extra] = body.split("/").map((part) => part.trim());
	if (extra !== void 0) return null;
	return readChannels(channels.split(/\s+/), definition.channels, alphaText, definition.space);
}
function parseColor(text) {
	return readColor(text.trim().toLowerCase());
}
function readColor(value) {
	if (value === "transparent") return {
		space: "srgb",
		coords: [
			0,
			0,
			0
		],
		alpha: 0
	};
	const hex = /^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/.exec(value);
	if (hex) return parseHex(hex[1]);
	const call = /^([a-z]+)\((.*)\)$/.exec(value);
	if (call) return parseFunction(call[1], call[2].trim());
	const named = /^[a-z]+$/.test(value) ? namedColors.indexOf(` ${value}:`) : -1;
	return named === -1 ? null : parseHex(namedColors.slice(named + value.length + 2, named + value.length + 8));
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/color-picker/color-picker-channels.js
var hue = {
	index: 0,
	max: 360,
	step: 1,
	scale: 1,
	unit: "°"
};
var percent = (index) => ({
	index,
	max: 100,
	step: 1,
	scale: 1,
	unit: "%"
});
var byte = (index) => ({
	index,
	max: 255,
	step: 1,
	scale: 255,
	unit: ""
});
var alpha = {
	index: 3,
	max: 100,
	step: 1,
	scale: 100,
	unit: "%"
};
var channels$1 = {
	hsv: {
		hue,
		saturation: percent(1),
		brightness: percent(2),
		alpha
	},
	hsl: {
		hue,
		saturation: percent(1),
		lightness: percent(2),
		alpha
	},
	srgb: {
		red: byte(0),
		green: byte(1),
		blue: byte(2),
		alpha
	},
	oklch: {
		lightness: {
			index: 0,
			max: 100,
			step: .1,
			scale: 100,
			unit: "%"
		},
		chroma: {
			index: 1,
			max: .4,
			step: .001,
			scale: 1,
			unit: ""
		},
		hue: {
			...hue,
			index: 2
		},
		alpha
	}
};
var labels = {
	hue: "Hue",
	saturation: "Saturation",
	brightness: "Brightness",
	lightness: "Lightness",
	chroma: "Chroma",
	red: "Red",
	green: "Green",
	blue: "Blue",
	alpha: "Alpha"
};
var defaultAxes = {
	hsv: {
		x: "saturation",
		y: "brightness",
		slider: "hue"
	},
	hsl: {
		x: "saturation",
		y: "lightness",
		slider: "hue"
	},
	srgb: {
		x: "red",
		y: "green",
		slider: "blue"
	},
	oklch: {
		x: "chroma",
		y: "lightness",
		slider: "hue"
	}
};
var spaces = Object.keys(channels$1);
var spaceOf = (space) => spaces.find((name) => name === space) ?? "hsv";
function channelOf(space, channel) {
	const name = channel && channels$1[space][channel] ? channel : defaultAxes[space].slider;
	return {
		name,
		label: labels[name],
		...channels$1[space][name]
	};
}
var black = (space) => convertColor({
	space: "srgb",
	coords: [
		0,
		0,
		0
	],
	alpha: 1
}, space);
var inSpace = (color, space) => convertColor(space === "oklch" ? color : toGamut(color, "srgb"), space);
function colorIn(text, space) {
	const parsed = parseColor(text);
	return parsed && inSpace(parsed, space);
}
function readChannel(color, spec) {
	const coord = spec.index === 3 ? color.alpha : color.coords[spec.index];
	return Number(((coord ?? 0) * spec.scale).toFixed(4));
}
function withChannel(color, spec, value) {
	const coord = Math.min(spec.max, Math.max(0, value)) / spec.scale;
	if (spec.index === 3) return {
		...color,
		alpha: coord
	};
	const coords = [...color.coords];
	coords[spec.index] = coord;
	return {
		...color,
		coords
	};
}
function shown(color, gamut) {
	return gamut && !isInGamut(color, gamut) ? toGamut(color, gamut) : color;
}
var cssOf = (color) => formatColor(color, color.space === "hsv" ? "hsl" : color.space === "oklch" ? "oklch" : color.space);
function channelGradient(color, spec, direction) {
	const count = spec.unit === "°" ? 13 : spec.index === 3 ? 2 : 5;
	return `linear-gradient(${direction}, ${Array.from({ length: count }, (_, at) => {
		const stop = withChannel(color, spec, spec.max * at / (count - 1));
		return cssOf(spec.index === 3 ? stop : {
			...stop,
			alpha: 1
		});
	}).join(", ")})`;
}
function areaGradient(color, x, y, rtl) {
	const space = color.space;
	if (!(space === "hsv" || space === "hsl") || x !== "saturation" || y !== "brightness" && y !== "lightness") return;
	const hueOf = Math.round((color.coords[0] ?? 0) * 100) / 100;
	const across = rtl ? "to left" : "to right";
	if (space === "hsv") return `linear-gradient(to top, #000, transparent), linear-gradient(${across}, #fff, hsl(${hueOf} 100% 50%))`;
	return `linear-gradient(to top, #000, transparent, #fff), linear-gradient(${across}, hsl(${hueOf} 0% 50%), hsl(${hueOf} 100% 50%))`;
}
var hueNames = [
	[20, "pink"],
	[45, "red"],
	[70, "orange"],
	[110, "yellow"],
	[135, "lime"],
	[170, "green"],
	[215, "cyan"],
	[270, "blue"],
	[320, "purple"],
	[350, "magenta"],
	[360, "pink"]
];
function describeColor(color) {
	if (color.alpha === 0) return "transparent";
	const [lightness = 0, chroma = 0, angle = 0] = convertColor(color, "oklch").coords.map((n) => n ?? 0);
	const opacity = color.alpha < 1 ? `, ${Math.round(color.alpha * 100)}% opaque` : "";
	if (chroma < .02) {
		const gray = lightness < .15 ? "black" : lightness > .97 ? "white" : void 0;
		if (gray) return gray + opacity;
	}
	return `${lightness < .45 ? "dark " : lightness > .82 ? "light " : ""}${chroma < .02 ? "" : chroma < .08 ? "grayish " : chroma > .2 ? "vivid " : ""}${chroma < .02 ? "gray" : hueNames.find(([end]) => angle % 360 < end)[1]}${opacity}`;
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/color-picker/color-picker-api.js
var formatFor = (space, format) => format ?? (space === "hsv" ? "hex" : space);
function settings(options) {
	const space = spaceOf(options.space);
	return {
		space,
		format: formatFor(space, options.format),
		gamut: options.gamut ?? "srgb",
		disabled: !!options.disabled,
		readOnly: !!options.readOnly,
		required: !!options.required,
		name: options.name,
		form: options.form
	};
}
var output = (color, state) => formatColor(shown(color, state.gamut), state.format);
function initialState(options) {
	const base = settings(options);
	const given = options.value ?? options.defaultValue;
	const color = given !== void 0 && colorIn(given, base.space) || black(base.space);
	const value = given ?? output(color, base);
	return {
		...base,
		value,
		initial: options.defaultValue ?? value,
		color,
		formDisabled: false,
		text: null,
		rtl: false,
		eyeDropper: null,
		stop: null
	};
}
function syncState(options) {
	return {
		...settings(options),
		...options.defaultValue === void 0 ? {} : { initial: options.defaultValue },
		...options.value === void 0 ? {} : { value: options.value }
	};
}
var isLocked = (state) => isDisabled(state) || state.readOnly;
var isSameColor = (first, second) => colorDistance(first, second) < .002 && Math.abs(first.alpha - second.alpha) < .005;
function colorPickerApiBody(context) {
	const { store, element } = context;
	const change = createChange(context);
	const commitValue = createCommit(context);
	const drags = createDragSession(context.onDestroy);
	const areas = /* @__PURE__ */ new Map();
	let start;
	let changed;
	const begin = () => {
		start = store.get().value;
		changed = void 0;
	};
	const channel = (name) => channelOf(store.get().space, name);
	const formElement = () => {
		const root = element("root");
		return formInternals(root) ? root : element("hidden-input");
	};
	const publicColor = (color) => shown(color, store.get().gamut);
	function setColor(color, details, notify = true) {
		const state = store.get();
		const value = output(color, state);
		const before = state.color;
		store.set({ color });
		if (value === state.value) return true;
		const done = change("value", value, {
			...details,
			color: publicColor(color)
		});
		if (!done) store.set({ color: before });
		else {
			changed = value;
			if (notify) dispatchChange(formElement(), ["input"]);
		}
		return done;
	}
	function commit(details) {
		const from = start;
		start = void 0;
		const state = store.get();
		if (state.gamut && !isInGamut(state.color, state.gamut)) store.set({ color: toGamut(state.color, state.gamut) });
		const value = changed ?? store.get().value;
		changed = void 0;
		if (from === void 0 || from === value) return;
		commitValue("value", value, {
			...details,
			color: publicColor(store.get().color)
		});
		dispatchChange(formElement(), ["change"]);
	}
	function choose(color, details) {
		if (isLocked(store.get())) return false;
		begin();
		const done = setColor(color, details);
		commit(details);
		return done;
	}
	function area(x, y) {
		const key = `${x}/${y}`;
		let made = areas.get(key);
		if (made) return made;
		const axes = () => {
			const { space } = store.get();
			return {
				x: channelOf(space, x ?? defaultAxes[space].x),
				y: channelOf(space, y ?? defaultAxes[space].y)
			};
		};
		const axis = (spec) => ({
			min: 0,
			max: spec.max,
			step: spec.step,
			label: spec.label
		});
		made = createArea(context, {
			value: (state) => {
				const { x: x2, y: y2 } = axes();
				return {
					x: readChannel(state.color, x2),
					y: readChannel(state.color, y2)
				};
			},
			set: (value, details) => {
				const { x: x2, y: y2 } = axes();
				return setColor(withChannel(withChannel(store.get().color, x2, value.x), y2, value.y), details);
			},
			x: () => axis(axes().x),
			y: () => axis(axes().y),
			valueText: (value) => {
				const { x: x2, y: y2 } = axes();
				return `${x2.label} ${valueText(value.x, x2)}, ${y2.label} ${valueText(value.y, y2)}`;
			},
			onCommit: (_value, details) => commit(details),
			disabled: () => isLocked(store.get())
		});
		areas.set(key, made);
		return made;
	}
	function isSelected(value) {
		const color = value === void 0 ? null : colorIn(value, store.get().space);
		return !!color && isSameColor(publicColor(color), publicColor(store.get().color));
	}
	const roving = createRovingFocus(context, {
		slot: "swatch-item",
		key: "stop",
		remember: false,
		disabled: () => isLocked(store.get()),
		preferred: (item) => isSelected(item.props?.value),
		move(event, { from, items, rtl }) {
			if (event.shiftKey) return;
			const step = radioStep(event.key, rtl);
			if (step !== void 0) return items[moveIndex(items.indexOf(from), step, items.length, false)].key;
			if (event.key === "Home") return items[0]?.key;
			if (event.key === "End") return items[items.length - 1]?.key;
		}
	});
	const sliderValue = (channelName) => readChannel(store.get().color, channel(channelName));
	function setChannel(channelName, value, details) {
		const spec = channel(channelName);
		const snapped = snapToStep(value, {
			min: 0,
			max: spec.max,
			step: spec.step
		});
		if (snapped === sliderValue(channelName)) return false;
		return setColor(withChannel(store.get().color, spec, snapped), details);
	}
	const api = {
		getValue: () => store.get().value,
		setValue(value, { reason = "imperative", event } = {}) {
			const color = colorIn(value, store.get().space);
			if (!color) return false;
			return setColor(color, {
				reason,
				event
			}, false);
		},
		focus() {
			(element("area-thumb") ?? element("slider-thumb") ?? element("input"))?.focus();
		},
		internal: {
			area,
			channel,
			sliderValue,
			roving,
			output: (color) => output(color, store.get()),
			isSelected,
			setRTL: (el) => store.set({ rtl: isRTL(el) }),
			areaPointerdown(event, el, x, y) {
				begin();
				area(x, y).pointerdown(event, el);
			},
			areaKeydown(event, x, y) {
				begin();
				area(x, y).keydown(event);
			},
			sliderPointerdown(event, el, name, orientation) {
				if (!drags.accepts(event) || isLocked(store.get())) return;
				event.preventDefault();
				const vertical = orientation === "vertical";
				const rtl = isRTL(el);
				const rect = el.getBoundingClientRect();
				const at = (x, y) => {
					const length = vertical ? rect.height : rect.width;
					let fraction = length ? (vertical ? rect.bottom - y : x - rect.left) / length : 0;
					if (!vertical && rtl) fraction = 1 - fraction;
					return Math.min(1, Math.max(0, fraction)) * channel(name).max;
				};
				begin();
				let reason = "track-press";
				setChannel(name, at(event.clientX, event.clientY), {
					reason,
					event
				});
				el.querySelector("[role=\"slider\"]")?.focus({ preventScroll: true });
				const unsubscribe = store.subscribe(() => isLocked(store.get()) && drags.cancel());
				drags.start(el, event, {
					onMove: (sample) => {
						if (setChannel(name, at(sample.x, sample.y), {
							reason: "drag",
							event: sample.event
						})) reason = "drag";
					},
					onEnd: (end) => {
						unsubscribe();
						commit({
							reason,
							event: end
						});
					}
				});
			},
			sliderKeydown(event, name) {
				if (event.altKey || event.ctrlKey || event.metaKey || isLocked(store.get())) return;
				const spec = channel(name);
				const current = sliderValue(name);
				const rtl = event.target instanceof Element && isRTL(event.target);
				const steps = spec.step * (event.shiftKey ? 10 : 1);
				const keys = {
					ArrowUp: current + steps,
					ArrowDown: current - steps,
					ArrowRight: current + (rtl ? -steps : steps),
					ArrowLeft: current - (rtl ? -steps : steps),
					PageUp: current + spec.max / 10,
					PageDown: current - spec.max / 10,
					Home: 0,
					End: spec.max
				};
				if (!(event.key in keys)) return;
				event.preventDefault();
				begin();
				setChannel(name, keys[event.key], {
					reason: "step-key",
					event
				});
				commit({
					reason: "step-key",
					event
				});
			},
			setChannelValue(name, value, event) {
				if (isLocked(store.get()) || !Number.isFinite(value)) return;
				begin();
				setChannel(name, value, {
					reason: "input-commit",
					event
				});
				commit({
					reason: "input-commit",
					event
				});
			},
			setText(text) {
				store.set({ text });
			},
			commitText(event) {
				const { text, space } = store.get();
				if (text === null) return;
				const color = colorIn(text, space);
				if (color && !isLocked(store.get())) choose(color, {
					reason: "input-commit",
					event
				});
				store.set({ text: null });
			},
			revertText() {
				store.set({ text: null });
			},
			choose: (value, details) => {
				const color = colorIn(value, store.get().space);
				return !!color && choose(color, details);
			},
			setEyeDropper: (el) => store.set({ eyeDropper: !!el.ownerDocument.defaultView?.EyeDropper }),
			pickFromScreen(el, event) {
				const EyeDropper = el?.ownerDocument.defaultView?.EyeDropper;
				if (!EyeDropper || isLocked(store.get())) return;
				new EyeDropper().open().then(({ sRGBHex }) => api.internal.choose(sRGBHex, {
					reason: "eye-dropper-pick",
					event
				})).catch(() => {});
			},
			reset() {
				const { value, defaultValue } = context.options();
				if (keepsValueOnReset(value, defaultValue)) return;
				const color = colorIn(store.get().initial, store.get().space);
				if (color) setColor(color, { reason: "reset" }, false);
			},
			restore(saved) {
				api.setValue(saved, { reason: "restore" });
			},
			setFormDisabled(formDisabled) {
				store.set({ formDisabled });
			},
			submitted: () => store.get().name === void 0 ? null : store.get().value
		}
	};
	deriveFromOptions(context, ["color"], (synced, state) => {
		const next = {
			...state,
			...synced
		};
		const kept = next.space === state.space ? state.color : inSpace(state.color, next.space);
		if (next.value === state.value) return kept === state.color ? void 0 : { color: kept };
		if (next.value === output(kept, next)) return { color: kept };
		return { color: colorIn(next.value, next.space) ?? kept };
	});
	return api;
}
var colorPickerApi = colorPickerApiBody;
var valueText = (value, spec) => {
	const decimals = spec.step < 1 ? String(spec.step).length - 2 : 0;
	const rounded = Number(value.toFixed(decimals));
	return spec.unit === "°" ? `${rounded} degrees` : `${rounded}${spec.unit}`;
};
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/color-picker/color-picker-parts.js
var isOutOfGamut = (state) => !!state.gamut && !isInGamut(state.color, state.gamut);
function pickerState(state) {
	return {
		value: state.value,
		color: state.color,
		space: state.space,
		disabled: isDisabled(state),
		readOnly: state.readOnly,
		required: state.required,
		outOfGamut: isOutOfGamut(state)
	};
}
function dataAttrs(state) {
	return {
		"data-disabled": isDisabled(state) ? "" : void 0,
		"data-readonly": state.readOnly ? "" : void 0,
		"data-required": state.required ? "" : void 0,
		"data-out-of-gamut": isOutOfGamut(state) ? "" : void 0
	};
}
var colorVariable = (state) => cssOf(shown(state.color, state.gamut));
var sliderKeys = [
	"ArrowUp",
	"ArrowDown",
	"ArrowLeft",
	"ArrowRight",
	"shift+ArrowUp",
	"shift+ArrowDown",
	"shift+ArrowLeft",
	"shift+ArrowRight",
	"PageUp",
	"PageDown",
	"Home",
	"End"
];
var onStep = (value, step) => Number(value.toFixed(Math.max(0, -Math.floor(Math.log10(step)))));
var percentOf = (value, spec) => Math.round(value / spec.max * 1e4) / 100;
function withoutRole({ role, ...attrs }) {
	return attrs;
}
var channelNames = (state, props) => ({
	x: props.x ?? defaultAxes[state.space].x,
	y: props.y ?? defaultAxes[state.space].y
});
function paintArea(canvas, state, x, y) {
	const width = Math.max(2, Math.min(160, Math.round(canvas.clientWidth)));
	const height = Math.max(2, Math.round(width * canvas.clientHeight / Math.max(1, canvas.clientWidth)));
	const p3 = state.gamut === "p3";
	const context = canvas.getContext("2d", { colorSpace: p3 ? "display-p3" : "srgb" });
	if (!context) return;
	if (canvas.width !== width) canvas.width = width;
	if (canvas.height !== height) canvas.height = height;
	const image = context.createImageData(width, height, { colorSpace: p3 ? "display-p3" : "srgb" });
	const base = {
		...state.color,
		alpha: 1
	};
	const target = p3 ? "display-p3" : "srgb";
	const rowColor = (row) => withChannel(base, y, (1 - row / (height - 1)) * y.max);
	const colorAt = (atRow, column) => {
		const along = column / (width - 1);
		return convertColor(withChannel(atRow, x, (state.rtl ? 1 - along : along) * x.max), target).coords;
	};
	const fits = (coords) => {
		for (let index = 0; index < 3; index++) {
			const value = coords[index] ?? 0;
			if (value < -1e-6 || value > 1.000001) return false;
		}
		return true;
	};
	const inside = new Uint8Array(width * height);
	for (let row = 0; row < height; row++) {
		const atRow = rowColor(row);
		for (let column = 0; column < width; column++) {
			const coords = colorAt(atRow, column);
			const pixel = row * width + column;
			inside[pixel] = fits(coords) ? 1 : 0;
			for (let index = 0; index < 3; index++) image.data[pixel * 4 + index] = Math.round(Math.min(1, Math.max(0, coords[index] ?? 0)) * 255);
		}
	}
	const offsets = [
		-1 / 3,
		0,
		1 / 3
	];
	for (let row = 0; row < height; row++) for (let column = 0; column < width; column++) {
		const pixel = row * width + column;
		const own = inside[pixel];
		const edge = column > 0 && inside[pixel - 1] !== own || column < width - 1 && inside[pixel + 1] !== own || row > 0 && inside[pixel - width] !== own || row < height - 1 && inside[pixel + width] !== own;
		let share = own;
		if (edge) {
			let count = 0;
			for (const down of offsets) {
				const atRow = rowColor(row + down);
				for (const across of offsets) count += fits(colorAt(atRow, column + across)) ? 1 : 0;
			}
			share = count / (offsets.length * offsets.length);
		}
		image.data[pixel * 4 + 3] = Math.round(share * 255);
	}
	context.putImageData(image, 0, 0);
}
function colorPickerSlots(slot) {
	return {
		root: slot({
			role: "group",
			state: pickerState,
			attrs: (state) => ({
				...dataAttrs(state),
				style: css$1({ "--color-picker-color": colorVariable(state) })
			}),
			bind: (el, { api, store }) => {
				api.internal.setRTL(el);
				return bindInternals(el, {
					value: api.internal.submitted,
					state: () => store.get().value,
					restore: api.internal.restore,
					valueMissing: () => false,
					message: () => "",
					anchor: () => el,
					focus: () => api.focus(),
					reset: api.internal.reset,
					disabled: api.internal.setFormDisabled,
					subscribe: store.subscribe
				});
			}
		}),
		area: slot({
			props: {
				x: "string",
				y: "string"
			},
			state: pickerState,
			attrs: (state, { props }) => {
				const { x, y } = channelNames(state, props);
				return {
					...dataAttrs(state),
					style: css$1({
						position: "relative",
						"touch-action": "none",
						"--color-area-background": areaGradient(state.color, x, y, state.rtl)
					})
				};
			},
			on: { pointerdown: (event, { api, el, props }) => el && api.internal.areaPointerdown(event, el, props.x, props.y) }
		}),
		"area-thumb": slot({
			role: "slider",
			focus: "tab-stop",
			keys: sliderKeys,
			props: {
				x: {
					kind: "string",
					from: "area"
				},
				y: {
					kind: "string",
					from: "area"
				}
			},
			state: pickerState,
			attrs: (state, { api, props }) => {
				const area = api.internal.area(props.x, props.y);
				const thumb = withoutRole(area.thumbAttrs(state));
				const { x, y } = channelNames(state, props);
				return {
					...thumb,
					tabindex: isDisabled(state) ? "-1" : "0",
					"aria-disabled": isDisabled(state) ? "true" : void 0,
					"aria-readonly": state.readOnly ? "true" : void 0,
					"aria-label": `${api.internal.channel(x).label} and ${api.internal.channel(y).label.toLowerCase()}`,
					...dataAttrs(state),
					style: area.thumbStyle(state)
				};
			},
			on: { keydown: (event, { api, props }) => api.internal.areaKeydown(event, props.x, props.y) }
		}),
		"area-canvas": slot({
			props: {
				x: {
					kind: "string",
					from: "area"
				},
				y: {
					kind: "string",
					from: "area"
				}
			},
			attrs: () => ({
				"aria-hidden": "true",
				style: "position:absolute;inset:0;width:100%;height:100%;pointer-events:none"
			}),
			bind(el, { api, store, props }) {
				const canvas = el;
				let painted = "";
				let frame = 0;
				const view = canvas.ownerDocument.defaultView ?? window;
				const paint = () => {
					frame = 0;
					const state = store.get();
					const { x: xName, y: yName } = channelNames(state, props);
					const x = api.internal.channel(xName);
					const y = api.internal.channel(yName);
					const held = withChannel(withChannel({
						...state.color,
						alpha: 1
					}, x, 0), y, 0);
					const key = `${held.space} ${held.coords.join(" ")} ${state.gamut} ${state.rtl} ${canvas.clientWidth}x${canvas.clientHeight}`;
					if (key === painted) return;
					painted = key;
					paintArea(canvas, state, x, y);
				};
				const schedule = () => {
					if (!frame) frame = view.requestAnimationFrame(paint);
				};
				paint();
				const unsubscribe = store.subscribe(schedule);
				const observer = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(schedule);
				observer?.observe(canvas);
				return () => {
					unsubscribe();
					observer?.disconnect();
					if (frame) view.cancelAnimationFrame(frame);
				};
			}
		}),
		slider: slot({
			props: {
				id: "id",
				channel: "string",
				orientation: "string"
			},
			state: (state, { api, props }) => sliderState(state, api, props),
			attrs: (state, { api, props }) => {
				const spec = api.internal.channel(props.channel);
				const vertical = props.orientation === "vertical";
				const direction = vertical ? "to top" : state.rtl ? "to left" : "to right";
				return {
					...dataAttrs(state),
					"data-orientation": vertical ? "vertical" : "horizontal",
					"data-channel": spec.name,
					style: css$1({
						position: "relative",
						"touch-action": "none",
						"--color-slider-background": channelGradient(state.color, spec, direction)
					})
				};
			},
			on: { pointerdown: (event, { api, el, props }) => el && api.internal.sliderPointerdown(event, el, props.channel, props.orientation) }
		}),
		"slider-thumb": slot({
			role: "slider",
			focus: "tab-stop",
			keys: sliderKeys,
			props: {
				id: {
					kind: "string",
					from: "slider"
				},
				channel: {
					kind: "string",
					from: "slider"
				},
				orientation: {
					kind: "string",
					from: "slider"
				}
			},
			state: (state, { api, props }) => sliderState(state, api, props),
			attrs: (state, { api, props }) => {
				const spec = api.internal.channel(props.channel);
				const value = readChannel(state.color, spec);
				const percent = percentOf(value, spec);
				const vertical = props.orientation === "vertical";
				return {
					tabindex: isDisabled(state) ? "-1" : "0",
					"aria-label": spec.label,
					"aria-valuemin": "0",
					"aria-valuemax": String(spec.max),
					"aria-valuenow": String(value),
					"aria-valuetext": valueText(value, spec),
					"aria-orientation": vertical ? "vertical" : "horizontal",
					"aria-disabled": isDisabled(state) ? "true" : void 0,
					"aria-readonly": state.readOnly ? "true" : void 0,
					...dataAttrs(state),
					"data-orientation": vertical ? "vertical" : "horizontal",
					"data-channel": spec.name,
					style: css$1({
						position: "absolute",
						...vertical ? { bottom: `${percent}%` } : { "inset-inline-start": `${percent}%` },
						"--color-slider-thumb-position": `${percent}%`
					})
				};
			},
			on: { keydown: (event, { api, props }) => api.internal.sliderKeydown(event, props.channel) }
		}),
		input: slot({
			state: pickerState,
			attrs: (state) => ({
				type: "text",
				value: state.text ?? state.value,
				autocomplete: "off",
				autocorrect: "off",
				autocapitalize: "off",
				spellcheck: "false",
				disabled: isDisabled(state) ? "" : void 0,
				readonly: state.readOnly ? "" : void 0,
				...dataAttrs(state)
			}),
			on: {
				input: (_event, { api, el }) => el && api.internal.setText(el.value),
				keydown: (event, { api, store }) => {
					if (event.key === "Enter") api.internal.commitText(event);
					else if (event.key === "Escape" && store.get().text !== null) {
						event.preventDefault();
						api.internal.revertText();
					}
				},
				focusout: (event, { api }) => api.internal.commitText(event)
			},
			bind(el, { api, store }) {
				const input = el;
				const write = () => {
					const { text, value } = store.get();
					const next = text ?? value;
					if (input.value !== next) input.value = next;
				};
				takeTypedText(input, () => [store.get().text ?? store.get().value], () => {
					api.internal.setText(input.value);
					if (!input.matches(":focus")) api.internal.commitText();
				});
				write();
				return store.subscribe(write);
			}
		}),
		"channel-input": slot({
			props: {
				id: "id",
				channel: "string"
			},
			state: pickerState,
			attrs: (state, { api, props }) => {
				const spec = api.internal.channel(props.channel);
				return {
					type: "number",
					inputmode: "decimal",
					min: "0",
					max: String(spec.max),
					step: String(spec.step),
					value: String(onStep(readChannel(state.color, spec), spec.step)),
					"aria-label": spec.label,
					disabled: isDisabled(state) ? "" : void 0,
					readonly: state.readOnly ? "" : void 0,
					...dataAttrs(state),
					"data-channel": spec.name
				};
			},
			on: { change: (event, { api, el, props }) => {
				const input = el;
				api.internal.setChannelValue(props.channel, input.valueAsNumber, event);
				input.value = String(onStep(api.internal.sliderValue(props.channel), Number(input.step)));
			} },
			bind(el, { api, store, props }) {
				const input = el;
				const write = () => {
					const next = String(onStep(api.internal.sliderValue(props.channel), Number(input.step)));
					if (input.ownerDocument.activeElement !== input && input.value !== next) input.value = next;
				};
				write();
				input.addEventListener("blur", write);
				const unsubscribe = store.subscribe(write);
				return () => {
					unsubscribe();
					input.removeEventListener("blur", write);
				};
			}
		}),
		swatch: slot({
			role: "img",
			state: pickerState,
			attrs: (state) => ({
				"aria-label": describeColor(shown(state.color, state.gamut)),
				...dataAttrs(state),
				style: css$1({ "--color-picker-color": colorVariable(state) })
			})
		}),
		"eye-dropper": slot({
			state: pickerState,
			attrs: (state) => ({
				type: "button",
				disabled: isLocked(state) || state.eyeDropper === false ? "" : void 0,
				"data-unsupported": state.eyeDropper === false ? "" : void 0,
				...dataAttrs(state)
			}),
			press: ({ api, el }, event) => api.internal.pickFromScreen(el, event),
			bind: (el, { api }) => api.internal.setEyeDropper(el)
		}),
		swatches: slot({
			role: "listbox",
			keys: { none: "Focus stays on a swatch, whose keydown handles them." },
			state: pickerState,
			attrs: (state) => ({
				"aria-orientation": "horizontal",
				"aria-disabled": isDisabled(state) ? "true" : void 0,
				"aria-readonly": state.readOnly ? "true" : void 0,
				...dataAttrs(state)
			})
		}),
		"swatch-item": slot({
			role: "option",
			focus: "roving",
			keys: [
				"ArrowUp",
				"ArrowDown",
				"ArrowLeft",
				"ArrowRight",
				"Home",
				"End",
				"Enter",
				" "
			],
			props: { value: "string" },
			state: (state, { api, props }) => ({
				selected: api.internal.isSelected(props.value),
				disabled: isLocked(state)
			}),
			attrs: (state, { api, key, props }) => {
				const selected = api.internal.isSelected(props.value);
				const color = parseColor(props.value);
				return {
					type: "button",
					"aria-selected": String(selected),
					"aria-label": color ? describeColor(color) : props.value,
					"aria-disabled": isLocked(state) ? "true" : void 0,
					tabindex: isDisabled(state) ? "-1" : api.internal.roving.tabIndex(state, {
						key,
						props
					}),
					"data-selected": selected ? "" : void 0,
					"data-disabled": isDisabled(state) ? "" : void 0,
					"data-readonly": state.readOnly ? "" : void 0,
					style: css$1({ "--color-picker-color": color ? props.value : void 0 })
				};
			},
			press: ({ api, props }, event) => api.internal.choose(props.value, {
				reason: "item-press",
				event
			}),
			on: { keydown: (event, { api, el }) => el && api.internal.roving.keydown(event, el) },
			bind: (el, part) => part.api.internal.roving.bind(el, part)
		}),
		"hidden-input": slot({
			attrs: (state) => ({
				type: "hidden",
				name: state.name,
				value: state.value,
				form: state.form,
				disabled: state.disabled ? "" : void 0
			}),
			bind: (el, { api, store }) => bindValueInput(el, {
				value: () => store.get().value,
				subscribe: store.subscribe,
				focus: () => api.focus(),
				reset: api.internal.reset,
				disabled: api.internal.setFormDisabled
			})
		})
	};
}
function sliderState(state, api, props) {
	const spec = api.internal.channel(props.channel);
	return {
		...pickerState(state),
		channel: spec.name,
		channelValue: readChannel(state.color, spec),
		orientation: props.orientation === "vertical" ? "vertical" : "horizontal"
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/color-picker/color-picker.js
function createColorPickerController() {
	return createController();
}
var colorPicker = /* @__PURE__ */ definePrimitive({
	name: "color-picker",
	options: {
		value: "string",
		defaultValue: "string",
		onValueChange: "callback",
		onValueCommit: "callback",
		space: "string",
		format: "string",
		gamut: (attribute) => attribute === "false" ? false : attribute ?? void 0,
		disabled: "boolean",
		readOnly: "boolean",
		required: "boolean",
		name: "string",
		form: "string",
		controller: "value"
	},
	state: initialState,
	sync: syncState,
	commits: ["value"],
	api: colorPickerApi,
	slots: colorPickerSlots,
	agent: { actions: ["setValue"] }
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/color-picker.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var parts = createParts(colorPicker, {
	area: "div",
	"area-thumb": "div",
	"area-canvas": "canvas",
	slider: "div",
	"slider-thumb": "div",
	swatch: "div",
	"eye-dropper": "button",
	swatches: "div",
	"swatch-item": "button"
});
function ColorPicker({ value, defaultValue, onValueChange, onValueCommit, space, format, gamut, disabled, readOnly, required, name, form, controller, debug, render, children, ...props }) {
	const field = useFieldControl();
	const picker = usePrimitive(colorPicker, {
		value,
		defaultValue,
		onValueChange,
		onValueCommit,
		space,
		format,
		gamut,
		disabled: disabled || field?.disabled,
		readOnly,
		required,
		name: name ?? field?.name,
		form,
		controller,
		debug
	});
	const root = {
		...props,
		children: (state) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [typeof children === "function" ? children(state) : children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HiddenInput, {})] }),
		render: controlRender(field, "div", render)
	};
	return usePart(picker, "root", {}, root);
}
function HiddenInput() {
	return usePart(colorPicker, "hidden-input", {}, {}, "input");
}
var ColorPickerArea = parts.Area;
var ColorPickerAreaThumb = parts.AreaThumb;
parts.AreaCanvas;
var ColorPickerSlider = parts.Slider;
var ColorPickerSliderThumb = parts.SliderThumb;
parts.Swatch;
var ColorPickerEyeDropper = parts.EyeDropper;
var ColorPickerSwatches = parts.Swatches;
var ColorPickerSwatchItem = parts.SwatchItem;
//#endregion
//#region src/components/liquid-glass/glass-color-picker.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-color-picker.tsx";
var BLUE = "#0088ff";
var hexOf = (text, alpha) => {
	const color = parseColor(text ?? "") ?? parseColor(BLUE);
	return formatColor(alpha ? color : {
		...color,
		alpha: 1
	}, "hex");
};
/** The three numbers of a colour. (A grey has no hue: 0.) */
var channels = (color, space) => convertColor(color, space).coords.map((n) => n ?? 0);
var FORMATS = [
	"hex",
	"rgb",
	"hsl"
];
/** The colour as the field has it: `#1E6EF4`, `30 110 244`, `217 91% 54% / 80%`. */
function write(color, format) {
	if (format === "hex") return formatColor(color, "hex").toUpperCase();
	const [a, b, c] = channels(color, format === "rgb" ? "srgb" : "hsl");
	const text = format === "rgb" ? [
		a,
		b,
		c
	].map((n) => Math.round(n * 255)).join(" ") : `${Math.round(a)} ${Math.round(b)}% ${Math.round(c)}%`;
	return color.alpha < 1 ? `${text} / ${Math.round(color.alpha * 100)}%` : text;
}
/** What somebody wrote: any CSS colour, digits without their `#`, or the bare numbers of an rgb or an hsl. */
var read = (text, format) => parseColor(text) ?? parseColor(`#${text.trim()}`) ?? parseColor(`${format === "hsl" ? "hsl" : "rgb"}(${text})`);
var SQUARES = "repeating-conic-gradient(#8e8e93 0 25%, #fff 0 50%) 50% / 8px 8px";
var flat = (color) => `linear-gradient(${color}, ${color}), ${SQUARES}`;
/** A disc of a colour. The hairline keeps a white one in sight. */
function Disc({ color, className }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		className: `block shrink-0 rounded-full forced-color-adjust-none [print-color-adjust:exact] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.2)] dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.25)] ${className}`,
		style: { background: color.length > 7 ? flat(color) : color }
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 159,
		columnNumber: 10
	}, this);
}
/**
* A drop is round, `rest` px across and `held` px while it is held, and shows what is under it `1 + zoom`
* times as large. `end` is how far the colours' two ends stand in from the well's, so that the drop's middle
* is always on the colour it says and the drop at rest never leaves the well; `room` is the canvas around the
* well, for a held drop and its shadow.
*/
var DROP = {
	rest: 26,
	held: 44,
	zoom: 1.2,
	end: 13,
	room: 30
};
/** The slider's lens is 120 units tall, and this drop is that lens. Nothing shades it: it shows a colour somebody is choosing. */
var UNITS = 120;
var OPTICS = {
	...sliderOptics,
	topReflection: 0,
	innerShading: .04,
	blurCenter: 0
};
/** How fast it follows the pointer: RangeSlider's. */
var FOLLOW = 30;
var CORNER = 20;
var HUES = [
	0,
	60,
	120,
	180,
	240,
	300,
	360
];
/** The same colours in CSS: there before the glass draws, and what is left without WebGL2. */
var css = {
	area: (tint) => `linear-gradient(to top, #000 ${DROP.end}px, #0000 calc(100% - ${DROP.end}px)), linear-gradient(to var(--on), #fff ${DROP.end}px, ${tint} calc(100% - ${DROP.end}px))`,
	hue: () => `linear-gradient(to var(--on), ${HUES.map((h, i) => `hsl(${h} 100% 50%) calc(${DROP.end}px + (100% - ${2 * DROP.end}px) * ${i / 6})`).join()})`,
	alpha: (tint) => `linear-gradient(to var(--on), ${tint}00 ${DROP.end}px, ${tint} calc(100% - ${DROP.end}px)), ${SQUARES}`
};
function paint(ctx, kind, tint, w, h, rtl, line) {
	const across = rtl ? ctx.createLinearGradient(w - DROP.end, 0, DROP.end, 0) : ctx.createLinearGradient(DROP.end, 0, w - DROP.end, 0);
	const fill = (style) => {
		ctx.fillStyle = style;
		ctx.fillRect(0, 0, w, h);
	};
	ctx.save();
	roundRect(ctx, 0, 0, w, h, kind === "area" ? CORNER : h / 2);
	ctx.clip();
	if (kind === "hue") {
		HUES.forEach((hue, i) => across.addColorStop(i / 6, `hsl(${hue} 100% 50%)`));
		fill(across);
	} else if (kind === "alpha") {
		fill("#fff");
		ctx.fillStyle = "#8e8e93";
		for (let y = h / 2 - 8; y < h; y += 4) for (let x = w / 2 % 8 - 8 + (Math.round((y - h / 2) / 4) & 1 ? 0 : 4); x < w; x += 8) ctx.fillRect(x, y, 4, 4);
		across.addColorStop(0, `${tint}00`);
		across.addColorStop(1, tint);
		fill(across);
	} else {
		across.addColorStop(0, "#fff");
		across.addColorStop(1, tint);
		fill(across);
		const down = ctx.createLinearGradient(0, DROP.end, 0, h - DROP.end);
		down.addColorStop(0, "#0000");
		down.addColorStop(1, "#000");
		fill(down);
	}
	ctx.restore();
	roundRect(ctx, .5, .5, w - 1, h - 1, kind === "area" ? 19.5 : h / 2);
	ctx.strokeStyle = line;
	ctx.stroke();
}
var HIT = "h-full cursor-grab select-none before:absolute active:cursor-grabbing [-webkit-tap-highlight-color:transparent] data-[disabled]:cursor-not-allowed data-[readonly]:cursor-default";
/** Colours in a well, and the drop that is on one of them. */
var Well = (0, import_react.memo)(function Well({ kind, x, y = .5, tint = "", locked, label, text }) {
	const [box, { width: w, height: h }] = useElementSize();
	const sim = (0, import_react.useRef)({
		x: {
			x,
			v: 0
		},
		y: {
			x: y,
			v: 0
		},
		press: {
			x: 0,
			v: 0
		},
		held: false
	});
	const rtl = (0, import_react.useRef)(false);
	(0, import_react.useLayoutEffect)(() => {
		if (box.current) rtl.current = getComputedStyle(box.current).direction === "rtl";
	});
	const unit = DROP.held / UNITS;
	const { canvasRef, failed } = useGlassCanvas({
		width: w + 2 * DROP.room,
		height: h + 2 * DROP.room,
		unit,
		cursorLight: true,
		step(dt, reduced) {
			const s = sim.current;
			const press = s.held ? 1 : 0;
			if (reduced) {
				s.x = {
					x,
					v: 0
				};
				s.y = {
					x: y,
					v: 0
				};
				s.press = {
					x: press,
					v: 0
				};
				return false;
			}
			const across = stepSpring(s.x, x, FOLLOW, 1, dt);
			const up = stepSpring(s.y, y, FOLLOW, 1, dt);
			const swelling = stepSpring(s.press, press, PRESS.omega, PRESS.zeta, dt);
			return across || up || swelling;
		},
		draw(bg, fg, _tokens, theme) {
			const s = sim.current;
			bg.translate(DROP.room, DROP.room);
			paint(bg, kind, tint, w, h, rtl.current, theme === "dark" ? "rgb(255 255 255 / 0.12)" : "rgb(0 0 0 / 0.1)");
			const long = {
				x: w - 2 * DROP.end,
				y: h - 2 * DROP.end
			};
			const cx = DROP.room + DROP.end + (rtl.current ? 1 - s.x.x : s.x.x) * long.x;
			const cy = kind === "area" ? DROP.room + DROP.end + (1 - s.y.x) * long.y : DROP.room + h / 2;
			const lens = pressedLens(s.press.x, {
				w: DROP.rest / DROP.held * UNITS,
				h: DROP.rest / DROP.held * UNITS
			}, {
				w: UNITS,
				h: UNITS
			}, 0, OPTICS);
			const pull = (v) => Math.min(.06, Math.abs(v) * 1e-4);
			const fast = {
				x: pull(s.x.v * long.x),
				y: kind === "area" ? pull(s.y.v * long.y) : 0
			};
			const stretchX = 1 + fast.x - fast.y * .45;
			const stretchY = 1 + fast.y - fast.x * .45;
			const edge = (width, inside, color) => {
				fg.beginPath();
				fg.ellipse(cx, cy, Math.max(0, lens.hx * unit * stretchX - inside), Math.max(0, lens.hy * unit * stretchY - inside), 0, 0, 2 * Math.PI);
				fg.lineWidth = width;
				fg.strokeStyle = color;
				fg.stroke();
			};
			edge(1, -.5, "rgb(0 0 0 / 0.35)");
			edge(2.5, 1.25, "#fff");
			return {
				...lens,
				mag: DROP.zoom,
				radius: lens.hx,
				x: cx / unit,
				y: cy / unit,
				stretchX,
				stretchY,
				shiftX: 0
			};
		}
	});
	const hold = (event) => {
		if (event.button !== 0 || locked || sim.current.held) return;
		sim.current.held = true;
		box.current?.setAttribute("data-by-hand", "");
		const { pointerId } = event;
		const release = (up) => {
			if (up.pointerId !== pointerId) return;
			sim.current.held = false;
			window.removeEventListener("pointerup", release, true);
			window.removeEventListener("pointercancel", release, true);
		};
		window.addEventListener("pointerup", release, true);
		window.addEventListener("pointercancel", release, true);
	};
	const drop = `size-[26px] -translate-1/2 rounded-full rtl:translate-x-1/2 ${FOCUS} in-data-by-hand:outline-none! ${failed ? "border-[2.5px] border-white shadow-[0_0_0_1px_rgb(0_0_0/0.35),0_1px_4px_rgb(0_0_0/0.3)]" : ""}`;
	const thumb = {
		"aria-label": label,
		onKeyDown: () => box.current?.removeAttribute("data-by-hand"),
		render: (props) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			...props,
			"aria-valuetext": text
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 314,
			columnNumber: 56
		}, this)
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: box,
		"data-glass-pick": "",
		"data-disabled": "",
		className: `relative [--on:right] active:z-1 rtl:[--on:left] ${kind === "area" ? "h-40" : "h-3"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: `absolute inset-0 forced-color-adjust-none [print-color-adjust:exact] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.1)] dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)] ${kind === "area" ? "rounded-[20px]" : "rounded-full"}`,
				style: { background: css[kind](tint) }
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 319,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ControlCanvas, {
				ref: canvasRef,
				"aria-hidden": true,
				className: "pointer-events-none absolute max-w-none",
				style: {
					left: -DROP.room,
					top: -DROP.room,
					width: w + 2 * DROP.room,
					height: h + 2 * DROP.room,
					visibility: failed ? "hidden" : void 0
				}
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 320,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: `absolute ${kind === "area" ? "inset-[13px]" : "inset-x-[13px] inset-y-0"}`,
				children: kind === "area" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorPickerArea, {
					"data-drawer-no-drag": "",
					"data-carousel-no-drag": "",
					onPointerDown: hold,
					className: `before:-inset-[13px] ${HIT}`,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorPickerAreaThumb, {
						...thumb,
						className: drop
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 325,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 324,
					columnNumber: 11
				}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorPickerSlider, {
					channel: kind,
					"data-drawer-no-drag": "",
					"data-carousel-no-drag": "",
					onPointerDown: hold,
					className: `before:-inset-x-[13px] before:-inset-y-2 ${HIT}`,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorPickerSliderThumb, {
						...thumb,
						className: `top-1/2 ${drop}`
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 329,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 328,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 322,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 318,
		columnNumber: 5
	}, this);
});
/** The colour, written: any CSS colour can be typed or pasted over it, and is taken by Enter or when the field is left. */
function ValueField({ color, format: first, locked, disabled, onTake, valueLabel, formatLabel }) {
	const [format, setFormat] = (0, import_react.useState)(first);
	const [typed, setTyped] = (0, import_react.useState)(null);
	const field = (0, import_react.useRef)(null);
	const take = () => {
		if (typed === null) return;
		const next = read(typed, format);
		setTyped(null);
		if (next) {
			onTake(next);
			const input = field.current?.closest("[data-slot=color-picker]")?.querySelector("input[type=hidden]");
			tellForm(input, "input", "change");
		} else if (!matchMedia("(prefers-reduced-motion: reduce)").matches) field.current?.animate(INPUT_SHAKE.x.map((x) => ({
			transform: `translateX(${x}px)`,
			easing: INPUT_SHAKE.ease
		})), { duration: INPUT_SHAKE.ms });
	};
	const keys = (event) => {
		if (typed === null || isComposing(event) || event.key !== "Enter" && event.key !== "Escape") return;
		event.preventDefault();
		event.stopPropagation();
		if (event.key === "Enter") take();
		else setTyped(null);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: field,
		className: `${FIELD_BOX} ps-2 pe-1`,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Disc, {
				color: formatColor(color, "hex"),
				className: "size-6"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 367,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
				"aria-label": valueLabel,
				value: typed ?? write(color, format),
				onChange: (event) => setTyped(event.target.value),
				onFocus: (event) => event.target.select(),
				onBlur: take,
				onKeyDown: keys,
				readOnly: locked,
				disabled,
				autoComplete: "off",
				autoCorrect: "off",
				autoCapitalize: "off",
				spellCheck: false,
				dir: "ltr",
				className: `h-full tracking-tight tabular-nums disabled:cursor-not-allowed rtl:text-end ${FIELD_TEXT}`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 368,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
				"aria-label": `${formatLabel}, ${format.toUpperCase()}`,
				disabled,
				onClick: () => {
					take();
					setFormat(FORMATS[(FORMATS.indexOf(format) + 1) % FORMATS.length]);
				},
				className: "w-[68px] gap-1! px-0! disabled:opacity-100!",
				children: [format.toUpperCase(), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
					name: "chevrons-up-down",
					className: "size-4! opacity-60"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 395,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 384,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 366,
		columnNumber: 5
	}, this);
}
var never = () => () => {};
/** Whether the browser can take a colour from the screen (Chrome and Edge on a computer). */
var usePipette = () => (0, import_react.useSyncExternalStore)(never, () => "EyeDropper" in window, () => false);
/** The turn each part of the pane arrives in: the ones next to the button first, whichever side of it the pane is on. */
var TURN = [
	"[--glass-i:0] in-data-[side=top]:[--glass-i:3]",
	"[--glass-i:1] in-data-[side=top]:[--glass-i:2]",
	"[--glass-i:2] in-data-[side=top]:[--glass-i:1]",
	"[--glass-i:3] in-data-[side=top]:[--glass-i:0]"
];
function Mixer({ state, onTake, alpha, format, swatches, areaLabel, hueLabel, alphaLabel, valueLabel, formatLabel, pickLabel, swatchesLabel, className = "" }) {
	const pipette = usePipette();
	const locked = state.disabled || state.readOnly;
	const color = formatColor(state.color, "hex") === state.value ? state.color : parseColor(state.value) ?? state.color;
	const [hue, saturation, brightness] = channels(color, "hsv");
	const percent = (n) => `${Math.round(n)}%`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"data-glass-list": "",
		className: `flex flex-col gap-3 ${state.disabled ? "opacity-40" : ""} ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"data-glass-part": "",
				className: TURN[0],
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Well, {
					kind: "area",
					x: saturation / 100,
					y: brightness / 100,
					tint: formatColor({
						space: "hsv",
						coords: [
							hue,
							100,
							100
						],
						alpha: 1
					}, "hex"),
					locked,
					label: areaLabel,
					text: `${percent(saturation)}, ${percent(brightness)}`
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 422,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 421,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"data-glass-part": "",
				className: `flex min-h-10 items-center gap-3 ${TURN[1]}`,
				children: [pipette && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorPickerEyeDropper, {
					"data-glass-pick": "",
					"aria-label": pickLabel,
					className: `${softButton("lg", "quiet", true)} disabled:opacity-100! [&_svg]:size-[18px]!`,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
						"aria-hidden": true,
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "m11.5 6.5 6 6M14 9l1.8 1.8M15 7.5l2.3-2.3a2.1 2.1 0 0 1 3 3L18 10.500M12.700 7.900 5 15.600V19h3.400l7.700-7.700M5 19l-1.500 1.500" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 428,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 427,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 426,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex flex-1 flex-col gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Well, {
						kind: "hue",
						x: hue / 360,
						locked,
						label: hueLabel,
						text: `${Math.round(hue)}°`
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 433,
						columnNumber: 11
					}, this), alpha && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Well, {
						kind: "alpha",
						x: color.alpha,
						tint: formatColor({
							...color,
							alpha: 1
						}, "hex"),
						locked,
						label: alphaLabel,
						text: percent(color.alpha * 100)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 434,
						columnNumber: 21
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 432,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 424,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"data-glass-part": "",
				className: TURN[2],
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ValueField, {
					color,
					format,
					locked,
					disabled: state.disabled,
					onTake,
					valueLabel,
					formatLabel
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 438,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 437,
				columnNumber: 7
			}, this),
			!!swatches?.length && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorPickerSwatches, {
				"aria-label": swatchesLabel,
				className: `grid grid-cols-[repeat(auto-fill,24px)] justify-between gap-x-1.5 gap-y-2 ${TURN[3]}`,
				children: swatches.map((swatch, i) => {
					const { value: given, label } = typeof swatch === "string" ? {
						value: swatch,
						label: void 0
					} : swatch;
					const own = parseColor(given);
					const value = own && !alpha ? hexOf(given, false) : given;
					return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorPickerSwatchItem, {
						value,
						...label ? { "aria-label": label } : {},
						className: `group/swatch relative size-6 forced-color-adjust-none cursor-pointer rounded-full after:absolute after:-inset-1 data-[disabled]:cursor-not-allowed data-[readonly]:cursor-default transition-[background-color,scale] duration-150 active:scale-[0.97] motion-reduce:active:scale-100 outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]`,
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Disc, {
							color: own ? hexOf(given, alpha) : "#ffffff",
							className: "size-6"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 449,
							columnNumber: 17
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: `absolute inset-0 grid scale-50 place-items-center opacity-0 transition-[opacity,scale] duration-150 group-data-[selected]/swatch:scale-100 group-data-[selected]/swatch:opacity-100 motion-reduce:scale-100 ${own && own.alpha > .5 && contrastRatio(own, parseColor("#fff")) > 2.4 ? "text-white" : "text-black"}`,
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
								name: "check",
								strokeWidth: 3,
								className: "size-3.5"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 452,
								columnNumber: 19
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 451,
							columnNumber: 17
						}, this)]
					}, i, true, {
						fileName: _jsxFileName,
						lineNumber: 448,
						columnNumber: 15
					}, this);
				})
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 441,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 420,
		columnNumber: 5
	}, this);
}
/** What the button and the pane have in common: the value, and what UI SDK's root is given. */
function useMixer({ value: given, defaultValue, onValueChange, onValueCommit, alpha = true, swatches, format = "hex", disabled, readOnly, name, form, areaLabel = "Saturation and brightness", hueLabel = "Hue", alphaLabel = "Opacity", valueLabel = "Color", formatLabel = "Format", pickLabel = "Pick from the screen", swatchesLabel = "Swatches", ...rest }) {
	const [controller] = (0, import_react.useState)(createColorPickerController);
	const [own, setOwn] = useValue(given, hexOf(defaultValue, alpha), onValueChange);
	const value = hexOf(own, alpha);
	const commit = (next) => onValueCommit?.(hexOf(next, alpha));
	const take = (color) => {
		const next = hexOf(formatColor(color, "hex"), alpha);
		if (next !== value && controller.setValue(next, { reason: "input-commit" })) commit(next);
	};
	return {
		rest,
		value,
		root: {
			controller,
			...given === void 0 ? { defaultValue: hexOf(defaultValue, alpha) } : { value },
			onValueChange: (next) => setOwn(hexOf(next, alpha)),
			onValueCommit: commit,
			disabled,
			readOnly,
			name,
			form
		},
		mixer: {
			onTake: take,
			alpha,
			swatches,
			format,
			areaLabel,
			hueLabel,
			alphaLabel,
			valueLabel,
			formatLabel,
			pickLabel,
			swatchesLabel
		}
	};
}
/** The pane alone, always open, in the page. */
function GlassColorPanel({ className = "", ...props }) {
	const { rest, root, mixer } = useMixer(props);
	const width = ownWidth(className) ? "" : onlyMost(className) ? "w-[min(17rem,100%)]" : "w-68";
	const corners = /(^|\s)!?rounded-/.test(className) ? "" : "rounded-[32px]";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorPicker, {
		...rest,
		...root,
		render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, { ...SURFACE_CARD }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 499,
			columnNumber: 46
		}, this),
		className: `${noWider(className)} min-w-0 p-[11px] ${width} ${corners} ${className}`,
		children: (state) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Mixer, {
			state,
			...mixer
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 500,
			columnNumber: 37
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 499,
		columnNumber: 5
	}, this);
}
/** The disc beside its value, and `alone`, where it is nearly the whole button. */
var SIZES = {
	sm: {
		box: "h-8",
		pad: "ps-2 pe-3 gap-2",
		disc: "size-4",
		alone: "size-5",
		text: "text-[13px]"
	},
	md: {
		box: "h-10",
		pad: "ps-2.5 pe-4 gap-2.5",
		disc: "size-5",
		alone: "size-6.5",
		text: "text-sm"
	},
	lg: {
		box: "h-12",
		pad: "ps-3 pe-4.5 gap-3",
		disc: "size-6",
		alone: "size-8",
		text: "text-[16px]"
	}
};
/** The button that shows the colour, and the pane that opens out of it. */
function GlassColorPicker({ size = "md", showValue = true, chooseLabel = "Choose a color", open, defaultOpen, onOpenChange, surface, tempo, className = "", "aria-label": label, ...props }) {
	const { rest, root, mixer, value } = useMixer(props);
	const popup = useGlassPopup({
		surface,
		tempo
	});
	const pane = useGoesAlong({
		open,
		defaultOpen,
		onOpenChange
	}, createPopoverController);
	const s = SIZES[size];
	const corners = /(^|\s)!?rounded-/.test(className) ? "" : "rounded-full";
	const name = label ?? chooseLabel;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorPicker, {
		...rest,
		...root,
		"aria-label": label,
		className: `${onlyMost(className) ? FITS_PLACE : `inline-flex ${noWider(className)} ${givesWay(className)}`} shrink-0 ${corners} ${className}`,
		children: (state) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Popover, {
			...pane,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverTrigger, {
				"data-glass-host": "",
				tabIndex: 0,
				"aria-label": `${name}, ${value.toUpperCase()}`,
				disabled: state.disabled,
				className: `inline-flex min-w-0 flex-1 cursor-pointer items-center rounded-[inherit] font-medium whitespace-nowrap select-none ${FOCUS} disabled:cursor-not-allowed disabled:opacity-40 ${BUTTON_FALLBACK} ${s.box} ${s.text} ${showValue ? s.pad : "aspect-square justify-center"} ${SURFACE_INK}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupAnchor, { popup }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 532,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Disc, {
						color: value,
						className: showValue ? s.disc : s.alone
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 533,
						columnNumber: 13
					}, this),
					showValue && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "tabular-nums",
						children: value.toUpperCase()
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 536,
						columnNumber: 17
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
						name: "chevron-down",
						className: "ms-auto opacity-60"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 537,
						columnNumber: 17
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 535,
						columnNumber: 15
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 524,
				columnNumber: 11
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverContent, {
				"data-glass-popup": "",
				"data-glass-skip": "",
				"aria-label": name,
				align: showValue ? "start" : "center",
				sideOffset: 12,
				className: `group/glass flex w-68 max-w-[calc(100vw-1rem)] flex-col rounded-[32px] ${OPENED_ROOM} ${SURFACE_INK}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupSurface, { popup }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 542,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Mixer, {
						state,
						...mixer,
						className: `min-h-0 overflow-x-hidden overflow-y-auto overscroll-contain rounded-[inherit] p-3 *:shrink-0 ${NO_BARS}`
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 544,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 545,
						columnNumber: 13
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 541,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 523,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 521,
		columnNumber: 5
	}, this);
}
//#endregion
export { contrastRatio as i, GlassColorPicker as n, parseColor as r, GlassColorPanel as t };
