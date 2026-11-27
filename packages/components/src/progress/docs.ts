import { computed, ref } from 'vue';
import { ComponentCSSVars, ComponentProp, ComponentSlot } from '../../../../.vitepress/components/types';
import { useProps } from '../../../../.vitepress/components/useProps';
import { getDemoCode, resetComponent } from '../../../../.vitepress/components/utils';
import { BUTTON_VARIANTS } from '../button/types';

export function useComponent() {
	const componentProps = ref<Record<string, ComponentProp>>({
		value: {
			description: 'How much is done, from 0 to `max`. Without it, the bar is indeterminate',
			controlType: 'number',
			type: 'number',
			defaultValue: 'undefined',
			value: 40,
		},
		max: {
			description: 'The value when it\'s complete',
			controlType: 'number',
			type: 'number',
			defaultValue: '100',
			value: 100,
		},
		indeterminate: {
			description: 'A bar that moves without a value, for work of unknown length',
			controlType: 'switch',
			type: 'boolean',
			defaultValue: 'false',
			value: false,
		},
		variant: {
			description: 'Color of the bar',
			controlType: 'select',
			type: 'ButtonVariant',
			options: Object.values(BUTTON_VARIANTS),
			defaultValue: 'BUTTON_VARIANTS.PRIMARY',
			value: BUTTON_VARIANTS.PRIMARY,
		},
		size: {
			description: 'Thickness of the bar',
			controlType: 'select',
			type: 'ControlSize',
			options: ['sm', 'md', 'lg'],
			defaultValue: '\'md\'',
			value: 'md',
		},
		label: {
			description: 'What is in progress. Shown above the bar and read by screen readers',
			controlType: 'input',
			type: 'string',
			defaultValue: 'undefined',
			value: 'Uploading report.pdf',
		},
		showValue: {
			description: 'Shows the percentage next to the label',
			controlType: 'switch',
			type: 'boolean',
			defaultValue: 'false',
			value: true,
		},
	});

	const componentSlots = ref<Record<string, ComponentSlot>>({
		label: {
			description: 'Label, instead of the `label` prop',
			value: '',
		},
	});

	const componentCSSVars = ref<Record<string, ComponentCSSVars>>({
		'--lnx-progress-height': {
			description: 'Thickness of the bar',
			value: '',
		},
		'--lnx-progress-track': {
			description: 'Color of the part that isn\'t done',
			value: '',
		},
	});

	const { props } = useProps(componentProps, componentCSSVars);

	const demoCode = computed(() => getDemoCode({
		componentName: 'LnxProgress',
		props: { ...componentProps.value },
		checkDefault: (defaultValue, value) => eval(defaultValue as string) !== value,
		slots: componentSlots.value,
	}));

	function reset() {
		resetComponent({
			props: componentProps.value,
			slots: componentSlots.value,
			evalDefaultValue: (defaultValue) => eval(defaultValue as string),
		});
	}

	return {
		componentProps,
		props,
		componentSlots,
		componentCSSVars,
		demoCode,
		reset,
	};
}
