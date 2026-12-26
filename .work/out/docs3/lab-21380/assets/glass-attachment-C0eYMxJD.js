import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as formatFileSize } from "./files-Caapf5rN.js";
import { G as TONE, M as PLATE, P as PRESS, _t as onlyMost, g as Glyph, tt as givesWay, u as FOCUS } from "./glass-parts-DyUxHPok.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { o as TooltipTrigger, r as GlassTooltipShared, s as createTooltipController } from "./glass-tooltip-C-xyy9L5.js";
import { t as useRoving } from "./glass-roving-DuuCRqXK.js";
import { r as useComings } from "./glass-chip-D4VuKj53.js";
import { a as usePageLocale } from "./glass-dates-CewpiWqR.js";
import { a as fileKind, i as fileEnding, n as GlassFileThumb, o as useFileUrl, r as cutFileName, t as GlassFileName } from "./glass-file-CnOHCeKk.js";
import { i as ShelfContext, r as GlassLightboxImage, t as GlassLightbox } from "./glass-lightbox-C_NJDJpc.js";
import { r as GlassMarkerAction } from "./glass-marker-DSKW7aV5.js";
import { i as GlassProgressCircle } from "./glass-progress-circle-DoHthBFM.js";
import { t as useSideFade } from "./glass-side-fade-Dm5ktdGt.js";
//#region src/components/liquid-glass/glass-attachment.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-attachment.tsx";
/** A tile: its size, its corners, how a file that is no picture stands in it (the mark, how far that goes up for the ending, and the ending under it), and how far round Retry a press on it counts: to the tile's edge. */
var TILE = {
	sm: {
		size: ["h-12", "w-12"],
		round: "rounded-[12px]",
		mark: "[&>svg]:size-6",
		lift: "",
		kind: "sr-only",
		reach: "before:absolute before:-inset-2!"
	},
	md: {
		size: ["h-16", "w-16"],
		round: "rounded-[16px]",
		mark: "[&>svg]:size-6",
		lift: "[&>svg]:-translate-y-2",
		kind: "absolute inset-x-1 bottom-1.5 text-xs leading-4",
		reach: "before:absolute before:-inset-4!"
	},
	lg: {
		size: ["h-32", "w-32"],
		round: "rounded-[20px]",
		mark: "[&>svg]:size-10",
		lift: "[&>svg]:-translate-y-2.5",
		kind: "absolute inset-x-2 bottom-5 text-[13px] leading-5",
		reach: "before:absolute before:-inset-12!"
	}
};
/** A row is as tall as a tile. Its corners and those of what is in it run round one centre: 16 px, less the 8 between them. */
var ROW_MD = {
	size: ["h-16", "w-60"],
	round: "rounded-[16px]",
	pad: "gap-2.5 p-2 pe-4",
	thumb: "size-12 rounded-[8px]",
	name: "text-sm leading-5",
	second: "text-[13px] leading-5"
};
var ROW = {
	sm: {
		size: ["h-12", "w-48"],
		round: "rounded-[12px]",
		pad: "gap-2 p-1.5 pe-4",
		thumb: "size-9 rounded-[6px]",
		name: "text-[13px] leading-[18px]",
		second: "text-xs leading-[18px]"
	},
	md: ROW_MD,
	lg: ROW_MD
};
/** Over a picture whose ring turns, or that did not get there: light or dark by the page, and by the glass around it where there is any. */
var VEIL = "bg-white/75 dark:bg-[#1c1d20]/75 [[data-glass-tone=light]_&]:bg-white/75 [[data-glass-tone=dark]_&]:bg-[#1c1d20]/75";
/** A row on the page, and a tile that has no picture, is a plate, as the message beside it is. On glass, where a plate would be a second pane, it is a soft fill. */
var ON_PAGE = `${PLATE} in-data-[glass-tone]:bg-current/10! in-data-[glass-tone]:shadow-none! in-data-[glass-tone]:ring-0!`;
/** The mark in a tile lies on that plate, and brings no ground and no line of its own. */
var BARE_MARK = "bg-transparent! [&>span:last-child]:inset-ring-0!";
var ON_PAGE_PRESSED = "transition-[background-color,scale,filter]! hover:brightness-95 dark:hover:brightness-110 in-data-[glass-tone]:hover:bg-current/15! in-data-[glass-tone]:hover:brightness-100!";
var Group = (0, import_react.createContext)(null);
/** The ring over it while it is on its way, and for a moment after. (`veiled`: sent once more, its veil was there already, and only the ring comes in.) */
function Ring({ uploading, progress, label, round, veiled = false }) {
	const [there, setThere] = (0, import_react.useState)(uploading);
	const [again] = (0, import_react.useState)(veiled);
	if (uploading && !there) setThere(true);
	(0, import_react.useEffect)(() => {
		if (uploading || !there) return;
		const timer = setTimeout(() => setThere(false), 550);
		return () => clearTimeout(timer);
	}, [uploading, there]);
	if (!there) return null;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": uploading ? void 0 : true,
		className: `pointer-events-none absolute inset-0 grid place-items-center transition-opacity duration-200 ${VEIL} ${round} ${uploading ? "" : "opacity-0 delay-350"} ${again ? "" : "starting:opacity-0"}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassProgressCircle, {
			size: "sm",
			className: again ? "transition-opacity duration-200 starting:opacity-0" : "",
			"aria-label": label,
			value: uploading ? (progress ?? 0) * 100 : 100,
			indeterminate: uploading && progress === void 0
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 140,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 139,
		columnNumber: 5
	}, this);
}
function GlassAttachment({ file, src, alt = file.name, caption, variant, size, status, progress, href, download, onClick, onRemove, onRetry, uploadingLabel = "Uploading", errorLabel = "Not uploaded", retryLabel = "Retry", removeLabel = "Remove", locale: given, className = "", onKeyDown, ...rest }) {
	const group = (0, import_react.useContext)(Group);
	const shelf = (0, import_react.useContext)(ShelfContext);
	const [alone] = (0, import_react.useState)(createTooltipController);
	const tips = group?.tips ?? alone;
	const locale = usePageLocale(given);
	const picture = fileKind(file) === "image";
	const tile = (variant ?? (picture ? "tile" : "row")) === "tile";
	const step = size ?? group?.size ?? "md";
	const s = ROW[step];
	const t = TILE[step];
	const own = useFileUrl(src === void 0 && picture ? file : void 0);
	const url = src ?? own;
	const failed = status === "failed";
	const root = (0, import_react.useRef)(null);
	const retry = () => {
		root.current?.focus({ preventScroll: true });
		onRetry?.();
	};
	const before = (0, import_react.useRef)(failed);
	(0, import_react.useEffect)(() => void (before.current = failed), [failed]);
	const ending = fileEnding(file.name);
	const has = (what) => new RegExp(`(^|\\s)!?(${what})-`).test(className);
	const round = has("rounded") ? "rounded-[inherit]" : (tile ? t : s).round;
	const [high, wide] = (tile ? t : s).size;
	const box = `${has("size|h") ? "" : high} ${has("size|w") ? "" : wide === "w-60" && onlyMost(className) ? "w-[min(15rem,100%)]" : wide} ${has("max-w") ? "" : "max-w-full"}`;
	const uploading = status === "uploading";
	const share = progress !== void 0 && Number.isFinite(progress) ? Math.min(1, Math.max(0, progress)) : void 0;
	const thumb = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFileThumb, {
		file,
		src: url,
		className: `${tile ? `size-full ${round} ${t.mark} ${!url && ending ? t.lift : ""} ${picture ? "" : BARE_MARK}` : s.thumb} ${uploading && !url ? "[&>svg]:opacity-0" : ""}`
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 200,
		columnNumber: 17
	}, this);
	const still = failed || !href && !onClick;
	const face = tile ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [thumb, !url && ending && !uploading && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: `truncate text-center font-semibold uppercase opacity-70 ${t.kind}`,
		children: ending
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 206,
		columnNumber: 40
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 204,
		columnNumber: 5
	}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "relative shrink-0",
		children: [thumb, !failed && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Ring, {
			uploading,
			progress: share,
			label: `${uploadingLabel} ${file.name}`,
			round: s.thumb
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 212,
			columnNumber: 21
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 210,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "block min-w-0 flex-1 text-start",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFileName, {
			name: file.name,
			title: void 0,
			"aria-hidden": still || void 0,
			className: `font-medium ${s.name}`
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 215,
			columnNumber: 9
		}, this), failed ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: `flex gap-2 whitespace-nowrap ${s.second}`,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `truncate ${TONE.red.text}`,
				children: errorLabel
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 218,
				columnNumber: 13
			}, this), onRetry && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMarkerAction, {
				"aria-label": `${retryLabel}: ${file.name}`,
				onClick: retry,
				children: retryLabel
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 220,
				columnNumber: 15
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 217,
			columnNumber: 11
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: `block truncate tabular-nums opacity-70 ${s.second}`,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("bdi", { children: uploading && share !== void 0 ? new Intl.NumberFormat(locale, { style: "percent" }).format(share) : [ending.toUpperCase(), file.size !== void 0 && formatFileSize(file.size, locale)].filter(Boolean).join(" · ") }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 227,
				columnNumber: 13
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 226,
			columnNumber: 11
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 214,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 209,
		columnNumber: 5
	}, this);
	const look = `relative flex size-full items-center overflow-hidden ${round} ${tile && picture ? "" : ON_PAGE} ${tile ? "" : s.pad}`;
	const pressed = `cursor-pointer outline-offset-2 ${PRESS} ${FOCUS} ${tile && picture ? "" : ON_PAGE_PRESSED}`;
	const called = { "aria-label": tile ? alt : void 0 };
	const opens = tile && picture && !!url && !!shelf && !status && !onClick && !href && group?.lightbox !== false;
	const frame = {
		ref: root,
		tabIndex: -1,
		role: group ? "listitem" : void 0,
		"data-glass-attachment": status ?? "",
		onKeyDown: (event) => {
			onKeyDown?.(event);
			if (!onRemove || event.defaultPrevented || event.key !== "Delete" && event.key !== "Backspace" || !(event.target === event.currentTarget || event.target instanceof HTMLButtonElement || event.target instanceof HTMLAnchorElement)) return;
			event.preventDefault();
			onRemove();
		},
		className: `not-prose relative shrink-0 ${givesWay(className)} outline-offset-2 ${has("rounded") ? "" : round} ${FOCUS} ${box} ${className}`,
		...rest
	};
	const says = failed ? `${file.name}: ${errorLabel}` : file.name;
	const named = (part) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TooltipTrigger, {
		...part.props,
		controller: tips,
		payload: says,
		render: ({ "aria-describedby": _, type: __, ...props }) => (0, import_react.cloneElement)(part, props),
		children: part.props.children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 256,
		columnNumber: 5
	}, this);
	const inside = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		named(opens ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLightboxImage, {
			src: url,
			alt,
			caption,
			"aria-label": alt,
			className: `size-full ${round}`,
			children: thumb
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 263,
			columnNumber: 9
		}, this) : href && !failed ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
			href,
			download,
			"data-glass-pick": "",
			onClick,
			className: `${look} ${pressed}`,
			...called,
			children: face
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 267,
			columnNumber: 9
		}, this) : onClick && !failed ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
			type: "button",
			"data-glass-pick": "",
			onClick,
			className: `${look} ${pressed}`,
			...called,
			children: face
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 272,
			columnNumber: 9
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			role: tile ? "img" : "group",
			"aria-label": tile ? alt : file.name,
			className: look,
			children: face
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 276,
			columnNumber: 9
		}, this)),
		tile && !failed && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Ring, {
			uploading,
			progress: share,
			label: `${uploadingLabel} ${file.name}`,
			round,
			veiled: before.current
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 280,
			columnNumber: 27
		}, this),
		failed && tile && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: `pointer-events-none absolute inset-0 grid place-items-center inset-ring-2 inset-ring-[#ff383c] dark:inset-ring-[#ff4245] ${VEIL} ${round}`,
			children: onRetry ? named(/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
				variant: "destructive",
				iconOnly: true,
				"aria-label": `${retryLabel}: ${file.name}`,
				onClick: retry,
				className: `pointer-events-auto starting:opacity-0 ${t.reach}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "retry" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 287,
					columnNumber: 17
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 286,
				columnNumber: 15
			}, this)) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
				name: "error",
				className: `size-6 transition-opacity duration-150 starting:opacity-0 ${TONE.red.text}`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 291,
				columnNumber: 13
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 282,
			columnNumber: 9
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			role: "status",
			className: "sr-only",
			children: failed ? `${cutFileName(file.name)}: ${errorLabel}` : ""
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 296,
			columnNumber: 7
		}, this),
		onRemove && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
			type: "button",
			"data-glass-pick": "",
			"aria-label": `${removeLabel} ${file.name}`,
			onClick: () => onRemove(),
			className: `absolute -end-1.5 -top-1.5 z-1 grid size-5.5 cursor-pointer place-items-center rounded-full before:absolute before:-inset-1.5 bg-white text-neutral-600 shadow-[0_0_0_0.5px_rgb(0_0_0/0.12),0_2px_6px_rgb(0_0_0/0.12)] hover:text-neutral-900 dark:bg-neutral-800 dark:text-neutral-300 dark:shadow-[0_0_0_0.5px_rgb(255_255_255/0.2),0_2px_6px_rgb(0_0_0/0.3)] dark:hover:text-white [[data-glass-tone=light]_&]:bg-white [[data-glass-tone=light]_&]:text-neutral-600 [[data-glass-tone=light]_&]:shadow-[0_0_0_0.5px_rgb(0_0_0/0.12),0_2px_6px_rgb(0_0_0/0.12)] [[data-glass-tone=light]_&]:hover:text-neutral-900 [[data-glass-tone=dark]_&]:bg-neutral-800 [[data-glass-tone=dark]_&]:text-neutral-300 [[data-glass-tone=dark]_&]:shadow-[0_0_0_0.5px_rgb(255_255_255/0.2),0_2px_6px_rgb(0_0_0/0.3)] [[data-glass-tone=dark]_&]:hover:text-white transition-[background-color,scale] duration-150 active:scale-[0.97] motion-reduce:active:scale-100 outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]`,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
				name: "close",
				strokeWidth: 2.75,
				className: "size-2.5!"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 309,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 302,
			columnNumber: 9
		}, this),
		!group && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltipShared, { controller: tips }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 312,
			columnNumber: 18
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 261,
		columnNumber: 5
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		...frame,
		children: inside
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 315,
		columnNumber: 10
	}, this);
}
function GlassAttachmentGroup(props) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AttachmentRow, { ...props }, `${props.lightbox !== false}`, false, {
		fileName: _jsxFileName,
		lineNumber: 320,
		columnNumber: 10
	}, this);
}
function AttachmentRow({ children, layout = "wrap", size = "md", lightbox = true, className = "", ...rest }) {
	const row = (0, import_react.useRef)(null);
	const box = (0, import_react.useRef)(null);
	const strip = layout === "strip";
	const [tips] = (0, import_react.useState)(createTooltipController);
	useRoving(row, ":is(button,a[href]):not(:disabled,[inert] *)");
	useComings(row, { folds: !strip });
	useSideFade(box, strip);
	(0, import_react.useEffect)(() => {
		const el = row.current;
		const scroller = box.current;
		if (!strip || !el || !scroller) return;
		let count = el.childElementCount;
		const watch = new MutationObserver(() => {
			const now = el.querySelectorAll(":scope>:not([inert])").length;
			const end = getComputedStyle(el).direction === "rtl" ? -scroller.scrollWidth : scroller.scrollWidth;
			if (now > count) scroller.scrollTo({
				left: end,
				behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
			});
			count = now;
		});
		watch.observe(el, { childList: true });
		return () => watch.disconnect();
	}, [strip]);
	const has = (what) => new RegExp(`(^|\\s)${what}-`).test(className);
	const around = (0, import_react.useContext)(ShelfContext);
	const list = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: row,
		role: "list",
		"data-glass-attachments": "",
		className: `relative flex ${strip ? "w-max" : "flex-wrap items-end"} ${has("gap") ? "" : "gap-2"} ${strip ? "" : className}`,
		...rest,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Group.Provider, {
			value: {
				size,
				lightbox,
				tips
			},
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 351,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 350,
		columnNumber: 5
	}, this);
	const laid = strip ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: box,
		className: `-m-3 max-w-[calc(100%+1.5rem)] overflow-x-auto p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${className}`,
		children: list
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 356,
		columnNumber: 5
	}, this) : list;
	const all = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [laid, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltipShared, { controller: tips }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 366,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 364,
		columnNumber: 5
	}, this);
	return around || !lightbox ? all : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLightbox, { children: all }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 369,
		columnNumber: 38
	}, this);
}
//#endregion
export { GlassAttachmentGroup as n, GlassAttachment as t };
