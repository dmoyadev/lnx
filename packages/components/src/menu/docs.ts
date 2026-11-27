import { computed, ref } from 'vue';
import { ComponentEvent, ComponentProp, ComponentSlot } from '../../../../.vitepress/components/types';
import { useProps } from '../../../../.vitepress/components/useProps';
import { getDemoCode, resetComponent } from '../../../../.vitepress/components/utils';
import { DROPDOWN_PLACEMENTS } from '../dropdown/types';
import type { MenuItem } from './types';

const ITEMS: MenuItem[] = [
	{
		label: 'Rename',
		icon: 'lucide:pencil',
		shortcut: 'f2', 
	},
	{
		label: 'Duplicate',
		icon: 'lucide:copy',
		shortcut: 'mod+d', 
	},
	{ type: 'divider' },
	{
		label: 'Delete',
		icon: 'lucide:trash-2',
		danger: true, 
	},
];

export function useComponent() {
	const componentProps = ref<Record<string, ComponentProp>>({
		items: {
			description: 'Actions, dividers and headers. Items can have extra properties, like `id`, which reach `select` and the `item` slot typed',
			controlType: 'none',
			type: 'MenuItem[]',
			value: ITEMS,
		},
		'v-model:open': {
			description: 'Whether the menu is open',
			controlType: 'none',
			type: 'boolean',
			defaultValue: 'false',
			value: false,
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
			description: 'Width of the menu, in px or any CSS length. By default, as wide as its items',
			controlType: 'input',
			type: 'number | string',
			defaultValue: 'undefined',
			value: undefined,
		},
		closeOnSelect: {
			description: 'Closes after an item is selected',
			controlType: 'switch',
			type: 'boolean',
			defaultValue: 'true',
			value: true,
		},
	});

	const componentSlots = ref<Record<string, ComponentSlot>>({
		trigger: {
			description: 'The button that opens it. Bind `attrs` to it for screen readers',
			value: '<LnxButton mode="outline" v-bind="attrs">More</LnxButton>',
			initialValue: '<LnxButton mode="outline" v-bind="attrs">More</LnxButton>',
			readonly: true,
			scopes: [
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
				{
					name: 'attrs',
					type: 'Record<string, unknown>', 
				},
			],
		},
		item: {
			description: 'Content of each item, instead of its icon, labels and shortcut',
			scopes: [{
				name: 'item',
				type: 'MenuItem', 
			}],
		},
	});

	const componentEvents = ref<Record<string, ComponentEvent>>({
		select: {
			description: 'When an item is clicked, or picked with Enter or Space',
			type: 'MenuItem',
		},
		'update:open': {
			description: 'Two way binding of `open`',
			type: 'boolean',
		},
	});

	const { props } = useProps(componentProps);

	const demoCode = computed(() => getDemoCode({
		componentName: 'LnxMenu',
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
