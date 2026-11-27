import { computed, ref } from 'vue';
import { ComponentProp } from '../../../../.vitepress/components/types';
import { getCallDemoCode, resetComponent } from '../../../../.vitepress/components/utils';
import { BUTTON_VARIANTS } from '../button/types';

export function useComponent() {
	// The toaster has no props: what it shows comes from each `toast()` call, described in the ToastOptions type
	const componentProps = ref<Record<string, ComponentProp>>({});

	/* The arguments of `toast()`, to try them in the showcase. Without `configurableOptionName`, they stay out of the API */
	const componentOptions = ref<Record<string, ComponentProp>>({
		message: {
			description: 'The text of the toast, the first argument',
			controlType: 'input',
			type: 'string',
			value: 'Receipt saved',
		},
		title: {
			description: 'A bold line above the message',
			controlType: 'input',
			type: 'string',
			defaultValue: 'undefined',
			value: undefined,
		},
		variant: {
			description: 'Color and icon',
			controlType: 'select',
			type: 'ButtonVariant',
			options: Object.values(BUTTON_VARIANTS),
			defaultValue: 'BUTTON_VARIANTS.GRAYSCALE',
			value: BUTTON_VARIANTS.GRAYSCALE,
		},
		duration: {
			description: 'Milliseconds it stays. By default 4s, and until it\'s closed for danger and with an action or undo',
			controlType: 'number',
			type: 'number',
			defaultValue: 'undefined',
			value: undefined,
		},
		undo: {
			description: 'Shows an undo button, also with ⌘Z or Ctrl+Z. It can return a promise',
			controlType: 'switch',
			type: '() => unknown',
			defaultValue: 'false',
			value: true,
		},
	});

	const options = computed(() => Object.fromEntries(Object.entries(componentOptions.value).map(([name, option]) => [name, option.value])));

	const demoCode = computed(() => {
		const { message, ...rest } = componentOptions.value;
		return getCallDemoCode('toast', [JSON.stringify(message.value)], Object.fromEntries(Object.entries(rest)
			.filter(([, option]) => option.value !== undefined && option.value !== '' && option.value !== eval(option.defaultValue as string))
			.map(([name, option]) => [name, name === 'undo' ? '() => restoreReceipt()' : JSON.stringify(option.value)])));
	});

	function reset() {
		resetComponent({
			options: componentOptions.value,
			evalDefaultValue: (defaultValue) => eval(defaultValue as string),
		});
	}

	return {
		componentProps,
		componentOptions,
		options,
		demoCode,
		reset,
	};
}
