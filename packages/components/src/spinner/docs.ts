import { computed, ref } from 'vue';
import { ComponentCSSVars, ComponentProp } from '../../../../.vitepress/components/types';
import { useProps } from '../../../../.vitepress/components/useProps';
import { getDemoCode, resetComponent } from '../../../../.vitepress/components/utils';
import { BUTTON_VARIANTS } from '../button/types';

export function useComponent() {
	const componentProps = ref<Record<string, ComponentProp>>({
		size: {
			description: '`sm`, `md`, `lg`, a number in px or any CSS length. By default, as big as the text',
			controlType: 'select',
			type: 'ControlSize | number | string',
			options: ['1em', 'sm', 'md', 'lg'],
			defaultValue: '\'1em\'',
			value: '1em',
		},
		variant: {
			description: 'Color of the palette. By default, the color of the text',
			controlType: 'select',
			type: 'ButtonVariant',
			options: Object.values(BUTTON_VARIANTS),
			defaultValue: 'undefined',
			value: undefined,
		},
		label: {
			description: 'Read out by screen readers. By default, the `loading` text of `createLnx`. An empty string hides it from them, for a spinner next to text that already says it',
			controlType: 'input',
			type: 'string',
			defaultValue: 'undefined',
			value: undefined,
		},
	});

	const componentCSSVars = ref<Record<string, ComponentCSSVars>>({
		'--lnx-spinner-color': {
			description: 'Color of the arc',
			value: '',
		},
		'--lnx-spinner-stroke': {
			description: 'Thickness of the circle, in units of a 24px box',
			value: '',
		},
	});

	const { props } = useProps(componentProps, componentCSSVars);

	const demoCode = computed(() => getDemoCode({
		componentName: 'LnxSpinner',
		props: { ...componentProps.value },
		checkDefault: (defaultValue, value) => eval(defaultValue as string) !== value,
	}));

	function reset() {
		resetComponent({
			props: componentProps.value,
			evalDefaultValue: (defaultValue) => eval(defaultValue as string),
		});
	}

	return {
		componentProps,
		props,
		componentCSSVars,
		demoCode,
		reset,
	};
}
