import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Delete02Icon } from "./Delete02Icon-Bh7ZzeQT.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { t as GlassEmptyState } from "./glass-empty-state-B4CdT5wv.js";
import { n as GlassItemGroup, t as GlassItem } from "./glass-item-Rmg1cnYV.js";
import { t as GlassPopconfirm } from "./glass-popconfirm-DMlqrkpJ.js";
//#region src/docs/demos/glass-popconfirm-rows.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-popconfirm-rows.tsx";
var all = [
	{
		id: "hut",
		name: "Hut on the glacier",
		note: "2 nights · $120"
	},
	{
		id: "jeep",
		name: "Jeep to Stepantsminda",
		note: "Friday, 06:00 · $80"
	},
	{
		id: "guide",
		name: "Guide, Ana Beridze",
		note: "3 days · $300"
	}
];
/** Takes a booking back. The first try for the guide fails, as a server sometimes does. */
var tries = 0;
var cancel = (id) => new Promise((done, fail) => setTimeout(() => id === "guide" && !tries++ ? fail(/* @__PURE__ */ new Error("No answer")) : done(), 1e3));
function Demo() {
	const [bookings, setBookings] = (0, import_react.useState)(all);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-[18rem] w-full max-w-md flex-col items-center gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
			className: "w-full overflow-clip",
			children: bookings.length > 0 ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassItemGroup, {
				variant: "bare",
				"aria-label": "Bookings",
				children: bookings.map(({ id, name, note }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassItem, {
					title: name,
					description: note,
					actions: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopconfirm, {
						asChild: true,
						align: "end",
						tone: "red",
						title: `Remove “${name}”?`,
						description: "The place goes back on sale.",
						confirmLabel: "Remove",
						cancelLabel: "Keep",
						pendingLabel: "Removing",
						onConfirm: async () => {
							await cancel(id);
							setBookings((rows) => rows.filter((row) => row.id !== id));
						},
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
							variant: "bare",
							iconOnly: true,
							"aria-label": `Remove ${name}`,
							className: "data-open:opacity-100",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Delete02Icon }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 53,
								columnNumber: 23
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 52,
							columnNumber: 21
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 38,
						columnNumber: 19
					}, this)
				}, id, false, {
					fileName: _jsxFileName,
					lineNumber: 33,
					columnNumber: 15
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 31,
				columnNumber: 11
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyState, {
				size: "sm",
				title: "Nothing is booked"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 61,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 29,
			columnNumber: 7
		}, this), bookings.length < all.length && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			size: "sm",
			onClick: () => setBookings(all),
			children: "Put them back"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 65,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 28,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
