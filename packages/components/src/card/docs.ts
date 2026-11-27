import { computed, ref } from 'vue';
import { ComponentCSSVars, ComponentProp, ComponentSlot } from '../../../../.vitepress/components/types';
import { useProps } from '../../../../.vitepress/components/useProps';
import { getDemoCode, resetComponent } from '../../../../.vitepress/components/utils';

export function useComponent() {
	const componentProps = ref<Record<string, ComponentProp>>({
		surface: {
			description: 'A bordered surface, one with a shadow, a translucent blurred one, or one sunk into the page',
			controlType: 'select',
			type: '\'flat\' | \'elevated\' | \'glass\' | \'sunk\'',
			options: ['flat', 'elevated', 'glass', 'sunk'],
			defaultValue: '\'flat\'',
			value: 'flat',
		},
		padding: {
			description: 'Space inside. Fine-tune it with `--lnx-card-padding`',
			controlType: 'select',
			type: '\'none\' | \'sm\' | \'md\' | \'lg\'',
			options: ['none', 'sm', 'md', 'lg'],
			defaultValue: '\'md\'',
			value: 'md',
		},
		radius: {
			description: 'Roundness of the corners. Fine-tune it with `--lnx-card-radius`',
			controlType: 'select',
			type: '\'none\' | \'sm\' | \'md\' | \'lg\'',
			options: ['none', 'sm', 'md', 'lg'],
			defaultValue: '\'md\'',
			value: 'md',
		},
		interactive: {
			description: 'Reacts to hover and focus, for a card clicked as a whole. Without `as="a"` or `as="button"`, it\'s reached with Tab and Enter or Space click it',
			controlType: 'switch',
			type: 'boolean',
			defaultValue: 'false',
			value: false,
		},
		as: {
			description: 'The HTML tag, like `\'article\'`, `\'a\'` or `\'button\'`',
			controlType: 'input',
			type: 'string',
			defaultValue: '\'div\'',
			value: 'div',
		},
	});

	const componentSlots = ref<Record<string, ComponentSlot>>({
		default: {
			description: 'Content of the card',
			value: 'Sales grew 12% compared to last month.',
			initialValue: 'Sales grew 12% compared to last month.',
		},
		header: {
			description: 'Top of the card, instead of the title and subtitle',
			value: '',
		},
		title: {
			description: 'Title in the header',
			value: 'Monthly report',
			initialValue: 'Monthly report',
		},
		subtitle: {
			description: 'Secondary text under the title',
			value: 'Updated 2 hours ago',
			initialValue: 'Updated 2 hours ago',
		},
		footer: {
			description: 'Bottom of the card, usually actions',
			value: '',
		},
	});

	const componentCSSVars = ref<Record<string, ComponentCSSVars>>({
		'--lnx-card-padding': {
			description: 'Space inside',
			value: '',
		},
		'--lnx-card-radius': {
			description: 'Roundness of the corners',
			value: '',
		},
		'--lnx-card-bg': {
			description: 'Background',
			value: '',
		},
		'--lnx-card-border-color': {
			description: 'Color of the border',
			value: '',
		},
	});

	const { props } = useProps(componentProps, componentCSSVars);

	const demoCode = computed(() => getDemoCode({
		componentName: 'LnxCard',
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
