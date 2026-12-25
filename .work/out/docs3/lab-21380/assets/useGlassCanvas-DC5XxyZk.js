const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./runtime-C9X-7o3s.js","./engine-BkCMjP0V.js","./tokens-D9DN4iTY.js"])))=>i.map(i=>d[i]);
import { a as __toESM, n as require_react } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as __vitePreload } from "./index-D1FPASuO.js";
//#region src/components/liquid-glass/controls/glass/physics.ts
/** Damped spring toward `target` (omega = speed, zeta = damping ratio; 1 = critical). */
function stepSpring(s, target, omega, zeta, dt) {
	const d = s.x - target;
	if (zeta > .9995) {
		const b = s.v + omega * d;
		const e = Math.exp(-omega * dt);
		s.x = target + (d + b * dt) * e;
		s.v = (s.v - omega * b * dt) * e;
	} else {
		const wd = omega * Math.sqrt(1 - zeta * zeta);
		const b = (s.v + zeta * omega * d) / wd;
		const e = Math.exp(-zeta * omega * dt);
		const cos = Math.cos(wd * dt);
		const sin = Math.sin(wd * dt);
		const x = (d * cos + b * sin) * e;
		s.x = target + x;
		s.v = e * wd * (b * cos - d * sin) - zeta * omega * x;
	}
	const settled = Math.abs(s.x - target) < 5e-4 * Math.max(1, Math.abs(target)) && Math.abs(s.v) < .005;
	if (settled) {
		s.x = target;
		s.v = 0;
	}
	return !settled;
}
/** The slider's press spring: pressSpeed 16, pressBounce 0.4. */
var PRESS = {
	omega: 16,
	zeta: .6
};
var lerp = (a, b, t) => a + (b - a) * t;
var saturate = (v) => Math.max(0, Math.min(1, v));
/** Defaults of the hero slider (params.ts). */
var sliderOptics = {
	refraction: 37,
	restRefraction: 6,
	bevelWidth: 62,
	cornerRadius: 126,
	magnification: 0,
	dispersion: .12,
	blurCenter: .35,
	blurEdge: 2.2,
	frostBlur: 4,
	rimIntensity: .55,
	topReflection: .3,
	innerShading: .1,
	causticStrength: .08,
	shadowOpacity: .12,
	shadowSoftness: 34,
	shadowOffset: 22
};
/**
* Morph between a small resting pill and the big pressed lens (engine applyPress).
* `press` may overshoot 0…1 with the spring; `frost` is the resting frost amount.
*/
function pressedLens(press, rest, lens, frostAtRest, o = sliderOptics) {
	const p = Math.max(-.12, Math.min(1.15, press));
	const pc = saturate(press);
	const hx = lerp(rest.w / 2, lens.w / 2, p);
	const hy = lerp(rest.h / 2, lens.h / 2, p);
	const frost = frostAtRest * (1 - pc);
	const clear = 1 - frost;
	return {
		hx,
		hy,
		radius: Math.min(lerp(rest.h / 2, o.cornerRadius, pc), Math.min(hx, hy) - 1),
		bevel: Math.max(lerp(rest.h * .42, o.bevelWidth, pc), 2),
		refract: lerp(o.restRefraction, o.refraction, pc) * lerp(.06, 1, clear),
		mag: o.magnification * pc,
		disp: o.dispersion * clear,
		blurCenter: lerp(o.blurCenter, o.frostBlur, frost),
		blurEdge: lerp(o.blurEdge, o.frostBlur, frost),
		frost,
		rim: o.rimIntensity * lerp(.04, 1, clear),
		caustic: o.causticStrength * clear,
		inner: o.innerShading * clear,
		topRefl: o.topReflection * clear,
		shadowOpacity: o.shadowOpacity * lerp(.55, 1, pc) * clear,
		shadowSoftness: o.shadowSoftness * lerp(.6, 1, pc),
		shadowOffset: o.shadowOffset * lerp(.5, 1, pc)
	};
}
//#endregion
//#region src/components/liquid-glass/controls/glass/useGlassCanvas.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/**
* The canvas of a control, in a box as large as the control. It is larger than that: the shadow and a
* swell need the room, and a page counts a box that stands out of another into its own width. On a
* phone it could then be dragged sideways for a switch at the end of its row. Contained, what stands
* out is painted there and counts for nothing. (GlassCanvas of glass-layer.tsx is the same for the
* engine's glass, which not every control brings along.)
* `--glass-dark` is there where the page's own `dark:` holds: how the renderer learns of dark by the system (themeOf).
* Its width is said here: a page's own `canvas { max-width: 100% }` would squeeze it.
*/
function ControlCanvas(props) {
	return (0, import_react.createElement)("glass-canvas", {
		"aria-hidden": "true",
		className: "dark:[--glass-dark:1]",
		style: {
			position: "absolute",
			inset: 0,
			contain: "layout",
			pointerEvents: "none"
		}
	}, (0, import_react.createElement)("canvas", {
		...props,
		style: {
			maxWidth: "none",
			...props.style
		}
	}));
}
/**
* Registers a canvas with the shared glass renderer. The spec is read fresh every
* frame, so callers keep animation state in refs and simply return a new spec.
*
* `failed`: the glass cannot be drawn (no WebGL2, its context was lost and has not come back, or
* the system's own colours are forced on the page). The control then hides its canvas and shows a plain CSS look in its place.
*/
function useGlassCanvas(spec) {
	const canvasRef = (0, import_react.useRef)(null);
	const specRef = (0, import_react.useRef)(spec);
	specRef.current = spec;
	const handle = (0, import_react.useRef)(null);
	const [failed, setFailed] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		if (matchMedia("(forced-colors: active)").matches) return setFailed(true);
		let disposed = false;
		__vitePreload(async () => {
			const { getGlassRuntime } = await import("./runtime-C9X-7o3s.js");
			return { getGlassRuntime };
		}, __vite__mapDeps([0,1,2]), import.meta.url).then(({ getGlassRuntime }) => getGlassRuntime()).then((runtime) => runtime.createView(canvas, () => specRef.current, (gone) => !disposed && setFailed(gone))).then((view) => {
			if (disposed) view.dispose();
			else handle.current = view;
		}).catch((error) => {
			console.warn("Liquid glass renderer unavailable", error);
			if (!disposed) setFailed(true);
		});
		return () => {
			disposed = true;
			handle.current?.dispose();
			handle.current = null;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		handle.current?.invalidate();
	});
	return {
		canvasRef,
		invalidate: (0, import_react.useCallback)(() => handle.current?.invalidate(), []),
		stats: (0, import_react.useCallback)(() => handle.current?.stats() ?? {
			renders: 0,
			ms: 0
		}, []),
		failed
	};
}
//#endregion
export { saturate as a, pressedLens as i, useGlassCanvas as n, sliderOptics as o, PRESS as r, stepSpring as s, ControlCanvas as t };
