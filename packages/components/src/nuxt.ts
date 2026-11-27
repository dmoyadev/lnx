/*
 * Nuxt module: `modules: ['lnxjs-components/nuxt']` in nuxt.config, with its options in `lnx: { ... }`.
 * It auto-imports the components, adds the stylesheets before the app's own, lets Vue know <iconify-icon> is a custom element,
 * installs createLnx with NuxtLink for links, and follows the locale of @nuxtjs/i18n when the app has it.
 * Written without @nuxt/kit, so the library doesn't depend on it.
 */
import type { LnxOptions } from './config';

export interface LnxNuxtOptions {
	css?: boolean; /* Adds lnxjs-components/dist/base.css. Default true */
	fonts?: boolean; /* Also adds lnxjs-components/dist/fonts.css, which loads the fonts of the theme from Google Fonts. Default false */
	options?: Omit<LnxOptions, 'linkComponent' | 'onUndoError'>; /* Options of createLnx. Only data: functions and components can't be passed from nuxt.config */
}

/* The part of the Nuxt instance this module uses */
interface NuxtLike {
	options: {
		lnx?: LnxNuxtOptions; /* The `lnx` key of nuxt.config */
		css: string[];
		buildDir: string;
		plugins: (string | { src: string; mode?: string })[];
		build: { transpile: (string | RegExp)[]; templates: { filename: string; write?: boolean; getContents: () => string }[] };
		vue: { compilerOptions: { isCustomElement?: (tag: string) => boolean } };
	};
	hook(name: 'components:extend', callback: (components: Record<string, unknown>[]) => void): void;
}

const PACKAGE = 'lnxjs-components';

// shortcut: kept by hand, so a new component must be added here too to be auto-imported
const COMPONENTS = [
	'LnxAlert', 'LnxAvatar', 'LnxBadge', 'LnxBox', 'LnxButton', 'LnxCard', 'LnxCheckbox', 'LnxChip', 'LnxConfirmHost',
	'LnxDatePicker', 'LnxDatePickerWindow', 'LnxDivider', 'LnxDropdown', 'LnxFileUploader', 'LnxIcon', 'LnxInput',
	'LnxInputOTP', 'LnxKbd', 'LnxMenu', 'LnxModal', 'LnxPopover', 'LnxProgress', 'LnxRadioGroup', 'LnxSelect',
	'LnxShortcutsSheet', 'LnxSkeleton', 'LnxSpinner', 'LnxSwitch', 'LnxTabs', 'LnxTextarea', 'LnxToaster', 'LnxTooltip',
];

const kebab = (name: string) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

function pluginContents(options: LnxNuxtOptions['options'] = {}) {
	return `import { defineNuxtPlugin } from '#app';
import { NuxtLink } from '#components';
import { unref, watch } from 'vue';
import { createLnx } from '${PACKAGE}';

export default defineNuxtPlugin({
	name: '${PACKAGE}',
	enforce: 'post', // After @nuxtjs/i18n, so its locale is there
	setup(nuxtApp) {
		const lnx = createLnx({ ...${JSON.stringify(options)}, linkComponent: NuxtLink });
		nuxtApp.vueApp.use(lnx);

		const i18n = nuxtApp.$i18n;
		if(i18n?.locale) {
			watch(() => unref(i18n.locale), (locale) => { lnx.options.locale = locale; }, { immediate: true });
		}
	},
});
`;
}

function lnxNuxtModule(moduleOptions: LnxNuxtOptions, nuxt: NuxtLike) {
	const { css = true, fonts = false, options } = {
		...nuxt.options.lnx,
		...moduleOptions, 
	};

	// First, so the app's own stylesheets come later and win
	nuxt.options.css.unshift(...[fonts && `${PACKAGE}/dist/fonts.css`, css && `${PACKAGE}/dist/base.css`].filter((file): file is string => !!file));

	// <iconify-icon> is a web component, not a Vue one. Also read by Vitest through the Nuxt config
	const compilerOptions = nuxt.options.vue.compilerOptions;
	const isCustomElement = compilerOptions.isCustomElement;
	compilerOptions.isCustomElement = tag => tag === 'iconify-icon' || !!isCustomElement?.(tag);

	nuxt.options.build.transpile.push(PACKAGE);

	nuxt.hook('components:extend', (components) => {
		for(const name of COMPONENTS) {
			components.push({
				pascalName: name,
				kebabName: kebab(name),
				export: name,
				filePath: PACKAGE,
				shortPath: PACKAGE,
				chunkName: `${PACKAGE}/${name}`,
				prefetch: false,
				preload: false,
				global: false,
				mode: 'all',
				priority: 0, // The app's own components with the same name win
			});
		}
	});

	const filename = 'lnxjs-components.plugin.mjs';
	nuxt.options.build.templates.push({
		filename,
		write: true,
		getContents: () => pluginContents(options), 
	});
	nuxt.options.plugins.push({ src: `${nuxt.options.buildDir}/${filename}` });
}

lnxNuxtModule.getMeta = () => Promise.resolve({ name: PACKAGE });

export default lnxNuxtModule;
