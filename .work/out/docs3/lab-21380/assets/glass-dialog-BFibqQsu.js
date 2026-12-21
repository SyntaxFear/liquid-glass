import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { W as isControllerAttached, m as require_jsx_runtime } from "./use-primitive-DejIAsVb.js";
import { t as createPopupController } from "./popup-DhXuE45d.js";
import { t as overlays } from "./overlays-DXu9qWbI.js";
import { B as SHAPED, Nt as useClicks, Pt as useGoesAlong, et as giveWay, gt as onlyChild, ht as noWider, it as heedlessClick, n as AsOpen, rt as heedless, x as KEEPS_FOCUS, yt as ownHeight } from "./glass-parts-DyUxHPok.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { i as useCut, n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { a as DialogContent, c as DialogTrigger, d as defineDialog, i as DialogClose, l as dialogParts, n as Dialog, o as DialogDescription, r as DialogBackdrop, s as DialogTitle, t as useFullWindow, u as createDialogController } from "./glass-gutter-CabS3MNF.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/dialog/alert-dialog.js
function createAlertDialogController() {
	return createPopupController();
}
function createConfirm({ overlays: overlays$1 = overlays } = {}) {
	const controller = createAlertDialogController();
	let previous = Promise.resolve();
	let unanswered = 0;
	let hosted = false;
	const own = () => isControllerAttached(controller) && !hosted;
	const ask = (payload) => new Promise((resolve) => {
		let opened = false;
		const id = overlays$1.mount("confirm", {
			controller,
			payload,
			open: () => {
				if (opened) return;
				opened = true;
				controller.open({ payload }).then(({ returnValue }) => resolve(returnValue === "confirm"));
			},
			done: () => {
				hosted = false;
				overlays$1.unmount(id);
				if (!opened) resolve(false);
			}
		});
		hosted = true;
	});
	const answer = (payload) => own() ? controller.open({ payload }).then(({ returnValue }) => returnValue === "confirm") : ask(payload);
	const confirm2 = (payload) => {
		const asked = !unanswered && own() ? answer(payload) : previous.then(() => answer(payload));
		unanswered++;
		asked.then(() => unanswered--);
		previous = asked;
		return asked;
	};
	return Object.assign(confirm2, { 
	/** The alert dialog's controller. Pass it as the `controller` option of your own alert dialog. */
controller });
}
var alertDialog = /* @__PURE__ */ defineDialog("alert-dialog", true, {
	onOpenChange: "callback",
	onPayloadChange: "callback",
	controller: "value"
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/alert-dialog.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var alertParts = dialogParts(alertDialog, "AlertDialog");
function AlertDialog(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(alertParts.Root, { ...props });
}
function AlertDialogTrigger(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(alertParts.Trigger, { ...props });
}
var AlertDialogBackdrop = alertParts.Backdrop;
var AlertDialogContent = alertParts.Content;
var AlertDialogTitle = alertParts.Title;
var AlertDialogDescription = alertParts.Description;
var AlertDialogClose = alertParts.Close;
alertParts.Shortcut;
//#endregion
//#region src/components/liquid-glass/glass-dialog.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-dialog.tsx";
var DIM = .3;
/**
* The pane's own glass, tuned over a page of text, and the glass of every surface that opens
* over the page (GlassPopup's surfaces have the same values): Card's saturation with a 60% tint
* (white, or black on a dark page), a 10.25 px frost that lets 11% of the sharp page through
* and is a little heavier at the rim, a bend that stays close to the edge, in the frame of a
* frosted Card (`frame`): the light on its rim, the dark line outside it, and its corners.
*/
var TINT = .6;
var BLUR = 10.25;
var PANE = {
	frame: true,
	borderColor: "#000000",
	borderAlpha: 0,
	frostMix: .89,
	frostEdge: 1.15,
	bendDepth: .7,
	bendCurve: 12
};
var PANE_DARK = {
	tintColor: "#000000",
	borderColor: "#ffffff",
	borderAlpha: 0
};
/**
* The pane's way in and out. It only fades and grows about its own middle, so the page the glass
* pictured behind it is the page behind it at every size. In: up from 92% on a spring
* (omega 16, zeta 0.6, sampled over 0.6 s), so it lands a little past its size and settles,
* while it fades up. Out: it sinks to 97% and goes, in a quarter of the time.
*/
var MOTION = "[transition:opacity_.2s_ease-out,scale_.6s_linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1)] data-[starting-style]:scale-[0.92] data-[starting-style]:opacity-0 data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0 data-[ending-style]:[transition:opacity_.15s_cubic-bezier(0.23,1,0.32,1),scale_.15s_cubic-bezier(0.23,1,0.32,1)] motion-reduce:scale-100!";
/**
* The pane's layout, measured on Apple's alert: the title and message 22 px in from the edge,
* the buttons 14 px, 48 px tall capsules 10 px apart, and corners of 14 + 24 = 38 px. An alert
* is narrower than a dialog (20rem, a phone's alert), a dialog leaves room for a form (28rem).
* (A form of yours around the fields and the answers may be less tall than they are, or nothing in it would ever scroll.)
*/
var PANE_LAYOUT = "flex-col gap-4 rounded-[38px] px-[22px] pt-[23px] pb-3.5 wrap-break-word [&>form]:min-h-0";
var WIDTH = {
	dialog: "w-[min(28rem,calc(100%-2rem))]",
	alert: "w-[min(20rem,calc(100%-2rem))]"
};
/** The buttons inside the pane: capsules as tall as a finger needs. */
var ACTION = "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-[15px] font-semibold whitespace-nowrap outline-none transition-[background-color,scale] duration-150 select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] active:scale-[0.97] motion-reduce:active:scale-100 disabled:cursor-not-allowed disabled:opacity-40 data-[pending]:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0";
/**
* Apple's system colours: the main action in systemBlue, white words on it, and a
* destructive answer in systemRed words on the soft button. Each has its dark-mode value.
*/
var LOOK = {
	quiet: "bg-current/10 hover:bg-current/15",
	solid: "bg-[#0088ff] text-white hover:brightness-95 group-data-[glass-tone=dark]/glass:bg-[#0091ff] group-data-[glass-tone=dark]/glass:hover:brightness-110",
	destructive: "bg-neutral-900/10 text-[#ff383c] hover:bg-neutral-900/15 group-data-[glass-tone=dark]/glass:bg-white/10 group-data-[glass-tone=dark]/glass:text-[#ff4245] group-data-[glass-tone=dark]/glass:hover:bg-white/15"
};
/**
* The pane's glass and its buttons, for the pane that is another motion's (GlassSheet).
* Yours over the pane's own; a line colour or opacity of yours draws that line inside the frame, on dark glass too.
*/
function usePaneGlass(optics) {
	return (0, import_react.useMemo)(() => {
		const lined = optics?.borderColor !== void 0 || optics?.borderWidth !== void 0;
		const line = (alpha) => ({
			...lined ? { borderAlpha: alpha } : null,
			...optics?.borderColor !== void 0 ? { borderColor: optics.borderColor } : null,
			...optics?.borderAlpha !== void 0 ? { borderAlpha: optics.borderAlpha } : null
		});
		return {
			...PANE,
			...line(.08),
			...optics,
			dark: {
				...PANE_DARK,
				...line(.79),
				...optics?.dark
			}
		};
	}, [optics]);
}
var PANE_GLASS = {
	tint: TINT,
	blur: BLUR,
	dim: DIM
};
/** The soft shadow under it, on an empty element behind what it holds. */
var PANE_SHADOW = "pointer-events-none absolute inset-0 -z-[3] rounded-[inherit] shadow-[0_28px_70px_rgb(0_0_0/0.16)]";
var paneButton = (variant) => `${ACTION} ${SHAPED} ${LOOK[variant]}`;
/** The button that was pressed last, where the press gave the focus to what is around it (the page, a pane) and not to the button. Heard once for all dialogs: the page takes the same listener only once. */
var pressed = null;
var press = (event) => {
	const { target } = event;
	const button = target instanceof Element ? target.closest("button,a[href],[role=button]") : null;
	const now = document.activeElement;
	pressed = now !== button && now?.contains(button) ? button : null;
};
var taken = () => {
	pressed = null;
};
/**
* Gives the focus back in Safari. UI SDK gives it back to the trigger, or to what had it; but a
* dialog that your own `open` or a controller opens has no trigger, and Safari gives a button that
* is pressed no focus. Then it goes back to that button, as in every other browser. For the content
* of every dialog of the kit: `seen` hears the focus come in. (Under each of them the page is dimmed to its last px.)
*/
function useOpener() {
	const from = (0, import_react.useRef)({ button: null });
	useFullWindow();
	useClicks();
	(0, import_react.useEffect)(() => {
		addEventListener("click", press, true);
		addEventListener("focusin", taken);
	}, []);
	return (0, import_react.useMemo)(() => ({
		finalFocus: () => from.current.button,
		seen: ({ currentTarget: pane }) => {
			const button = pressed && !pane.contains(pressed) ? pressed : null;
			if (button || from.current.pane !== pane) from.current = {
				pane,
				button
			};
		}
	}), []);
}
/** The parts the dialog is made of: a dialog's, or an alert dialog's. The glass is the same. */
var DIALOG = {
	Trigger: DialogTrigger,
	Backdrop: DialogBackdrop,
	Content: DialogContent,
	Title: DialogTitle,
	Description: DialogDescription,
	Close: DialogClose
};
var ALERT = {
	Trigger: AlertDialogTrigger,
	Backdrop: AlertDialogBackdrop,
	Content: AlertDialogContent,
	Title: AlertDialogTitle,
	Description: AlertDialogDescription,
	Close: AlertDialogClose
};
var Parts = (0, import_react.createContext)(DIALOG);
/** How the dialog shares the page: beside it (`modal={false}`), nothing is dimmed. */
var Modal = (0, import_react.createContext)(true);
function GlassDialog(given) {
	const props = useGoesAlong(given, given.alert ? createAlertDialogController : createDialogController);
	if (props.alert) {
		const { alert: _, children, onOpenChange, ...options } = props;
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AlertDialog, {
			onOpenChange: heedless(onOpenChange),
			...options,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Parts.Provider, {
				value: ALERT,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Modal.Provider, {
					value: true,
					children
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 208,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 207,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 206,
			columnNumber: 7
		}, this);
	}
	const { alert: _, children, modal = true, onOpenChange, ...options } = props;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Dialog, {
		modal,
		onOpenChange: heedless(onOpenChange),
		...options,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Parts.Provider, {
			value: DIALOG,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Modal.Provider, {
				value: modal,
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 218,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 217,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 215,
		columnNumber: 5
	}, this);
}
/** The button that opens the dialog: a GlassButton, with its props. Outside the dialog, connect it with `controller`. */
function GlassDialogTrigger({ children, asChild = false, className, material, size, icon, iconPosition, tint, pull, ...rest }) {
	const { Trigger: DialogTrigger } = (0, import_react.useContext)(Parts);
	if (asChild) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogTrigger, {
		render: onlyChild(children),
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 227,
		columnNumber: 23
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogTrigger, {
		render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			material,
			size,
			icon,
			iconPosition,
			tint,
			pull,
			className
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 229,
			columnNumber: 28
		}, this),
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 229,
		columnNumber: 5
	}, this);
}
/**
* The pane, in the middle of the page (of its frame with `inline`), and the dim behind it.
* 28rem wide at most (20rem for an alert); it is never a scroll box itself (the glass is drawn a little past its
* edge), so long content scrolls in an element of its own inside (`min-h-0 overflow-y-auto`, with a GlassScrollBar after it).
*/
function GlassDialogContent({ children, className = "", dim = DIM, tint = TINT, blur = BLUR, optics, inline = false, onKeyDown, onFocus, onClickCapture, ...rest }) {
	const modal = (0, import_react.useContext)(Modal);
	const parts = (0, import_react.useContext)(Parts);
	const { Backdrop: DialogBackdrop, Content: DialogContent } = parts;
	const glass = usePaneGlass(optics);
	const opener = useOpener();
	const place = inline ? "absolute z-50" : "fixed";
	const free = (sides, ours) => new RegExp(`(^|\\s)!?-?(${sides}|inset|inset-y)-`).test(className) ? "" : ours;
	const within = inline ? "max-h-[calc(100%-2rem)]" : `${free("top", "top-[env(safe-area-inset-top,0px)]")} ${free("bottom", "bottom-[max(var(--keyboard-inset,0px),env(safe-area-inset-bottom,0px))]")} max-h-[calc(100dvh-env(safe-area-inset-top,0px)-max(var(--keyboard-inset,0px),env(safe-area-inset-bottom,0px))-2rem)]`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [modal !== false && dim > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogBackdrop, {
		...KEEPS_FOCUS,
		"data-glass-skip": "",
		className: `${place} inset-0 m-0 size-auto border-0 bg-black/(--glass-dialog-dim) p-0 transition-opacity duration-200 ease-out data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[starting-style]:opacity-0`,
		style: { "--glass-dialog-dim": `${Math.min(1, dim) * 100}%` }
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 255,
		columnNumber: 9
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogContent, {
		"data-glass-skip": "",
		inline,
		onKeyDown: (event) => {
			if (event.metaKey && event.key === ".") {
				event.preventDefault();
				event.currentTarget.dispatchEvent(new KeyboardEvent("keydown", {
					key: "Escape",
					code: "Escape",
					bubbles: true,
					cancelable: true
				}));
			}
			onKeyDown?.(event);
		},
		finalFocus: opener.finalFocus,
		onFocus: (event) => {
			opener.seen(event);
			onFocus?.(event);
		},
		onClickCapture: (event) => {
			heedlessClick(event);
			onClickCapture?.(event);
		},
		render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
			surface: "liquid",
			tint,
			blur,
			optics: glass,
			className: `group/glass ${place} inset-0 m-auto flex ${ownHeight(className) ? "" : "h-fit"} ${giveWay(className, `${within} ${WIDTH[parts === ALERT ? "alert" : "dialog"]} ${PANE_LAYOUT}`)} ${noWider(className, "max-w-[calc(100%-2rem)]")} overflow-visible! text-[15px] outline-none ${MOTION} ${className}`
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 284,
			columnNumber: 11
		}, this),
		...rest,
		children: ({ open }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": true,
			className: PANE_SHADOW
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 297,
			columnNumber: 13
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AsOpen, {
			open: open || !!rest.keepMounted,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 298,
			columnNumber: 13
		}, this)] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 295,
			columnNumber: 11
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 263,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 253,
		columnNumber: 5
	}, this);
}
/**
* An icon over the title, at its leading edge, as a Mac shows the app's icon in an alert: your
* app's mark, or a symbol of what the alert is about. A caution sign is for the rare alert that
* may lose something unexpectedly; used everywhere it stops meaning anything.
*/
function GlassDialogIcon({ className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"aria-hidden": true,
		className: `-mb-1 flex size-12 shrink-0 items-center justify-center rounded-full bg-current/8 [&_svg]:size-6 [&_svg]:shrink-0 ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 312,
		columnNumber: 10
	}, this);
}
/**
* Names the dialog (an `h2`): what happened, in two lines at most. A whole sentence ends in its
* mark ("Empty the trash?"); a fragment does not ("Rename Board").
*/
function GlassDialogTitle({ className = "", ...rest }) {
	const { Title: DialogTitle } = (0, import_react.useContext)(Parts);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogTitle, {
		className: `text-[17px] leading-[22px] font-semibold text-pretty ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 321,
		columnNumber: 10
	}, this);
}
/** So much of a description is always seen (px): three lines. */
var LINES = 60;
/**
* A description with more words than the window has room for scrolls, and the title and the answers stay. Only then is it a
* box that scrolls. It is then as wide as the pane, so that the bar lies beside its words.
*/
function useScrollingWords(given) {
	const { ref, cut } = useCut(given, LINES);
	return {
		ref,
		className: cut ? `-mx-[22px] overflow-y-auto overscroll-contain px-[22px] ${NO_BARS}` : "",
		bar: cut && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 332,
			columnNumber: 121
		}, this)
	};
}
/** Says what the title cannot (a `p`): short, in whole sentences, and only when it adds something. With more than there is room for, it scrolls. */
function GlassDialogDescription({ className = "", ref, ...rest }) {
	const { Description: DialogDescription } = (0, import_react.useContext)(Parts);
	const words = useScrollingWords(ref);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogDescription, {
		ref: words.ref,
		className: `-mt-2.5 text-[15px] leading-5 text-pretty opacity-70 ${words.className} ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 341,
		columnNumber: 7
	}, this), words.bar] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 340,
		columnNumber: 5
	}, this);
}
/**
* The answers, at the end of the pane, no more than three. Write them in the order of a row:
* Cancel first, the main action last. One or two sit side by side, one width each, the main one
* trailing; two that do not fit, or three, stack, the main one on top and Cancel at the bottom.
* `stack` stacks them always, `stack={false}` keeps three in a row.
*/
function GlassDialogFooter({ className = "", stack, children, ...rest }) {
	const layout = stack ?? import_react.Children.toArray(children).length > 2 ? "flex-col-reverse [&>:is(a,button):is(.h-10,.h-12)]:h-auto [&>:is(a,button)]:whitespace-normal" : "flex-wrap-reverse [&>:is(a,button):is(.h-10,.h-12)]:h-auto [&>:is(a,button)]:min-w-fit [&>:is(a,button)]:whitespace-normal *:grow " + (stack === false ? "*:basis-0" : "*:basis-[calc(50%-5px)]");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `-mx-2 mt-2.5 flex gap-2.5 [&>a]:text-center [&>:is(a,button)[data-glass-pick],&>:is(a,button)[data-glass-host]]:min-h-12 ${layout} ${className}`,
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 361,
		columnNumber: 5
	}, this);
}
/**
* A button that closes the dialog; `onClick` runs as it does. Its `value` is reported as the
* `returnValue` of `onOpenChange`, and an `action` that returns a Promise keeps the dialog open until it settles.
* With `type="submit"` inside a `<form method="dialog">` it submits the form instead, and the
* form closes the dialog once it is valid.
*/
function GlassDialogClose({ variant = "quiet", className = "", type, action, ...rest }) {
	const { Close: DialogClose } = (0, import_react.useContext)(Parts);
	const look = `${giveWay(className, paneButton(variant))} ${className}`;
	if (type === "submit") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
		"data-glass-pick": "",
		type: "submit",
		className: look,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 377,
		columnNumber: 33
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogClose, {
		"data-glass-pick": "",
		action,
		className: look,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 378,
		columnNumber: 10
	}, this);
}
//#endregion
export { GlassDialogFooter as a, GlassDialogTrigger as c, paneButton as d, useOpener as f, createConfirm as g, createAlertDialogController as h, GlassDialogDescription as i, PANE_GLASS as l, useScrollingWords as m, GlassDialogClose as n, GlassDialogIcon as o, usePaneGlass as p, GlassDialogContent as r, GlassDialogTitle as s, GlassDialog as t, PANE_SHADOW as u };
