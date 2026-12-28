import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { E as surfaceColorOf, S as rgbCss, _ as getGlassEngine, v as glassHostOf } from "./engine-BkCMjP0V.js";
import { C as drawAround, a as GlassStyles, n as GlassCanvas, w as drawDom } from "./glass-layer-Cyo_Ij7I.js";
//#region src/components/liquid-glass/glass-badge.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-badge.tsx";
var OPTION_UNITS = 80;
var OPTICS = OPTION_UNITS * 1.35 / 120;
var HOVER_SPEED = 3.5;
var HOVER_ACCEL = 1.6;
function GlassBadge({ children, dotColor, speed = .4, tint = .82, className = "" }) {
	const canvasRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		const host = glassHostOf(canvas);
		const ctx = canvas?.getContext("2d");
		const engine = getGlassEngine();
		if (!canvas || !host || !ctx || !engine) return;
		let w = 0;
		let h = 0;
		let surface = [
			1,
			1,
			1
		];
		let paint = "blue";
		let ink = "white";
		let dot = "white";
		let font = "600 12px sans-serif";
		let offset = 0;
		let still = false;
		let rate = 1;
		let hovered = false;
		const snap = {
			canvas: document.createElement("canvas"),
			small: document.createElement("canvas"),
			stale: true,
			at: 0
		};
		const measure = () => {
			w = host.offsetWidth;
			h = host.offsetHeight;
			const s = engine.resolveColor(surfaceColorOf(host.parentElement, host));
			surface = [
				s[0],
				s[1],
				s[2]
			];
			const had = "glassReady" in host.dataset;
			if (had) delete host.dataset.glassReady;
			const st = getComputedStyle(host);
			const p = engine.resolveColor(st.backgroundColor);
			if (had) host.dataset.glassReady = "";
			paint = rgbCss([
				p[0],
				p[1],
				p[2]
			]);
			ink = st.color;
			dot = dotColor ?? st.color;
			font = `${st.fontWeight} ${st.fontSize} ${st.fontFamily}`;
			snap.stale = true;
		};
		const view = {
			canvas,
			ctx,
			dirty: true,
			visible: false,
			step: (dt, reduced) => {
				still = reduced;
				if (reduced || !view.visible) return false;
				rate += ((hovered ? HOVER_SPEED : 1) - rate) * Math.min(1, dt * HOVER_ACCEL);
				offset += dt * speed * rate;
				return true;
			},
			lens: (refresh) => {
				if (refresh || !w) measure();
				if (w < 2 || h < 2) return null;
				const padX = 6;
				const padTop = 8;
				const padBottom = Math.round(h * .9 + 6);
				const box = host.getBoundingClientRect();
				return {
					left: -6,
					top: -8,
					width: w + 12,
					height: h + padTop + padBottom,
					unit: h / OPTION_UNITS,
					cx: padX + w / 2,
					cy: padTop + h / 2,
					hx: w / 2,
					hy: h / 2,
					radius: 999,
					bodyX: 0,
					bevel: OPTION_UNITS * .42,
					shadow: .1,
					shadowSoftness: 30 * OPTICS,
					shadowOffset: 12 * OPTICS,
					strength: 1,
					color: surface,
					surface,
					edgeClear: 0,
					refraction: {
						paint: (back) => {
							const dpr = back.getTransform().a;
							back.translate(padX, padTop);
							const now = performance.now();
							const W = back.canvas.width;
							const H = back.canvas.height;
							if (snap.stale || now - snap.at > 500) {
								snap.stale = false;
								snap.at = now;
								const sw = Math.max(1, Math.round(W / 4));
								const sh = Math.max(1, Math.round(H / 4));
								snap.small.width = sw;
								snap.small.height = sh;
								const sc = snap.small.getContext("2d");
								if (sc) {
									sc.setTransform(dpr / 4, 0, 0, dpr / 4, padX * dpr / 4, padTop * dpr / 4);
									sc.fillStyle = rgbCss(surface);
									sc.fillRect(-6, -8, W, H);
									const root = host.offsetParent ?? document.body;
									drawDom(sc, root, {
										origin: {
											left: box.left,
											top: box.top
										},
										region: {
											left: box.left - padX,
											top: box.top - padTop,
											right: box.right + padX,
											bottom: box.bottom + padBottom
										},
										skip: (el) => el === host,
										onStale: () => {
											snap.stale = true;
											view.dirty = true;
											engine.wake();
										}
									});
								}
							}
							back.save();
							back.setTransform(1, 0, 0, 1, 0, 0);
							back.imageSmoothingQuality = "high";
							back.drawImage(snap.small, 0, 0, W, H);
							back.restore();
							back.globalAlpha = tint;
							back.fillStyle = paint;
							back.fillRect(-6, -8, w + 12, h + padTop + padBottom);
							back.globalAlpha = 1;
							back.font = font;
							back.textBaseline = "middle";
							back.fillStyle = ink;
							const mid = h / 2 + .5;
							if (still) {
								back.textAlign = "center";
								back.fillText(children, w / 2, mid);
								return;
							}
							const tw = back.measureText(children).width + 12;
							back.textAlign = "left";
							for (let x = -(offset % 1 * tw) - tw; x < w + tw; x += tw) {
								back.fillStyle = ink;
								back.fillText(children, x + 6, mid);
								back.fillStyle = dot;
								back.fillRect(x - 2, h / 2 - 1.5, 4, 4);
							}
						},
						refract: 22 * OPTICS,
						magnify: .1,
						dispersion: .12,
						blurCenter: 0,
						blurEdge: 2.2,
						frost: 0
					},
					cursorLight: true,
					pointerLight: true,
					reflection: tint > .6 ? void 0 : {
						height: h,
						paint: (around, reach) => {
							drawAround(around, document.body, {
								left: box.left - padX,
								top: box.top - padTop,
								width: w + 12,
								height: h + padTop + padBottom
							}, reach, {
								skip: (el) => el === host || el.hasAttribute("data-glass-skip"),
								onStale: dirty
							});
						}
					},
					screenX: box.left + w / 2,
					screenY: box.top + h / 2
				};
			},
			drawn: () => {
				host.dataset.glassReady = "";
			},
			lost: () => {
				delete host.dataset.glassReady;
			}
		};
		const dirty = () => {
			view.dirty = true;
			engine.wake();
		};
		const io = new IntersectionObserver((entries) => {
			const entry = entries[entries.length - 1];
			view.visible = entry.isIntersecting;
			dirty();
		});
		io.observe(host);
		const ro = new ResizeObserver(dirty);
		ro.observe(host);
		const parent = host.offsetParent;
		if (parent) ro.observe(parent);
		const enter = (e) => {
			if (e.pointerType === "mouse") hovered = true;
		};
		const leave = () => {
			hovered = false;
		};
		parent?.addEventListener("pointerenter", enter);
		parent?.addEventListener("pointerleave", leave);
		engine.add(view);
		return () => {
			engine.remove(view);
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			io.disconnect();
			ro.disconnect();
			parent?.removeEventListener("pointerenter", enter);
			parent?.removeEventListener("pointerleave", leave);
			delete host.dataset.glassReady;
		};
	}, [
		children,
		dotColor,
		speed,
		tint
	]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"data-glass-host": "",
		className: `pointer-events-none inline-flex h-[22px] w-16 items-center motion-reduce:min-w-fit overflow-visible rounded-full bg-[#3291FF] text-xs leading-none font-semibold tracking-[-0.01em] [:where(&)]:text-white ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStyles, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 251,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCanvas, {
				ref: canvasRef,
				z: 0
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 252,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "sr-only",
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 253,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				"data-glass-fallback": "",
				className: "flex w-full overflow-hidden rounded-full [mask-image:linear-gradient(to_right,transparent,#000_18%,#000_82%,transparent)] motion-reduce:hidden",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"data-glass-marquee": "",
					className: "flex w-max shrink-0 items-center",
					children: Array.from({ length: 4 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "flex items-center",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "px-1",
							children
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 263,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "size-1",
							style: { background: dotColor ?? "currentColor" }
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 264,
							columnNumber: 15
						}, this)]
					}, i, true, {
						fileName: _jsxFileName,
						lineNumber: 262,
						columnNumber: 13
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 260,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 255,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				"data-glass-fallback": "",
				className: "hidden w-full px-2 text-center whitespace-nowrap motion-reduce:block",
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 269,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 247,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassBadge as t };
