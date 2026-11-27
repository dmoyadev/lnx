import { computed, ref } from 'vue';
import { ComponentCSSVars, ComponentProp, ComponentSlot } from '../../../../.vitepress/components/types';
import { useProps } from '../../../../.vitepress/components/useProps';
import { getDemoCode, resetComponent } from '../../../../.vitepress/components/utils';
import { BUTTON_VARIANTS } from '../button/types';

export function useComponent() {
	const componentProps = ref<Record<string, ComponentProp>>({
		variant: {
			description: 'Color of the badge, from the variants of the button. Grayscale is the neutral one',
			controlType: 'select',
			type: 'ButtonVariant',
			options: Object.values(BUTTON_VARIANTS),
			defaultValue: 'BUTTON_VARIANTS.GRAYSCALE',
			value: BUTTON_VARIANTS.GRAYSCALE,
		},
		mode: {
			description: 'A tinted background, a filled one, or only a border',
			controlType: 'select',
			type: '\'soft\' | \'solid\' | \'outline\'',
			options: ['soft', 'solid', 'outline'],
			defaultValue: '\'soft\'',
			value: 'soft',
		},
		size: {
			description: 'Size',
			controlType: 'select',
			type: 'ControlSize',
			options: ['sm', 'md', 'lg'],
			defaultValue: '\'md\'',
			value: 'md',
		},
		dot: {
			description: 'A dot before the text, or only the dot when there is no text, like a status. Give that one an `aria-label`',
			controlType: 'switch',
			type: 'boolean',
			defaultValue: 'false',
			value: false,
		},
	});

	const componentSlots = ref<Record<string, ComponentSlot>>({
		default: {
			description: 'Text of the badge',
			value: 'New',
			initialValue: 'New',
		},
		icon: {
			description: 'An icon before the text',
			value: '',
		},
	});

	const componentCSSVars = ref<Record<string, ComponentCSSVars>>({
		'--lnx-badge-radius': {
			description: 'Roundness of the corners',
			value: '',
		},
	});

	const { props } = useProps(componentProps, componentCSSVars);

	const demoCode = computed(() => getDemoCode({
		componentName: 'LnxBadge',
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
