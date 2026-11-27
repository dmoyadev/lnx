import { computed, ref } from 'vue';
import { ComponentProp, ComponentSlot } from '../../../../.vitepress/components/types';
import { useProps } from '../../../../.vitepress/components/useProps';
import { getDemoCode, resetComponent } from '../../../../.vitepress/components/utils';
import { DROPDOWN_PLACEMENTS } from '../dropdown/types';

export function useComponent() {
	const componentProps = ref<Record<string, ComponentProp>>({
		text: {
			description: 'What the tooltip says',
			controlType: 'input',
			type: 'string',
			defaultValue: '\'\'',
			value: 'Archive',
		},
		placement: {
			description: 'Where it goes from the element. It flips to the other side when it doesn\'t fit',
			controlType: 'select',
			type: 'DropdownPlacement',
			options: Object.values(DROPDOWN_PLACEMENTS),
			defaultValue: 'DROPDOWN_PLACEMENTS.TOP',
			value: DROPDOWN_PLACEMENTS.TOP,
		},
		openDelay: {
			description: 'Milliseconds the pointer must rest on the element before it shows. Keyboard focus shows it at once',
			controlType: 'number',
			type: 'number',
			defaultValue: '400',
			value: 400,
		},
		closeDelay: {
			description: 'Milliseconds before it hides, so the pointer can move onto it',
			controlType: 'number',
			type: 'number',
			defaultValue: '100',
			value: 100,
		},
		shortcut: {
			description: 'A keyboard shortcut shown after the text, like `\'mod+k\'`',
			controlType: 'input',
			type: 'string',
			defaultValue: 'undefined',
			value: undefined,
		},
		disabled: {
			description: 'Never shows',
			controlType: 'switch',
			type: 'boolean',
			defaultValue: 'false',
			value: false,
		},
	});

	const componentSlots = ref<Record<string, ComponentSlot>>({
		default: {
			description: 'The element the tooltip describes. It should be focusable, like a button',
			value: '<LnxButton mode="outline">Hover or focus me</LnxButton>',
			initialValue: '<LnxButton mode="outline">Hover or focus me</LnxButton>',
			readonly: true,
		},
		content: {
			description: 'Content of the tooltip, instead of `text`',
			value: '',
		},
	});

	const { props } = useProps(componentProps);

	const demoCode = computed(() => getDemoCode({
		componentName: 'LnxTooltip',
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
		demoCode,
		reset,
	};
}
