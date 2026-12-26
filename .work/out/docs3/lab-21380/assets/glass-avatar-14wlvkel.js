import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as createParts, y as definePrimitive, z as resolveSource } from "./use-primitive-DejIAsVb.js";
import { n as on } from "./events-CO15QhpM.js";
import { t as changeFrom } from "./change-DaOVyaQy.js";
import { bt as ownWidth, yt as ownHeight } from "./glass-parts-DyUxHPok.js";
import { r as GlassLayer } from "./glass-layer-Cyo_Ij7I.js";
import { t as css } from "./inline-style-D5z9WZdd.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/avatar/image-status.js
function imageStatus(img, hasSource) {
	if (!hasSource) return "error";
	if (!img.complete) return "loading";
	return img.naturalWidth > 0 ? "loaded" : "error";
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/avatar/avatar.js
var hiddenImageStyle = css({
	position: "absolute",
	width: "1px",
	height: "1px",
	opacity: 0,
	"pointer-events": "none"
});
function statusAttrs(state) {
	return { "data-loading-status": state.loadingStatus };
}
function hasSource(img) {
	return !!(img.getAttribute("src") || img.getAttribute("srcset"));
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/avatar.js
var parts = createParts(/* @__PURE__ */ definePrimitive({
	name: "avatar",
	options: {
		onLoadingStatusChange: "callback",
		fallbackDelay: "number"
	},
	state: (_options) => ({
		loadingStatus: "idle",
		delayElapsed: false
	}),
	controlled: [],
	api: (context) => {
		const { store, props, element, options } = context;
		const change = changeFrom(context, (reason) => resolveSource(reason));
		const report = (status, reason, event) => change("loadingStatus", status, {
			reason,
			event
		});
		const startLoading = () => {
			if (store.get().loadingStatus !== "loaded") report("loading", "src-change");
		};
		return { internal: {
			watchImage(img) {
				const check = () => {
					const status = imageStatus(img, hasSource(img));
					if (status === "loading") startLoading();
					else report(status, status === "loaded" ? "image-load" : "image-error");
				};
				check();
				const observer = new MutationObserver(check);
				observer.observe(img, { attributeFilter: [
					"src",
					"srcset",
					"sizes",
					"crossorigin"
				] });
				const cleanups = [
					on(img, "load", (event) => report("loaded", "image-load", event)),
					on(img, "error", (event) => report("error", "image-error", event)),
					() => observer.disconnect()
				];
				return () => {
					cleanups.forEach((cleanup) => cleanup());
					queueMicrotask(() => {
						if (!element("image")) report("idle", "src-change");
					});
				};
			},
			watchImageRemoval(root) {
				const observer = new MutationObserver(() => {
					if (store.get().loadingStatus !== "idle" && !element("image")) report("idle", "src-change");
				});
				observer.observe(root, {
					childList: true,
					subtree: true
				});
				return () => observer.disconnect();
			},
			startDelay() {
				let timer;
				let active = true;
				queueMicrotask(() => {
					if (!active) return;
					const delay = props("fallback")?.delay ?? options().fallbackDelay ?? 0;
					if (delay > 0) timer = setTimeout(() => store.set({ delayElapsed: true }), delay);
				});
				return () => {
					active = false;
					clearTimeout(timer);
				};
			}
		} };
	},
	slots: (slot) => ({
		root: slot({
			state: (state) => ({ loadingStatus: state.loadingStatus }),
			attrs: statusAttrs,
			bind: (el, { api }) => {
				const cleanups = [api.internal.startDelay(), api.internal.watchImageRemoval(el)];
				return () => cleanups.forEach((cleanup) => cleanup());
			}
		}),
		image: slot({
			state: (state) => ({ loadingStatus: state.loadingStatus }),
			attrs: (state) => ({
				...statusAttrs(state),
				"aria-hidden": state.loadingStatus === "loaded" ? void 0 : "true",
				style: state.loadingStatus === "loaded" ? void 0 : hiddenImageStyle
			}),
			bind: (el, { api }) => api.internal.watchImage(el)
		}),
		fallback: slot({
			props: { delay: "number" },
			present: (state, { props }) => state.loadingStatus !== "loaded" && (!(props.delay && props.delay > 0) || state.delayElapsed),
			state: (state) => ({ loadingStatus: state.loadingStatus }),
			attrs: statusAttrs
		})
	})
}), {
	root: "span",
	image: "img",
	fallback: "span"
});
var Avatar = parts.Root;
var AvatarImage = parts.Image;
parts.Fallback;
//#endregion
//#region src/components/liquid-glass/glass-avatar.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-avatar.tsx";
/** Each size: the avatar, its dot, its badge, the gap of a notch round them and the rim of `glass`, in px; and its classes. */
var AVATAR = {
	xs: {
		px: 20,
		dot: 6,
		badge: 10,
		gap: 1.5,
		rim: 2,
		box: "size-5",
		text: "text-[10px]"
	},
	sm: {
		px: 24,
		dot: 7,
		badge: 12,
		gap: 1.5,
		rim: 2,
		box: "size-6",
		text: "text-[11px]"
	},
	md: {
		px: 32,
		dot: 10,
		badge: 14,
		gap: 2,
		rim: 3,
		box: "size-8",
		text: "text-xs"
	},
	lg: {
		px: 40,
		dot: 12,
		badge: 18,
		gap: 2,
		rim: 3,
		box: "size-10",
		text: "text-sm"
	},
	xl: {
		px: 56,
		dot: 14,
		badge: 22,
		gap: 2.5,
		rim: 4,
		box: "size-14",
		text: "text-xl"
	},
	"2xl": {
		px: 80,
		dot: 18,
		badge: 28,
		gap: 3,
		rim: 5,
		box: "size-20",
		text: "text-[28px]"
	}
};
/** The corners of `rounded`, as a share of the size. */
var AVATAR_CORNER = .22;
/**
* Behind white initials: eight hues of one lightness, each 4.7:1 with white. (Apple's system
* colours are lighter than that: they carry a mark, not small letters.)
*/
var GROUNDS = [
	"#ba5600",
	"#976a13",
	"#168529",
	"#178076",
	"#177ba8",
	"#5c68d8",
	"#9755c2",
	"#be4587"
];
/** The same colour for the same name, on every page (FNV-1a, folded: names that differ by a letter part). */
function groundOf(name) {
	let hash = 2166136261;
	for (const char of name) hash = Math.imul(hash ^ char.codePointAt(0), 16777619);
	return GROUNDS[((hash ^ hash >>> 15) >>> 0) % GROUNDS.length];
}
/** The first letter of the first word and of the last; only the first where there is no room for two. */
function initialsOf(name, one) {
	const letters = name.split(/\s+/).flatMap((word) => word.match(/[\p{L}\p{N}]\p{M}*/u)?.[0] ?? []);
	const picked = letters.length > 1 && !one ? letters[0] + (/\p{Script=Arabic}/u.test(letters[0]) ? "‌" : "") + letters[letters.length - 1] : letters[0] ?? "";
	return /\p{Script=Georgian}/u.test(picked) ? picked : picked.toUpperCase();
}
/** Nobody in particular. */
var FIGURE = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	"aria-hidden": true,
	viewBox: "0 0 24 24",
	fill: "currentColor",
	className: "size-full! opacity-70",
	children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
		cx: "12",
		cy: "9.6",
		r: "4.1"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 98,
		columnNumber: 5
	}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ellipse", {
		cx: "12",
		cy: "22.4",
		rx: "8",
		ry: "7"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 99,
		columnNumber: 5
	}, void 0)]
}, void 0, true, {
	fileName: _jsxFileName,
	lineNumber: 97,
	columnNumber: 3
}, void 0);
/** A round hole, as one layer of a mask: its radius, and where its centre is. (gradient-ok: masks, all of them in this file.) */
var roundHole = (radius, at) => `radial-gradient(${radius} at ${at},#0000 calc(100% - .5px),#000) intersect`;
/** Where the edge is at the corner, as a share of the size from each side: on the circle at 45°, a little inside a rounded corner. */
var AVATAR_EDGE = {
	circle: .146,
	rounded: .09
};
/** The room round a rim of glass inside its mask, for its shadow, as a share of the size. */
var ROOM = .25;
var percent = (share) => `${+(share * 100).toFixed(3)}%`;
/**
* A round thing of `across` px on the edge, at the end's corner: its box, and the hole it stands in.
* All in shares of the avatar, so a size of your own (`size-9`) keeps them in place. (`room`: how
* much larger than the avatar the masked box is, on every side.)
*/
function onEdge(across, { px, gap }, shape, side, room) {
	const at = AVATAR_EDGE[shape];
	const radius = across / 2 / px;
	const wide = percent((radius + gap / px) / (1 + 2 * room));
	const place = percent((room + at) / (1 + 2 * room));
	return {
		box: {
			width: percent(2 * radius),
			height: percent(2 * radius),
			insetInlineEnd: percent(at - radius),
			[side]: percent(at - radius)
		},
		hole: roundHole(`${wide} ${wide}`, `var(--glass-end) ${place} ${side} ${place}`)
	};
}
/** Clearer than a button's glass, since nothing is written on it, and lit along its edge as thin glass is. */
var RIM = {
	bendMode: "bezel",
	bendDepth: .3,
	rimShine: 1
};
/** What a GlassAvatarGroup says to an avatar in it: the size and shape of them all, and what the one before cuts out of this one. */
var GlassAvatarContext = (0, import_react.createContext)(null);
var STATUS = {
	online: {
		word: "Online",
		look: "bg-[#1f9d45] dark:bg-[#30d158]"
	},
	away: {
		word: "Away",
		look: "bg-[#d96a00] dark:bg-[#ff9230]",
		mask: "radial-gradient(38% 38% at 28% 28%,#0000 calc(100% - .5px),#000)"
	},
	busy: {
		word: "Busy",
		look: "bg-[#ff383c] after:absolute after:inset-x-[22%] after:inset-y-[40%] after:rounded-full after:bg-white dark:bg-[#ff4245]"
	},
	offline: {
		word: "Offline",
		look: "bg-[#86868b] dark:bg-[#8e8e93]",
		mask: "radial-gradient(closest-side,#0000 calc(48% - .5px),#000 48%)"
	}
};
function GlassAvatar({ name: written = "", src, size: ownSize = "md", shape: ownShape = "circle", status, statusLabel = status && STATUS[status].word, badge, badgeLabel, color, variant = "plain", imageProps, children, className = "", ...rest }) {
	const group = (0, import_react.useContext)(GlassAvatarContext);
	const { size, shape } = group ?? {
		size: ownSize,
		shape: ownShape
	};
	const s = AVATAR[size];
	const name = written.trim();
	const ground = color ?? (name ? groundOf(name) : void 0);
	const label = [
		name,
		statusLabel,
		badgeLabel
	].filter(Boolean).join(", ");
	const rim = variant === "glass" && !group ? s.rim : 0;
	const room = rim && ROOM;
	const dot = status && onEdge(s.dot, s, shape, "bottom", room);
	const mark = badge != null && onEdge(s.badge, s, shape, dot ? "top" : "bottom", room);
	const holes = [
		...dot ? [dot.hole] : [],
		...mark ? [mark.hole] : [],
		...group?.holes ?? []
	];
	const notches = holes.length ? { mask: holes.join() } : void 0;
	const corners = /(^|\s)!?rounded-/.test(className) ? "" : shape === "circle" ? "rounded-full" : "rounded-[22%]";
	const box = ownWidth(className) || ownHeight(className) ? "aspect-square" : s.box;
	const place = /(^|\s)!?(absolute|fixed|sticky)(\s|$)/.test(className) ? "" : "relative";
	const inner = rim ? {
		inset: rim,
		borderRadius: corners === "rounded-[22%]" ? AVATAR_CORNER * s.px - rim : void 0
	} : notches;
	const picture = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "absolute inset-0 overflow-hidden rounded-[inherit] bg-neutral-200 text-neutral-600 transition-colors duration-200 has-[>img[data-loading-status=loaded]]:bg-transparent after:absolute after:inset-0 after:rounded-[inherit] after:inset-ring after:inset-ring-black/10 dark:bg-neutral-700 dark:text-neutral-200 dark:after:inset-ring-white/15",
		style: inner,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: `absolute inset-0 grid place-items-center ps-(--glass-avatar-cut,0px) font-semibold transition-opacity duration-150 has-[+img[data-loading-status=loaded]]:opacity-0 has-[+img[data-loading-status=loaded]]:delay-200 has-[+img[data-loading-status=loaded]]:duration-0 [&>svg]:size-[55%] ${s.text} ${ground ? "text-white" : ""} ${src ? "delay-300 has-[+img[data-loading-status=error]]:delay-0 starting:opacity-0" : ""}`,
			style: { backgroundColor: ground },
			children: children ?? (initialsOf(name, s.px < 32) || FIGURE)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 198,
			columnNumber: 7
		}, this), src && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AvatarImage, {
			draggable: false,
			...imageProps,
			src,
			alt: "",
			className: "absolute inset-0 size-full object-cover transition-opacity duration-200"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 205,
			columnNumber: 15
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 189,
		columnNumber: 5
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Avatar, {
		"data-glass-avatar": "",
		...label ? {
			role: "img",
			"aria-label": label
		} : { "aria-hidden": true },
		className: `not-prose isolate inline-block shrink-0 align-middle leading-none select-none [--glass-end:right] rtl:[--glass-end:left] ${place} ${box} ${corners} ${className}`,
		...rest,
		children: [
			rim ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "absolute grid place-items-center rounded-[inherit]",
				style: {
					inset: percent(-.25),
					...notches
				},
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "relative rounded-[inherit]",
					style: {
						width: percent(1 / 1.5),
						height: percent(1 / 1.5)
					},
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"data-glass-host": "",
						className: "absolute! inset-0 rounded-[inherit] border border-black/10 bg-white/60 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
							surface: "liquid",
							tint: .12,
							swell: false,
							optics: RIM,
							except: "[data-glass-avatar]"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 220,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 219,
						columnNumber: 13
					}, this), picture]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 218,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 217,
				columnNumber: 9
			}, this) : picture,
			dot && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `absolute rounded-full ${STATUS[status].look}`,
				style: {
					...dot.box,
					mask: STATUS[status].mask
				}
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 228,
				columnNumber: 15
			}, this),
			mark && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "absolute grid place-items-center overflow-hidden rounded-full text-[10px] font-semibold [&>*]:size-full",
				style: mark.box,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatarContext.Provider, {
					value: null,
					children: badge
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 233,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 231,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 209,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassAvatarContext as a, GlassAvatar as i, AVATAR_CORNER as n, roundHole as o, AVATAR_EDGE as r, AVATAR as t };
