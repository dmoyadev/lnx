import { computed, ref } from 'vue';
import { ComponentCSSVars, ComponentEvent, ComponentProp, ComponentSlot } from '../../../../.vitepress/components/types';
import { useProps } from '../../../../.vitepress/components/useProps';
import { getDemoCode, resetComponent } from '../../../../.vitepress/components/utils';

export function useComponent() {
	const componentProps = ref<Record<string, ComponentProp>>({
		variant: {
			description: 'Color and icon. Danger and warning are read out at once by screen readers; the others politely',
			controlType: 'select',
			type: '\'info\' | \'success\' | \'warning\' | \'danger\' | \'neutral\'',
			options: ['info', 'success', 'warning', 'danger', 'neutral'],
			defaultValue: '\'info\'',
			value: 'info',
		},
		title: {
			description: 'A bold line above the message',
			controlType: 'input',
			type: 'string',
			defaultValue: 'undefined',
			value: 'Couldn\'t sync',
		},
		closable: {
			description: 'Shows a close button',
			controlType: 'switch',
			type: 'boolean',
			defaultValue: 'false',
			value: false,
		},
		'v-model:open': {
			description: 'Whether it\'s shown. The close button closes it',
			controlType: 'switch',
			type: 'boolean',
			defaultValue: 'true',
			value: true,
			hideAllVariationsButton: true,
		},
	});

	const componentSlots = ref<Record<string, ComponentSlot>>({
		default: {
			description: 'The message',
			value: 'Check your connection and try again.',
			initialValue: 'Check your connection and try again.',
		},
		title: {
			description: 'Title, instead of the `title` prop',
			value: '',
		},
		icon: {
			description: 'Icon, instead of the one of the variant',
			value: '',
		},
		action: {
			description: 'Buttons or links at the end, like \'Retry\'',
			value: '',
		},
	});

	const componentEvents = ref<Record<string, ComponentEvent>>({
		close: {
			description: 'When the close button is clicked',
			type: 'void',
		},
		'update:open': {
			description: 'Two way binding of `open`',
			type: 'boolean',
		},
	});

	const componentCSSVars = ref<Record<string, ComponentCSSVars>>({
		'--lnx-alert-radius': {
			description: 'Roundness of the corners',
			value: '',
		},
	});

	const { props } = useProps(componentProps, componentCSSVars);

	const demoCode = computed(() => getDemoCode({
		componentName: 'LnxAlert',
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
