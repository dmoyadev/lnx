import { computed, ref } from 'vue';
import { ComponentCSSVars, ComponentProp, ComponentSlot } from '../../../../.vitepress/components/types';
import { useProps } from '../../../../.vitepress/components/useProps';
import { getDemoCode, resetComponent } from '../../../../.vitepress/components/utils';

export function useComponent() {
	const componentProps = ref<Record<string, ComponentProp>>({
		src: {
			description: 'URL of the picture. When it\'s missing or fails, the initials or the default slot show',
			controlType: 'input',
			type: 'string',
			defaultValue: 'undefined',
			value: 'https://i.pravatar.cc/80?img=5',
		},
		name: {
			description: 'Whose avatar it is. Its initials are the fallback, and screen readers read it',
			controlType: 'input',
			type: 'string',
			defaultValue: 'undefined',
			value: 'Daniel Moya',
		},
		alt: {
			description: 'What screen readers read, instead of the name',
			controlType: 'input',
			type: 'string',
			defaultValue: 'undefined',
			value: undefined,
		},
		size: {
			description: '`sm`, `md` and `lg` follow the control heights; a number is in px, and any CSS length works too',
			controlType: 'select',
			type: 'ControlSize | number | string',
			options: ['sm', 'md', 'lg'],
			defaultValue: '\'md\'',
			value: 'md',
		},
		shape: {
			description: 'A circle, or a square with rounded corners',
			controlType: 'select',
			type: '\'circle\' | \'rounded\'',
			options: ['circle', 'rounded'],
			defaultValue: '\'circle\'',
			value: 'circle',
		},
		status: {
			description: 'A dot in the corner',
			controlType: 'select',
			type: '\'online\' | \'offline\' | \'busy\' | \'away\'',
			options: ['online', 'offline', 'busy', 'away'],
			defaultValue: 'undefined',
			value: undefined,
		},
	});

	const componentSlots = ref<Record<string, ComponentSlot>>({
		default: {
			description: 'Fallback content instead of the initials, like an icon, when there is no picture',
			value: '',
		},
	});

	const componentCSSVars = ref<Record<string, ComponentCSSVars>>({
		'--lnx-avatar-bg': {
			description: 'Background behind the initials',
			value: '',
		},
		'--lnx-avatar-ring': {
			description: 'Ring around the status dot, to cut it from the picture',
			value: '',
		},
	});

	const { props } = useProps(componentProps, componentCSSVars);

	const demoCode = computed(() => getDemoCode({
		componentName: 'LnxAvatar',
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
