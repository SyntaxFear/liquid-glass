import { f as usePart, p as usePrimitive } from "./use-primitive-DejIAsVb.js";
import { i as useFieldControl, n as controlRender } from "./field-context-CjGgO5IE.js";
import { n as elementProps, o as textarea, t as controlProps } from "./text-control-BBSaZtON.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/textarea.js
function Textarea({ value, defaultValue, onValueChange, controller, debug, autoResize, onSubmit, submitShortcut, render, ...props }) {
	const field = useFieldControl();
	const textarea$1 = usePrimitive(textarea, {
		value,
		defaultValue,
		onValueChange,
		controller,
		debug,
		autoResize,
		onSubmit,
		submitShortcut
	});
	const element = {
		...elementProps(props, field, value, defaultValue),
		render: controlRender(field, "textarea", render)
	};
	return usePart(textarea$1, "root", controlProps(props, field), element, "textarea");
}
//#endregion
export { Textarea as t };
