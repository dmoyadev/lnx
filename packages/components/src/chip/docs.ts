import { computed, ref } from 'vue';
import { ComponentCSSVars, ComponentEvent, ComponentProp, ComponentSlot } from '../../../../.vitepress/components/types';
import { useProps } from '../../../../.vitepress/components/useProps';
import { getDemoCode, resetComponent } from '../../../../.vitepress/components/utils';

export function useComponent() {
	const componentProps = ref<Record<string, ComponentProp>>({
		'v-model:selected': {
			description: 'Whether it\'s selected. When bound, the chip is a toggle button, like a filter',
			controlType: 'switch',
			type: 'boolean',
			defaultValue: 'undefined',
			value: undefined,
			helper: 'Until you switch it, it is unbound and the chip is not a toggle',
		},
		removable: {
			description: 'Shows an × that emits `remove`. Backspace and Delete on a toggle chip do the same',
			controlType: 'switch',
			type: 'boolean',
			defaultValue: 'false',
			value: false,
		},
		size: {
			description: 'Size',
			controlType: 'select',
			type: 'ControlSize',
			options: ['sm', 'md', 'lg'],
			defaultValue: '\'md\'',
			value: 'md',
		},
		disabled: {
			description: 'Can\'t be selected nor removed',
			controlType: 'switch',
			type: 'boolean',
			defaultValue: 'false',
			value: false,
		},
	});

	const componentSlots = ref<Record<string, ComponentSlot>>({
		default: {
			description: 'Text of the chip',
			value: 'Assigned to me',
			initialValue: 'Assigned to me',
		},
		icon: {
			description: 'An icon before the text',
			value: '',
		},
		avatar: {
			description: 'An avatar before the text, like for a person',
			value: '',
		},
	});

	const componentEvents = ref<Record<string, ComponentEvent>>({
		remove: {
			description: 'When the × is clicked, or Backspace or Delete are pressed on the chip',
			type: 'void',
		},
		'update:selected': {
			description: 'Two way binding of `selected`',
			type: 'boolean',
		},
	});

	const componentCSSVars = ref<Record<string, ComponentCSSVars>>({
		'--lnx-chip-bg': {
			description: 'Background when it isn\'t selected',
			value: '',
		},
		'--lnx-chip-radius': {
			description: 'Roundness of the corners',
			value: '',
		},
	});

	const { props } = useProps(componentProps, componentCSSVars);

	const demoCode = computed(() => getDemoCode({
		componentName: 'LnxChip',
		props: { ...componentProps.value },
		checkDefault: (defaultValue, value) => eval(defaultValue as string) !== value,
		slots: componentSlots.value,
		listeners: componentEvents.value,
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
		componentEvents,
		componentCSSVars,
		demoCode,
		reset,
	};
}
