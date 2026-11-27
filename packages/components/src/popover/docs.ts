import { computed, ref } from 'vue';
import { ComponentEvent, ComponentProp, ComponentSlot } from '../../../../.vitepress/components/types';
import { useProps } from '../../../../.vitepress/components/useProps';
import { getDemoCode, resetComponent } from '../../../../.vitepress/components/utils';
import { DROPDOWN_PLACEMENTS, DROPDOWN_WIDTHS } from '../dropdown/types';

const API_SCOPES = [
	{
		name: 'isOpen',
		type: 'boolean', 
	},
	{
		name: 'open',
		type: '() => void', 
	},
	{
		name: 'close',
		type: '() => void', 
	},
	{
		name: 'toggle',
		type: '() => void', 
	},
];

export function useComponent() {
	const componentProps = ref<Record<string, ComponentProp>>({
		'v-model:open': {
			description: 'Whether the popover is open',
			controlType: 'switch',
			type: 'boolean',
			defaultValue: 'false',
			value: false,
			hideAllVariationsButton: true,
		},
		trigger: {
			description: 'Opened by clicking the trigger and closed by clicking outside, or only with `v-model:open`',
			controlType: 'select',
			type: '\'click\' | \'manual\'',
			options: ['click', 'manual'],
			defaultValue: '\'click\'',
			value: 'click',
		},
		placement: {
			description: 'Where it goes from the trigger. It flips to the other side when it doesn\'t fit',
			controlType: 'select',
			type: 'DropdownPlacement',
			options: Object.values(DROPDOWN_PLACEMENTS),
			defaultValue: 'DROPDOWN_PLACEMENTS.BOTTOM_START',
			value: DROPDOWN_PLACEMENTS.BOTTOM_START,
		},
		width: {
			description: 'As wide as its content, as the trigger, or at least as the trigger',
			controlType: 'select',
			type: 'DropdownWidth',
			options: Object.values(DROPDOWN_WIDTHS),
			defaultValue: 'DROPDOWN_WIDTHS.CONTENT',
			value: DROPDOWN_WIDTHS.CONTENT,
		},
		offsetY: {
			description: 'Space between the trigger and the popover',
			controlType: 'number',
			type: 'number',
			defaultValue: '6',
			value: 6,
		},
		label: {
			description: 'What screen readers call the popover, when it has no heading',
			controlType: 'input',
			type: 'string',
			defaultValue: 'undefined',
			value: 'Details',
		},
	});

	const componentSlots = ref<Record<string, ComponentSlot>>({
		trigger: {
			description: 'The element that opens it. Bind `attrs` to it for screen readers',
			value: '<LnxButton mode="outline" v-bind="attrs">Details</LnxButton>',
			initialValue: '<LnxButton mode="outline" v-bind="attrs">Details</LnxButton>',
			readonly: true,
			scopes: [...API_SCOPES, {
				name: 'attrs',
				type: 'Record<string, unknown>', 
			}],
		},
		default: {
			description: 'Content of the popover',
			value: 'Created by Laia Vidal on 3 March.',
			initialValue: 'Created by Laia Vidal on 3 March.',
			scopes: API_SCOPES,
		},
	});

	const componentEvents = ref<Record<string, ComponentEvent>>({
		'update:open': {
			description: 'Two way binding of `open`',
			type: 'boolean',
		},
	});

	const { props } = useProps(componentProps);

	const demoCode = computed(() => getDemoCode({
		componentName: 'LnxPopover',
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
		demoCode,
		reset,
	};
}
