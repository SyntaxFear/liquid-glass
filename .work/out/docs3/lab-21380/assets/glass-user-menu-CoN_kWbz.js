import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { a as MenuGroup, o as MenuGroupLabel } from "./menu-CucYNL6h.js";
import { P as PRESS, g as Glyph, u as FOCUS } from "./glass-parts-DyUxHPok.js";
import { c as GlassMenuRadioItem, i as GlassMenuGroup, l as GlassMenuSeparator, m as GlassMenuTrigger, o as GlassMenuLabel, r as GlassMenuContent, s as GlassMenuRadioGroup, t as GlassMenu } from "./glass-menu-B3wY9_5Z.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
//#region src/components/liquid-glass/glass-user-menu.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-user-menu.tsx";
var SIZES = {
	sm: {
		disc: "size-8 p-0",
		row: "h-8 gap-2 ps-1 pe-2.5",
		avatar: "sm",
		name: "text-[13px] leading-4",
		chevron: "size-3.5!"
	},
	md: {
		disc: "size-10 p-0",
		row: "h-10 gap-2 ps-1 pe-3",
		avatar: "md",
		name: "text-sm leading-4",
		chevron: "size-4"
	},
	lg: {
		disc: "size-12 p-0",
		row: "h-12 gap-2.5 ps-1 pe-3.5",
		avatar: "lg",
		name: "text-[15px] leading-[18px]",
		chevron: "size-4"
	}
};
/** The name over the email, each cut where it has no more room; the one there is, where there is one. */
var Who = ({ user, look = "", second = true, status }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
	className: "min-w-0 flex-1 text-start",
	children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			dir: "auto",
			className: `block truncate font-medium rtl:text-right ltr:text-left ${look}`,
			children: user.name || user.email
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 75,
			columnNumber: 5
		}, void 0),
		second && user.name && user.email && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "block truncate text-xs leading-4 font-normal opacity-70",
			children: user.email
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 78,
			columnNumber: 43
		}, void 0),
		status && user.status && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "sr-only fixed!",
			children: user.statusLabel ?? user.status
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 79,
			columnNumber: 31
		}, void 0)
	]
}, void 0, true, {
	fileName: _jsxFileName,
	lineNumber: 74,
	columnNumber: 3
}, void 0);
var Picture = ({ user, ...rest }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
	"aria-hidden": true,
	name: user?.name || user?.email,
	src: user?.src,
	status: user?.status,
	...rest
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 83,
	columnNumber: 3
}, void 0);
function GlassUserMenu({ user, children, label = "Account", details = false, size = "md", variant = "glass", trigger, head = true, side, align = "end", disabled, className = "", ref, open, defaultOpen, onOpenChange, controller, tempo, surface, ...rest }) {
	const s = SIZES[size];
	const known = !!(user?.name || user?.email);
	const written = details && known;
	const status = user?.status && (user.statusLabel ?? user.status);
	const name = [`${label}${known ? `: ${user.name || user.email}` : ""}`, status].filter(Boolean).join(", ");
	const inside = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Picture, {
		user,
		size: s.avatar
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 115,
		columnNumber: 7
	}, this), written && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Who, {
		user,
		look: s.name,
		second: size !== "sm"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 118,
		columnNumber: 11
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
		name: "chevron-down",
		className: `${s.chevron} opacity-60`
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 119,
		columnNumber: 11
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 117,
		columnNumber: 9
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 114,
		columnNumber: 5
	}, this);
	const shape = `${written ? `${s.row} max-w-full min-w-0 shrink!` : s.disc} ${className}`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenu, {
		open,
		defaultOpen,
		onOpenChange,
		controller,
		tempo,
		surface,
		children: [trigger ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuTrigger, {
			asChild: true,
			disabled,
			children: trigger
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 129,
			columnNumber: 9
		}, this) : variant === "plain" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuTrigger, {
			asChild: true,
			disabled,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
				type: "button",
				"aria-label": name,
				...rest,
				ref,
				"data-glass-pick": "",
				className: `inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full whitespace-nowrap select-none hover:bg-current/10 disabled:cursor-not-allowed disabled:opacity-40 data-[open]:bg-current/10 ${PRESS} ${FOCUS} ${shape}`,
				children: inside
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 135,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 133,
			columnNumber: 9
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuTrigger, {
			"aria-label": name,
			disabled,
			...rest,
			ref,
			className: `${shape} ${written ? "ps-[3px]! [&>span]:w-full [&>span]:min-w-0" : ""}`,
			children: inside
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 147,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuContent, {
			side,
			align,
			className: "max-w-[min(20rem,calc(100vw-1rem))]",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MenuGroup, {
				className: "flex min-w-0 flex-col",
				children: [
					known && head && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MenuGroupLabel, {
						className: "flex min-w-0 items-center gap-2.5 px-2 pt-1.5 pb-2 select-none",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Picture, {
							user,
							size: "lg"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 157,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Who, {
							user,
							look: "text-[15px] leading-5 font-semibold",
							status: true
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 158,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 156,
						columnNumber: 13
					}, this),
					known && head && children && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuSeparator, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 161,
						columnNumber: 41
					}, this),
					children
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 153,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 151,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 127,
		columnNumber: 5
	}, this);
}
/** Several accounts of one person, one of them signed in: choose another to go over to it. */
function GlassUserMenuAccounts({ accounts, value, onValueChange, label = "Accounts" }) {
	if (!accounts.length) return null;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuGroup, { children: [label != null && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuLabel, { children: label }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 186,
		columnNumber: 25
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuRadioGroup, {
		value: value ?? "",
		onValueChange,
		children: accounts.map(({ value: key, disabled, ...user }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuRadioItem, {
			value: key,
			disabled,
			closeOnSelect: true,
			className: `ps-2! pe-3.5! ${user.name && user.email ? "h-13!" : ""}`,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Picture, {
				user,
				size: "md"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 190,
				columnNumber: 13
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Who, {
				user: user.name || user.email ? user : { name: key },
				look: "leading-5",
				status: true
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 191,
				columnNumber: 13
			}, this)]
		}, key, true, {
			fileName: _jsxFileName,
			lineNumber: 189,
			columnNumber: 11
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 187,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 185,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassUserMenuAccounts as n, GlassUserMenu as t };
