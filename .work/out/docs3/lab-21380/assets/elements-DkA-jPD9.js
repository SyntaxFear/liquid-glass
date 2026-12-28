import { i as inDocumentOrder } from "./trusted-fmhufAZS.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/kernel/elements.js
function elements(context, slot) {
	const bound = [...context.parts()].filter((part) => part.slot === slot && !!part.el?.isConnected);
	return inDocumentOrder(bound).map(({ el, key, props }) => ({
		el,
		key,
		props
	}));
}
//#endregion
export { elements as t };
