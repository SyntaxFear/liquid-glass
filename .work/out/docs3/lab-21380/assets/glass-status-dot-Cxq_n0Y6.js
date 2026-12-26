import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { G as TONE, ht as noWider } from "./glass-parts-DyUxHPok.js";
import { t as GlassCounter } from "./glass-counter-Cap6y9NZ.js";
//#region src/components/liquid-glass/glass-status-dot.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-status-dot.tsx";
var SIZES = {
	sm: {
		dot: "size-1.5",
		count: "h-4 min-w-4 px-1 text-[11px]",
		text: "gap-1.5 text-[13px] leading-5"
	},
	md: {
		dot: "size-2",
		count: "h-5 min-w-5 px-1.5 text-xs",
		text: "gap-2 text-sm"
	},
	lg: {
		dot: "size-2.5",
		count: "h-6 min-w-6 px-2 text-[13px]",
		text: "gap-2.5 text-[15px] leading-6"
	}
};
/** Apple's system colours on a dark page; on a light one a shade deeper, so that a thing this small has 3:1 there, as the dot of an Avatar has. On glass it goes by the glass. */
var COLOUR = {
	neutral: "bg-[#86868b] dark:bg-[#8e8e93] [[data-glass-tone=light]_&]:bg-[#86868b] [[data-glass-tone=dark]_&]:bg-[#8e8e93]",
	blue: "bg-[#0082f5] dark:bg-[#0091ff] [[data-glass-tone=light]_&]:bg-[#0082f5] [[data-glass-tone=dark]_&]:bg-[#0091ff]",
	green: "bg-[#1f9d45] dark:bg-[#30d158] [[data-glass-tone=light]_&]:bg-[#1f9d45] [[data-glass-tone=dark]_&]:bg-[#30d158]",
	orange: "bg-[#d96a00] dark:bg-[#ff9230] [[data-glass-tone=light]_&]:bg-[#d96a00] [[data-glass-tone=dark]_&]:bg-[#ff9230]",
	red: "bg-[#ff383c] dark:bg-[#ff4245] [[data-glass-tone=light]_&]:bg-[#ff383c] [[data-glass-tone=dark]_&]:bg-[#ff4245]"
};
/** `shapes`, each as heavy to the eye as the disc is. (gradient-ok: a mask, the hole of the ring.) */
var SHAPE = {
	neutral: {
		className: "scale-110",
		style: { clipPath: "inset(33% 0 round 9px)" }
	},
	blue: {
		className: "rounded-full scale-110",
		style: { mask: "radial-gradient(closest-side,#0000 calc(48% - .5px),#000 48%)" }
	},
	green: { className: "rounded-full" },
	orange: {
		className: "scale-[1.3]",
		style: { clipPath: "polygon(50% 4%,100% 92%,0 92%)" }
	},
	red: { className: "rounded-[15%] scale-[0.92]" }
};
var DISC = { className: "rounded-full" };
function GlassStatusDot({ tone = "neutral", label, showLabel = true, pulse = false, shapes = false, count, max = 99, size = "md", className = "", ...rest }) {
	const s = SIZES[size];
	const shape = shapes ? SHAPE[tone] : DISC;
	const counts = count !== void 0 && !Number.isNaN(count);
	const said = label !== void 0 && label !== null && label !== "" && typeof label !== "boolean";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": said || counts ? void 0 : true,
		className: `inline-flex ${noWider(className)} items-start align-middle font-medium ${s.text} ${className}`,
		...rest,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "flex h-lh shrink-0 items-center",
			children: counts ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `inline-flex items-center justify-center rounded-full font-semibold tabular-nums transition-colors duration-150 ${s.count} ${TONE[tone].wash} ${TONE[tone].text}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCounter, {
					value: count,
					text: count > max ? `${max}+` : String(count),
					follow: true,
					className: "leading-none"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 83,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 82,
				columnNumber: 11
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: `relative ${s.dot}`,
				children: [pulse && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "absolute inset-0 opacity-60 motion-safe:animate-ping motion-safe:[animation-duration:2s] motion-reduce:scale-[1.8] motion-reduce:opacity-40",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: `block size-full ${shape.className} ${COLOUR[tone]} forced-colors:bg-[CanvasText]!`,
						style: shape.style
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 90,
						columnNumber: 17
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 89,
					columnNumber: 15
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: `relative block size-full transition-colors duration-150 ${shape.className} ${COLOUR[tone]} forced-colors:bg-[CanvasText]!`,
					style: shape.style
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 93,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 86,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 80,
			columnNumber: 7
		}, this), said && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: showLabel ? "min-w-0 wrap-break-word" : "sr-only",
			children: label
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 97,
			columnNumber: 16
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 78,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassStatusDot as t };
