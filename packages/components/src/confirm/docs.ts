import { computed, ref } from 'vue';
import { ComponentProp } from '../../../../.vitepress/components/types';
import { getCallDemoCode, resetComponent } from '../../../../.vitepress/components/utils';
import { BUTTON_VARIANTS } from '../button/types';

export function useComponent() {
	// The host has no props: what it shows comes from each `confirm()` call, described in the ConfirmOptions type
	const componentProps = ref<Record<string, ComponentProp>>({});

	/* The options of `confirm()`, to try them in the showcase. Without `configurableOptionName`, they stay out of the API */
	const componentOptions = ref<Record<string, ComponentProp>>({
		title: {
			description: 'The question, like "Delete «Minutes 2026»?"',
			controlType: 'input',
			type: 'string',
			value: 'Delete «Minutes 2026»?',
		},
		message: {
			description: 'More details, like "It can\'t be undone."',
			controlType: 'input',
			type: 'string',
			defaultValue: 'undefined',
			value: 'It can\'t be undone.',
		},
		confirmText: {
			description: 'Text of the confirm button. By default, the `confirm` text of `createLnx`',
			controlType: 'input',
			type: 'string',
			defaultValue: 'undefined',
			value: 'Delete',
		},
		cancelText: {
			description: 'Text of the cancel button. By default, the `cancel` text of `createLnx`',
			controlType: 'input',
			type: 'string',
			defaultValue: 'undefined',
			value: undefined,
		},
		variant: {
			description: 'Variant of the confirm button. With `danger`, the focus starts on cancel',
			controlType: 'select',
			type: 'ButtonVariant',
			options: Object.values(BUTTON_VARIANTS),
			defaultValue: 'BUTTON_VARIANTS.PRIMARY',
			value: BUTTON_VARIANTS.DANGER,
		},
	});

	const options = computed(() => Object.fromEntries(Object.entries(componentOptions.value).map(([name, option]) => [name, option.value])));

	const demoCode = computed(() => getCallDemoCode('await confirm', [], Object.fromEntries(Object.entries(componentOptions.value)
		.filter(([, option]) => option.value !== undefined && option.value !== '' && option.value !== eval(option.defaultValue as string))
		.map(([name, option]) => [name, JSON.stringify(option.value)]))));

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
