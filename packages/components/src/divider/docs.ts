import { computed, ref } from 'vue';
import { ComponentCSSVars, ComponentProp, ComponentSlot } from '../../../../.vitepress/components/types';
import { useProps } from '../../../../.vitepress/components/useProps';
import { getDemoCode, resetComponent } from '../../../../.vitepress/components/utils';

export function useComponent() {
	const componentProps = ref<Record<string, ComponentProp>>({
		orientation: {
			description: 'A line across, or one between elements in a row',
			controlType: 'select',
			type: '\'horizontal\' | \'vertical\'',
			options: ['horizontal', 'vertical'],
			defaultValue: '\'horizontal\'',
			value: 'horizontal',
		},
		subtle: {
			description: 'A fainter line',
			controlType: 'switch',
			type: 'boolean',
			defaultValue: 'false',
			value: false,
		},
	});

	const componentSlots = ref<Record<string, ComponentSlot>>({
		default: {
			description: 'A label in the middle of the line, like \'or\'',
			value: 'or',
			initialValue: 'or',
		},
	});

	const componentCSSVars = ref<Record<string, ComponentCSSVars>>({
		'--lnx-divider-spacing': {
			description: 'Space around the line',
			value: '',
		},
		'--lnx-divider-line': {
			description: 'Color of the line',
			value: '',
		},
	});

	const { props } = useProps(componentProps, componentCSSVars);

	const demoCode = computed(() => getDemoCode({
		componentName: 'LnxDivider',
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
