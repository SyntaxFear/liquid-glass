import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { f as usePart, m as require_jsx_runtime, n as createParts, u as useHandle, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { n as createChange } from "./input-source-DasRPhVJ.js";
import { t as elements } from "./elements-DkA-jPD9.js";
import { o as opensElsewhere } from "./button-w9aM5w-I.js";
import { Q as fills, V as SLIDE, W as SURFACE_INK, g as Glyph, y as INK } from "./glass-parts-DyUxHPok.js";
import { S as useGlassSurface, g as DEFAULT_SURFACE, r as GlassLayer } from "./glass-layer-Cyo_Ij7I.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { a as GROUND_ON_GLASS, i as GROUND, n as CHOSEN_INK, r as COVERED, s as LABEL_OVER_TEXT, t as CHOSEN } from "./glass-tabs-D7UXpsOF.js";
import { t as GlassLens } from "./glass-lens-B8vsDaVl.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/pagination/pagination-range.js
var count = (value, fallback) => Number.isFinite(value) ? Math.max(0, Math.floor(value)) : fallback;
var span = (start, end) => Array.from({ length: end - start + 1 }, (_, index) => start + index);
function paginationRange({ page, pageCount, siblings, boundaries }) {
	const total = count(pageCount, 0);
	const around = count(siblings, 1);
	const ends = count(boundaries, 1);
	if (total === 0) return [];
	const current = clampPage(page, total);
	if (total <= 2 * ends + 2 * around + 3) return span(1, total);
	const start = Math.min(Math.max(current - around, ends + 2), total - ends - 1 - 2 * around);
	const end = start + 2 * around;
	return [
		...span(1, ends),
		start > ends + 2 ? "ellipsis-start" : ends + 1,
		...span(start, end),
		end < total - ends - 1 ? "ellipsis-end" : total - ends,
		...span(total - ends + 1, total)
	];
}
function clampPage(page, pageCount) {
	if (!Number.isFinite(page)) return 1;
	return Math.min(Math.max(Math.round(page), 1), Math.max(1, pageCount));
}
function pageCountOf(total, pageSize) {
	if (!Number.isFinite(total) || !Number.isFinite(pageSize) || pageSize <= 0) return 1;
	return Math.max(1, Math.ceil(total / pageSize));
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/pagination/pagination.js
var currentPage = (state) => clampPage(state.page, state.pageCount);
function stepTarget(state, step, holds = true) {
	if (holds && state.held?.step === step) return {
		page: state.held.page,
		disabled: false
	};
	const page = currentPage(state);
	const target = {
		previous: page - 1,
		next: page + 1,
		first: 1,
		last: state.pageCount
	}[step];
	const atEnd = step === "previous" || step === "first" ? page === 1 : page === state.pageCount;
	return {
		page: clampPage(target, state.pageCount),
		disabled: atEnd
	};
}
function stepPart(state, step) {
	const target = stepTarget(state, step);
	return state.disabled ? {
		...target,
		disabled: true
	} : target;
}
function partAttrs(state, page, disabled) {
	const disabledAttrs = {
		"aria-disabled": disabled ? "true" : void 0,
		"data-disabled": disabled ? "" : void 0
	};
	if (!state.getHref) return {
		type: "button",
		...disabledAttrs
	};
	if (disabled) return {
		tabindex: "-1",
		...disabledAttrs
	};
	return { href: state.getHref(page) };
}
var settings = (options) => ({
	pageCount: options.pageCount !== void 0 ? Math.max(1, Math.floor(options.pageCount) || 1) : options.total !== void 0 ? pageCountOf(options.total, options.pageSize ?? 10) : 1,
	siblings: options.siblings ?? 1,
	boundaries: options.boundaries ?? 1,
	getHref: options.getHref,
	disabled: !!options.disabled
});
var pagination = /* @__PURE__ */ definePrimitive({
	name: "pagination",
	options: {
		page: "number",
		defaultPage: "number",
		onPageChange: "callback",
		pageCount: "number",
		total: "number",
		pageSize: "number",
		siblings: "number",
		boundaries: "number",
		getHref: "value",
		disabled: "boolean",
		controller: "value"
	},
	state: (options) => ({
		page: options.page ?? options.defaultPage ?? 1,
		held: null,
		...settings(options)
	}),
	controlled: ["page"],
	sync: (options) => ({
		...options.page === void 0 ? {} : { page: options.page },
		...settings(options)
	}),
	api: (context) => {
		const { store, element } = context;
		const change = createChange(context);
		let cached;
		function items() {
			const state = store.get();
			const page = currentPage(state);
			const key = `${page}:${state.pageCount}:${state.siblings}:${state.boundaries}`;
			if (cached?.key !== key) cached = {
				key,
				items: paginationRange({
					...state,
					page,
					pageCount: state.pageCount
				})
			};
			return cached.items;
		}
		function keepFocus(pressed) {
			const root = element("root");
			const doc = root?.ownerDocument;
			if (!pressed || !doc || !root.contains(doc.activeElement)) return;
			requestAnimationFrame(() => {
				if (doc.activeElement && doc.activeElement !== doc.body) return;
				const page = currentPage(store.get());
				(pressed.el.isConnected ? pressed.el : pressed.slot === "link" ? elements(context, "link").find((link) => link.props?.page === page)?.el : element(pressed.slot))?.focus({ preventScroll: true });
			});
		}
		function go(page, reason, event, pressed) {
			const state = store.get();
			const target = clampPage(page, state.pageCount);
			if (target === currentPage(state)) return false;
			keepFocus(pressed);
			return change("page", target, {
				reason,
				event
			});
		}
		const step = (kind) => ({ reason = "imperative", event } = {}) => {
			const target = stepTarget(store.get(), kind, false);
			return !target.disabled && go(target.page, reason, event);
		};
		return {
			getPage: () => currentPage(store.get()),
			getPageCount: () => store.get().pageCount,
			setPage: (page, { reason = "imperative", event } = {}) => go(page, reason, event),
			next: step("next"),
			previous: step("previous"),
			first: step("first"),
			last: step("last"),
			internal: {
				items,
				press(slot, target, event, el) {
					if (target.disabled) return event?.preventDefault();
					if (opensElsewhere(event, el) || target.page === currentPage(store.get())) return;
					const reason = slot === "link" ? "item-press" : `${slot}-press`;
					if (slot !== "link" && el?.matches("a[href]")) {
						store.set({ held: {
							step: slot,
							page: target.page
						} });
						setTimeout(() => store.set({ held: null }));
					}
					if (!go(target.page, reason, event, el && {
						el,
						slot
					})) event?.preventDefault();
				}
			}
		};
	},
	slots: (slot) => {
		const rangeState = (state, { api }) => ({
			page: currentPage(state),
			pageCount: state.pageCount,
			items: api.internal.items()
		});
		const stepSlot = (kind) => slot({
			role: (state) => state.getHref && stepPart(state, kind).disabled ? "link" : void 0,
			roles: ["link"],
			focus: "native",
			state: (state) => stepPart(state, kind),
			attrs: (state) => {
				const target = stepPart(state, kind);
				return partAttrs(state, target.page, target.disabled);
			},
			press: ({ api, store, el }, event) => api.internal.press(kind, stepPart(store.get(), kind), event, el)
		});
		return {
			root: slot({
				role: "navigation",
				state: rangeState,
				attrs: (state) => ({ "data-disabled": state.disabled ? "" : void 0 })
			}),
			list: slot({
				role: "list",
				state: rangeState
			}),
			item: slot({ role: "listitem" }),
			link: slot({
				props: { page: "number" },
				role: (state) => state.getHref && state.disabled ? "link" : void 0,
				roles: ["link"],
				focus: "native",
				state: (state, { props }) => ({
					page: props.page,
					current: props.page === currentPage(state)
				}),
				attrs: (state, { props }) => {
					const current = props.page === currentPage(state);
					return {
						...partAttrs(state, props.page, state.disabled),
						"aria-current": current ? "page" : void 0,
						"data-current": current ? "" : void 0
					};
				},
				press: ({ api, props, store, el }, event) => api.internal.press("link", {
					page: props.page,
					disabled: store.get().disabled
				}, event, el)
			}),
			previous: stepSlot("previous"),
			next: stepSlot("next"),
			first: stepSlot("first"),
			last: stepSlot("last"),
			ellipsis: slot({ attrs: () => ({ "aria-hidden": "true" }) })
		};
	},
	agent: { actions: [
		"setPage",
		"next",
		"previous",
		"first",
		"last"
	] }
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/pagination.js
var import_jsx_runtime = require_jsx_runtime();
var parts = createParts(pagination, {
	root: "nav",
	list: "ul",
	item: "li",
	ellipsis: "span"
});
function useTag() {
	return useHandle(pagination).state.getHref ? "a" : "button";
}
var Pagination = parts.Root;
var PaginationList = parts.List;
var PaginationItem = parts.Item;
function PaginationLink({ page, children = page, ...props }) {
	return usePart(pagination, "link", {
		page,
		id: String(page)
	}, {
		...props,
		children
	}, useTag());
}
function useStep(name, props) {
	return usePart(pagination, name, {}, props, useTag());
}
function PaginationPrevious(props) {
	return useStep("previous", props);
}
function PaginationNext(props) {
	return useStep("next", props);
}
function PaginationEllipsis({ children = "…", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(parts.Ellipsis, {
		...props,
		children
	});
}
//#endregion
//#region src/components/liquid-glass/glass-pagination.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-pagination.tsx";
/** Button Group's body and items, so that the row is one height with the buttons beside it. `row`, `slot`, `text`: that height, a page's and its text's in px. */
var sizes = {
	sm: {
		font: "text-[13px]",
		body: "p-0.5",
		page: "h-7",
		round: "w-8",
		row: 32,
		slot: 28,
		text: 13
	},
	md: {
		font: "text-sm",
		body: "p-1",
		page: "h-8",
		round: "w-10",
		row: 40,
		slot: 32,
		text: 14
	},
	lg: {
		font: "text-[15px]",
		body: "p-1",
		page: "h-10",
		round: "w-12",
		row: 48,
		slot: 40,
		text: 15
	}
};
/**
* The narrowest container the numbers show in: 420 px, and past that the first step their row fits
* in (more of them, larger ones, or four digits take more). Two classes each: the numbers go under
* it, and the words between the arrows from it on.
*/
var STEPS = [
	[
		420,
		"@max-[420px]:hidden",
		"@min-[420px]:sr-only"
	],
	[
		520,
		"@max-[520px]:hidden",
		"@min-[520px]:sr-only"
	],
	[
		640,
		"@max-[640px]:hidden",
		"@min-[640px]:sr-only"
	],
	[
		800,
		"@max-[800px]:hidden",
		"@min-[800px]:sr-only"
	],
	[
		1024,
		"@max-[1024px]:hidden",
		"@min-[1024px]:sr-only"
	],
	[
		1280,
		"@max-[1280px]:hidden",
		"@min-[1280px]:sr-only"
	]
];
/** The track the lens travels on is lit by the lens, not by the press under it, as in Tabs. */
var TRACK = { pointerLight: false };
/**
* A page that has another slot than before goes there from the one it had, and one that was not there
* fades up. Pressed again on the way, it turns round from where it is.
*/
function useSlide(items) {
	const list = (0, import_react.useRef)(null);
	const places = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	(0, import_react.useLayoutEffect)(() => {
		const before = places.current;
		places.current = /* @__PURE__ */ new Map();
		if (!list.current?.offsetWidth) return;
		const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
		for (const link of list.current.querySelectorAll("[data-glass-page]")) {
			const page = link.dataset.glassPage ?? "";
			const from = before.get(page);
			places.current.set(page, link.offsetLeft);
			const number = link.lastElementChild;
			if (still || !before.size || !number || from === link.offsetLeft) continue;
			const { transform } = getComputedStyle(number);
			const x = (from ?? link.offsetLeft) - link.offsetLeft + (transform === "none" ? 0 : new DOMMatrix(transform).m41);
			for (const move of number.getAnimations()) move.cancel();
			number.animate(from === void 0 ? [{ opacity: 0 }, { opacity: 1 }] : [{ transform: `translateX(${x}px)` }, { transform: "none" }], SLIDE);
		}
	}, [items]);
	return list;
}
/** The numbers, in their body of glass. */
function Pages({ state, size, surface, disabled, pageLabel, className }) {
	const list = useSlide(state.items);
	const frosted = surface !== "liquid";
	const slot = { width: `max(${sizes[size].slot}px, ${String(state.pageCount).length}ch + 0.9em)` };
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"data-glass-host": "",
		className: `relative isolate rounded-full font-semibold group-data-[disabled]/pages:opacity-40 ${sizes[size].font} ${sizes[size].body} ${frosted ? `bg-white/70 backdrop-blur-md dark:bg-neutral-800/70 ${SURFACE_INK}` : `${GROUND} ${GROUND_ON_GLASS} ${COVERED}`} ${className}`,
		children: [
			frosted && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
				surface,
				swell: false,
				optics: TRACK
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 119,
				columnNumber: 19
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLens, {
				value: state.page,
				orientation: "horizontal",
				disabled,
				options: "[data-glass-page]",
				surface
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 120,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PaginationList, {
				ref: list,
				className: "flex items-center gap-1",
				children: state.items.map((item) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PaginationItem, {
					className: "flex shrink-0 justify-center",
					style: slot,
					children: typeof item === "number" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PaginationLink, {
						page: item,
						"aria-label": pageLabel(item),
						"data-glass-page": item,
						className: `relative inline-flex w-full cursor-pointer items-center justify-center rounded-full tabular-nums transition-colors duration-200 outline-none select-none [[data-glass-moving]_&]:transition-none focus-visible:ring-2 focus-visible:ring-[#3291FF] aria-disabled:cursor-not-allowed ${sizes[size].page} ${frosted ? "" : item === state.page ? `${CHOSEN_INK} [[data-glass-traveling]_&]:text-neutral-600 dark:[[data-glass-traveling]_&]:text-neutral-400 [[data-glass-tone=light]_[data-glass-traveling]_&]:text-neutral-600 [[data-glass-tone=dark]_[data-glass-traveling]_&]:text-neutral-400` : `text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white [[data-glass-tone=light]_&]:text-neutral-600 [[data-glass-tone=light]_&]:hover:text-neutral-900 [[data-glass-tone=dark]_&]:text-neutral-400 [[data-glass-tone=dark]_&]:hover:text-white ${LABEL_OVER_TEXT}`}`,
						children: [item === state.page && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							"aria-hidden": true,
							"data-glass-highlight": "",
							className: `absolute inset-0 rounded-full [[data-glass-moving]_&]:opacity-0 ${frosted ? CHOSEN.glass : CHOSEN.plain}`
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 138,
							columnNumber: 19
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "relative z-20",
							children: item
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 145,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 125,
						columnNumber: 15
					}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PaginationEllipsis, {
						className: "flex opacity-60",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "more" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 149,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 148,
						columnNumber: 15
					}, this)
				}, item, false, {
					fileName: _jsxFileName,
					lineNumber: 123,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 121,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 114,
		columnNumber: 5
	}, this);
}
function GlassPagination({ pages, size = "md", pageLabel = (page) => `Page ${page}`, summary = (page, all) => `${page} of ${all}`, previousLabel = "Previous page", nextLabel = "Next page", surface: ownSurface, className = "", ...options }) {
	const surface = useGlassSurface(ownSurface, DEFAULT_SURFACE);
	const s = sizes[size];
	const round = `${s.round} px-0! before:absolute before:-inset-1 before:rounded-full aria-disabled:cursor-not-allowed`;
	const button = (label, glyph) => options.getHref ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
		asChild: true,
		size,
		surface,
		className: round,
		"aria-label": label,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: glyph }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 179,
			columnNumber: 11
		}, this) }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 178,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 177,
		columnNumber: 7
	}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
		size,
		surface,
		className: round,
		"aria-label": label,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: glyph }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 184,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 183,
		columnNumber: 7
	}, this);
	const place = `${/(^|\s)!?justify-/.test(className) ? "" : "justify-center"} ${fills(className)}`;
	const last = pages ?? Math.max(1, Math.ceil((options.total ?? 1) / (options.pageSize ?? 10)));
	const least = Math.ceil(2 * s.row + 34 + summary(last, last).length * .6 * s.text);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Pagination, {
		pageCount: pages,
		"aria-label": "Pagination",
		className: `group/pages @container flex min-w-0 items-center gap-2 ${place} ${className}`,
		...options,
		style: {
			containIntrinsicInlineSize: least,
			...options.style
		},
		children: (state) => {
			const slot = Math.max(s.slot, (String(state.pageCount).length * .65 + .9) * s.text);
			const row = state.items.length * (slot + 4) + 4 + 2 * (s.row + 8);
			const [, numbers, words] = STEPS.find(([from]) => from >= row) ?? STEPS[STEPS.length - 1];
			return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PaginationPrevious, { render: button(previousLabel, "chevron-left") }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 200,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Pages, {
					state,
					size,
					surface,
					disabled: options.disabled,
					pageLabel,
					className: numbers
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 201,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: `grid px-2 text-center font-medium tabular-nums group-data-[disabled]/pages:opacity-40 ${INK} ${s.font} ${words}`,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"aria-hidden": true,
						dir: "auto",
						className: "invisible col-start-1 row-start-1",
						children: summary(state.pageCount, state.pageCount)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 204,
						columnNumber: 15
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"aria-live": "polite",
						dir: "auto",
						className: "col-start-1 row-start-1",
						children: summary(state.page, state.pageCount)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 207,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 203,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PaginationNext, { render: button(nextLabel, "chevron-right") }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 211,
					columnNumber: 13
				}, this)
			] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 199,
				columnNumber: 11
			}, this);
		}
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 192,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassPagination as t };
