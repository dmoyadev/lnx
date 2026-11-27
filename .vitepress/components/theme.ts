import { ref } from 'vue';

export const Themes = {
	BOBCAT: {
		name: 'bobcat',
		color: '#7fc1dc',
		icon: 'mingcute:snow-fill',
	},
	IBERIAN: {
		name: 'iberian',
		color: '#ec9c5d',
		icon: 'material-symbols:forest-outline-rounded',
	},
} as const;

export type Theme = typeof Themes[keyof typeof Themes];

/* Shared, so the homepage can switch the theme and the nav switcher follows */
export const selectedTheme = ref<Theme>(Themes.IBERIAN);
